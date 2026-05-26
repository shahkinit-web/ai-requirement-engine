// errorHandler.js - Centralized error handling

/**
 * Error handler for catching and logging application errors.
 * Standardizes error response format across handlers.
 */

const ERROR_TYPES = {
  VALIDATION: 'VALIDATION_ERROR',
  GENERATION: 'GENERATION_ERROR',
  DOWNLOAD: 'DOWNLOAD_ERROR',
  NETWORK: 'NETWORK_ERROR',
  WORKFLOW: 'WORKFLOW_ERROR',
  CONTEXT: 'CONTEXT_ERROR'
};

/**
 * Format error for display and logging.
 * @param {Error|string} error - Error object or message
 * @param {string} type - Error type from ERROR_TYPES
 * @param {string} context - Where error occurred (handler name, function)
 * @returns {Object} Standardized error object
 */
export function handleError(error, type = ERROR_TYPES.GENERATION, context = 'unknown') {
  const errorObj = {
    type,
    context,
    message: error instanceof Error ? error.message : String(error),
    timestamp: new Date().toISOString(),
    stack: error instanceof Error ? error.stack : null
  };

  // Log error for debugging
  console.error(`[${type}] ${context}:`, errorObj);

  return errorObj;
}

/**
 * Create user-friendly error message.
 * @param {Object} errorObj - Error object from handleError
 * @returns {string} User-friendly message
 */
export function getErrorMessage(errorObj) {
  const friendlyMessages = {
    [ERROR_TYPES.VALIDATION]: 'Please check your input and try again.',
    [ERROR_TYPES.GENERATION]: 'Failed to generate output. Please review your answers and try again.',
    [ERROR_TYPES.DOWNLOAD]: 'Failed to download file. Please try again.',
    [ERROR_TYPES.NETWORK]: 'Network error. Please check your connection and try again.',
    [ERROR_TYPES.WORKFLOW]: 'Workflow error. Please start over.',
    [ERROR_TYPES.CONTEXT]: 'Failed to maintain workflow context. Please start over.'
  };

  return friendlyMessages[errorObj.type] || 'An error occurred. Please try again.';
}

export { ERROR_TYPES };
