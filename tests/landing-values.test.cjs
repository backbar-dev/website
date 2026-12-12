const test = require('node:test');
const assert = require('node:assert/strict');
const { summary, drill, display } = require('../assets/js/landing.js');
const now = Date.parse('2026-12-10T12:00:00Z');
const envelope = data => ({schema:'backbar.monitor.api/1',served_at:'2026-12-10T12:00:00Z',snapshot:{freshness:{state:'fresh',generated_at:'2026-12-10T11:59:40Z',stale_after_seconds:90}},data:{schema:'backbar.monitor.run/1',kind:'live measurement',...data}});
const recordEnvelope = data => envelope({status:'collected', refused:0, ...data});
const metric = (value,unit) => ({status:'measured',value,unit});
test('uses app count, not container count; preserves MiB and ms',()=>{
 assert.deepEqual(summary(envelope({apps_running:metric(2,'apps'),containers_running:metric(6,'containers'),memory_available_mib:metric(2048,'MiB'),latency_p95_ms:metric(75,'ms')}),now),{apps:'2',memory:'2048 MiB',latency:'75 ms'});
});
test('missing, malformed and wrong units never become values',()=>{
 assert.deepEqual(summary(envelope({apps_running:metric(1.5,'apps'),memory_available_mib:metric(-1,'MiB'),latency_p95_ms:metric(1,'s')}),now),{apps:'Not yet measured',memory:'Not yet measured',latency:'Not yet measured'});
 assert.equal(summary(envelope({apps_running:metric(0,'apps')}),now).apps,'0');
});
test('stale, future and wrong-schema snapshots are refused',()=>{
 for (const change of [a=>a.snapshot.freshness.state='stale',a=>a.served_at='2026-12-11T12:00:00Z',a=>a.schema='other']) {
  const a=envelope({});change(a);assert.equal(summary(a,now),null);
 }
 assert.equal(summary(envelope({}),now+100000),null);
});
test('last drill is the latest dated recovery attempt, including a failure',()=>{
 const records=[{schema:'backbar.evidence/1',topic:'drill',category:'recovery',outcome:'pass',observed_at:'2026-12-07T12:00:00Z'},{schema:'backbar.evidence/1',topic:'drill',category:'recovery',outcome:'fail',observed_at:'2026-12-09T12:00:00Z'}];
 assert.equal(drill(recordEnvelope({records}),now),'1 day');
 assert.equal(drill(recordEnvelope({records:[]}),now),'Not yet measured');
 records[1].observed_at='2027-01-01';assert.equal(drill(recordEnvelope({records}),now),'3 days');
});

test('malformed summaries fall back while genuine missing measurements remain explicit',()=>{
 for (const data of [null, [], 'measured', 2, {}, {schema:'other',kind:'live measurement'}, {schema:'backbar.monitor.run/1',kind:'other'}]) {
  const answer=envelope({});answer.data=data;
  assert.equal(summary(answer,now),null);
  assert.equal(display(answer,null,now),null);
 }
 assert.deepEqual(summary(envelope({}),now),{apps:'Not yet measured',memory:'Not yet measured',latency:'Not yet measured'});
});
test('split snapshots expire at the earlier displayed evidence deadline',()=>{
 const record={schema:'backbar.evidence/1',topic:'drill',category:'recovery',outcome:'pass',observed_at:'2026-12-09T12:00:00Z'};
 for (const [summaryAge,recordsAge] of [[10,80],[80,10]]) {
  const s=envelope({apps_running:metric(2,'apps')}),r=recordEnvelope({records:[record]});
  s.snapshot.freshness.generated_at=new Date(now-summaryAge*1000).toISOString();
  r.snapshot.freshness.generated_at=new Date(now-recordsAge*1000).toISOString();
  const state=display(s,r,now);
  assert.equal(state.values.drill,'1 day');
  assert.equal(state.expiresAt,now+10000);
 }
});
test('missing or stale drill evidence cannot shorten a valid summary or become a value',()=>{
 const s=envelope({});
 for (const [r, expected] of [[null,'Unavailable'], [recordEnvelope({records:[]}), 'Not yet measured']]) {
  assert.equal(display(s,r,now).values.drill,expected);
  assert.equal(display(s,r,now).expiresAt,now+70000);
 }
 const r=recordEnvelope({records:[{schema:'backbar.evidence/1',topic:'drill',category:'recovery',outcome:'pass',observed_at:'2026-12-09T12:00:00Z'}]});
 r.snapshot.freshness.generated_at=new Date(now-100000).toISOString();
 assert.equal(display(s,r,now).values.drill,'Unavailable');
 assert.equal(display(s,r,now).expiresAt,now+70000);
});
async function render(s,r) {
 const vm=require('node:vm'),fs=require('node:fs');
 const fields={};for(const name of ['latency','memory','apps','drill'])fields[name]={textContent:'',toggleAttribute(){}};
 const panel={hidden:true,querySelector:selector=>fields[selector.match(/"([a-z]+)"/)[1]]},fallback={hidden:false,matches:()=>false,addEventListener(){}};
 let clock=now,next=0,fail=false;const timers=new Map(),events={};
 const document={hidden:false,getElementById:id=>id==='live-panel'?panel:fallback,addEventListener:(name,fn)=>events[name]=fn};
 class Clock extends Date {static now(){return clock;}}
 vm.runInNewContext(fs.readFileSync(require.resolve('../assets/js/landing.js'),'utf8'),{
  document,Date:Clock,AbortController,
  setTimeout:(fn,ms)=>{timers.set(++next,{fn,ms});return next;},clearTimeout:id=>timers.delete(id),
  setInterval:()=>0,clearInterval(){},
  fetch:async url=>{if(fail)throw new Error('unavailable');return {ok:true,json:async()=>url.endsWith('/summary')?s:r};}
 });
 await new Promise(resolve=>setImmediate(resolve));
 return {panel,fields,fallback,timers,events,document,advance:ms=>{clock+=ms;},failReads:()=>{fail=true;}};
}

test('an empty drill list expires independently while the summary remains fresh',async()=>{
 const s=envelope({apps_running:metric(2,'apps')}),r=recordEnvelope({records:[]});
 r.snapshot.freshness.generated_at=new Date(now-80000).toISOString();
 for (const background of [false,true]) {
  const {panel,fields,timers,events,document,advance}=await render(s,r);
  assert.equal(fields.drill.textContent,'Not yet measured');
  const [expiry]=timers.values();
  assert.equal(expiry.ms,10000);
  advance(10001);
  if(background){
   document.hidden=true;events.visibilitychange();
   document.hidden=false;events.visibilitychange();
  }else expiry.fn();
  assert.equal(fields.drill.textContent,'Unavailable');
  assert.equal(panel.hidden,false);
  assert.equal(fields.apps.textContent,'2');
  const remaining=[...timers.values()].filter(timer=>timer.ms>10000);
  assert.equal(remaining.length,1);
  assert.equal(remaining[0].ms,59999);
 }
});

test('browser adapter hides split-snapshot evidence at its deadline before a failed refresh',async()=>{
 const s=envelope({apps_running:metric(2,'apps')}),r=recordEnvelope({records:[{schema:'backbar.evidence/1',topic:'drill',category:'recovery',outcome:'pass',observed_at:'2026-12-09T12:00:00Z'}]});
 s.snapshot.freshness.generated_at=new Date(now-10000).toISOString();
 r.snapshot.freshness.generated_at=new Date(now-80000).toISOString();
 const {panel,fields,fallback,timers,events,document,advance,failReads}=await render(s,r);
 assert.equal(panel.hidden,false);assert.equal(fields.drill.textContent,'1 day');
 const expiry=[...timers.values()];assert.equal(expiry.length,1);assert.equal(expiry[0].ms,10000);
 // Simulate a throttled background timer: returning to the tab must hide the
 // expired evidence synchronously, before its next network request completes.
 document.hidden=true;events.visibilitychange();advance(11000);failReads();
 document.hidden=false;events.visibilitychange();
 assert.equal(panel.hidden,true);assert.equal(fallback.hidden,false);
 expiry[0].fn();assert.equal(panel.hidden,true);
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(panel.hidden,true);assert.equal(fallback.hidden,false);
});

test('a drill without a category counts as a recovery attempt in either order', () => {
  const prior = {schema:'backbar.evidence/1', topic:'drill', category:'recovery',
    outcome:'pass', observed_at:'2026-12-07T12:00:00Z'};
  for (const outcome of ['pass', 'fail']) {
    const latest = {schema:'backbar.evidence/1', topic:'drill', outcome,
      observed_at:'2026-12-09T12:00:00Z'};
    for (const records of [[latest], [latest, prior], [prior, latest]]) {
      assert.equal(drill(recordEnvelope({records}), now), '1 day');
    }
    for (const invalid of [{category:'other'}, {category:null}, {category:''},
      {topic:'benchmark'}, {outcome:'unknown'}, {observed_at:'2027-01-01'},
      {observed_at:'unknown'}, {schema:'unknown'}]) {
      assert.equal(drill(recordEnvelope({records:[prior, {...latest, ...invalid}]}), now), '3 days');
    }
  }
});

test('an incomplete records index hides only the drill age', () => {
  const records = [{schema:'backbar.evidence/1', topic:'drill', outcome:'pass', observed_at:'2026-12-07T12:00:00Z'}];
  const s = envelope({apps_running:metric(2,'apps')});
  const complete = recordEnvelope({records});
  assert.equal(display(s, complete, now).values.drill, '3 days');
  for (const fields of [{refused:1}, {refused:-1}, {refused:'0'}, {refused:null},
      {refused:undefined}, {status:undefined}, {status:'unavailable'}, {status:'not recorded'}]) {
    const r = recordEnvelope({records, ...fields});
    r.snapshot.freshness.generated_at = new Date(now - 80000).toISOString();
    const state = display(s, r, now);
    assert.deepEqual(state.values, {...summary(s, now), drill:'Unavailable'});
    assert.equal(state.expiresAt, now + 70000);
  }
});
