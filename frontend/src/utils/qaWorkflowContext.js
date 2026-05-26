// qaWorkflowContext.js - Shared workflow context for QA Automation pipeline

/**
 * Initialize empty workflow context.
 * @returns {Object} Empty workflow context
 */
export function initializeContext() {
  return {
    // Application details
    appUrl: null,
    environment: null,
    authenticationRequired: false,

    // Test scope decisions
    testType: null,
    testScope: {
      smoke: false,
      functional: false,
      negative: false,
      edgeCases: false,
      crossBrowser: false,
      apiTesting: false,
      mobileTesting: false,
      fileUpload: false
    },

    // Framework & tools
    framework: null,
    browsers: [],

    // Environment strategy
    cicdRequired: false,
    cicdPlatform: null,
    credentialsAvailable: false,
    existingTests: null,

    // Detected risks
    identifiedRisks: [],
    missingInformation: [],

    // Generated artifacts
    qaplanGenerated: false,
    testCasesGenerated: false,
    architectureGenerated: false,

    // Cross-stage references
    criticalPathScenarios: [],
    testExecutionStrategy: null,
    reportingStrategy: null
  };
}

/**
 * Build context from QA form answers.
 * Extracts and normalizes important planning decisions.
 */
export function buildContextFromAnswers(answers) {
  const context = initializeContext();

  // Application details
  context.appUrl = answers.appUrl || null;
  context.environment = answers.environment || null;

  // Authentication
  context.authenticationRequired = answers.credentials &&
    answers.credentials.toLowerCase() !== 'no';
  context.credentialsAvailable = context.authenticationRequired;

  // Test type and scope
  context.testType = answers.testType || null;

  if (!answers.testType || answers.testType === 'Full Suite') {
    context.testScope.smoke = true;
    context.testScope.functional = true;
    context.testScope.negative = true;
    context.testScope.edgeCases = true;
  } else if (answers.testType === 'Regression') {
    context.testScope.smoke = true;
    context.testScope.functional = true;
  } else if (answers.testType === 'Smoke') {
    context.testScope.smoke = true;
  }

  // Browser coverage
  context.testScope.crossBrowser = answers.browsers &&
    answers.browsers.toLowerCase() !== 'no';
  context.browsers = parseBrowserList(answers.browsers);

  // Framework
  context.framework = answers.framework || null;

  // API testing
  context.testScope.apiTesting = answers.apiTesting &&
    answers.apiTesting.toLowerCase() === 'yes';

  // Mobile testing
  context.testScope.mobileTesting = answers.mobileTesting &&
    answers.mobileTesting.toLowerCase() !== 'no';

  // File upload support
  context.testScope.fileUpload = answers.fileUpload &&
    answers.fileUpload.toLowerCase() === 'yes';

  // CI/CD requirements
  context.cicdRequired = answers.cicd &&
    answers.cicd.toLowerCase() === 'yes';
  context.cicdPlatform = context.cicdRequired ? 'GitHub Actions' : null;

  // Existing tests
  context.existingTests = answers.existingTests || null;

  // Identify missing information
  context.missingInformation = identifyGaps(answers);

  // Identify risks based on selections
  context.identifiedRisks = identifyRisks(context, answers);

  return context;
}

/**
 * Extract critical path scenarios from QA context.
 * Used by test cases to avoid repetition.
 */
export function extractCriticalScenarios(context) {
  const scenarios = [];

  if (context.authenticationRequired) {
    scenarios.push({
      id: 'CRIT-AUTH',
      title: 'Valid authentication flow',
      priority: 'Critical',
      scope: 'smoke+functional'
    });
    scenarios.push({
      id: 'CRIT-FAIL-AUTH',
      title: 'Authentication failure handling',
      priority: 'Critical',
      scope: 'negative'
    });
  }

  scenarios.push({
    id: 'CRIT-LOAD',
    title: 'Application loads without errors',
    priority: 'Critical',
    scope: 'smoke'
  });

  if (context.testScope.apiTesting) {
    scenarios.push({
      id: 'CRIT-API',
      title: 'API endpoints respond correctly',
      priority: 'Critical',
      scope: 'functional'
    });
  }

  return scenarios;
}

/**
 * Build test execution strategy from context.
 * Reduces repetition in architecture recommendations.
 */
export function buildTestExecutionStrategy(context) {
  return {
    parallelBrowsers: context.browsers.length > 1,
    browserList: context.browsers,
    headlessMode: context.cicdRequired,
    mobileExecution: context.testScope.mobileTesting,
    apiExecution: context.testScope.apiTesting,
    failFastStrategy: context.testScope.smoke,
    reportingNeeded: true,
    loggingLevel: 'detailed'
  };
}

/**
 * Identify gaps in provided information.
 */
function identifyGaps(answers) {
  const gaps = [];

  if (!answers.environment) {
    gaps.push('Environment not clearly specified');
  }
  if (!answers.framework) {
    gaps.push('Automation framework not selected');
  }
  if (!answers.browsers) {
    gaps.push('Browser coverage not specified');
  }
  if (!answers.testType) {
    gaps.push('Test type preference unclear');
  }
  if (!answers.credentials || answers.credentials.toLowerCase() === 'no') {
    gaps.push('Test credentials availability uncertain');
  }

  return gaps;
}

/**
 * Identify risks and pain points from QA context.
 */
function identifyRisks(context, answers) {
  const risks = [];

  // Risk: Flaky tests
  if (context.testScope.crossBrowser) {
    risks.push({
      area: 'Browser Compatibility',
      risk: 'Test flakiness across different browser implementations',
      severity: 'Medium',
      mitigation: 'Use explicit waits, avoid timing dependencies'
    });
  }

  // Risk: Authentication complexity
  if (context.authenticationRequired && !context.credentialsAvailable) {
    risks.push({
      area: 'Test Credentials',
      risk: 'No test credentials available - tests cannot log in',
      severity: 'High',
      mitigation: 'Secure test credentials early, use separate test user accounts'
    });
  }

  // Risk: API testing complexity
  if (context.testScope.apiTesting) {
    risks.push({
      area: 'API Testing',
      risk: 'API changes can break multiple test layers',
      severity: 'Medium',
      mitigation: 'Keep API tests separate from UI tests, use contract testing'
    });
  }

  // Risk: Mobile testing overhead
  if (context.testScope.mobileTesting) {
    risks.push({
      area: 'Mobile Testing',
      risk: 'Emulator/device management adds complexity and execution time',
      severity: 'Medium',
      mitigation: 'Use responsive design testing first, emulator second'
    });
  }

  // Risk: Maintenance burden
  if (context.testScope.smoke && context.testScope.functional &&
      context.testScope.negative && context.testScope.edgeCases) {
    risks.push({
      area: 'Test Maintenance',
      risk: 'Large test suite maintenance burden grows quickly',
      severity: 'Medium',
      mitigation: 'Use Page Objects, keep tests focused, regular refactoring'
    });
  }

  // Risk: Execution time
  if (context.cicdRequired && context.browsers.length > 2) {
    risks.push({
      area: 'Execution Time',
      risk: 'CI/CD runs slow with many browser combinations',
      severity: 'Low',
      mitigation: 'Run smoke tests serially, regression tests in parallel'
    });
  }

  return risks;
}

/**
 * Parse browser list from string.
 */
function parseBrowserList(browserString) {
  if (!browserString || browserString.toLowerCase() === 'no') {
    return ['Chrome'];
  }

  const browserMap = {
    chrome: 'Chrome',
    firefox: 'Firefox',
    safari: 'Safari',
    edge: 'Edge',
    mobile: 'Mobile'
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
 * Mark stage as completed.
 */
export function markStageComplete(context, stage) {
  return {
    ...context,
    [`${stage}Generated`]: true
  };
}

/**
 * Get summary of context for debugging/logging.
 */
export function getContextSummary(context) {
  return {
    appUrl: context.appUrl,
    environment: context.environment,
    framework: context.framework,
    browsers: context.browsers,
    authRequired: context.authenticationRequired,
    testType: context.testType,
    testScope: context.testScope,
    cicdRequired: context.cicdRequired,
    risks: context.identifiedRisks.length,
    gaps: context.missingInformation.length
  };
}

/**
 * Validate context has required fields.
 */
export function isContextValid(context) {
  return context.appUrl &&
         context.environment &&
         context.framework &&
         context.browsers.length > 0;
}
