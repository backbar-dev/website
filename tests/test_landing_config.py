"""Regression checks for apex routing and the bounded project-script allowance."""
import importlib.util
from pathlib import Path
import unittest
import yaml

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('block_site', ROOT / 'scripts/site.py')
site = importlib.util.module_from_spec(spec)
spec.loader.exec_module(site)

class LandingConfig(unittest.TestCase):
    def setUp(self):
        self.config = yaml.safe_load((ROOT / 'site.yaml').read_text())

    def test_apex_uses_domain_in_urls_routes_and_local_link_checks(self):
        self.assertEqual(site.check_site(self.config), [])
        self.assertEqual(site.site_url(self.config), 'https://backbar.run/')
        self.assertIn('\n{$DOMAIN} {\n', site.caddy_block(self.config))
        self.assertEqual(site.resolve(self.config, 'index.html', 'https://backbar.run/social.png'), '/social.png')
        self.assertIsNone(site.resolve(self.config, 'index.html', 'https://other.invalid/social.png'))

    def test_subdomain_retains_existing_behavior_and_invalid_hosts_fail(self):
        self.config['host'] = 'handbook'
        self.assertEqual(site.site_url(self.config), 'https://handbook.backbar.run/')
        self.assertIn('\nhandbook.{$DOMAIN} {\n', site.caddy_block(self.config))
        for host in ['@.elsewhere', 'two.labels', '*', 'https://elsewhere']:
            self.config['host'] = host
            self.assertTrue(any("'host'" in p for p in site.check_site(self.config)))

    def test_landing_script_requires_own_exact_fingerprinted_path(self):
        allowed = lambda path: any(pattern.fullmatch(path) for pattern in site.SCRIPT_FILES)
        self.assertTrue(allowed('/js/landing.min.' + 'a' * 64 + '.js'))
        for path in ['/js/landing.js', '//other.invalid/js/landing.min.' + 'a'*64 + '.js', '/js/landing.min.'+'a'*64+'.js?other']:
            self.assertFalse(allowed(path))
        self.assertTrue(all(isinstance(path, str) and path.startswith('/admin/') for path in site.ADMIN_SCRIPT_FILES))

if __name__ == '__main__':
    unittest.main()
