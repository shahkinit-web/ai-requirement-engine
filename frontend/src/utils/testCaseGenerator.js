// testCaseGenerator.js - Generate structured test cases from QA workflow answers
import {
  buildContextFromAnswers,
  extractCriticalScenarios,
  markStageComplete
} from './qaWorkflowContext';

/**
 * Generate test cases from QA automation answers.
 * Builds on QA Planning context to avoid repetition.
 * @param {string} appUrl - Application URL
 * @param {Object} answers - QA automation form answers
 * @param {Object} qaContext - QA Planning context (optional)
 * @param {Function} onContextBuilt - Callback with built context
 * @returns {string} Formatted test cases document
 */
export function generateTestCasesText(appUrl, answers, qaContext = null, onContextBuilt = null) {
  // Build or extend context
  let context = qaContext || buildContextFromAnswers(answers);
  const criticalScenarios = extractCriticalScenarios(context);
  context = markStageComplete(context, 'testcases');

  if (onContextBuilt) {
    onContextBuilt(context);
  }

  const sections = [];
  let testIdCounter = 1;

  sections.push('TEST CASE DOCUMENTATION');
  sections.push('='.repeat(50));
  sections.push('');
  sections.push(`Application: ${appUrl}`);
  sections.push(`Test Type: ${context.testType || 'Comprehensive'}`);
  sections.push(`Environment: ${context.environment || 'Not specified'}`);
  sections.push(`Framework: ${context.framework || 'Not specified'}`);
  sections.push('');
  sections.push('CRITICAL PATHS UNDER TEST');
  sections.push('-'.repeat(50));
  criticalScenarios.forEach(scenario => {
    sections.push(`[${scenario.priority}] ${scenario.title}`);
  });
  sections.push('');

  // Smoke Tests (always included)
  if (context.testScope.smoke) {
    sections.push('SMOKE TESTS - Critical Path Validation');
    sections.push('-'.repeat(50));
    const smokeTests = generateSmokeTests(testIdCounter, context);
    smokeTests.forEach(tc => {
      sections.push(formatTestCase(tc));
      testIdCounter++;
    });
    sections.push('');
  }

  // Functional Tests
  if (context.testScope.functional) {
    sections.push('FUNCTIONAL TESTS - Feature Coverage');
    sections.push('-'.repeat(50));
    const functionalTests = generateFunctionalTests(testIdCounter, context);
    functionalTests.forEach(tc => {
      sections.push(formatTestCase(tc));
      testIdCounter++;
    });
    sections.push('');
  }

  // Negative Tests
  if (context.testScope.negative) {
    sections.push('NEGATIVE TESTS - Error Handling');
    sections.push('-'.repeat(50));
    const negativeTests = generateNegativeTests(testIdCounter, context);
    negativeTests.forEach(tc => {
      sections.push(formatTestCase(tc));
      testIdCounter++;
    });
    sections.push('');
  }

  // Edge Cases
  if (context.testScope.edgeCases) {
    sections.push('EDGE CASE TESTS - Boundary Conditions');
    sections.push('-'.repeat(50));
    const edgeTests = generateEdgeCaseTests(testIdCounter, context);
    edgeTests.forEach(tc => {
      sections.push(formatTestCase(tc));
      testIdCounter++;
    });
    sections.push('');
  }

  // Cross-browser Tests
  if (context.testScope.crossBrowser) {
    sections.push('CROSS-BROWSER TESTS - Compatibility');
    sections.push('-'.repeat(50));
    const browserTests = generateBrowserTests(testIdCounter, context);
    browserTests.forEach(tc => {
      sections.push(formatTestCase(tc));
      testIdCounter++;
    });
    sections.push('');
  }

  // API Tests
  if (context.testScope.apiTesting) {
    sections.push('API TESTS - Backend Integration');
    sections.push('-'.repeat(50));
    const apiTests = generateAPITests(testIdCounter, context);
    apiTests.forEach(tc => {
      sections.push(formatTestCase(tc));
      testIdCounter++;
    });
    sections.push('');
  }

  // Mobile Tests
  if (context.testScope.mobileTesting) {
    sections.push('MOBILE TESTS - Responsive & Touch');
    sections.push('-'.repeat(50));
    const mobileTests = generateMobileTests(testIdCounter, context);
    mobileTests.forEach(tc => {
      sections.push(formatTestCase(tc));
      testIdCounter++;
    });
    sections.push('');
  }

  // Test Execution Summary
  sections.push('TEST EXECUTION SUMMARY');
  sections.push('-'.repeat(50));
  sections.push(`Total Test Cases: ${testIdCounter - 1}`);
  sections.push(`Framework: ${answers.framework || 'Not specified'}`);
  sections.push(`Automation Approach: Page Object Model recommended`);
  sections.push(`Execution Strategy: Sequential with parallel cross-browser runs`);
  sections.push('');

  return sections.join('\n');
}

/**
 * Format test case object into readable text.
 */
function formatTestCase(testCase) {
  const lines = [];
  lines.push(`Test ID: ${testCase.id}`);
  lines.push(`Title: ${testCase.title}`);
  lines.push(`Priority: ${testCase.priority}`);
  lines.push(`Preconditions: ${testCase.preconditions}`);
  lines.push('Test Steps:');
  testCase.steps.forEach((step, idx) => {
    lines.push(`  ${idx + 1}. ${step}`);
  });
  lines.push(`Expected Results: ${testCase.expectedResult}`);
  lines.push('');
  return lines.join('\n');
}

/**
 * Generate smoke tests (critical path validation).
 */
function generateSmokeTests(startId, context) {
  const tests = [];

  // Authentication test (if credentials available)
  if (context.authenticationRequired) {
    tests.push({
      id: `TC-${String(startId).padStart(3, '0')}`,
      title: 'Login with valid credentials',
      priority: 'Critical',
      preconditions: 'Test user account available, Application is accessible',
      steps: [
        'Navigate to application login page',
        'Enter valid test credentials',
        'Click Login button',
        'Wait for page redirect'
      ],
      expectedResult: 'User successfully logged in and redirected to home/dashboard'
    });
    startId++;
  }

  // Basic navigation test
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Application loads and main page is visible',
    priority: 'Critical',
    preconditions: 'Application URL is accessible',
    steps: [
      'Navigate to application URL',
      'Wait for page to fully load',
      'Verify main content is visible'
    ],
    expectedResult: 'Application loads without errors, main page displays correctly'
  });
  startId++;

  // Critical feature test
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Primary user action completes successfully',
    priority: 'Critical',
    preconditions: 'User is logged in (if required), Application is in stable state',
    steps: [
      'Navigate to primary feature section',
      'Locate main action button/element',
      'Perform primary action',
      'Verify action completion'
    ],
    expectedResult: 'Primary action completes without errors, appropriate feedback displayed'
  });

  return tests;
}

/**
 * Generate functional tests (feature coverage).
 */
function generateFunctionalTests(startId, context) {
  const tests = [];

  // Form submission test
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Form submission with valid data',
    priority: 'High',
    preconditions: 'Form is accessible and visible',
    steps: [
      'Locate and access form',
      'Fill all required fields with valid data',
      'Click Submit button',
      'Wait for confirmation'
    ],
    expectedResult: 'Form submits successfully, confirmation message displayed, data persists'
  });
  startId++;

  // Data display test
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'User data displays correctly after submission',
    priority: 'High',
    preconditions: 'Form has been submitted successfully, Data exists in system',
    steps: [
      'Navigate to data display section',
      'Search or filter for submitted data',
      'Verify data accuracy and formatting',
      'Check all fields are populated'
    ],
    expectedResult: 'Submitted data displays correctly with proper formatting'
  });
  startId++;

  // Search/filter functionality
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Search functionality returns correct results',
    priority: 'High',
    preconditions: 'Multiple records exist in system, Search feature is available',
    steps: [
      'Click on search input field',
      'Enter search criteria',
      'Press Enter or click Search button',
      'Verify results displayed'
    ],
    expectedResult: 'Only matching records are displayed, results are accurate and complete'
  });
  startId++;

  // UI element interaction
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Navigation menu works correctly',
    priority: 'Medium',
    preconditions: 'Application is loaded',
    steps: [
      'Hover over/click navigation menu items',
      'Click each menu link',
      'Verify correct page/section loads',
      'Check for broken links'
    ],
    expectedResult: 'All navigation items work correctly, pages load without errors'
  });

  return tests;
}

/**
 * Generate negative tests (error handling).
 */
function generateNegativeTests(startId, context) {
  const tests = [];

  // Invalid form submission
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Form validation rejects invalid input',
    priority: 'High',
    preconditions: 'Form is accessible',
    steps: [
      'Click on form input field',
      'Enter invalid data (wrong format/length)',
      'Click Submit button',
      'Verify validation message appears'
    ],
    expectedResult: 'Form does not submit, error message clearly describes what is invalid'
  });
  startId++;

  // Required field missing
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Required fields cannot be left empty',
    priority: 'High',
    preconditions: 'Form has required fields marked',
    steps: [
      'Navigate to form',
      'Leave required fields empty',
      'Attempt to submit form',
      'Verify submission is blocked'
    ],
    expectedResult: 'Form submission blocked, error indicates which fields are required'
  });
  startId++;

  // Authentication failure
  if (context.authenticationRequired) {
    tests.push({
      id: `TC-${String(startId).padStart(3, '0')}`,
      title: 'Login fails with incorrect credentials',
      priority: 'High',
      preconditions: 'Application login page is accessible',
      steps: [
        'Navigate to login page',
        'Enter incorrect username/password',
        'Click Login button',
        'Verify error message'
      ],
      expectedResult: 'Login denied, error message displayed, user stays on login page'
    });
    startId++;
  }

  // Duplicate entry test
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Duplicate entry prevention works',
    priority: 'Medium',
    preconditions: 'Record already exists in system',
    steps: [
      'Attempt to create duplicate record with same data',
      'Submit form with duplicate information',
      'Verify duplicate prevention message'
    ],
    expectedResult: 'Duplicate entry rejected, user informed of existing record'
  });

  return tests;
}

/**
 * Generate edge case tests (boundary conditions).
 */
function generateEdgeCaseTests(startId, context) {
  const tests = [];

  // Maximum length input
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Text field handles maximum length input',
    priority: 'Medium',
    preconditions: 'Text input field is accessible',
    steps: [
      'Click on text input field',
      'Enter text at maximum allowed length',
      'Verify field accepts or truncates appropriately',
      'Attempt to enter beyond max length'
    ],
    expectedResult: 'Field handles max length correctly, extra characters either rejected or truncated'
  });
  startId++;

  // Minimum length input
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Minimum length requirement enforced',
    priority: 'Medium',
    preconditions: 'Field has minimum length requirement',
    steps: [
      'Click on input field',
      'Enter text below minimum required length',
      'Attempt to submit',
      'Verify minimum length error'
    ],
    expectedResult: 'Submission blocked if input is below minimum length, error message displayed'
  });
  startId++;

  // Special characters handling
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Special characters handled correctly',
    priority: 'Medium',
    preconditions: 'Text field that accepts special characters',
    steps: [
      'Enter special characters (!@#$%^&*)',
      'Submit form with special characters',
      'Verify data saved correctly',
      'Retrieve and verify data integrity'
    ],
    expectedResult: 'Special characters handled correctly without data corruption or errors'
  });
  startId++;

  // Empty state handling
  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Application handles empty result sets',
    priority: 'Medium',
    preconditions: 'Query/search functionality exists',
    steps: [
      'Perform search with criteria matching no records',
      'Verify no results displayed',
      'Check for appropriate empty state message'
    ],
    expectedResult: 'Empty state handled gracefully with appropriate message, no errors'
  });

  return tests;
}

/**
 * Generate cross-browser tests.
 */
function generateBrowserTests(startId, context) {
  const tests = [];
  const browsers = context.browsers;

  browsers.forEach((browser) => {
    tests.push({
      id: `TC-${String(startId).padStart(3, '0')}`,
      title: `Application functions correctly in ${browser}`,
      priority: 'High',
      preconditions: `${browser} browser installed, Application is accessible`,
      steps: [
        `Open application in ${browser}`,
        'Navigate through main features',
        'Verify layout and styling renders correctly',
        'Test form submission and interactions',
        'Check console for errors'
      ],
      expectedResult: `Application displays and functions correctly in ${browser}, no visual issues or errors`
    });
    startId++;
  });

  // Responsive design test
  if (context.testScope.mobileTesting) {
    tests.push({
      id: `TC-${String(startId).padStart(3, '0')}`,
      title: 'Responsive design adapts to different screen sizes',
      priority: 'High',
      preconditions: 'Application is loaded',
      steps: [
        'Open application in desktop browser',
        'Use developer tools to simulate mobile view (375px)',
        'Verify layout adapts properly',
        'Test with tablet view (768px)',
        'Verify touch interactions work'
      ],
      expectedResult: 'Layout responsive across all screen sizes, elements properly stacked and accessible'
    });
  }

  return tests;
}

/**
 * Generate API tests.
 */
function generateAPITests(startId, context) {
  const tests = [];

  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'API endpoint returns valid response',
    priority: 'High',
    preconditions: 'API endpoint is accessible',
    steps: [
      'Send request to API endpoint',
      'Verify response status code is 200/201',
      'Verify response contains expected data',
      'Validate response structure against schema'
    ],
    expectedResult: 'API returns valid response with correct status code and data structure'
  });
  startId++;

  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'API handles request with missing required fields',
    priority: 'High',
    preconditions: 'API endpoint requires specific fields',
    steps: [
      'Send request to API without required field',
      'Verify API returns error response',
      'Verify error message indicates missing field'
    ],
    expectedResult: 'API returns 400 error with clear message about missing required field'
  });
  startId++;

  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'API response time is within acceptable limits',
    priority: 'Medium',
    preconditions: 'API endpoint is accessible, Network conditions normal',
    steps: [
      'Send request to API endpoint',
      'Measure response time',
      'Verify response time < 2 seconds',
      'Test with concurrent requests'
    ],
    expectedResult: 'API responds within acceptable time limits even under normal load'
  });

  return tests;
}

/**
 * Generate mobile tests.
 */
function generateMobileTests(startId, context) {
  const tests = [];

  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Touch interactions work correctly on mobile',
    priority: 'High',
    preconditions: 'Application accessible on mobile device',
    steps: [
      'Open application on mobile device',
      'Test tap/touch on buttons and links',
      'Test swipe gestures if applicable',
      'Verify no hover-only elements'
    ],
    expectedResult: 'All interactive elements respond to touch, no hover-dependent functionality'
  });
  startId++;

  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Mobile keyboard interaction works correctly',
    priority: 'High',
    preconditions: 'Application on mobile device with keyboard visible',
    steps: [
      'Open form on mobile',
      'Tap input field to show keyboard',
      'Type text with mobile keyboard',
      'Verify keyboard hides on submit',
      'Check no elements hidden by keyboard'
    ],
    expectedResult: 'Keyboard input works smoothly, form inputs accessible above keyboard'
  });
  startId++;

  tests.push({
    id: `TC-${String(startId).padStart(3, '0')}`,
    title: 'Application handles mobile orientation changes',
    priority: 'Medium',
    preconditions: 'Mobile device with rotation capability',
    steps: [
      'Open application in portrait mode',
      'Rotate device to landscape',
      'Verify layout adjusts correctly',
      'Rotate back to portrait',
      'Test interaction after rotation'
    ],
    expectedResult: 'Layout adjusts smoothly to orientation changes, no content loss or distortion'
  });

  return tests;
}

/**
 * Parse browser list from answer string.
 */
function parseBrowserList(browserString) {
  if (!browserString) return ['Chrome'];

  const browserMap = {
    chrome: 'Chrome',
    firefox: 'Firefox',
    safari: 'Safari',
    edge: 'Edge',
    mobile: 'Mobile Safari'
  };

  const browsers = [];
  Object.entries(browserMap).forEach(([key, label]) => {
    if (browserString.toLowerCase().includes(key)) {
      browsers.push(label);
    }
  });

  return browsers.length > 0 ? browsers : ['Chrome'];
}

/**
 * Download test cases as text file.
 */
export function downloadTestCases(text) {
  const element = document.createElement('a');
  const file = new Blob([text], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = 'test-cases.txt';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}
