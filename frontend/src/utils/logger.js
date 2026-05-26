// logger.js - Centralized logging for workflow visibility

/**
 * Logger for tracking workflow execution, context building, and user actions.
 * Provides visibility into system operation for debugging.
 */

const LOG_LEVELS = {
  DEBUG: 'DEBUG',
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR'
};

class WorkflowLogger {
  constructor() {
    this.logs = [];
    this.enabled = true; // Can be toggled
  }

  /**
   * Add log entry with timestamp and context.
   * @param {string} level - Log level from LOG_LEVELS
   * @param {string} section - Workflow section (detection, context, generation, etc)
   * @param {string} message - Log message
   * @param {Object} data - Optional additional data to log
   */
  log(level, section, message, data = null) {
    if (!this.enabled) return;

    const entry = {
      timestamp: new Date().toISOString(),
      level,
      section,
      message,
      data
    };

    this.logs.push(entry);
    this._printLog(entry);
  }

  /**
   * Log workflow detection.
   * @param {string} input - User input text
   * @param {Object} detection - Detection result { workflow, confidence, detected }
   */
  logWorkflowDetection(input, detection) {
    this.log(
      LOG_LEVELS.INFO,
      'DETECTION',
      `Detected workflow: ${detection.workflow} (confidence: ${detection.confidence.toFixed(2)})`,
      { input: input.substring(0, 100), detection }
    );
  }

  /**
   * Log context building.
   * @param {string} stage - Stage name (qaForm, testCases, architecture, etc)
   * @param {Object} context - Context object
   */
  logContextBuilt(stage, context) {
    this.log(
      LOG_LEVELS.INFO,
      'CONTEXT',
      `Context built for stage: ${stage}`,
      { stage, contextKeys: Object.keys(context) }
    );
  }

  /**
   * Log context passing between stages.
   * @param {string} fromStage - Source stage
   * @param {string} toStage - Target stage
   * @param {boolean} success - Whether context was passed
   */
  logContextPassing(fromStage, toStage, success) {
    const level = success ? LOG_LEVELS.INFO : LOG_LEVELS.WARN;
    this.log(
      level,
      'CONTEXT',
      `Context passing: ${fromStage} → ${toStage} [${success ? 'OK' : 'FAILED'}]`
    );
  }

  /**
   * Log generator execution.
   * @param {string} generatorName - Name of generator (QAPlan, TestCases, etc)
   * @param {boolean} success - Whether generation succeeded
   * @param {Object} params - Generation parameters
   */
  logGeneratorExecution(generatorName, success, params = {}) {
    const level = success ? LOG_LEVELS.INFO : LOG_LEVELS.ERROR;
    this.log(
      level,
      'GENERATOR',
      `${generatorName} generation [${success ? 'SUCCESS' : 'FAILED'}]`,
      { generator: generatorName, params }
    );
  }

  /**
   * Log download action.
   * @param {string} fileName - File being downloaded
   * @param {boolean} success - Whether download succeeded
   */
  logDownload(fileName, success) {
    const level = success ? LOG_LEVELS.INFO : LOG_LEVELS.ERROR;
    this.log(
      level,
      'DOWNLOAD',
      `Download: ${fileName} [${success ? 'SUCCESS' : 'FAILED'}]`,
      { fileName }
    );
  }

  /**
   * Log validation event.
   * @param {string} validationType - What was validated
   * @param {boolean} valid - Whether validation passed
   * @param {Object} details - Validation details
   */
  logValidation(validationType, valid, details = {}) {
    const level = valid ? LOG_LEVELS.INFO : LOG_LEVELS.WARN;
    this.log(
      level,
      'VALIDATION',
      `${validationType} [${valid ? 'PASS' : 'FAIL'}]`,
      { validationType, details }
    );
  }

  /**
   * Print log entry to console.
   * @private
   */
  _printLog(entry) {
    const prefix = `[${entry.timestamp}] [${entry.section}] [${entry.level}]`;
    const style = this._getConsoleStyle(entry.level);

    if (entry.data) {
      console[this._getLevelMethod(entry.level)](
        `%c${prefix} ${entry.message}`,
        style,
        entry.data
      );
    } else {
      console[this._getLevelMethod(entry.level)](
        `%c${prefix} ${entry.message}`,
        style
      );
    }
  }

  /**
   * Map log level to console method.
   * @private
   */
  _getLevelMethod(level) {
    const methods = {
      [LOG_LEVELS.DEBUG]: 'debug',
      [LOG_LEVELS.INFO]: 'info',
      [LOG_LEVELS.WARN]: 'warn',
      [LOG_LEVELS.ERROR]: 'error'
    };
    return methods[level] || 'log';
  }

  /**
   * Get console style for log level.
   * @private
   */
  _getConsoleStyle(level) {
    const styles = {
      [LOG_LEVELS.DEBUG]: 'color: gray; font-weight: normal;',
      [LOG_LEVELS.INFO]: 'color: blue; font-weight: bold;',
      [LOG_LEVELS.WARN]: 'color: orange; font-weight: bold;',
      [LOG_LEVELS.ERROR]: 'color: red; font-weight: bold;'
    };
    return styles[level] || 'color: gray;';
  }

  /**
   * Get all logs captured so far.
   * @returns {Array} Array of log entries
   */
  getLogs() {
    return [...this.logs];
  }

  /**
   * Clear logs.
   */
  clear() {
    this.logs = [];
  }

  /**
   * Export logs as JSON for debugging.
   * @returns {string} JSON string of logs
   */
  exportLogs() {
    return JSON.stringify(this.logs, null, 2);
  }
}

// Create singleton logger instance
export const logger = new WorkflowLogger();

export { LOG_LEVELS };
