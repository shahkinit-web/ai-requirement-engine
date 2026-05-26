// categoryDetection.js - Automatic project category detection with confidence scoring

/**
 * Keyword definitions with weights for each category.
 * Higher weight = stronger signal for that category.
 */
const CATEGORY_KEYWORDS = {
  API: {
    strongKeywords: ['api', 'backend', 'server', 'microservice', 'rest', 'graphql', 'endpoint'],
    weakKeywords: ['webhook', 'integration', 'service']
  },
  BrowserExtension: {
    strongKeywords: ['extension', 'chrome', 'firefox', 'addon', 'plugin'],
    weakKeywords: ['browser']
  },
  MobileApp: {
    strongKeywords: ['mobile', 'ios', 'android', 'iphone', 'ipad', 'react native', 'flutter', 'swift'],
    weakKeywords: ['app', 'phone']
  },
  AutomationTool: {
    strongKeywords: ['automation', 'bot', 'workflow', 'zapier', 'make', 'automate'],
    weakKeywords: ['integrate', 'scheduled', 'cron', 'trigger']
  },
  AITool: {
    strongKeywords: ['ai', 'chatbot', 'gpt', 'machine learning', 'nlp', 'classifier', 'model'],
    weakKeywords: ['analyzer', 'ml', 'neural', 'deep learning']
  },
  DesktopApp: {
    strongKeywords: ['desktop', 'windows', 'macos', 'linux', 'electron'],
    weakKeywords: ['cross-platform', 'application']
  },
  WebApp: {
    strongKeywords: ['website', 'web app', 'platform', 'saas', 'dashboard', 'portal'],
    weakKeywords: ['web', 'online', 'cloud']
  }
};

/**
 * Domain-specific detection that maps to implementation types.
 * These are domain-focused signals that indicate a specific type of application.
 * Returns high confidence match to an implementation type.
 */
const DOMAIN_DETECTION = {
  ocr: {
    keywords: ['ocr', 'document', 'scan', 'extract', 'invoice', 'receipt', 'form recognition', 'text extraction'],
    mapTo: 'WebApp',
    confidence: 0.8
  },
  crm: {
    keywords: ['crm', 'customer relationship', 'sales', 'contact management', 'lead', 'pipeline'],
    mapTo: 'WebApp',
    confidence: 0.75
  }
};

/**
 * Detect application category with confidence scoring.
 * Evaluates all categories and returns top match with confidence level.
 *
 * Confidence bands:
 * - > 0.75: Auto-select (high confidence)
 * - 0.5-0.75: Suggest (medium confidence)
 * - < 0.5: Manual selection (low confidence)
 *
 * @param {string} ideaText - User's project idea description
 * @returns {Object|null} { category, confidence, allScores } or null if text empty
 */
export function detectCategory(ideaText) {
  if (!ideaText || typeof ideaText !== 'string' || ideaText.trim().length === 0) {
    return null;
  }

  const lower = ideaText.toLowerCase();

  // Check domain-specific detection first (highest priority)
  for (const [domain, domainConfig] of Object.entries(DOMAIN_DETECTION)) {
    if (domainConfig.keywords.some(kw => matchKeyword(lower, kw))) {
      return {
        category: domainConfig.mapTo,
        confidence: domainConfig.confidence,
        allScores: {}
      };
    }
  }

  // Score each category
  const scores = {};
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    scores[category] = calculateCategoryScore(lower, keywords);
  }

  // Find best match
  let bestCategory = null;
  let bestScore = 0;

  for (const [category, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category;
    }
  }

  // No meaningful match found
  if (bestScore < 0.1) {
    return null;
  }

  return {
    category: bestCategory,
    confidence: Math.min(bestScore, 1), // Cap at 1.0
    allScores: scores
  };
}

/**
 * Calculate confidence score for a category based on keyword matches.
 * Strong keywords: 0.6 points each
 * Weak keywords: 0.2 points each
 * Max score before normalization: 1.0+ (will be capped at 1.0)
 *
 * @param {string} text - Lowercase idea text
 * @param {Object} keywords - { strongKeywords, weakKeywords }
 * @returns {number} Confidence score 0-1
 */
function calculateCategoryScore(text, keywords) {
  let score = 0;

  // Strong keyword matches (0.6 points each)
  if (keywords.strongKeywords) {
    const strongMatches = keywords.strongKeywords.filter(kw => matchKeyword(text, kw)).length;
    score += strongMatches * 0.6;
  }

  // Weak keyword matches (0.2 points each)
  if (keywords.weakKeywords) {
    const weakMatches = keywords.weakKeywords.filter(kw => matchKeyword(text, kw)).length;
    score += weakMatches * 0.2;
  }

  return score;
}

/**
 * Check if keyword appears in text using word boundary matching.
 * Avoids partial word matches (e.g., "app" won't match "application").
 *
 * @param {string} text - Lowercase text to search
 * @param {string} keyword - Keyword to find
 * @returns {boolean} True if keyword found as whole word/phrase
 */
function matchKeyword(text, keyword) {
  // For multi-word phrases, search as substring
  if (keyword.includes(' ')) {
    return text.includes(keyword);
  }
  // For single words, use word boundary
  const pattern = new RegExp(`\\b${keyword}\\b`);
  return pattern.test(text);
}

/**
 * Determine confidence band based on score.
 * HIGH: >0.75 - auto-select
 * MEDIUM: 0.5-0.75 - suggest
 * LOW: <0.5 - manual selection
 *
 * @param {number} confidence - Confidence score 0-1
 * @returns {string} 'HIGH', 'MEDIUM', or 'LOW'
 */
export function getConfidenceBand(confidence) {
  if (confidence > 0.75) return 'HIGH';
  if (confidence >= 0.5) return 'MEDIUM';
  return 'LOW';
}

/**
 * Get user-friendly description of detected category.
 * @param {string} category - Category ID
 * @returns {string} User-friendly name
 */
export function getCategoryLabel(category) {
  const labels = {
    'WebApp': 'Web Application',
    'MobileApp': 'Mobile Application',
    'DesktopApp': 'Desktop Application',
    'API': 'API / Backend Service',
    'AITool': 'AI Tool',
    'AutomationTool': 'Automation Tool',
    'BrowserExtension': 'Browser Extension'
  };
  return labels[category] || category;
}

/**
 * Format confidence as percentage for display.
 * @param {number} confidence - Confidence score 0-1
 * @returns {number} Percentage 0-100
 */
export function getConfidencePercent(confidence) {
  return Math.round(confidence * 100);
}
