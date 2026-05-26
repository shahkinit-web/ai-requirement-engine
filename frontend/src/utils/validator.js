// validator.js - Input and output validation utilities

/**
 * Validate user input before processing.
 * Checks for empty, whitespace-only, and malformed inputs.
 */

/**
 * Validate non-empty string input.
 * @param {string} input - User input
 * @param {string} fieldName - Field name for error messages
 * @returns {Object} { valid: boolean, error: string|null }
 */
export function validateInput(input, fieldName = 'Input') {
  if (!input) {
    return { valid: false, error: `${fieldName} is required` };
  }

  if (typeof input !== 'string') {
    return { valid: false, error: `${fieldName} must be text` };
  }

  if (input.trim().length === 0) {
    return { valid: false, error: `${fieldName} cannot be empty or just spaces` };
  }

  return { valid: true, error: null };
}

/**
 * Validate URL format.
 * @param {string} url - URL to validate
 * @returns {Object} { valid: boolean, error: string|null }
 */
export function validateUrl(url) {
  const inputCheck = validateInput(url, 'URL');
  if (!inputCheck.valid) {
    return inputCheck;
  }

  try {
    new URL(url);
    return { valid: true, error: null };
  } catch (err) {
    return { valid: false, error: 'Invalid URL format' };
  }
}

/**
 * Validate form answers object has required fields.
 * @param {Object} answers - Form answers
 * @param {Array} requiredFields - Array of field names that must be present
 * @returns {Object} { valid: boolean, errors: Array<string> }
 */
export function validateFormAnswers(answers, requiredFields = []) {
  const errors = [];

  if (!answers || typeof answers !== 'object') {
    return { valid: false, errors: ['Answers object is invalid'] };
  }

  for (const field of requiredFields) {
    const value = answers[field];
    const validation = validateInput(value, field);
    if (!validation.valid) {
      errors.push(validation.error);
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate generated output is not empty.
 * @param {string} output - Generated text output
 * @param {string} outputType - Name of output type (QAPlan, TestCases, etc)
 * @returns {Object} { valid: boolean, error: string|null }
 */
export function validateGeneratedOutput(output, outputType = 'Output') {
  if (!output) {
    return { valid: false, error: `${outputType} generation failed (null output)` };
  }

  if (typeof output !== 'string') {
    return { valid: false, error: `${outputType} generation failed (invalid type)` };
  }

  if (output.trim().length === 0) {
    return { valid: false, error: `${outputType} generation produced empty content` };
  }

  // Check for minimum content (at least 50 characters)
  if (output.trim().length < 50) {
    return { valid: false, error: `${outputType} generation produced insufficient content` };
  }

  return { valid: true, error: null };
}

/**
 * Validate workflow context is valid and complete.
 * @param {Object} context - Workflow context
 * @param {Array} requiredKeys - Keys that must be present in context
 * @returns {Object} { valid: boolean, missing: Array<string> }
 */
export function validateWorkflowContext(context, requiredKeys = []) {
  const missing = [];

  if (!context || typeof context !== 'object') {
    return { valid: false, missing: ['Context object is invalid'] };
  }

  for (const key of requiredKeys) {
    if (!(key in context) || context[key] === undefined || context[key] === null) {
      missing.push(key);
    }
  }

  return {
    valid: missing.length === 0,
    missing
  };
}

/**
 * Sanitize user input to prevent injection issues.
 * Removes dangerous characters but keeps content readable.
 * @param {string} input - User input
 * @returns {string} Sanitized input
 */
export function sanitizeInput(input) {
  if (!input || typeof input !== 'string') {
    return '';
  }

  // Remove null bytes
  let sanitized = input.replace(/\0/g, '');

  // Replace multiple spaces with single space
  sanitized = sanitized.replace(/\s+/g, ' ');

  // Trim
  sanitized = sanitized.trim();

  return sanitized;
}

/**
 * Check if all QA form sections have responses.
 * @param {Object} answers - QA form answers
 * @returns {Object} { complete: boolean, missingFields: Array<string> }
 */
export function validateQAFormCompleteness(answers) {
  const requiredFields = [
    'appUrl',
    'appType',
    'browsers',
    'testScope',
    'cicdRequired'
  ];

  const missingFields = [];

  for (const field of requiredFields) {
    const value = answers[field];
    if (!value || (typeof value === 'string' && value.trim().length === 0)) {
      missingFields.push(field);
    }
  }

  return {
    complete: missingFields.length === 0,
    missingFields
  };
}
