// storage.js - Handle saving/loading projects from JSON file

const fs = require('fs');
const path = require('path');

// Path to JSON data file
const DATA_FILE = path.join(__dirname, '../data/projects.json');

/**
 * Load all projects from JSON file.
 * Returns empty object if file doesn't exist or is invalid.
 * @returns {Object} Projects indexed by ID
 */
function loadProjects() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return {};
  }
}

/**
 * Save all projects to JSON file.
 * @param {Object} projects - Projects indexed by ID
 */
function saveProjects(projects) {
  try {
    const data = JSON.stringify(projects, null, 2);
    fs.writeFileSync(DATA_FILE, data, 'utf8');
  } catch (error) {
    console.error('Error saving projects:', error.message);
  }
}

/**
 * Create new project with idea.
 * @param {string} idea - User's project idea
 * @returns {Object} New project object with id, idea, category, answers, timestamps
 */
function createProject(idea) {
  const projects = loadProjects();
  const id = Date.now().toString();

  projects[id] = {
    id,
    idea,
    category: null,
    answers: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  saveProjects(projects);
  return projects[id];
}

/**
 * Get project by ID.
 * @param {string} id - Project ID
 * @returns {Object|null} Project object or null if not found
 */
function getProject(id) {
  const projects = loadProjects();
  return projects[id] || null;
}

/**
 * Update project with category and answers.
 * @param {string} id - Project ID
 * @param {Object} updates - Object with category and/or answers to update
 * @returns {Object|null} Updated project object or null if not found
 */
function updateProject(id, updates) {
  const projects = loadProjects();

  if (!projects[id]) {
    return null;
  }

  if (updates.category) {
    projects[id].category = updates.category;
  }
  if (updates.answers) {
    projects[id].answers = updates.answers;
  }

  projects[id].updatedAt = new Date().toISOString();
  saveProjects(projects);
  return projects[id];
}

/**
 * Get all projects.
 * @returns {Object} All projects indexed by ID
 */
function getAllProjects() {
  return loadProjects();
}

// Export functions
module.exports = {
  createProject,
  getProject,
  updateProject,
  getAllProjects
};
