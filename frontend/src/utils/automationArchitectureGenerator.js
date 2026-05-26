// automationArchitectureGenerator.js - Generate Automation Architecture Recommendations
import {
  buildContextFromAnswers,
  buildTestExecutionStrategy,
  markStageComplete
} from './qaWorkflowContext';

/**
 * Generate automation architecture recommendations from QA answers.
 * Builds on prior context to avoid repetition.
 * @param {string} appUrl - Application URL
 * @param {Object} answers - QA automation form answers
 * @param {Object} qaContext - Context from QA planning and test cases
 * @param {Function} onContextBuilt - Callback with built context
 * @returns {string} Formatted architecture recommendations document
 */
export function generateArchitectureText(appUrl, answers, qaContext = null, onContextBuilt = null) {
  // Build or extend context
  let context = qaContext || buildContextFromAnswers(answers);
  const executionStrategy = buildTestExecutionStrategy(context);
  context = markStageComplete(context, 'architecture');

  if (onContextBuilt) {
    onContextBuilt(context);
  }

  const sections = [];

  sections.push('AUTOMATION ARCHITECTURE RECOMMENDATION');
  sections.push('='.repeat(55));
  sections.push('');
  sections.push(`Application: ${appUrl}`);
  sections.push(`Framework Selection: ${context.framework || 'Not specified'}`);
  sections.push(`Test Scope: Smoke=${context.testScope.smoke}, Functional=${context.testScope.functional}, Negative=${context.testScope.negative}, EdgeCases=${context.testScope.edgeCases}`);
  sections.push(`Browser Coverage: ${context.browsers.join(', ')}`);
  sections.push('');

  // Recommended Stack
  sections.push('RECOMMENDED STACK');
  sections.push('-'.repeat(55));
  const stackRecs = getStackRecommendations(context);
  sections.push(`Framework: ${stackRecs.framework}`);
  sections.push(`Language: ${stackRecs.language}`);
  sections.push(`Test Runner: ${stackRecs.testRunner}`);
  sections.push(`Assertion Library: ${stackRecs.assertionLibrary}`);
  if (context.testScope.apiTesting) {
    sections.push(`API Testing: ${stackRecs.apiTesting}`);
  }
  sections.push(`Why: ${stackRecs.rationale}`);
  sections.push('');

  // Project Structure
  sections.push('RECOMMENDED PROJECT STRUCTURE');
  sections.push('-'.repeat(55));
  sections.push('');
  sections.push('project-root/');
  sections.push('├── tests/');
  sections.push('│   ├── ui/                 # UI/E2E tests');
  sections.push('│   │   ├── smoke/          # Quick validation tests');
  if (context.testScope.functional || context.testScope.negative || context.testScope.edgeCases) {
    if (context.testScope.functional) {
      sections.push('│   │   ├── functional/     # Feature coverage tests');
    }
    if (context.testScope.negative) {
      sections.push('│   │   ├── negative/       # Error handling tests');
    }
    if (context.testScope.edgeCases) {
      sections.push('│   │   └── edge-cases/     # Boundary condition tests');
    }
  }
  sections.push('│   └── pages/              # Page Object Models');
  sections.push('│       └── base-page.js');
  if (context.testScope.apiTesting) {
    sections.push('├── api-tests/');
    sections.push('│   ├── endpoints/');
    sections.push('│   └── fixtures/');
  }
  sections.push('├── config/');
  sections.push('│   ├── environments.config.js');
  sections.push('│   ├── browser.config.js');
  sections.push('│   └── reporter.config.js');
  sections.push('├── fixtures/');
  sections.push('│   ├── test-data.js');
  sections.push('│   └── setup-teardown.js');
  sections.push('├── utils/');
  sections.push('│   ├── logger.js');
  sections.push('│   ├── helpers.js');
  sections.push('│   └── assertions.js');
  sections.push('├── reports/                # Generated reports');
  sections.push('├── package.json');
  sections.push('└── README.md');
  sections.push('');

  // Test Organization
  sections.push('TEST ORGANIZATION STRATEGY');
  sections.push('-'.repeat(55));
  sections.push('');
  sections.push('1. Page Object Model (POM)');
  sections.push('   - Separate page objects from test logic');
  sections.push('   - Encapsulate selectors and actions');
  sections.push('   - Reduces maintenance burden');
  sections.push('');
  sections.push('2. Test Structure');
  sections.push('   - File: [feature]-[test-type].spec.js');
  sections.push('   - Example: login-smoke.spec.js, checkout-functional.spec.js');
  sections.push('   - Organize by feature, not test type');
  sections.push('');
  sections.push('3. Shared Utilities');
  sections.push('   - Central logger for debugging');
  sections.push('   - Reusable assertion helpers');
  sections.push('   - Common setup/teardown functions');
  sections.push('   - Data factory for test data');
  sections.push('');

  // Environment Strategy
  sections.push('ENVIRONMENT STRATEGY');
  sections.push('-'.repeat(55));
  sections.push('');
  sections.push('Configuration Hierarchy:');
  sections.push('');
  sections.push('environments.config.js:');
  sections.push('  - Base URL per environment');
  if (context.authenticationRequired) {
    sections.push('  - Test credentials (stored securely)');
  }
  if (context.testScope.apiTesting) {
    sections.push('  - API base URLs');
  }
  sections.push('  - Timeouts and retry settings');
  sections.push('');
  sections.push('Environment Usage:');
  if (context.environment && context.environment.toLowerCase().includes('staging')) {
    sections.push('  - Staging: Primary testing environment');
  }
  if (context.environment && context.environment.toLowerCase().includes('production')) {
    sections.push('  - Production: Smoke tests only (read-only operations)');
  }
  sections.push('  - Local: Development/debugging');
  sections.push('');
  sections.push('Security:');
  sections.push('  - Store credentials in .env file');
  sections.push('  - Never commit secrets');
  sections.push('  - Use environment variables for sensitive data');
  sections.push('');

  // Fixture Strategy
  sections.push('FIXTURE & DATA STRATEGY');
  sections.push('-'.repeat(55));
  sections.push('');
  sections.push('Test Data Management:');
  sections.push('  - Create fixtures for common test data');
  sections.push('  - Use data factories for dynamic test data');
  sections.push('  - Clean up test data after each run');
  sections.push('  - Avoid shared state between tests');
  sections.push('');
  sections.push('Setup & Teardown:');
  sections.push('  - Global setup: Initialize browser, clear cache');
  if (context.authenticationRequired) {
    sections.push('  - Test setup: Login if required');
  }
  sections.push('  - Test teardown: Clear session, delete created data');
  sections.push('  - Global teardown: Close browser, cleanup resources');
  sections.push('');

  // Reporting & Logging
  sections.push('REPORTING & LOGGING STRATEGY');
  sections.push('-'.repeat(55));
  sections.push('');
  const reportingRecs = getReportingRecommendations(context);
  sections.push(`Primary Reporter: ${reportingRecs.primary}`);
  sections.push(`Secondary Reporter: ${reportingRecs.secondary}`);
  sections.push('');
  sections.push('Logging Approach:');
  sections.push('  - Log test execution flow (start, step, end)');
  sections.push('  - Capture element interactions for debugging');
  sections.push('  - Screenshot on failure');
  if (context.testScope.apiTesting) {
    sections.push('  - Log API requests/responses');
  }
  sections.push('  - Exclude sensitive data from logs');
  sections.push('');
  sections.push('Report Contents:');
  sections.push('  - Test name and status');
  sections.push('  - Execution time');
  sections.push('  - Error messages and stack traces');
  sections.push('  - Screenshots on failure');
  sections.push('  - Summary statistics');
  sections.push('');

  // CI/CD Recommendations
  sections.push('CI/CD INTEGRATION APPROACH');
  sections.push('-'.repeat(55));
  sections.push('');
  if (context.cicdRequired) {
    sections.push('Pipeline Setup:');
    const cicdRecs = getCIDCDRecommendations(context);
    sections.push(`  - Platform: ${cicdRecs.platform}`);
    sections.push('  - Trigger: On push to main/develop');
    sections.push('  - Parallel Execution: Yes (for browser matrix)');
    sections.push('');
    sections.push('Execution Strategy:');
    sections.push('  - Smoke tests: Run on every commit');
    if (context.testScope.functional || context.testScope.negative) {
      sections.push(`  - Regression tests: Run on schedule or before release`);
    }
    sections.push('  - Report artifacts: Screenshots, logs, reports');
    sections.push('  - Notifications: Slack/email on failure');
    sections.push('');
  } else {
    sections.push('Manual Execution:');
    sections.push('  - Run tests locally before commit');
    sections.push('  - Run full suite before release');
    sections.push('  - Document test run results');
    sections.push('');
  }

  // Browser Execution Strategy
  sections.push('BROWSER EXECUTION STRATEGY');
  sections.push('-'.repeat(55));
  sections.push('');
  const browserRecs = getBrowserExecutionStrategy(context);
  sections.push('Browser Coverage:');
  browserRecs.browsers.forEach(browser => {
    sections.push(`  - ${browser}`);
  });
  sections.push('');
  sections.push('Parallel Execution:');
  sections.push(`  - Run tests across browsers: ${browserRecs.parallel}`);
  if (context.testScope.mobileTesting) {
    sections.push('  - Mobile testing: Run on separate mobile device emulator');
  }
  sections.push('');
  sections.push('Execution Priority:');
  sections.push('  1. Chrome (highest compatibility, fastest)');
  sections.push('  2. Firefox (if included)');
  sections.push('  3. Safari/Edge (if included)');
  sections.push('  4. Mobile (if applicable)');
  sections.push('');

  // Scalability Considerations
  sections.push('SCALABILITY CONSIDERATIONS');
  sections.push('-'.repeat(55));
  sections.push('');
  sections.push('As Test Suite Grows:');
  sections.push('');
  sections.push('1. Execution Time Management');
  sections.push('   - Run smoke tests first (fail fast)');
  if (context.browsers.length > 1) {
    sections.push('   - Parallelize browser execution');
  }
  sections.push('   - Use headless mode for CI environments');
  sections.push('   - Tag tests for selective execution');
  sections.push('');
  sections.push('2. Maintainability');
  sections.push('   - Keep Page Objects focused (one feature)');
  sections.push('   - Reuse utilities and helpers');
  sections.push('   - Document page object APIs');
  sections.push('   - Use descriptive test names');
  sections.push('');
  sections.push('3. Test Isolation');
  sections.push('   - Each test must be independent');
  sections.push('   - No dependencies between tests');
  sections.push('   - Randomize test order occasionally');
  sections.push('');

  // Risks & Tradeoffs
  sections.push('RISKS & TRADEOFFS');
  sections.push('-'.repeat(55));
  sections.push('');

  // Include context-specific risks
  if (context.identifiedRisks && context.identifiedRisks.length > 0) {
    context.identifiedRisks.forEach(risk => {
      sections.push(`Risk: ${risk.area}`);
      sections.push(`  Cause: ${risk.risk}`);
      sections.push(`  Mitigation: ${risk.mitigation}`);
      sections.push('');
    });
  } else {
    sections.push('Risk: Test Flakiness');
    sections.push('  Cause: Timing issues, external dependencies');
    sections.push('  Mitigation: Use explicit waits, retry logic, proper cleanup');
    sections.push('');
    sections.push('Risk: Maintenance Overhead');
    sections.push('  Cause: UI changes break tests, test duplication');
    sections.push('  Mitigation: Use Page Objects, DRY principles, regular reviews');
    sections.push('');
  }

  // Implementation Roadmap
  sections.push('IMPLEMENTATION ROADMAP');
  sections.push('-'.repeat(55));
  sections.push('');
  sections.push('Phase 1: Foundation (Week 1-2)');
  sections.push('  - Set up project structure');
  sections.push('  - Configure environments');
  sections.push('  - Create base page object');
  sections.push('  - Write first 2-3 smoke tests');
  sections.push('');
  sections.push('Phase 2: Core Automation (Week 2-4)');
  sections.push('  - Build page objects for main flows');
  sections.push('  - Create test data fixtures');
  if (context.testScope.functional) {
    sections.push('  - Expand test coverage with functional tests');
  }
  if (context.testScope.apiTesting) {
    sections.push('  - Add API test suite');
  }
  sections.push('');
  sections.push('Phase 3: Enhancement (Week 4+)');
  sections.push('  - Add reporting and logging');
  if (context.cicdRequired) {
    sections.push('  - Integrate with CI/CD');
  }
  if (context.testScope.crossBrowser) {
    sections.push('  - Cross-browser execution setup');
  }
  sections.push('  - Performance optimization');
  sections.push('');

  return sections.join('\n');
}

/**
 * Get stack recommendations based on framework selection.
 */
function getStackRecommendations(context) {
  const framework = (context.framework || 'Playwright').toLowerCase();

  const stacks = {
    playwright: {
      framework: 'Playwright',
      language: 'JavaScript (Node.js) or Python',
      testRunner: 'Playwright Test or Mocha',
      assertionLibrary: 'Expect (built-in) or Chai',
      apiTesting: 'Playwright API client',
      rationale: 'Fast, reliable, good API support, excellent debugging tools'
    },
    cypress: {
      framework: 'Cypress',
      language: 'JavaScript',
      testRunner: 'Cypress Test Runner (built-in)',
      assertionLibrary: 'Chai (built-in)',
      apiTesting: 'cy.request() for API testing',
      rationale: 'Developer-friendly, great debugging, best-in-class DX'
    },
    selenium: {
      framework: 'Selenium WebDriver',
      language: 'Java, Python, JavaScript, C#',
      testRunner: 'JUnit, TestNG, NUnit, Jest',
      assertionLibrary: 'AssertJ, Hamcrest, or language-specific',
      apiTesting: 'RestAssured or HttpClient',
      rationale: 'Cross-language support, widely adopted, flexible'
    },
    default: {
      framework: 'Playwright',
      language: 'JavaScript',
      testRunner: 'Playwright Test',
      assertionLibrary: 'Expect',
      apiTesting: 'Playwright API client',
      rationale: 'Recommended default: modern, reliable, good developer experience'
    }
  };

  return stacks[framework] || stacks.default;
}

/**
 * Get reporting recommendations.
 */
function getReportingRecommendations(context) {
  const framework = (context.framework || 'Playwright').toLowerCase();

  const reporters = {
    playwright: {
      primary: 'HTML Reporter (built-in)',
      secondary: 'JSON Reporter for CI integration'
    },
    cypress: {
      primary: 'Cypress Dashboard or Mochawesome',
      secondary: 'JUnit XML for CI integration'
    },
    selenium: {
      primary: 'Allure Report',
      secondary: 'ExtentReports for detailed metrics'
    },
    default: {
      primary: 'HTML Report',
      secondary: 'JSON for CI'
    }
  };

  return reporters[framework] || reporters.default;
}

/**
 * Get CI/CD recommendations.
 */
function getCIDCDRecommendations(context) {
  return {
    platform: 'GitHub Actions (recommended if using GitHub) or GitLab CI',
    strategy: 'Parallel matrix execution across browsers'
  };
}

/**
 * Get browser execution strategy.
 */
function getBrowserExecutionStrategy(context) {
  const browsers = context.browsers;
  const parallel = browsers.length > 1 ? 'Yes (parallel matrix)' : 'Single browser';

  return {
    browsers: browsers,
    parallel: parallel
  };
}

/**
 * Download architecture recommendations as text file.
 */
export function downloadArchitecture(text) {
  const element = document.createElement('a');
  const file = new Blob([text], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = 'automation-architecture.txt';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}
