// repositoryAnalysis.js - Deterministic repository structure analysis
// Pattern matching only - no AI inference

const FRAMEWORK_PATTERNS = {
  react: {
    files: ['package.json'],
    patterns: [/["']react["']\s*:\s*["'][^"']*["']/],
    indicators: ['src/App.jsx', 'src/components', 'src/App.tsx'],
    label: 'React'
  },
  nextjs: {
    files: ['package.json', 'next.config.js'],
    patterns: [/["']next["']\s*:\s*["'][^"']*["']/],
    indicators: ['pages/', 'app/', 'next.config.js'],
    label: 'Next.js'
  },
  vue: {
    files: ['package.json'],
    patterns: [/["']vue["']\s*:\s*["'][^"']*["']/],
    indicators: ['src/components', 'src/App.vue', 'vue.config.js'],
    label: 'Vue'
  },
  angular: {
    files: ['package.json', 'angular.json'],
    patterns: [/["']@angular\/core["']\s*:\s*["'][^"']*["']/],
    indicators: ['src/app', 'angular.json'],
    label: 'Angular'
  },
  express: {
    files: ['package.json'],
    patterns: [/["']express["']\s*:\s*["'][^"']*["']/],
    indicators: ['src/index.js', 'server.js', 'routes/'],
    label: 'Express'
  },
  django: {
    files: ['requirements.txt', 'manage.py'],
    patterns: [/django/i],
    indicators: ['manage.py', 'settings.py', 'urls.py'],
    label: 'Django'
  },
  fastapi: {
    files: ['requirements.txt', 'main.py'],
    patterns: [/fastapi/i],
    indicators: ['main.py', 'app.py'],
    label: 'FastAPI'
  }
};

const TESTING_STACK_PATTERNS = {
  playwright: {
    files: ['package.json', 'playwright.config.js'],
    patterns: [/["']@playwright\/test["']\s*:\s*["'][^"']*["']/],
    indicators: ['playwright.config.js', 'tests/', '.spec.js'],
    label: 'Playwright'
  },
  cypress: {
    files: ['package.json', 'cypress.config.js'],
    patterns: [/["']cypress["']\s*:\s*["'][^"']*["']/],
    indicators: ['cypress.config.js', 'cypress/', '.cy.js'],
    label: 'Cypress'
  },
  selenium: {
    files: ['requirements.txt', 'package.json'],
    patterns: [/selenium|webdriver/i],
    indicators: ['test_', 'selenium/'],
    label: 'Selenium'
  },
  jest: {
    files: ['package.json', 'jest.config.js'],
    patterns: [/["']jest["']\s*:\s*["'][^"']*["']/],
    indicators: ['jest.config.js', '.test.js', '.spec.js'],
    label: 'Jest'
  },
  vitest: {
    files: ['package.json', 'vitest.config.js'],
    patterns: [/["']vitest["']\s*:\s*["'][^"']*["']/],
    indicators: ['vitest.config.js', '.test.js', '.spec.js'],
    label: 'Vitest'
  },
  mocha: {
    files: ['package.json', '.mocharc.js'],
    patterns: [/["']mocha["']\s*:\s*["'][^"']*["']/],
    indicators: ['.mocharc.js', 'test/', '.test.js'],
    label: 'Mocha'
  }
};

const PACKAGE_MANAGER_PATTERNS = {
  npm: {
    files: ['package-lock.json'],
    patterns: [],
    indicators: ['package-lock.json'],
    label: 'npm'
  },
  yarn: {
    files: ['yarn.lock'],
    patterns: [],
    indicators: ['yarn.lock'],
    label: 'yarn'
  },
  pnpm: {
    files: ['pnpm-lock.yaml'],
    patterns: [],
    indicators: ['pnpm-lock.yaml'],
    label: 'pnpm'
  }
};

const CI_CD_PATTERNS = {
  github_actions: {
    files: ['.github/workflows/', '.github/workflows/*.yml', '.github/workflows/*.yaml'],
    patterns: [/name:|jobs:|runs-on:/],
    indicators: ['.github/workflows/'],
    label: 'GitHub Actions'
  },
  jenkins: {
    files: ['Jenkinsfile', 'jenkins.yml'],
    patterns: [/pipeline|stage|agent/],
    indicators: ['Jenkinsfile'],
    label: 'Jenkins'
  },
  gitlab_ci: {
    files: ['.gitlab-ci.yml'],
    patterns: [/stages:|script:|artifacts:/],
    indicators: ['.gitlab-ci.yml'],
    label: 'GitLab CI'
  },
  circleci: {
    files: ['.circleci/config.yml'],
    patterns: [/version:|jobs:|workflows:/],
    indicators: ['.circleci/'],
    label: 'CircleCI'
  }
};

const TEST_STRUCTURE_PATTERNS = {
  pytest: {
    patterns: [/test_.*\.py|.*_test\.py/],
    indicators: ['tests/', 'test_'],
    label: 'pytest'
  },
  unittest: {
    patterns: [/import unittest/],
    indicators: ['tests/', 'test_'],
    label: 'unittest'
  },
  rspec: {
    patterns: [/.*_spec\.rb/],
    indicators: ['spec/'],
    label: 'RSpec'
  },
  jest_structure: {
    patterns: [/\.test\.js|\.spec\.js/],
    indicators: ['__tests__/', 'tests/', '.test.js'],
    label: 'Jest structure'
  },
  playwright_structure: {
    patterns: [/\.spec\.js/],
    indicators: ['tests/', 'e2e/', '.spec.js'],
    label: 'Playwright structure'
  }
};

const ENV_CONFIG_PATTERNS = {
  dotenv: {
    files: ['.env', '.env.example', '.env.local'],
    patterns: [],
    indicators: ['.env'],
    label: '.env files'
  },
  config_folder: {
    files: ['config/', 'config.js', 'config.json'],
    patterns: [],
    indicators: ['config/'],
    label: 'config/ folder'
  },
  env_folder: {
    files: ['.env.development', '.env.production', '.env.staging'],
    patterns: [],
    indicators: ['.env.'],
    label: 'environment files'
  }
};

// ============================================
// DETECTION FUNCTIONS
// ============================================

/**
 * Detect frameworks used in repository
 * @param {Object} fileMap - Map of file paths to content (can be empty for structure-only detection)
 * @param {Object} fileStructure - File/folder structure from repository
 * @returns {Array} Array of detected frameworks with confidence
 */
function detectFrameworks(fileMap, fileStructure) {
  const detected = [];

  Object.entries(FRAMEWORK_PATTERNS).forEach(([key, pattern]) => {
    let confidence = 0;

    // Check indicators in file structure
    const indicatorMatches = pattern.indicators.filter(ind =>
      fileStructure && fileStructure.some(f => f.includes(ind))
    ).length;

    if (indicatorMatches > 0) {
      confidence += indicatorMatches * 30;
    }

    // Check file content patterns
    const fileMatches = pattern.files.filter(filename => {
      const content = fileMap[filename];
      if (!content) return false;
      return pattern.patterns.some(regex => regex.test(content));
    }).length;

    if (fileMatches > 0) {
      confidence += fileMatches * 40;
    }

    if (confidence > 0) {
      detected.push({
        framework: pattern.label,
        key,
        confidence: Math.min(100, confidence),
        indicators: indicatorMatches,
        fileMatches
      });
    }
  });

  return detected.sort((a, b) => b.confidence - a.confidence);
}

/**
 * Detect testing frameworks
 * @param {Object} fileMap - File content map
 * @param {Object} fileStructure - File/folder structure
 * @returns {Array} Detected testing stacks
 */
function detectTestingStack(fileMap, fileStructure) {
  const detected = [];

  Object.entries(TESTING_STACK_PATTERNS).forEach(([key, pattern]) => {
    let confidence = 0;

    const indicatorMatches = pattern.indicators.filter(ind =>
      fileStructure && fileStructure.some(f => f.includes(ind))
    ).length;

    if (indicatorMatches > 0) {
      confidence += indicatorMatches * 30;
    }

    const fileMatches = pattern.files.filter(filename => {
      const content = fileMap[filename];
      if (!content) return false;
      return pattern.patterns.some(regex => regex.test(content));
    }).length;

    if (fileMatches > 0) {
      confidence += fileMatches * 40;
    }

    if (confidence > 0) {
      detected.push({
        stack: pattern.label,
        key,
        confidence: Math.min(100, confidence)
      });
    }
  });

  return detected.sort((a, b) => b.confidence - a.confidence);
}

/**
 * Detect package manager
 * @param {Object} fileStructure - File/folder structure
 * @returns {Object} Detected package manager with confidence
 */
function detectPackageManager(fileStructure) {
  let best = null;
  let maxConfidence = 0;

  Object.entries(PACKAGE_MANAGER_PATTERNS).forEach(([key, pattern]) => {
    const matches = pattern.indicators.filter(ind =>
      fileStructure && fileStructure.some(f => f === ind)
    ).length;

    const confidence = matches * 100;

    if (confidence > maxConfidence) {
      maxConfidence = confidence;
      best = {
        manager: pattern.label,
        key,
        confidence: Math.min(100, confidence)
      };
    }
  });

  return best || { manager: 'unknown', key: 'unknown', confidence: 0 };
}

/**
 * Detect CI/CD platforms
 * @param {Object} fileStructure - File/folder structure
 * @returns {Array} Detected CI/CD systems
 */
function detectCICD(fileStructure) {
  const detected = [];

  Object.entries(CI_CD_PATTERNS).forEach(([key, pattern]) => {
    const matches = pattern.indicators.filter(ind =>
      fileStructure && fileStructure.some(f => f.includes(ind))
    ).length;

    if (matches > 0) {
      detected.push({
        cicd: pattern.label,
        key,
        confidence: Math.min(100, matches * 50)
      });
    }
  });

  return detected.sort((a, b) => b.confidence - a.confidence);
}

/**
 * Detect existing test structure
 * @param {Object} fileStructure - File/folder structure
 * @returns {Array} Detected test structures
 */
function detectTestStructure(fileStructure) {
  const detected = [];

  Object.entries(TEST_STRUCTURE_PATTERNS).forEach(([key, pattern]) => {
    const matches = pattern.indicators.filter(ind =>
      fileStructure && fileStructure.some(f => f.includes(ind))
    ).length;

    if (matches > 0) {
      detected.push({
        structure: pattern.label,
        key,
        confidence: Math.min(100, matches * 50)
      });
    }
  });

  return detected.sort((a, b) => b.confidence - a.confidence);
}

/**
 * Detect environment/config patterns
 * @param {Object} fileStructure - File/folder structure
 * @returns {Array} Detected config patterns
 */
function detectEnvironmentConfig(fileStructure) {
  const detected = [];

  Object.entries(ENV_CONFIG_PATTERNS).forEach(([key, pattern]) => {
    const matches = pattern.indicators.filter(ind =>
      fileStructure && fileStructure.some(f => f.includes(ind))
    ).length;

    if (matches > 0) {
      detected.push({
        config: pattern.label,
        key,
        confidence: Math.min(100, matches * 50)
      });
    }
  });

  return detected.sort((a, b) => b.confidence - a.confidence);
}

/**
 * Analyze entire repository structure
 * @param {Object} fileMap - File content map (package.json, etc.)
 * @param {Array} fileStructure - List of all file paths
 * @returns {Object} Complete repository analysis
 */
function analyzeRepository(fileMap, fileStructure) {
  return {
    frameworks: detectFrameworks(fileMap, fileStructure),
    testingStack: detectTestingStack(fileMap, fileStructure),
    packageManager: detectPackageManager(fileStructure),
    cicd: detectCICD(fileStructure),
    testStructure: detectTestStructure(fileStructure),
    environmentConfig: detectEnvironmentConfig(fileStructure),
    timestamp: new Date().toISOString(),
    confidence: calculateOverallConfidence(fileStructure)
  };
}

/**
 * Calculate overall analysis confidence
 * @param {Array} fileStructure - File paths found
 * @returns {number} Confidence 0-100
 */
function calculateOverallConfidence(fileStructure) {
  if (!fileStructure || fileStructure.length === 0) return 0;

  const keyFiles = ['package.json', 'requirements.txt', '.gitignore', 'README.md'];
  const found = keyFiles.filter(f => fileStructure.includes(f)).length;

  return Math.round((found / keyFiles.length) * 100);
}

module.exports = {
  analyzeRepository,
  detectFrameworks,
  detectTestingStack,
  detectPackageManager,
  detectCICD,
  detectTestStructure,
  detectEnvironmentConfig,
  FRAMEWORK_PATTERNS,
  TESTING_STACK_PATTERNS,
  PACKAGE_MANAGER_PATTERNS,
  CI_CD_PATTERNS,
  TEST_STRUCTURE_PATTERNS,
  ENV_CONFIG_PATTERNS
};
