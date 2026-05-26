// index.js - Express server with API endpoints

const express = require('express');
const cors = require('cors');
const { createProject, getProject, updateProject, getAllProjects } = require('./storage');

// Create Express app
const app = express();

// Middleware: parse JSON from request body
app.use(express.json());

// Middleware: allow requests from other domains (frontend on different port)
app.use(cors());

// ============================================
// ENDPOINT 1: CREATE PROJECT (POST)
// ============================================
// POST /api/projects
// User sends: { idea: "I want to build..." }
// We return: { id, idea, category, answers, createdAt, updatedAt }
app.post('/api/projects', (req, res) => {
  try {
    const { idea } = req.body;

    // Validate input
    if (!idea || idea.trim() === '') {
      return res.status(400).json({ error: 'Idea is required' });
    }

    // Create project in storage (JSON file)
    const project = createProject(idea);

    // Send back new project
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// ============================================
// ENDPOINT 2: GET PROJECT (GET)
// ============================================
// GET /api/projects/:id
// Returns: one project by ID
app.get('/api/projects/:id', (req, res) => {
  try {
    const { id } = req.params;

    // Get project from storage
    const project = getProject(id);

    // If not found, return 404
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Send back project
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

// ============================================
// ENDPOINT 3: UPDATE PROJECT (PUT)
// ============================================
// PUT /api/projects/:id
// User sends: { category: "WebApp", answers: {...} }
// We return: updated project
app.put('/api/projects/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { category, answers } = req.body;

    // Update project in storage
    const project = updateProject(id, { category, answers });

    // If not found, return 404
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Send back updated project
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project' });
  }
});

// ============================================
// ENDPOINT 4: GET ALL PROJECTS (GET) - For debugging
// ============================================
// GET /api/projects
// Returns: all projects (useful for testing)
app.get('/api/projects', (req, res) => {
  try {
    const projects = getAllProjects();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// ============================================
// START SERVER
// ============================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✓ Backend ready on http://localhost:${PORT}`);
  console.log(`✓ Data stored in: data/projects.json`);
  console.log('');
  console.log('Endpoints:');
  console.log('  POST   /api/projects       - Create new project');
  console.log('  GET    /api/projects/:id   - Get one project');
  console.log('  PUT    /api/projects/:id   - Update project');
  console.log('  GET    /api/projects       - Get all projects (debug)');
  console.log('');
  console.log('Press Ctrl+C to stop');
});
