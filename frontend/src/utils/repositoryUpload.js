// repositoryUpload.js - Handle repository file uploads and structure extraction

/**
 * Extract file structure from uploaded files
 * Converts File objects into path and content map
 * @param {FileList} files - Files from input[type="file"]
 * @returns {Promise<Object>} { fileMap, fileStructure, errors }
 */
async function extractRepositoryStructure(files) {
  const fileMap = {};
  const fileStructure = [];
  const errors = [];

  // Key files to extract content from
  const CONTENT_FILES = [
    'package.json',
    'requirements.txt',
    '.env',
    '.env.example',
    '.github/workflows/test.yml',
    '.github/workflows/ci.yml',
    'Jenkinsfile',
    '.gitlab-ci.yml',
    '.circleci/config.yml'
  ];

  try {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const relativePath = file.webkitRelativePath || file.name;

      // Track file structure
      fileStructure.push(relativePath);

      // Extract content for key files
      if (shouldExtractContent(relativePath, CONTENT_FILES)) {
        try {
          const content = await file.text();
          fileMap[relativePath] = content;
        } catch (err) {
          errors.push({
            file: relativePath,
            reason: 'Failed to read file content',
            error: err.message
          });
        }
      }
    }
  } catch (err) {
    errors.push({
      file: 'unknown',
      reason: 'Error processing files',
      error: err.message
    });
  }

  return {
    fileMap,
    fileStructure,
    errors,
    fileCount: files.length
  };
}

/**
 * Check if file should have its content extracted
 * @param {string} filePath - File path
 * @param {Array} contentFiles - List of important files
 * @returns {boolean}
 */
function shouldExtractContent(filePath, contentFiles) {
  return contentFiles.some(cf => filePath.includes(cf));
}

/**
 * Extract package.json content safely
 * @param {string} packageJsonContent - Raw file content
 * @returns {Object} Parsed package.json or empty object
 */
function parsePackageJson(packageJsonContent) {
  try {
    return JSON.parse(packageJsonContent);
  } catch (err) {
    return {};
  }
}

/**
 * Validate repository structure
 * Ensure it looks like a real project
 * @param {Array} fileStructure - File paths
 * @returns {Object} { isValid, reason, score }
 */
function validateRepositoryStructure(fileStructure) {
  let score = 0;
  const reasons = [];

  // Check for key project files
  const hasPackageJson = fileStructure.some(f => f.includes('package.json'));
  const hasGitignore = fileStructure.some(f => f.includes('.gitignore'));
  const hasReadme = fileStructure.some(f => f.includes('README'));
  const hasSrcOrApp = fileStructure.some(f => f.match(/^(src|app|lib)\//i));

  if (hasPackageJson) {
    score += 40;
  } else {
    reasons.push('Missing package.json - not a Node.js project');
  }

  if (hasGitignore) {
    score += 20;
  }

  if (hasReadme) {
    score += 10;
  }

  if (hasSrcOrApp) {
    score += 20;
  } else {
    reasons.push('Missing standard source directory (src/, app/, or lib/)');
  }

  const isValid = score >= 40; // Need at least package.json
  const reason = reasons.length > 0 ? reasons.join('; ') : 'Valid project structure';

  return {
    isValid,
    reason,
    score,
    details: {
      hasPackageJson,
      hasGitignore,
      hasReadme,
      hasSrcOrApp,
      fileCount: fileStructure.length
    }
  };
}

/**
 * Create repository summary from extracted data
 * @param {Object} extracted - Result from extractRepositoryStructure
 * @param {Object} validation - Result from validateRepositoryStructure
 * @returns {Object} Repository summary
 */
function createRepositorySummary(extracted, validation) {
  return {
    extracted: {
      fileCount: extracted.fileCount,
      extractedContentFiles: Object.keys(extracted.fileMap).length,
      errors: extracted.errors
    },
    validation: {
      isValid: validation.isValid,
      validationScore: validation.score,
      validationReason: validation.reason,
      details: validation.details
    },
    structure: {
      totalFiles: extracted.fileStructure.length,
      paths: extracted.fileStructure.slice(0, 20) // First 20 for preview
    }
  };
}

/**
 * Handle file input change event
 * @param {Event} event - HTML input change event
 * @returns {Promise<Object>} Extraction result
 */
async function handleRepositoryUpload(event) {
  const files = event.target.files || [];

  if (files.length === 0) {
    return {
      success: false,
      error: 'No files selected'
    };
  }

  try {
    const extracted = await extractRepositoryStructure(files);
    const validation = validateRepositoryStructure(extracted.fileStructure);
    const summary = createRepositorySummary(extracted, validation);

    return {
      success: validation.isValid,
      extracted,
      validation,
      summary,
      error: validation.isValid ? null : validation.reason
    };
  } catch (err) {
    return {
      success: false,
      error: `Failed to process repository: ${err.message}`
    };
  }
}

/**
 * Convert drag-drop files to repository data
 * @param {DataTransfer} dataTransfer - From dragover/drop event
 * @returns {Promise<Object>} Extraction result
 */
async function handleRepositoryDrop(dataTransfer) {
  const items = dataTransfer.items || [];
  const files = [];

  // Handle drag-drop file list
  for (let i = 0; i < items.length; i++) {
    if (items[i].kind === 'file') {
      const file = items[i].getAsFile();
      if (file) files.push(file);
    }
  }

  if (files.length === 0) {
    return {
      success: false,
      error: 'No files found in dropped content'
    };
  }

  try {
    const extracted = await extractRepositoryStructure(files);
    const validation = validateRepositoryStructure(extracted.fileStructure);
    const summary = createRepositorySummary(extracted, validation);

    return {
      success: validation.isValid,
      extracted,
      validation,
      summary,
      error: validation.isValid ? null : validation.reason
    };
  } catch (err) {
    return {
      success: false,
      error: `Failed to process dropped repository: ${err.message}`
    };
  }
}

/**
 * Create repository context snapshot for passing through workflow
 * @param {Object} extracted - Extraction result
 * @param {Object} repoContext - Repository context from analyzer
 * @returns {Object} Snapshot for workflow
 */
function createRepositoryContextSnapshot(extracted, repoContext) {
  return {
    timestamp: new Date().toISOString(),
    repositoryName: 'uploaded-repository',
    fileCount: extracted.fileStructure.length,
    analysis: repoContext,
    extracted: {
      fileMapKeys: Object.keys(extracted.fileMap),
      fileStructureSample: extracted.fileStructure.slice(0, 50)
    }
  };
}

module.exports = {
  extractRepositoryStructure,
  validateRepositoryStructure,
  createRepositorySummary,
  handleRepositoryUpload,
  handleRepositoryDrop,
  createRepositoryContextSnapshot,
  parsePackageJson
};
