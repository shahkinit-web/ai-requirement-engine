// repositoryContext.js - Structures repository analysis and integrates with workflow context

import { analyzeRepository } from './repositoryAnalysis';

/**
 * Repository context builder
 * Converts analysis results into structured workflow context
 */
class RepositoryContextBuilder {
  constructor(analysis) {
    this.analysis = analysis;
    this.context = {};
  }

  /**
   * Build complete repository context
   * @returns {Object} Structured context for workflow
   */
  build() {
    this.context = {
      type: 'RepositoryIntelligence',
      timestamp: this.analysis.timestamp,
      confidence: this.analysis.confidence,

      // Framework context
      frameworks: {
        primary: this.getPrimaryFramework(),
        detected: this.analysis.frameworks,
        summary: this.getFrameworkSummary()
      },

      // Testing context
      testing: {
        primary: this.getPrimaryTestingStack(),
        detected: this.analysis.testingStack,
        existing: this.analysis.testStructure,
        summary: this.getTestingSummary()
      },

      // Infrastructure context
      infrastructure: {
        packageManager: this.analysis.packageManager,
        cicd: this.analysis.cicd,
        environmentConfig: this.analysis.environmentConfig
      },

      // Recommendations for QA workflow
      recommendations: this.generateRecommendations(),

      // Integration flags for generators
      integrationFlags: this.generateIntegrationFlags()
    };

    return this.context;
  }

  /**
   * Get primary framework (highest confidence)
   * @returns {Object|null}
   */
  getPrimaryFramework() {
    return this.analysis.frameworks[0] || null;
  }

  /**
   * Get primary testing stack (highest confidence)
   * @returns {Object|null}
   */
  getPrimaryTestingStack() {
    return this.analysis.testingStack[0] || null;
  }

  /**
   * Generate text summary of frameworks
   * @returns {string}
   */
  getFrameworkSummary() {
    if (this.analysis.frameworks.length === 0) {
      return 'No framework detected';
    }

    const items = this.analysis.frameworks
      .map(f => `${f.framework} (${f.confidence}% confidence)`)
      .join(', ');

    return `Detected: ${items}`;
  }

  /**
   * Generate text summary of testing setup
   * @returns {string}
   */
  getTestingSummary() {
    const parts = [];

    if (this.analysis.testingStack.length > 0) {
      const stack = this.analysis.testingStack[0];
      parts.push(`Framework: ${stack.stack}`);
    }

    if (this.analysis.testStructure.length > 0) {
      const structures = this.analysis.testStructure
        .map(s => s.structure)
        .join(', ');
      parts.push(`Structure: ${structures}`);
    } else {
      parts.push('Structure: None detected');
    }

    return parts.join('; ');
  }

  /**
   * Generate recommendations based on repository analysis
   * @returns {Array}
   */
  generateRecommendations() {
    const recommendations = [];

    // Framework recommendations
    if (this.analysis.frameworks.length === 0) {
      recommendations.push({
        type: 'framework',
        priority: 'info',
        message: 'No frontend framework detected. Ensure project uses standard web patterns.'
      });
    }

    // Testing stack recommendations
    if (this.analysis.testingStack.length === 0) {
      recommendations.push({
        type: 'testing',
        priority: 'warning',
        message: 'No testing framework detected. Consider adding Playwright for QA automation.'
      });
    } else if (
      this.analysis.testingStack[0].stack !== 'Playwright' &&
      !this.analysis.testingStack.some(t => t.stack === 'Playwright')
    ) {
      recommendations.push({
        type: 'testing',
        priority: 'info',
        message: `Current testing stack: ${this.analysis.testingStack[0].stack}. Can add Playwright alongside.`
      });
    }

    // Package manager recommendations
    if (this.analysis.packageManager.confidence === 0) {
      recommendations.push({
        type: 'infrastructure',
        priority: 'warning',
        message: 'Package manager not detected. Ensure package-lock.json or yarn.lock exists.'
      });
    }

    // CI/CD recommendations
    if (this.analysis.cicd.length === 0) {
      recommendations.push({
        type: 'infrastructure',
        priority: 'info',
        message: 'No CI/CD configuration found. Consider adding GitHub Actions or similar for automated testing.'
      });
    }

    // Test structure recommendations
    if (this.analysis.testStructure.length === 0) {
      recommendations.push({
        type: 'structure',
        priority: 'info',
        message: 'No existing test structure detected. Will create new tests/ directory for Playwright tests.'
      });
    }

    // Config recommendations
    if (this.analysis.environmentConfig.length === 0) {
      recommendations.push({
        type: 'config',
        priority: 'info',
        message: 'No environment configuration files found. Will use default config patterns.'
      });
    }

    return recommendations;
  }

  /**
   * Generate integration flags for QA generators
   * These tell generators how to adapt their output
   * @returns {Object}
   */
  generateIntegrationFlags() {
    const primary = this.getPrimaryFramework();
    const primaryTesting = this.getPrimaryTestingStack();

    return {
      // Playwright project generation flags
      playwrightProject: {
        // Align with existing test structure or create new
        reuseExistingTestFolder: this.analysis.testStructure.length > 0,
        existingTestFolder: this.getExistingTestFolder(),

        // Use existing package manager
        packageManager: this.analysis.packageManager.key,

        // Avoid duplicate configs
        hasExistingConfig: primaryTesting && primaryTesting.stack === 'Playwright',
        existingConfigPath: this.getPlaywrightConfigPath(),

        // Framework context for selectors and patterns
        targetFramework: primary ? primary.framework : 'web',
        targetFrameworkKey: primary ? primary.key : 'generic'
      },

      // Playwright code generation flags
      playwrightCode: {
        // Use framework-specific patterns
        frameworkType: primary ? primary.key : 'generic',
        useFrameworkPatterns: primary !== null,

        // Fixture and config locations
        configPath: this.getConfigPath(),
        fixturesPath: this.getFixturesPath(),

        // Import style
        useES6Modules: this.shouldUseES6Modules()
      },

      // Architecture recommendations
      architecture: {
        existingTestingStack: primaryTesting ? primaryTesting.stack : 'none',
        suggestIntegrationWith: primaryTesting ? primaryTesting.stack : 'new',
        packageManager: this.analysis.packageManager.key
      }
    };
  }

  /**
   * Determine if existing test folder should be reused
   * @returns {string|null}
   */
  getExistingTestFolder() {
    const testDirs = ['tests/', 'test/', '__tests__/', 'e2e/', 'cypress/'];
    // Would need actual file structure to determine
    // For now, return common pattern
    return 'tests/';
  }

  /**
   * Get path to existing Playwright config if it exists
   * @returns {string|null}
   */
  getPlaywrightConfigPath() {
    if (
      this.getPrimaryTestingStack() &&
      this.getPrimaryTestingStack().stack === 'Playwright'
    ) {
      return './playwright.config.js';
    }
    return null;
  }

  /**
   * Get configuration folder path
   * @returns {string}
   */
  getConfigPath() {
    const hasConfig = this.analysis.environmentConfig.some(c => c.key === 'config_folder');
    return hasConfig ? './config' : './config';
  }

  /**
   * Get fixtures folder path
   * @returns {string}
   */
  getFixturesPath() {
    return './fixtures';
  }

  /**
   * Determine if project uses ES6 modules
   * @returns {boolean}
   */
  shouldUseES6Modules() {
    const primary = this.getPrimaryFramework();
    // React, Vue, Next.js typically use ES6 modules
    if (!primary) return true; // Default to ES6

    const es6Frameworks = ['react', 'nextjs', 'vue'];
    return es6Frameworks.includes(primary.key);
  }

  /**
   * Generate summary report
   * @returns {string}
   */
  generateReport() {
    const lines = [];

    lines.push('# Repository Intelligence Report');
    lines.push('');

    lines.push('## Frameworks');
    if (this.analysis.frameworks.length > 0) {
      this.analysis.frameworks.forEach(f => {
        lines.push(`- ${f.framework}: ${f.confidence}% confidence`);
      });
    } else {
      lines.push('- No framework detected');
    }
    lines.push('');

    lines.push('## Testing Stack');
    if (this.analysis.testingStack.length > 0) {
      this.analysis.testingStack.forEach(t => {
        lines.push(`- ${t.stack}: ${t.confidence}% confidence`);
      });
    } else {
      lines.push('- No testing framework detected');
    }
    lines.push('');

    lines.push('## Test Structure');
    if (this.analysis.testStructure.length > 0) {
      this.analysis.testStructure.forEach(s => {
        lines.push(`- ${s.structure}: ${s.confidence}% confidence`);
      });
    } else {
      lines.push('- No existing test structure detected');
    }
    lines.push('');

    lines.push('## Infrastructure');
    lines.push(`- Package Manager: ${this.analysis.packageManager.manager}`);
    if (this.analysis.cicd.length > 0) {
      this.analysis.cicd.forEach(c => {
        lines.push(`- CI/CD: ${c.cicd}`);
      });
    } else {
      lines.push('- CI/CD: Not configured');
    }
    lines.push('');

    lines.push('## Recommendations');
    this.generateRecommendations().forEach(rec => {
      lines.push(`- [${rec.priority.toUpperCase()}] ${rec.message}`);
    });

    return lines.join('\n');
  }
}

/**
 * Analyze repository and return structured context
 * @param {Object} fileMap - Map of file paths to content
 * @param {Array} fileStructure - List of file paths
 * @returns {Object} Repository context ready for QA workflow
 */
function buildRepositoryContext(fileMap, fileStructure) {
  const analysis = analyzeRepository(fileMap, fileStructure);
  const builder = new RepositoryContextBuilder(analysis);
  return builder.build();
}

/**
 * Create repository summary report
 * @param {Object} fileMap - File content map
 * @param {Array} fileStructure - File paths
 * @returns {string} Markdown report
 */
function generateRepositorySummary(fileMap, fileStructure) {
  const analysis = analyzeRepository(fileMap, fileStructure);
  const builder = new RepositoryContextBuilder(analysis);
  return builder.generateReport();
}

module.exports = {
  RepositoryContextBuilder,
  buildRepositoryContext,
  generateRepositorySummary
};
