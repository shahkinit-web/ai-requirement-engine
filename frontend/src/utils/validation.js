// validation.js - Requirement validation logic

/**
 * Validate answers against form template requirements.
 * Checks for missing required fields and unmet conditional requirements.
 * @param {string} category - App type category
 * @param {Object} answers - User answers object
 * @param {Array} sections - Form sections from template
 * @returns {Array} Array of validation warnings
 */
export function validateAnswers(category, answers, sections) {
  const warnings = [];

  sections.forEach((section) => {
    // Skip validation if section is not visible to user
    if (!isSectionVisible(section, answers)) {
      return;
    }

    const value = answers[section.id] || '';

    // Check required fields
    if (section.required && !value.trim()) {
      warnings.push({
        type: 'error',
        field: section.id,
        message: section.validationMessage || `${section.question} is required.`
      });
    }

    // Check conditionally required fields (requiredIf)
    if (section.requiredIf) {
      const { dependsOn, expectedValue } = section.requiredIf;
      const dependentValue = answers[dependsOn] || '';
      const isConditionMet = dependentValue.toLowerCase() === expectedValue.toLowerCase();

      if (isConditionMet && !value.trim()) {
        warnings.push({
          type: 'error',
          field: section.id,
          message: section.validationMessage || `${section.question} is required based on your previous answer.`
        });
      }
    }
  });

  return warnings;
}

/**
 * Calculate form completeness percentage.
 * Percentage based on required fields that have been filled.
 * @param {Object} answers - User answers object
 * @param {Array} sections - Form sections from template
 * @returns {number} Completeness percentage 0-100
 */
export function getCompleteness(answers, sections) {
  let requiredCount = 0;
  let filledCount = 0;

  sections.forEach((section) => {
    // Skip hidden fields from completeness calculation
    if (!isSectionVisible(section, answers)) {
      return;
    }

    const value = answers[section.id] || '';

    // Count required fields
    if (section.required) {
      requiredCount++;
      if (value.trim()) filledCount++;
    }

    // Count conditionally required fields
    if (section.requiredIf) {
      const { dependsOn, expectedValue } = section.requiredIf;
      const dependentValue = answers[dependsOn] || '';
      const isConditionMet = dependentValue.toLowerCase() === expectedValue.toLowerCase();

      if (isConditionMet) {
        requiredCount++;
        if (value.trim()) filledCount++;
      }
    }
  });

  return requiredCount > 0 ? Math.round((filledCount / requiredCount) * 100) : 0;
}

/**
 * Check if section should be visible based on conditional display logic.
 * @param {Object} section - Form section
 * @param {Object} answers - User answers object
 * @returns {boolean} True if section should be visible
 */
export function isSectionVisible(section, answers) {
  // No condition = always visible
  if (!section.showIf) return true;

  const { dependsOn, expectedValue } = section.showIf;
  const answerValue = answers[dependsOn] || '';

  // Check if answer exactly matches expected value (case-insensitive)
  return answerValue.toLowerCase() === expectedValue.toLowerCase();
}
