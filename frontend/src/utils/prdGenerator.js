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
  prd += `**Application Type:** ${formTemplate.title}\n`;
  prd += `**Created:** ${new Date().toLocaleDateString()}\n`;
  prd += `**Status:** Initial Requirements Draft\n\n`;

  // Original idea section
  prd += '## Your Idea\n\n';
  prd += `${idea}\n\n`;

  // Generate sections from template
  prd += '## Requirements\n\n';

  prdTemplate.sections.forEach((section) => {
    // Generate section content using the format function
    const content = section.format(answers);

    // Only include section if it has content
    if (content) {
      prd += `### ${section.heading}\n\n`;
      prd += `${content}\n\n`;
    }
  });

  // Future considerations
  prd += '## Next Steps\n\n';
  prd += '- Detailed feature specification\n';
  prd += '- User research and validation\n';
  prd += '- Technical architecture design\n';
  prd += '- Development timeline and resource planning\n';
  prd += '- Testing and QA strategy\n\n';

  prd += '---\n';
  prd += '*This is an initial requirements document generated from structured inputs. It should be reviewed, refined, and expanded by product and technical teams.*\n';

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
