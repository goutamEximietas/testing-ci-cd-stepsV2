"""
E2E tests for critical user flows using Playwright
"""
from playwright.sync_api import sync_playwright
import unittest

class CriticalFlowsE2ETests(unittest.TestCase):
    def test_login_flow(self):
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page()
            page.goto('http://localhost:8000/login')
            page.fill('input[name="username"]', 'testuser')
            page.fill('input[name="password"]', 'password')
            page.click('button[type="submit"]')
            self.assertIn('Dashboard', page.title())
            browser.close()

if __name__ == '__main__':
    unittest.main()
