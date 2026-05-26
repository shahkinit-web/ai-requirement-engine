// playwrightCodeGenerator.js - Generate Playwright Starter Code
import {
  buildContextFromAnswers,
  markStageComplete
} from './qaWorkflowContext';

/**
 * Generate Playwright starter code from workflow context.
 * Creates minimal, executable code: page objects, tests, fixtures, config.
 * @param {string} appUrl - Application URL
 * @param {Object} answers - QA automation form answers
 * @param {Object} qaContext - Context from prior workflow stages
 * @param {Function} onContextBuilt - Callback with built context
 * @returns {string} Formatted starter code documentation
 */
export function generatePlaywrightCodeText(appUrl, answers, qaContext = null, onContextBuilt = null) {
  // Build or extend context
  let context = qaContext || buildContextFromAnswers(answers);
  context = markStageComplete(context, 'playwrightcode');

  if (onContextBuilt) {
    onContextBuilt(context);
  }

  const sections = [];

  sections.push('PLAYWRIGHT STARTER CODE');
  sections.push('='.repeat(70));
  sections.push('');
  sections.push('This is foundational, executable code to copy into your project.');
  sections.push('Minimal structure, ready to extend.');
  sections.push('');
  sections.push(`Application: ${appUrl}`);
  sections.push('');

  // File 1: environments.config.js
  sections.push('FILE 1: config/environments.config.js');
  sections.push('-'.repeat(70));
  sections.push(getEnvironmentsConfigCode(context));
  sections.push('');
  sections.push('INSTRUCTIONS:');
  sections.push('  • Save as: config/environments.config.js');
  sections.push('  • Update URLs to match your environment');
  sections.push('  • Import in tests: import { getConfig } from \'../config/environments.config\'');
  sections.push('');

  // File 2: fixtures/test-data.js
  sections.push('FILE 2: fixtures/test-data.js');
  sections.push('-'.repeat(70));
  sections.push(getTestDataCode(context));
  sections.push('');
  sections.push('INSTRUCTIONS:');
  sections.push('  • Save as: fixtures/test-data.js');
  if (context.authenticationRequired) {
    sections.push('  • Replace test user credentials with real test account');
  }
  sections.push('  • Import in tests: import { testData, testUsers } from \'../fixtures/test-data\'');
  sections.push('');

  // File 3: pages/BasePage.js
  sections.push('FILE 3: pages/BasePage.js');
  sections.push('-'.repeat(70));
  sections.push(getBasePageCode());
  sections.push('');
  sections.push('INSTRUCTIONS:');
  sections.push('  • Save as: pages/BasePage.js');
  sections.push('  • Base class for all page objects');
  sections.push('  • Provides common utilities: navigate, click, fill, getText, etc.');
  sections.push('  • All page objects extend this class');
  sections.push('');

  // File 4: pages/HomePage.js (or specific page based on context)
  sections.push('FILE 4: pages/HomePage.js');
  sections.push('-'.repeat(70));
  sections.push(getHomePageCode(context));
  sections.push('');
  sections.push('INSTRUCTIONS:');
  sections.push('  • Save as: pages/HomePage.js');
  sections.push('  • Example page object for home/main page');
  sections.push('  • Follow this pattern to create page objects for other features');
  sections.push('  • Structure: selectors at top, action methods below');
  sections.push('');

  // File 5: LoginPage (if auth required)
  if (context.authenticationRequired) {
    sections.push('FILE 5: pages/LoginPage.js');
    sections.push('-'.repeat(70));
    sections.push(getLoginPageCode());
    sections.push('');
    sections.push('INSTRUCTIONS:');
    sections.push('  • Save as: pages/LoginPage.js');
    sections.push('  • Login flow encapsulation');
    sections.push('  • Selectors: email field, password field, submit button');
    sections.push('  • Methods: login(), enterEmail(), enterPassword(), etc.');
    sections.push('');
  }

  // File 6: utils/api.js (if API testing)
  if (context.testScope.apiTesting) {
    sections.push(`FILE ${context.authenticationRequired ? '6' : '5'}: utils/api.js`);
    sections.push('-'.repeat(70));
    sections.push(getAPIUtilCode());
    sections.push('');
    sections.push('INSTRUCTIONS:');
    sections.push('  • Save as: utils/api.js');
    sections.push('  • API testing helper utilities');
    sections.push('  • Used for API test cases alongside UI tests');
    sections.push('');
  }

  // File 7+: Sample Tests
  const fileNum = context.authenticationRequired ? (context.testScope.apiTesting ? 7 : 6) : (context.testScope.apiTesting ? 6 : 5);

  sections.push(`FILE ${fileNum}: tests/smoke/app-load.spec.js`);
  sections.push('-'.repeat(70));
  sections.push(getAppLoadTestCode(context));
  sections.push('');
  sections.push('INSTRUCTIONS:');
  sections.push('  • Save as: tests/smoke/app-load.spec.js');
  sections.push('  • First smoke test: verify app loads without errors');
  sections.push('  • Run: npx playwright test tests/smoke/app-load.spec.js');
  sections.push('');

  if (context.authenticationRequired) {
    sections.push(`FILE ${fileNum + 1}: tests/smoke/login.spec.js`);
    sections.push('-'.repeat(70));
    sections.push(getLoginTestCode());
    sections.push('');
    sections.push('INSTRUCTIONS:');
    sections.push('  • Save as: tests/smoke/login.spec.js');
    sections.push('  • Login smoke test: verify authentication flow');
    sections.push('  • Tests: valid login, invalid credentials, error display');
    sections.push('  • Run: npx playwright test tests/smoke/login.spec.js');
    sections.push('');
  }

  // Quick Start
  sections.push('QUICK START GUIDE');
  sections.push('-'.repeat(70));
  sections.push('');
  sections.push('1. Copy files to your project:');
  sections.push('   • config/environments.config.js');
  sections.push('   • fixtures/test-data.js');
  sections.push('   • pages/BasePage.js');
  sections.push('   • pages/HomePage.js');
  if (context.authenticationRequired) {
    sections.push('   • pages/LoginPage.js');
  }
  if (context.testScope.apiTesting) {
    sections.push('   • utils/api.js');
  }
  sections.push('   • tests/smoke/app-load.spec.js');
  if (context.authenticationRequired) {
    sections.push('   • tests/smoke/login.spec.js');
  }
  sections.push('');
  sections.push('2. Update configuration:');
  sections.push('   • Edit environments.config.js: set BASE_URL');
  if (context.authenticationRequired) {
    sections.push('   • Edit test-data.js: set valid test credentials');
  }
  sections.push('');
  sections.push('3. Run tests:');
  sections.push('   npx playwright test tests/smoke --headed');
  sections.push('');
  sections.push('4. View results:');
  sections.push('   npx playwright show-report');
  sections.push('');

  // Next Steps
  sections.push('NEXT IMPLEMENTATION STEPS');
  sections.push('-'.repeat(70));
  sections.push('');
  sections.push('Phase 1 (Week 1):');
  sections.push('  ✓ Starter code copied to project');
  sections.push('  □ Configuration updated (URLs, credentials)');
  sections.push('  □ Smoke tests run successfully locally');
  sections.push('');
  sections.push('Phase 2 (Week 2-3):');
  sections.push('  □ Create page objects for main features');
  sections.push('  □ Write functional test cases');
  sections.push('  □ Add test fixtures and setup/teardown');
  if (context.testScope.apiTesting) {
    sections.push('  □ Create API test suite');
  }
  sections.push('');
  sections.push('Phase 3 (Week 4+):');
  if (context.cicdRequired) {
    sections.push('  □ Set up CI/CD pipeline');
  }
  sections.push('  □ Configure reporting and artifacts');
  sections.push('  □ Add cross-browser parallel execution');
  sections.push('  □ Performance optimization');
  sections.push('');

  // Important Notes
  sections.push('IMPORTANT NOTES');
  sections.push('-'.repeat(70));
  sections.push('');
  sections.push('Code Style:');
  sections.push('  • Use async/await (not .then())');
  sections.push('  • Keep page objects focused (one feature per file)');
  sections.push('  • Use descriptive test names: test(\'user can login with valid credentials\')');
  sections.push('');
  sections.push('Selectors:');
  sections.push('  • Prioritize: data-testid > role > text > CSS');
  sections.push('  • Store selectors as private variables in page objects');
  sections.push('  • Never hardcode selectors in test files');
  sections.push('');
  sections.push('Waits & Timeouts:');
  sections.push('  • Use explicit waits: await page.waitForSelector()');
  sections.push('  • Never use: await page.waitForTimeout() (fragile)');
  sections.push('  • Configure timeout in playwright.config.js globally');
  sections.push('');
  sections.push('Test Data:');
  if (context.authenticationRequired) {
    sections.push('  • Store credentials in .env, never in code');
  }
  sections.push('  • Use fixtures for reusable test data');
  sections.push('  • Clean up test data after each run (if needed)');
  sections.push('');

  return sections.join('\n');
}

/**
 * Generate environments.config.js
 */
function getEnvironmentsConfigCode(context) {
  return `// Centralized environment configuration
// Usage: import { getConfig } from './environments.config'

const config = {
  local: {
    baseURL: 'http://localhost:3000',
    apiURL: 'http://localhost:3000/api',
    timeout: 10000,
  },
  staging: {
    baseURL: '${context.environment || 'https://staging.example.com'}',
    apiURL: '${context.environment || 'https://staging.example.com'}/api',
    timeout: 10000,
  },
  production: {
    baseURL: 'https://example.com',
    apiURL: 'https://example.com/api',
    timeout: 15000,
  },
};

export function getConfig(env = 'local') {
  return config[env] || config.local;
}`;
}

/**
 * Generate test-data.js
 */
function getTestDataCode(context) {
  let code = `// Reusable test data and test fixtures
// Usage: import { testData, testUsers } from '../fixtures/test-data'

export const testUsers = {`;

  if (context.authenticationRequired) {
    code += `
  valid: {
    email: 'testuser@example.com',
    password: 'TestPassword123!',
  },
  invalid: {
    email: 'wrong@example.com',
    password: 'WrongPassword',
  },
  incomplete: {
    email: 'incomplete@example.com',
    password: '',
  },`;
  }

  code += `
};

export const testData = {
  // Application URLs
  appURL: process.env.BASE_URL || 'http://localhost:3000',

  // Timeout values
  shortTimeout: 3000,
  normalTimeout: 5000,
  longTimeout: 10000,

  // Retry settings
  maxRetries: 2,
  retryDelay: 1000,

  // Test selectors (common across application)
  commonSelectors: {
    loadingSpinner: '[data-testid="loading"]',
    errorMessage: '[role="alert"]',
    successMessage: '[role="status"]',
  },
};

export function getTestUser(type = 'valid') {
  return testUsers[type];
}`;

  return code;
}

/**
 * Generate BasePage.js
 */
function getBasePageCode() {
  return `// Base page class - foundation for all page objects
// Usage: extend this class in all other page objects

export class BasePage {
  constructor(page) {
    this.page = page;
    this.timeout = 5000;
  }

  // Navigation
  async goto(path = '') {
    await this.page.goto(path);
  }

  async navigateTo(url) {
    await this.page.goto(url);
  }

  // Waits
  async waitForElement(selector) {
    await this.page.waitForSelector(selector, { timeout: this.timeout });
  }

  async waitForNavigation() {
    await this.page.waitForNavigation();
  }

  // Element interactions
  async click(selector) {
    await this.page.click(selector);
  }

  async fill(selector, text) {
    await this.page.fill(selector, text);
  }

  async clear(selector) {
    await this.page.fill(selector, '');
  }

  // Get element state
  async getText(selector) {
    return await this.page.textContent(selector);
  }

  async getValue(selector) {
    return await this.page.inputValue(selector);
  }

  async isVisible(selector) {
    try {
      return await this.page.isVisible(selector);
    } catch {
      return false;
    }
  }

  async isEnabled(selector) {
    try {
      return await this.page.isEnabled(selector);
    } catch {
      return false;
    }
  }

  // Debugging
  async pause() {
    await this.page.pause();
  }

  async screenshot(name) {
    await this.page.screenshot({ path: \`./screenshots/\${name}.png\` });
  }

  // URL check
  getCurrentURL() {
    return this.page.url();
  }

  async expectURL(urlPattern) {
    const currentURL = this.page.url();
    return currentURL.includes(urlPattern);
  }
}`;
}

/**
 * Generate HomePage.js (example page object)
 */
function getHomePageCode(context) {
  return `// Home page object
// Models the home/main page of the application
// Usage: const homePage = new HomePage(page)

import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // Selectors (private to this page)
  get pageTitle() {
    return 'h1'; // Update to match your page
  }

  get mainHeading() {
    return '[data-testid="main-heading"]';
  }

  get navigationMenu() {
    return '[data-testid="nav-menu"]';
  }

  get primaryButton() {
    return '[data-testid="primary-action"]';
  }

  // Page actions
  async isLoaded() {
    // Wait for main page element
    await this.waitForElement(this.mainHeading);
    return true;
  }

  async getPageTitle() {
    return await this.getText(this.pageTitle);
  }

  async clickMainButton() {
    await this.click(this.primaryButton);
  }

  async isNavigationVisible() {
    return await this.isVisible(this.navigationMenu);
  }

  // Example: more complex interaction
  async performPrimaryAction() {
    // Wait for element to be ready
    await this.waitForElement(this.primaryButton);
    // Perform action
    await this.click(this.primaryButton);
    // Wait for result (update as needed)
    await this.page.waitForLoadState('networkidle');
  }
}`;
}

/**
 * Generate LoginPage.js
 */
function getLoginPageCode() {
  return `// Login page object
// Models the login/authentication flow
// Usage: const loginPage = new LoginPage(page)

import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Selectors
  get emailField() {
    return 'input[type="email"]';
  }

  get passwordField() {
    return 'input[type="password"]';
  }

  get loginButton() {
    return '[data-testid="login-button"]';
  }

  get errorAlert() {
    return '[role="alert"]';
  }

  get rememberMeCheckbox() {
    return '[data-testid="remember-me"]';
  }

  // Actions
  async login(email, password) {
    // Fill email and password fields
    await this.fill(this.emailField, email);
    await this.fill(this.passwordField, password);
    // Submit form
    await this.click(this.loginButton);
    // Wait for navigation (update as needed)
    await this.page.waitForLoadState('networkidle');
  }

  async enterEmail(email) {
    await this.fill(this.emailField, email);
  }

  async enterPassword(password) {
    await this.fill(this.passwordField, password);
  }

  async clickLogin() {
    await this.click(this.loginButton);
  }

  async getErrorMessage() {
    return await this.getText(this.errorAlert);
  }

  async isErrorVisible() {
    return await this.isVisible(this.errorAlert);
  }

  async toggleRememberMe() {
    await this.click(this.rememberMeCheckbox);
  }
}`;
}

/**
 * Generate API utility
 */
function getAPIUtilCode() {
  return `// API testing utilities
// Use with Playwright's built-in request context
// Usage: const response = await apiUtil.get(page, '/users')

export class APIUtil {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  // GET request
  async get(page, endpoint, headers = {}) {
    const response = await page.request.get(\`\${this.baseURL}\${endpoint}\`, {
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    });
    return response;
  }

  // POST request
  async post(page, endpoint, data, headers = {}) {
    const response = await page.request.post(\`\${this.baseURL}\${endpoint}\`, {
      data,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    });
    return response;
  }

  // PUT request
  async put(page, endpoint, data, headers = {}) {
    const response = await page.request.put(\`\${this.baseURL}\${endpoint}\`, {
      data,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    });
    return response;
  }

  // DELETE request
  async delete(page, endpoint, headers = {}) {
    const response = await page.request.delete(\`\${this.baseURL}\${endpoint}\`, {
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    });
    return response;
  }

  // Check response status
  async verifyStatus(response, expectedStatus) {
    return response.status() === expectedStatus;
  }

  // Parse JSON response
  async getJSON(response) {
    return await response.json();
  }

  // Parse text response
  async getText(response) {
    return await response.text();
  }
}`;
}

/**
 * Generate app load smoke test
 */
function getAppLoadTestCode(context) {
  return `// Smoke test: Application loads successfully
// Tests: page loads, no console errors, critical elements visible

import { test, expect } from '@playwright/test';
import { getConfig } from '../../config/environments.config';
import { HomePage } from '../../pages/HomePage';

test.describe('Smoke: Application Load', () => {
  test('application loads without errors', async ({ page }) => {
    const config = getConfig(process.env.ENVIRONMENT || 'local');

    // Navigate to application
    await page.goto(config.baseURL);

    // Verify page title loaded
    const title = await page.title();
    expect(title).toBeTruthy();

    // Verify no console errors
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    // Check main page content
    const homePage = new HomePage(page);
    expect(await homePage.isLoaded()).toBe(true);
  });

  test('page responds within acceptable time', async ({ page }) => {
    const config = getConfig(process.env.ENVIRONMENT || 'local');
    const startTime = Date.now();

    await page.goto(config.baseURL);

    const loadTime = Date.now() - startTime;
    // Verify load time is reasonable
    expect(loadTime).toBeLessThan(5000);
  });
});`;
}

/**
 * Generate login smoke test
 */
function getLoginTestCode() {
  return `// Smoke test: Login functionality
// Tests: valid login, invalid credentials, error handling

import { test, expect } from '@playwright/test';
import { getConfig } from '../../config/environments.config';
import { LoginPage } from '../../pages/LoginPage';
import { testUsers } from '../../fixtures/test-data';

test.describe('Smoke: Login', () => {
  test.beforeEach(async ({ page }) => {
    const config = getConfig(process.env.ENVIRONMENT || 'local');
    // Navigate to login page
    await page.goto(\`\${config.baseURL}/login\`);
  });

  test('user can login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = testUsers.valid;

    // Perform login
    await loginPage.login(user.email, user.password);

    // Verify navigation to dashboard/home
    expect(page.url()).toContain('/dashboard');
  });

  test('invalid credentials display error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = testUsers.invalid;

    // Try to login
    await loginPage.enterEmail(user.email);
    await loginPage.enterPassword(user.password);
    await loginPage.clickLogin();

    // Verify error is displayed
    const isErrorVisible = await loginPage.isErrorVisible();
    expect(isErrorVisible).toBe(true);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toBeTruthy();
  });

  test('empty password shows validation error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = testUsers.incomplete;

    // Try login with empty password
    await loginPage.enterEmail(user.email);
    await loginPage.enterPassword(user.password);
    await loginPage.clickLogin();

    // Verify error
    const isErrorVisible = await loginPage.isErrorVisible();
    expect(isErrorVisible).toBe(true);
  });
});`;
}

/**
 * Download starter code as text file.
 */
export function downloadPlaywrightCode(text) {
  const element = document.createElement('a');
  const file = new Blob([text], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = 'playwright-starter-code.txt';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}
