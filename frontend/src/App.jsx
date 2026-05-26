import { useState } from 'react';
import formTemplates from './formTemplates';
import prdTemplates from './prdTemplates';
import { validateAnswers, getCompleteness, isSectionVisible } from './utils/validation';
import { generatePRDText, downloadPRD } from './utils/prdGenerator';
import { APP_TYPES, SCREENS, API_ENDPOINTS } from './utils/constants';
import './App.css';

function App() {
  // Current screen: 'home', 'form', or 'prd'
  const [screen, setScreen] = useState('home');

  // Project data
  const [projectId, setProjectId] = useState(null);
  const [idea, setIdea] = useState('');
  const [category, setCategory] = useState(null);
  const [answers, setAnswers] = useState({});

  // Loading state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ============================================
  // SCREEN 1: HOME - Input idea
  // ============================================
  /**
   * Create new project with idea and transition to type selection.
   * Calls backend POST /api/projects with idea text.
   */
  const handleCreateProject = async () => {
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(API_ENDPOINTS.CREATE_PROJECT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea })
      });

      if (!response.ok) throw new Error('Failed to create project');

      const project = await response.json();
      setProjectId(project.id);
      setScreen('typeSelection');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // SCREEN 1.5: TYPE SELECTION - Choose app type
  // ============================================
  /**
   * Select application type and move to form screen.
   * @param {string} typeId - Selected app type ID
   */
  const handleSelectType = (typeId) => {
    setCategory(typeId);
    setScreen('form');
  };

  // Simple category detection (for future use if auto-suggest added)
  const detectCategory = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes('mobile') || lower.includes('ios') || lower.includes('android')) {
      return 'MobileApp';
    } else if (lower.includes('api') || lower.includes('backend') || lower.includes('server')) {
      return 'API';
    }
    return 'WebApp'; // Default
  };

  // ============================================
  // SCREEN 2: FORM - Fill requirements
  // ============================================
  /**
   * Update answer for a specific form field.
   * @param {string} fieldId - Form section ID
   * @param {string} value - User input text
   */
  const handleAnswerChange = (fieldId, value) => {
    setAnswers({
      ...answers,
      [fieldId]: value
    });
  };

  /**
   * Save form answers and generate PRD.
   * Calls backend PUT /api/projects/:id with category and answers.
   */
  const handleSaveForm = async () => {
    setError(null);
    setLoading(true);

    try {
      const url = API_ENDPOINTS.UPDATE_PROJECT.replace(':id', projectId);
      const response = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, answers })
      });

      if (!response.ok) throw new Error('Failed to save project');
      setScreen('prd');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // SCREEN 3: PRD - Show results
  // ============================================
  /**
   * Generate formatted PRD text from current project state.
   * @returns {string} Formatted PRD markdown text
   */
  const getPRDText = () => {
    return generatePRDText(idea, category, answers, formTemplates[category], prdTemplates[category]);
  };

  /**
   * Generate PRD and trigger browser download as text file.
   */
  const handleDownloadPRD = () => {
    const text = getPRDText();
    downloadPRD(text);
  };

  // ============================================
  // RENDER
  // ============================================
  return (
    <div className="container">
      {/* SCREEN 1: HOME */}
      {screen === 'home' && (
        <div className="screen">
          <h1>AI Requirement Discovery</h1>
          <p className="subtitle">Describe your software idea</p>

          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="E.g., I want to build a todo app for teams, an e-commerce platform, a mobile expense tracker..."
            className="idea-input"
          />

          {error && <div className="error">{error}</div>}

          <button
            onClick={handleCreateProject}
            disabled={!idea.trim() || loading}
            className="btn-primary"
          >
            {loading ? 'Creating...' : 'Continue'}
          </button>
        </div>
      )}

      {/* SCREEN 1.5: TYPE SELECTION */}
      {screen === 'typeSelection' && (
        <div className="screen">
          <h1>Choose Application Type</h1>
          <p className="subtitle">What kind of software are you building?</p>

          <div className="type-grid">
            {APP_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => handleSelectType(type.id)}
                className="type-card"
              >
                {type.label}
              </button>
            ))}
          </div>

          {error && <div className="error">{error}</div>}

          <div className="form-actions">
            <button onClick={() => setScreen('home')} className="btn-secondary">Back</button>
          </div>
        </div>
      )}

      {/* SCREEN 2: FORM */}
      {screen === 'form' && category && (() => {
        const sections = formTemplates[category]?.sections || [];
        const warnings = validateAnswers(category, answers, sections);
        const completeness = getCompleteness(answers, sections);
        const hasErrors = warnings.some(w => w.type === 'error');

        return (
          <div className="screen">
            <div className="header">
              <h1>{formTemplates[category].title}</h1>
              <button onClick={() => setScreen('typeSelection')} className="btn-back">← Back</button>
            </div>

            <div className="completeness-bar">
              <div className="completeness-label">
                <span>Completeness: {completeness}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${completeness}%` }}></div>
              </div>
            </div>

            {warnings.length > 0 && (
              <div className="validation-warnings">
                <h3>⚠️ Requirements to Complete</h3>
                <ul>
                  {warnings.map((warning, idx) => (
                    <li key={idx} className={`warning-${warning.type}`}>
                      {warning.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="form-sections">
              {sections.filter(section => isSectionVisible(section, answers)).map((section) => (
                <div key={section.id} className="form-section">
                  <div className="section-header">
                    <h3>{section.question}</h3>
                    {(section.required || (section.requiredIf && isSectionVisible(section))) && (
                      <span className="required-badge">Required</span>
                    )}
                  </div>
                  <p className="explanation">ℹ️ {section.explanation}</p>

                  {section.whyItMatters && (
                    <p className="why-it-matters"><strong>Why:</strong> {section.whyItMatters}</p>
                  )}

                  {section.examples && (
                    <p className="examples"><strong>Examples:</strong> {section.examples}</p>
                  )}

                  {section.recommendedOptions && (
                    <p className="recommended"><strong>Suggestion:</strong> {section.recommendedOptions}</p>
                  )}

                  <textarea
                    value={answers[section.id] || ''}
                    onChange={(e) => handleAnswerChange(section.id, e.target.value)}
                    placeholder={section.placeholder}
                    className="form-input"
                    rows={3}
                  />
                </div>
              ))}
            </div>

            {error && <div className="error">{error}</div>}

            <div className="form-actions">
              <button onClick={() => setScreen('home')} className="btn-secondary">Back</button>
              <button
                onClick={handleSaveForm}
                disabled={loading || hasErrors}
                className="btn-primary"
                title={hasErrors ? 'Complete all required fields first' : ''}
              >
                {loading ? 'Saving...' : 'Generate PRD'}
              </button>
            </div>
          </div>
        );
      })()}

      {/* SCREEN 3: PRD */}
      {screen === 'prd' && (
        <div className="screen">
          <div className="header">
            <h1>Your Requirements Document</h1>
            <button onClick={() => setScreen('form')} className="btn-back">← Edit</button>
          </div>

          <div className="prd-preview">
            <pre>{getPRDText()}</pre>
          </div>

          {error && <div className="error">{error}</div>}

          <div className="prd-actions">
            <button onClick={() => setScreen('form')} className="btn-secondary">Edit</button>
            <button onClick={handleDownloadPRD} className="btn-primary">Download PRD</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
