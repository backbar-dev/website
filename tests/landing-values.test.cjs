const test = require('node:test');
const assert = require('node:assert/strict');
const { summary, display } = require('../assets/js/landing.js');
const now = Date.parse('2026-12-10T12:00:00Z');
const envelope = data => ({schema:'backbar.monitor.api/1',served_at:'2026-12-10T12:00:00Z',snapshot:{freshness:{state:'fresh',generated_at:'2026-12-10T11:59:40Z',stale_after_seconds:90}},data:{schema:'backbar.monitor.run/1',kind:'live measurement',...data}});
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
test('malformed summaries fall back while genuine missing measurements remain explicit',()=>{
 for (const data of [null, [], 'measured', 2, {}, {schema:'other',kind:'live measurement'}, {schema:'backbar.monitor.run/1',kind:'other'}]) {
  const answer=envelope({});answer.data=data;
  assert.equal(summary(answer,now),null);
  assert.equal(display(answer,now),null);
 }
 assert.deepEqual(summary(envelope({}),now),{apps:'Not yet measured',memory:'Not yet measured',latency:'Not yet measured'});
});
test('a refused snapshot cannot display a number inside its freshness window',()=>{
 const s=envelope({apps_running:metric(2,'apps')});
 assert.equal(display(s,now).values.apps,'2');
 assert.equal(display(s,now).expiresAt,now+70000);
 s.snapshot.problem='latest snapshot refused';
 assert.equal(display(s,now),null);
});
test('the landing page requests only the summary and hides it at expiry before a failed refresh',async()=>{
 const vm=require('node:vm'),fs=require('node:fs');
 const s=envelope({apps_running:metric(2,'apps')});
 s.snapshot.freshness.generated_at=new Date(now-80000).toISOString();
 const urls=[];
 const fields={};for(const name of ['latency','memory','apps'])fields[name]={textContent:'',toggleAttribute(){}};
 const panel={hidden:true,querySelector:selector=>fields[selector.match(/"([a-z]+)"/)[1]]},fallback={hidden:false};
 let clock=now,next=0,fail=false;const timers=new Map(),events={};
 const document={hidden:false,getElementById:id=>id==='live-panel'?panel:fallback,addEventListener:(name,fn)=>events[name]=fn};
 class Clock extends Date {static now(){return clock;}}
 vm.runInNewContext(fs.readFileSync(require.resolve('../assets/js/landing.js'),'utf8'),{
  document,Date:Clock,AbortController,
  setTimeout:(fn,ms)=>{timers.set(++next,{fn,ms});return next;},clearTimeout:id=>timers.delete(id),
  setInterval:()=>0,clearInterval(){},
  fetch:async url=>{urls.push(url);if(fail)throw new Error('unavailable');return {ok:true,json:async()=>s};}
 });
 await new Promise(resolve=>setImmediate(resolve));
 assert.deepEqual(urls,['https://monitor.backbar.run/api/monitor/v1/summary']);
 assert.equal(panel.hidden,false);assert.equal(fields.apps.textContent,'2');
 const expiry=[...timers.values()];assert.equal(expiry.length,1);assert.equal(expiry[0].ms,10000);
 // Simulate a throttled background timer: returning to the tab must hide the
 // expired evidence synchronously, before its next network request completes.
 document.hidden=true;events.visibilitychange();clock=now+11000;fail=true;
 document.hidden=false;events.visibilitychange();
 assert.equal(panel.hidden,true);assert.equal(fallback.hidden,false);
 expiry[0].fn();assert.equal(panel.hidden,true);
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(panel.hidden,true);assert.equal(fallback.hidden,false);
});
