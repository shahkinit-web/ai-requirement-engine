// qaOutputGenerator.js - Generate structured QA Automation Planning Document
import { buildContextFromAnswers, markStageComplete } from './qaWorkflowContext';

/**
 * Generate QA Planning text from workflow answers.
 * Builds shared workflow context for downstream use.
 * @param {string} appUrl - Application URL from form
 * @param {Object} answers - QA automation form answers
 * @param {Function} onContextBuilt - Callback with built context
 * @returns {string} Formatted QA planning document
 */
export function generateQAPlanText(appUrl, answers, onContextBuilt = null) {
  // Build context that will be shared with other generators
  let context = buildContextFromAnswers(answers);
  context = markStageComplete(context, 'qaplan');

  // Notify parent component of context
  if (onContextBuilt) {
    onContextBuilt(context);
  }
  const sections = [];

  // Project Overview
  sections.push('QA AUTOMATION PLANNING DOCUMENT');
  sections.push('='.repeat(40));
  sections.push('');

  sections.push('PROJECT OVERVIEW');
  sections.push('-'.repeat(20));
  sections.push(`Application: ${appUrl}`);
  sections.push(`Environment: ${answers.environment || 'Not specified'}`);
  sections.push(`');
  sections.push('');

  // Test Scope
  sections.push('TEST SCOPE');
  sections.push('-'.repeat(20));
  sections.push(`Type: ${answers.testType || 'Not specified'}`);
  sections.push(`Test Coverage: ${answers.testType === 'Smoke' ? 'Quick validation of critical paths' : answers.testType === 'Regression' ? 'Full feature coverage' : 'Comprehensive test suite including all scenarios'}`);
  if (answers.existingTests) {
    sections.push(`Existing Tests: ${answers.existingTests}`);
  }
  sections.push('');

  // Browser Coverage
  sections.push('BROWSER COVERAGE');
  sections.push('-'.repeat(20));
  sections.push(`Browsers: ${answers.browsers || 'Not specified'}`);
  sections.push('');

  // Environment Strategy
  sections.push('ENVIRONMENT STRATEGY');
  sections.push('-'.repeat(20));
  sections.push(`Target Environment: ${answers.environment || 'Not specified'}`);
  if (answers.credentials && answers.credentials.toLowerCase() !== 'no') {
    sections.push('Test Credentials: Available');
  } else if (answers.credentials) {
    sections.push(`Test Credentials: ${answers.credentials}`);
  }
  sections.push('');

  // Automation Framework
  sections.push('AUTOMATION FRAMEWORK');
  sections.push('-'.repeat(20));
  sections.push(`Preferred Framework: ${answers.framework || 'Not specified'}`);
  sections.push('');

  // API Testing
  sections.push('API TESTING');
  sections.push('-'.repeat(20));
  if (answers.apiTesting && answers.apiTesting.toLowerCase() === 'yes') {
    sections.push('Requirement: YES - Include API automation tests');
  } else if (answers.apiTesting) {
    sections.push(`Requirement: ${answers.apiTesting}`);
  } else {
    sections.push('Requirement: Not specified');
  }
  sections.push('');

  // Mobile Testing
  sections.push('MOBILE TESTING');
  sections.push('-'.repeat(20));
  if (answers.mobileTesting) {
    sections.push(`Requirement: ${answers.mobileTesting}`);
  } else {
    sections.push('Requirement: Not specified');
  }
  sections.push('');

  // CI/CD Integration
  sections.push('CI/CD INTEGRATION');
  sections.push('-'.repeat(20));
  if (answers.cicd && answers.cicd.toLowerCase() === 'yes') {
    sections.push('Requirement: YES - Configure for CI/CD pipeline');
  } else if (answers.cicd) {
    sections.push(`Requirement: ${answers.cicd}`);
  } else {
    sections.push('Requirement: Not specified');
  }
  sections.push('');

  // File Upload Support
  sections.push('FILE HANDLING');
  sections.push('-'.repeat(20));
  if (answers.fileUpload && answers.fileUpload.toLowerCase() === 'yes') {
    sections.push('File Upload/Download: YES - Include file handling test cases');
  } else if (answers.fileUpload) {
    sections.push(`File Upload/Download: ${answers.fileUpload}`);
  } else {
    sections.push('File Upload/Download: Not specified');
  }
  sections.push('');

  // Risks & Missing Information
  sections.push('RISKS & MISSING INFORMATION');
  sections.push('-'.repeat(20));
  const missingItems = [];
  if (!answers.environment) missingItems.push('- Environment confirmation');
  if (!answers.framework) missingItems.push('- Automation framework selection');
  if (!answers.browsers) missingItems.push('- Browser coverage details');
  if (!answers.testType) missingItems.push('- Test type preference');
  if (!answers.credentials || answers.credentials.toLowerCase() === 'no') missingItems.push('- Test credentials availability');

  if (missingItems.length > 0) {
    sections.push('Items to clarify:');
    missingItems.forEach(item => sections.push(item));
  } else {
    sections.push('All key information provided.');
  }
  sections.push('');

  // Suggested Automation Architecture
  sections.push('SUGGESTED AUTOMATION ARCHITECTURE');
  sections.push('-'.repeat(20));
  sections.push('1. Test Organization');
  sections.push('   - Create separate test suites for smoke vs regression');
  sections.push('   - Organize by feature modules');
  sections.push('   - Use page object model for UI tests');
  sections.push('');
  sections.push('2. Test Data & Setup');
  sections.push('   - Use test credentials for environment setup');
  sections.push('   - Create shared test fixtures');
  sections.push('   - Reset state between test runs');
  sections.push('');
  sections.push('3. Integration Points');
  if (answers.apiTesting && answers.apiTesting.toLowerCase() === 'yes') {
    sections.push('   - Include API testing alongside UI tests');
  }
  if (answers.mobileTesting && answers.mobileTesting.toLowerCase() !== 'no') {
    sections.push('   - Configure mobile test execution');
  }
  if (answers.cicd && answers.cicd.toLowerCase() === 'yes') {
    sections.push('   - Integrate with CI/CD pipeline');
  }
  sections.push('');
  sections.push('4. Reporting & Monitoring');
  sections.push('   - Generate detailed test reports');
  sections.push('   - Track test execution metrics');
  sections.push('   - Monitor flaky tests');
  sections.push('');

  return sections.join('\n');
}

/**
 * Download QA Planning document as text file.
 * @param {string} text - Document text to download
 */
export function downloadQAPlan(text) {
  const element = document.createElement('a');
  const file = new Blob([text], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = 'qa-automation-plan.txt';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}
