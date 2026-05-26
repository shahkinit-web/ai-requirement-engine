// playwrightProjectGenerator.js - Generate Playwright Project Skeleton
import {
  buildContextFromAnswers,
  markStageComplete
} from './qaWorkflowContext';

/**
 * Generate Playwright project skeleton from workflow context.
 * Creates scaffolding: folder structure, configs, page objects, fixtures, sample test.
 * @param {string} appUrl - Application URL
 * @param {Object} answers - QA automation form answers
 * @param {Object} qaContext - Context from prior workflow stages
 * @param {Function} onContextBuilt - Callback with built context
 * @returns {string} Formatted project skeleton documentation
 */
export function generatePlaywrightProjectText(appUrl, answers, qaContext = null, onContextBuilt = null) {
  // Build or extend context
  let context = qaContext || buildContextFromAnswers(answers);
  context = markStageComplete(context, 'playwrightproject');

  if (onContextBuilt) {
    onContextBuilt(context);
  }

  const sections = [];

  sections.push('PLAYWRIGHT PROJECT SKELETON');
  sections.push('='.repeat(60));
  sections.push('');
  sections.push(`Application: ${appUrl}`);
  sections.push(`Framework: Playwright`);
  sections.push(`Language: JavaScript (Node.js)`);
  sections.push('');

  // Folder Structure
  sections.push('RECOMMENDED FOLDER STRUCTURE');
  sections.push('-'.repeat(60));
  sections.push('');
  sections.push('my-playwright-tests/');
  sections.push('├── playwright.config.js           # Playwright configuration');
  sections.push('├── package.json                   # Dependencies and scripts');
  sections.push('├── .env.example                   # Environment template');
  sections.push('├── .gitignore                     # Git ignore rules');
  sections.push('│');
  sections.push('├── config/');
  sections.push('│   └── environments.config.js     # Environment URLs and settings');
  sections.push('│');
  sections.push('├── pages/                         # Page Object Models');
  sections.push('│   ├── BasePage.js                # Base class for all pages');
  if (context.authenticationRequired) {
    sections.push('│   ├── LoginPage.js               # Login page object');
  }
  sections.push('│   └── [FeaturePage].js           # Feature-specific pages');
  sections.push('│');
  sections.push('├── fixtures/                      # Test data and setup');
  sections.push('│   ├── test-data.js               # Reusable test data');
  sections.push('│   └── auth.js                    # Authentication fixtures');
  sections.push('│');
  sections.push('├── tests/');
  if (context.testScope.smoke) {
    sections.push('│   ├── smoke/                     # Quick validation tests');
    sections.push('│   │   ├── app-load.spec.js      # Application loads correctly');
    if (context.authenticationRequired) {
      sections.push('│   │   └── login.spec.js         # Login flow validation');
    }
  }
  if (context.testScope.functional) {
    sections.push('│   ├── functional/                # Feature coverage tests');
    sections.push('│   │   └── example.spec.js       # Example functional test');
  }
  if (context.testScope.apiTesting) {
    sections.push('│   └── api/                       # API tests');
    sections.push('│       └── endpoints.spec.js     # Sample API test');
  }
  sections.push('│');
  sections.push('├── utils/');
  sections.push('│   ├── logger.js                  # Test logging utility');
  sections.push('│   └── helpers.js                 # Common helper functions');
  sections.push('│');
  sections.push('└── reports/                       # Generated test reports (gitignored)');
  sections.push('');

  // Package.json
  sections.push('FILE CONTENTS & EXPLANATIONS');
  sections.push('-'.repeat(60));
  sections.push('');
  sections.push('1. package.json');
  sections.push('');
  sections.push(getPackageJsonContent(context));
  sections.push('');

  // playwright.config.js
  sections.push('2. playwright.config.js');
  sections.push('');
  sections.push(getPlaywrightConfigContent(context));
  sections.push('');

  // environments.config.js
  sections.push('3. config/environments.config.js');
  sections.push('');
  sections.push(getEnvironmentsConfigContent(context));
  sections.push('');

  // BasePage.js
  sections.push('4. pages/BasePage.js');
  sections.push('');
  sections.push(getBasePageContent());
  sections.push('');

  // Sample Page Object
  if (context.authenticationRequired) {
    sections.push('5. pages/LoginPage.js');
    sections.push('');
    sections.push(getLoginPageContent());
    sections.push('');
  }

  // test-data.js
  sections.push(`${context.authenticationRequired ? '6' : '5'}. fixtures/test-data.js`);
  sections.push('');
  sections.push(getTestDataContent(context));
  sections.push('');

  // Sample smoke test
  sections.push(`${context.authenticationRequired ? '7' : '6'}. tests/smoke/app-load.spec.js`);
  sections.push('');
  sections.push(getSmokeTestContent(context));
  sections.push('');

  if (context.authenticationRequired) {
    sections.push('8. tests/smoke/login.spec.js');
    sections.push('');
    sections.push(getLoginSmokeTestContent());
    sections.push('');
  }

  // .env.example
  const startNum = context.authenticationRequired ? 9 : 7;
  sections.push(`${startNum}. .env.example`);
  sections.push('');
  sections.push(getEnvExampleContent(context));
  sections.push('');

  // Architecture Explanation
  sections.push('WHY THIS STRUCTURE');
  sections.push('-'.repeat(60));
  sections.push('');
  sections.push('Page Objects (pages/):');
  sections.push('  - Encapsulate selectors and actions for each page');
  sections.push('  - Changes to UI selectors only affect one place');
  sections.push('  - Tests become readable: page.login(user) vs raw commands');
  sections.push('');
  sections.push('Fixtures (fixtures/):');
  sections.push('  - Centralized test data (users, test accounts, etc.)');
  sections.push('  - Reuse across multiple tests without duplication');
  sections.push('  - Easy to update test data in one place');
  sections.push('');
  sections.push('Config (config/):');
  sections.push('  - Environment-specific settings (URLs, timeouts)');
  sections.push('  - Separates test logic from environment details');
  sections.push('  - Support for staging, production, local environments');
  sections.push('');
  sections.push('Test Organization (tests/):');
  sections.push('  - Smoke: Fast, critical path validation');
  if (context.testScope.functional) {
    sections.push('  - Functional: Detailed feature coverage');
  }
  if (context.testScope.apiTesting) {
    sections.push('  - API: Service layer tests');
  }
  sections.push('  - Organize by test type, not by application area');
  sections.push('');

  // Setup Instructions
  sections.push('SETUP INSTRUCTIONS');
  sections.push('-'.repeat(60));
  sections.push('');
  sections.push('1. Create project:');
  sections.push('   mkdir my-playwright-tests');
  sections.push('   cd my-playwright-tests');
  sections.push('');
  sections.push('2. Initialize npm:');
  sections.push('   npm init -y');
  sections.push('');
  sections.push('3. Install dependencies:');
  sections.push('   npm install --save-dev @playwright/test dotenv');
  sections.push('');
  sections.push('4. Create folder structure:');
  sections.push('   mkdir config pages fixtures tests/smoke utils');
  if (context.testScope.functional) {
    sections.push('   mkdir tests/functional');
  }
  if (context.testScope.apiTesting) {
    sections.push('   mkdir tests/api');
  }
  sections.push('');
  sections.push('5. Copy configuration files (see above)');
  sections.push('');
  sections.push('6. Set up environment:');
  sections.push('   cp .env.example .env');
  sections.push('   # Edit .env with actual values');
  sections.push('');
  sections.push('7. Run sample tests:');
  sections.push('   npx playwright test tests/smoke/app-load.spec.js');
  sections.push('');

  // Next Steps
  sections.push('NEXT IMPLEMENTATION STEPS');
  sections.push('-'.repeat(60));
  sections.push('');
  sections.push('Phase 1: Foundation (Week 1)');
  sections.push('  ✓ Project structure created');
  sections.push('  ✓ Configuration in place');
  sections.push('  □ Write first 2-3 smoke tests');
  sections.push('  □ Create page objects for main flows');
  sections.push('  □ Verify tests run locally');
  sections.push('');
  sections.push('Phase 2: Expand Coverage (Week 2-3)');
  if (context.testScope.functional) {
    sections.push('  □ Add functional test cases');
  }
  if (context.testScope.apiTesting) {
    sections.push('  □ Build API test suite');
  }
  sections.push('  □ Create test data fixtures');
  sections.push('  □ Document page object APIs');
  sections.push('');
  sections.push('Phase 3: Integration (Week 4+)');
  if (context.cicdRequired) {
    sections.push('  □ Integrate with CI/CD pipeline');
  }
  sections.push('  □ Add reporting configuration');
  sections.push('  □ Set up parallel execution');
  if (context.browsers.length > 1) {
    sections.push('  □ Configure cross-browser testing');
  }
  sections.push('');

  // Important Notes
  sections.push('IMPORTANT NOTES');
  sections.push('-'.repeat(60));
  sections.push('');
  sections.push('• Keep page objects focused: one feature = one file');
  sections.push('• Use explicit waits, not sleep(): await page.waitForSelector()');
  sections.push('• Store test credentials in .env, never in code');
  sections.push('• Run tests in headed mode first: --headed flag');
  sections.push('• Screenshot on failure: use Playwright built-in feature');
  sections.push('• Version control: commit code, ignore node_modules and reports');
  sections.push('');

  return sections.join('\n');
}

/**
 * Generate package.json content.
 */
function getPackageJsonContent(context) {
  return `{
  "name": "playwright-tests",
  "version": "1.0.0",
  "description": "Playwright E2E tests for ${context.appUrl || 'application'}",
  "main": "index.js",
  "scripts": {
    "test": "playwright test",
    "test:smoke": "playwright test tests/smoke",
    "test:functional": "playwright test tests/functional",
    "test:debug": "playwright test --debug",
    "test:headed": "playwright test --headed",
    "test:ui": "playwright test --ui"
  },
  "keywords": ["playwright", "e2e", "testing"],
  "author": "",
  "license": "MIT",
  "devDependencies": {
    "@playwright/test": "^latest"
  },
  "dependencies": {
    "dotenv": "^latest"
  }
}`;
}

/**
 * Generate playwright.config.js content.
 */
function getPlaywrightConfigContent(context) {
  const browserConfig = context.browsers.map(b => `'${b.toLowerCase()}'`).join(', ');

  return `import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  use: {
    baseURL: process.env.BASE_URL || '${context.environment || 'http://localhost:3000'}',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    ${context.browsers.includes('Chrome') ? `{
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },` : ''}
    ${context.browsers.includes('Firefox') ? `{
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },` : ''}
    ${context.browsers.includes('Safari') ? `{
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },` : ''}
    ${context.testScope.mobileTesting ? `{
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },` : ''}
  ],

  webServer: {
    command: 'npm run dev',
    url: '${context.environment || 'http://localhost:3000'}',
    reuseExistingServer: !process.env.CI,
  },

  timeout: 30000,
  expect: {
    timeout: 5000,
  },
});`;
}

/**
 * Generate environments.config.js content.
 */
function getEnvironmentsConfigContent(context) {
  return `// Environment configuration
// Import and use based on process.env.ENVIRONMENT

const environments = {
  local: {
    baseURL: 'http://localhost:3000',
    apiURL: 'http://localhost:3000/api',
    timeout: 10000,
    slowMo: 500,
  },
  staging: {
    baseURL: 'https://staging.example.com',
    apiURL: 'https://staging.example.com/api',
    timeout: 10000,
    slowMo: 0,
  },
  production: {
    baseURL: 'https://example.com',
    apiURL: 'https://example.com/api',
    timeout: 15000,
    slowMo: 0,
  },
};

export function getEnvironmentConfig(env = 'local') {
  return environments[env] || environments.local;
}`;
}

/**
 * Generate BasePage.js content.
 */
function getBasePageContent() {
  return `// Base page class for all page objects
// Provides common utilities and waits

export class BasePage {
  constructor(page) {
    this.page = page;
  }

  // Navigation
  async goto(path = '') {
    await this.page.goto(path);
  }

  async navigateTo(url) {
    await this.page.goto(url);
  }

  // Waits and assertions
  async waitForElement(selector, timeout = 5000) {
    await this.page.waitForSelector(selector, { timeout });
  }

  async waitForNavigation() {
    await this.page.waitForNavigation();
  }

  // Element interactions
  async fill(selector, text) {
    await this.page.fill(selector, text);
  }

  async click(selector) {
    await this.page.click(selector);
  }

  async getText(selector) {
    return await this.page.textContent(selector);
  }

  async getValue(selector) {
    return await this.page.inputValue(selector);
  }

  // Screenshots and debugging
  async screenshot(name) {
    await this.page.screenshot({ path: \`./screenshots/\${name}.png\` });
  }

  async pause() {
    await this.page.pause();
  }

  // Visibility checks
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
}`;
}

/**
 * Generate LoginPage.js content (if auth required).
 */
function getLoginPageContent() {
  return `// Login page object
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Selectors
  get emailField() {
    return 'input[type="email"]';
  }

  get passwordField() {
    return 'input[type="password"]';
  }

  get submitButton() {
    return 'button[type="submit"]';
  }

  get errorMessage() {
    return '.error-message';
  }

  // Actions
  async login(email, password) {
    await this.fill(this.emailField, email);
    await this.fill(this.passwordField, password);
    await this.click(this.submitButton);
    await this.page.waitForNavigation();
  }

  async enterEmail(email) {
    await this.fill(this.emailField, email);
  }

  async enterPassword(password) {
    await this.fill(this.passwordField, password);
  }

  async clickSubmit() {
    await this.click(this.submitButton);
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  async isErrorVisible() {
    return await this.isVisible(this.errorMessage);
  }
}`;
}

/**
 * Generate test-data.js content.
 */
function getTestDataContent(context) {
  let content = `// Reusable test data
// Import and use across multiple tests

export const testUsers = {`;

  if (context.authenticationRequired) {
    content += `
  valid: {
    email: 'test@example.com',
    password: 'TestPassword123!',
  },
  invalid: {
    email: 'wrong@example.com',
    password: 'WrongPassword123!',
  },
  incomplete: {
    email: 'incomplete@example.com',
    password: '',
  },`;
  }

  content += `
};

export const testData = {
  applicationURL: process.env.BASE_URL || 'http://localhost:3000',
  timeout: 5000,
  retryAttempts: 2,
};

export function getTestUser(type = 'valid') {
  return testUsers[type];
}`;

  return content;
}

/**
 * Generate sample smoke test.
 */
function getSmokeTestContent(context) {
  return `// Smoke test: Application loads without errors
import { test, expect } from '@playwright/test';
import { getEnvironmentConfig } from '../../config/environments.config';

test.describe('Smoke Tests', () => {
  test('Application loads successfully', async ({ page }) => {
    const env = getEnvironmentConfig(process.env.ENVIRONMENT || 'local');

    // Navigate to application
    await page.goto(env.baseURL);

    // Verify page loads
    await expect(page).toHaveTitle(/.*/, { timeout: 5000 });

    // Verify no critical errors
    const errors = await page.evaluate(() => window.errors || []);
    expect(errors.length).toBe(0);
  });

  test('Page responds within acceptable time', async ({ page }) => {
    const env = getEnvironmentConfig(process.env.ENVIRONMENT || 'local');
    const startTime = Date.now();

    await page.goto(env.baseURL);
    const loadTime = Date.now() - startTime;

    // Verify load time
    expect(loadTime).toBeLessThan(5000);
  });
});`;
}

/**
 * Generate login smoke test (if auth required).
 */
function getLoginSmokeTestContent() {
  return `// Smoke test: Login functionality
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { testUsers } from '../../fixtures/test-data';
import { getEnvironmentConfig } from '../../config/environments.config';

test.describe('Login Smoke Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    const env = getEnvironmentConfig(process.env.ENVIRONMENT || 'local');
    loginPage = new LoginPage(page);
    await loginPage.goto(env.baseURL);
  });

  test('Valid login redirects to dashboard', async ({ page }) => {
    const user = testUsers.valid;

    await loginPage.login(user.email, user.password);

    // Verify redirect
    expect(page.url()).toContain('/dashboard');
  });

  test('Invalid credentials show error', async () => {
    const user = testUsers.invalid;

    await loginPage.enterEmail(user.email);
    await loginPage.enterPassword(user.password);
    await loginPage.clickSubmit();

    // Verify error message
    const isErrorVisible = await loginPage.isErrorVisible();
    expect(isErrorVisible).toBe(true);
  });
});`;
}

/**
 * Generate .env.example content.
 */
function getEnvExampleContent(context) {
  let content = `# Environment Configuration
# Copy to .env and fill in actual values

# Application URL
BASE_URL=http://localhost:3000
ENVIRONMENT=local`;

  if (context.authenticationRequired) {
    content += `

# Test Credentials
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=your_secure_password_here`;
  }

  if (context.testScope.apiTesting) {
    content += `

# API Configuration
API_BASE_URL=http://localhost:3000/api
API_TIMEOUT=5000`;
  }

  if (context.cicdRequired) {
    content += `

# CI/CD Configuration
CI=false
HEADLESS=true
WORKERS=4`;
  }

  content += `

# Debugging
DEBUG=false
SLOWMO=0`;

  return content;
}

/**
 * Download project skeleton as text file.
 */
export function downloadPlaywrightProject(text) {
  const element = document.createElement('a');
  const file = new Blob([text], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = 'playwright-project-skeleton.txt';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}
