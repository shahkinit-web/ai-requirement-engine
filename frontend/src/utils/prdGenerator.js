// prdGenerator.js - PRD document generation logic

/**
 * Generate professional PRD document from answers.
 * Creates structured, business-friendly requirement document.
 * @param {string} idea - Original project idea
 * @param {string} category - App type category
 * @param {Object} answers - User answers object
 * @param {Object} formTemplate - Selected form template
 * @param {Object} prdTemplate - PRD generation template
 * @returns {string} Formatted PRD markdown text
 */
export function generatePRDText(idea, category, answers, formTemplate, prdTemplate) {
  if (!prdTemplate) {
    return '# Product Requirements Document\n\nNo template available.';
  }

  let prd = '# Product Requirements Document\n\n';
  prd += `**Type:** ${formTemplate.title}\n`;
  prd += `**Date:** ${new Date().toLocaleDateString()}\n\n`;

  // Original idea section
  prd += '## Project Idea\n\n';
  prd += `${idea}\n\n`;

  // Generate sections from template
  prd += '## Requirements\n\n';

  let hasContent = false;
  prdTemplate.sections.forEach((section) => {
    const content = section.format(answers);

    if (content) {
      hasContent = true;
      prd += `### ${section.heading}\n\n`;
      prd += `${content}\n\n`;
    }
  });

  prd += '---\n';
  prd += '*This requirements document was generated from structured inputs. Review, refine, and expand with additional specifications as needed.*\n';

  return prd;
}

/**
 * Trigger browser download of PRD file.
 * @param {string} prdText - PRD markdown text
 * @param {string} filename - Desired filename (default: requirements.txt)
 */
export function downloadPRD(prdText, filename = 'requirements.txt') {
  const element = document.createElement('a');
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(prdText));
  element.setAttribute('download', filename);
  element.click();
}
