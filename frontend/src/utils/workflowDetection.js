// workflowDetection.js - Master Agent Router workflow detection

/**
 * Workflow keywords for detection.
 * Each workflow maps to high-level user intents.
 */
const WORKFLOW_KEYWORDS = {
  QAAutomation: {
    strongKeywords: ['qa automation', 'test automation', 'automated testing', 'playwright', 'selenium', 'cypress', 'test suite', 'automated tests'],
    weakKeywords: ['testing', 'test', 'qa', 'automate tests', 'end-to-end']
  },
  OCRWorkflow: {
    strongKeywords: ['ocr', 'document processing', 'invoice extraction', 'form recognition', 'text extraction'],
    weakKeywords: ['document', 'scan', 'extract']
  },
  TestCaseGeneration: {
    strongKeywords: ['test cases', 'test scenarios', 'test plan', 'test coverage', 'qa test cases'],
    weakKeywords: ['testing strategy', 'test matrix']
  },
  AutomationScript: {
    strongKeywords: ['automation script', 'auto script', 'workflow automation', 'task automation'],
    weakKeywords: ['automate', 'script', 'bot']
  },
  PRDGeneration: {
    strongKeywords: ['prd', 'requirements document', 'requirements spec', 'product requirements', 'specification'],
    weakKeywords: ['requirements', 'spec', 'specifications']
  },
  ApplicationDevelopment: {
    strongKeywords: ['build', 'develop', 'create app', 'build app', 'develop software', 'create software'],
    weakKeywords: ['app', 'software', 'platform', 'tool', 'application']
  }
};

/**
 * Detect workflow type from user input.
 * Returns detected workflow with confidence score.
 * @param {string} inputText - User's workflow request
 * @returns {Object|null} { workflow, confidence } or null
 */
export function detectWorkflow(inputText) {
  if (!inputText || typeof inputText !== 'string' || inputText.trim().length === 0) {
    return null;
  }

  const lower = inputText.toLowerCase();
  const scores = {};

  // Score each workflow
  for (const [workflow, keywords] of Object.entries(WORKFLOW_KEYWORDS)) {
    scores[workflow] = calculateWorkflowScore(lower, keywords);
  }

  // Find best match
  let bestWorkflow = null;
  let bestScore = 0;

  for (const [workflow, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      bestWorkflow = workflow;
    }
  }

  // No confident match or matches multiple equally - default to ApplicationDevelopment
  if (bestScore < 0.3) {
    return {
      workflow: 'ApplicationDevelopment',
      confidence: 0.5, // Medium confidence default
      detected: false
    };
  }

  return {
    workflow: bestWorkflow,
    confidence: Math.min(bestScore, 1),
    detected: true
  };
}

/**
 * Calculate confidence score for a workflow.
 * Strong keywords: 0.6 points, Weak keywords: 0.2 points
 */
function calculateWorkflowScore(text, keywords) {
  let score = 0;

  if (keywords.strongKeywords) {
    const strongMatches = keywords.strongKeywords.filter(kw => matchKeyword(text, kw)).length;
    score += strongMatches * 0.6;
  }

  if (keywords.weakKeywords) {
    const weakMatches = keywords.weakKeywords.filter(kw => matchKeyword(text, kw)).length;
    score += weakMatches * 0.2;
  }

  return score;
}

/**
 * Check if keyword appears in text using word boundary matching.
 */
function matchKeyword(text, keyword) {
  if (keyword.includes(' ')) {
    return text.includes(keyword);
  }
  const pattern = new RegExp(`\\b${keyword}\\b`);
  return pattern.test(text);
}

/**
 * Get user-friendly workflow name.
 */
export function getWorkflowLabel(workflow) {
  const labels = {
    'ApplicationDevelopment': 'Application Development',
    'QAAutomation': 'QA Automation',
    'OCRWorkflow': 'Document Processing (OCR)',
    'TestCaseGeneration': 'Test Case Generation',
    'AutomationScript': 'Automation Script',
    'PRDGeneration': 'PRD Generation'
  };
  return labels[workflow] || workflow;
}

/**
 * Get workflow description for user confirmation.
 */
export function getWorkflowDescription(workflow) {
  const descriptions = {
    'ApplicationDevelopment': 'Build requirements and PRD for a new application',
    'QAAutomation': 'Create automated test cases for QA testing',
    'OCRWorkflow': 'Extract and process data from documents',
    'TestCaseGeneration': 'Generate test cases and test plans',
    'AutomationScript': 'Create automation scripts for repetitive tasks',
    'PRDGeneration': 'Generate product requirements documents'
  };
  return descriptions[workflow] || 'Start workflow';
}
