import { useState } from 'react';
import formTemplates from './formTemplates';
import prdTemplates from './prdTemplates';
import workflowTemplates from './workflowTemplates';
import { validateAnswers, getCompleteness, isSectionVisible } from './utils/validation';
import { generatePRDText, downloadPRD } from './utils/prdGenerator';
import { generateQAPlanText, downloadQAPlan } from './utils/qaOutputGenerator';
import { generateTestCasesText, downloadTestCases } from './utils/testCaseGenerator';
import { generateArchitectureText, downloadArchitecture } from './utils/automationArchitectureGenerator';
import { generatePlaywrightProjectText, downloadPlaywrightProject } from './utils/playwrightProjectGenerator';
import { generatePlaywrightCodeText, downloadPlaywrightCode } from './utils/playwrightCodeGenerator';
import { detectCategory, getCategoryLabel, getConfidenceBand, getConfidencePercent } from './utils/categoryDetection';
import { detectWorkflow, getWorkflowLabel, getWorkflowDescription } from './utils/workflowDetection';
import { APP_TYPES, SCREENS, API_ENDPOINTS } from './utils/constants';
import { handleError, getErrorMessage, ERROR_TYPES } from './utils/errorHandler';
import { logger } from './utils/logger';
import './App.css';

function App() {
  // Current screen: 'home', 'form', or 'prd'
  const [screen, setScreen] = useState('home');

  // Project data
  const [projectId, setProjectId] = useState(null);
  const [idea, setIdea] = useState('');
  const [category, setCategory] = useState(null);
  const [answers, setAnswers] = useState({});

  // Detection state
  const [detectedCategory, setDetectedCategory] = useState(null);
  const [detectionConfidence, setDetectionConfidence] = useState(null);

  // Workflow state
  const [workflow, setWorkflow] = useState(null);
  const [detectedWorkflow, setDetectedWorkflow] = useState(null);
  const [workflowConfidence, setWorkflowConfidence] = useState(null);

  // QA Automation state
  const [qaAppUrl, setQaAppUrl] = useState('');
  const [workflowContext, setWorkflowContext] = useState(null);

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
      // Detect workflow from user input
      const workflowDetection = detectWorkflow(idea);

      // Log detection for visibility
      logger.logWorkflowDetection(idea, workflowDetection);

      setDetectedWorkflow(workflowDetection.workflow);
      setWorkflowConfidence(workflowDetection.confidence);

      // For ApplicationDevelopment, create project (original flow)
      if (workflowDetection.workflow === 'ApplicationDevelopment') {
        const response = await fetch(API_ENDPOINTS.CREATE_PROJECT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idea })
        });

        if (!response.ok) throw new Error('Failed to create project');

        const project = await response.json();
        setProjectId(project.id);
        setWorkflow('ApplicationDevelopment');

        // Auto-detect category from idea
        const detection = detectCategory(idea);

        if (detection) {
          setDetectedCategory(detection.category);
          setDetectionConfidence(detection.confidence);

          const band = getConfidenceBand(detection.confidence);

          if (band === 'HIGH') {
            setCategory(detection.category);
            setScreen('form');
          } else {
            setScreen('typeSelection');
          }
        } else {
          setScreen('typeSelection');
        }
      } else {
        // For other workflows, show confirmation screen
        setWorkflow(workflowDetection.workflow);
        setScreen('workflowConfirmation');
      }
    } catch (err) {
      const errorObj = handleError(err, ERROR_TYPES.WORKFLOW, 'handleCreateProject');
      setError(getErrorMessage(errorObj));
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // WORKFLOW CONFIRMATION - Confirm detected workflow
  // ============================================
  const handleConfirmWorkflow = () => {
    // Route to workflow-specific form
    if (workflow === 'QAAutomation') {
      setScreen('qaForm');
      logger.log('INFO', 'WORKFLOW', 'Confirmed QAAutomation workflow');
    } else {
      // Defensive error: unknown workflow should not reach here
      // (only QAAutomation and ApplicationDevelopment are supported)
      const errorObj = handleError(
        new Error(`Unsupported workflow: ${workflow}`),
        ERROR_TYPES.WORKFLOW,
        'handleConfirmWorkflow'
      );
      setError(getErrorMessage(errorObj));
      // Reset to home
      setScreen('home');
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
  // QA AUTOMATION OUTPUT
  // ============================================
  /**
   * Generate QA Planning text from workflow answers.
   * @returns {string} Formatted QA planning document
   */
  const getQAPlanText = () => {
    return generateQAPlanText(qaAppUrl, answers, (context) => {
      setWorkflowContext(context);
    });
  };

  /**
   * Generate QA plan and trigger browser download.
   */
  const handleDownloadQAPlan = () => {
    try {
      setError(null);
      const text = getQAPlanText();
      if (!text || text.trim().length === 0) {
        throw new Error('QA plan generation produced empty output');
      }
      logger.logGeneratorExecution('QAPlan', true);
      downloadQAPlan(text);
      logger.logDownload('qa-automation-plan.txt', true);
    } catch (err) {
      const errorObj = handleError(err, ERROR_TYPES.GENERATION, 'handleDownloadQAPlan');
      setError(getErrorMessage(errorObj));
      logger.logDownload('qa-automation-plan.txt', false);
    }
  };

  /**
   * Generate QA plan and transition to output screen.
   */
  const handleGenerateQAPlan = () => {
    setQaAppUrl(answers.appUrl || 'Unknown');
    setScreen('qaOutput');
  };

  /**
   * Generate test cases from QA answers.
   * @returns {string} Formatted test cases document
   */
  const getTestCasesText = () => {
    return generateTestCasesText(qaAppUrl, answers, workflowContext, (context) => {
      setWorkflowContext(context);
    });
  };

  /**
   * Download test cases and trigger browser download.
   */
  const handleDownloadTestCases = () => {
    try {
      setError(null);
      const text = getTestCasesText();
      if (!text || text.trim().length === 0) {
        throw new Error('Test cases generation produced empty output');
      }
      logger.logGeneratorExecution('TestCases', true);
      downloadTestCases(text);
      logger.logDownload('test-cases.txt', true);
    } catch (err) {
      const errorObj = handleError(err, ERROR_TYPES.GENERATION, 'handleDownloadTestCases');
      setError(getErrorMessage(errorObj));
      logger.logDownload('test-cases.txt', false);
    }
  };

  /**
   * Generate test cases and transition to output screen.
   */
  const handleGenerateTestCases = () => {
    setScreen('testCasesOutput');
  };

  /**
   * Generate automation architecture from QA answers.
   * @returns {string} Formatted architecture document
   */
  const getArchitectureText = () => {
    return generateArchitectureText(qaAppUrl, answers, workflowContext, (context) => {
      setWorkflowContext(context);
    });
  };

  /**
   * Download architecture recommendations.
   */
  const handleDownloadArchitecture = () => {
    try {
      setError(null);
      const text = getArchitectureText();
      if (!text || text.trim().length === 0) {
        throw new Error('Architecture generation produced empty output');
      }
      logger.logGeneratorExecution('Architecture', true);
      downloadArchitecture(text);
      logger.logDownload('architecture-recommendations.txt', true);
    } catch (err) {
      const errorObj = handleError(err, ERROR_TYPES.GENERATION, 'handleDownloadArchitecture');
      setError(getErrorMessage(errorObj));
      logger.logDownload('architecture-recommendations.txt', false);
    }
  };

  /**
   * Generate architecture and transition to output screen.
   */
  const handleGenerateArchitecture = () => {
    setScreen('architectureOutput');
  };

  /**
   * Generate Playwright project skeleton from QA answers.
   * @returns {string} Formatted project skeleton document
   */
  const getPlaywrightProjectText = () => {
    return generatePlaywrightProjectText(qaAppUrl, answers, workflowContext, (context) => {
      setWorkflowContext(context);
    });
  };

  /**
   * Download Playwright project skeleton.
   */
  const handleDownloadPlaywrightProject = () => {
    try {
      setError(null);
      const text = getPlaywrightProjectText();
      if (!text || text.trim().length === 0) {
        throw new Error('Playwright project generation produced empty output');
      }
      logger.logGeneratorExecution('PlaywrightProject', true);
      downloadPlaywrightProject(text);
      logger.logDownload('playwright-project-skeleton.txt', true);
    } catch (err) {
      const errorObj = handleError(err, ERROR_TYPES.GENERATION, 'handleDownloadPlaywrightProject');
      setError(getErrorMessage(errorObj));
      logger.logDownload('playwright-project-skeleton.txt', false);
    }
  };

  /**
   * Generate Playwright project and transition to output screen.
   */
  const handleGeneratePlaywrightProject = () => {
    setScreen('playwrightOutput');
  };

  /**
   * Generate Playwright starter code from QA answers.
   * @returns {string} Formatted starter code document
   */
  const getPlaywrightCodeText = () => {
    return generatePlaywrightCodeText(qaAppUrl, answers, workflowContext, (context) => {
      setWorkflowContext(context);
    });
  };

  /**
   * Download Playwright starter code.
   */
  const handleDownloadPlaywrightCode = () => {
    try {
      setError(null);
      const text = getPlaywrightCodeText();
      if (!text || text.trim().length === 0) {
        throw new Error('Playwright code generation produced empty output');
      }
      logger.logGeneratorExecution('PlaywrightCode', true);
      downloadPlaywrightCode(text);
      logger.logDownload('playwright-starter-code.txt', true);
    } catch (err) {
      const errorObj = handleError(err, ERROR_TYPES.GENERATION, 'handleDownloadPlaywrightCode');
      setError(getErrorMessage(errorObj));
      logger.logDownload('playwright-starter-code.txt', false);
    }
  };

  /**
   * Generate Playwright starter code and transition to output screen.
   */
  const handleGeneratePlaywrightCode = () => {
    setScreen('playwrightCodeOutput');
  };

  // ============================================
  // RENDER
  // ============================================
  return (
    <div className="container">
      {/* SCREEN 1: HOME */}
      {screen === 'home' && (
        <div className="screen">
          <h1>Master Agent Router</h1>
          <p className="subtitle">What do you want to build or create?</p>

          <div className="info-box">
            <p>Tell us your request and we'll route you to the right workflow:</p>
            <ul>
              <li><strong>Build an app:</strong> "Create a CRM platform", "Build OCR software"</li>
              <li><strong>Create tests:</strong> "QA automation for SocialPilot", "Test cases for checkout"</li>
              <li><strong>Generate specs:</strong> "Create PRD for my product", "Requirements document"</li>
              <li><strong>Automate tasks:</strong> "Script for daily reports", "Automation workflow"</li>
            </ul>
          </div>

          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="E.g., Build an OCR system for invoices, Create QA automation for my app, Generate test cases..."
            className="idea-input"
          />

          {error && <div className="error">{error}</div>}

          <button
            onClick={handleCreateProject}
            disabled={!idea.trim() || loading}
            className="btn-primary"
          >
            {loading ? 'Detecting...' : 'Continue'}
          </button>
        </div>
      )}

      {/* WORKFLOW CONFIRMATION */}
      {screen === 'workflowConfirmation' && workflow && (
        <div className="screen">
          <h1>Detected Workflow</h1>
          <p className="subtitle">Is this what you want to do?</p>

          <div className="workflow-card">
            <h2>{getWorkflowLabel(workflow)}</h2>
            <p>{getWorkflowDescription(workflow)}</p>
            {workflowConfidence && (
              <p className="confidence">
                Confidence: {Math.round(workflowConfidence * 100)}%
              </p>
            )}
          </div>

          {error && <div className="error">{error}</div>}

          <div className="form-actions">
            <button onClick={() => setScreen('home')} className="btn-secondary">
              Back
            </button>
            <button onClick={handleConfirmWorkflow} className="btn-primary">
              Continue with {getWorkflowLabel(workflow)}
            </button>
          </div>
        </div>
      )}

      {/* QA AUTOMATION FORM */}
      {screen === 'qaForm' && workflow === 'QAAutomation' && (() => {
        const qaTemplate = workflowTemplates.QAAutomation;
        const sections = qaTemplate.sections || [];
        const warnings = validateAnswers(workflow, answers, sections);
        const completeness = getCompleteness(answers, sections);
        const hasErrors = warnings.some(w => w.type === 'error');

        return (
          <div className="screen">
            <div className="header">
              <h1>{qaTemplate.title}</h1>
              <button onClick={() => setScreen('home')} className="btn-back">← Home</button>
            </div>

            <p className="workflow-subtitle">{qaTemplate.description}</p>

            <div className="completeness-bar">
              <div className="completeness-label">
                <span>Progress: {completeness}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${completeness}%` }}></div>
              </div>
            </div>

            {warnings.length > 0 && (
              <div className="validation-warnings">
                <h3>⚠️ Required Fields</h3>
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
              {sections.map((section) => (
                <div key={section.id} className="form-section">
                  <div className="section-header">
                    <h3>{section.question}</h3>
                    {section.required && <span className="required-badge">Required</span>}
                  </div>
                  <p className="explanation">ℹ️ {section.explanation}</p>
                  <textarea
                    value={answers[section.id] || ''}
                    onChange={(e) => setAnswers({ ...answers, [section.id]: e.target.value })}
                    placeholder={section.placeholder}
                    className="form-input"
                    rows={2}
                  />
                </div>
              ))}
            </div>

            {error && <div className="error">{error}</div>}

            <div className="form-actions">
              <button onClick={() => setScreen('home')} className="btn-secondary">Home</button>
              <button
                onClick={handleGenerateQAPlan}
                disabled={hasErrors}
                className="btn-primary"
                title={hasErrors ? 'Complete all required fields first' : ''}
              >
                Generate QA Plan
              </button>
            </div>
          </div>
        );
      })()}

      {/* SCREEN 1.5: TYPE SELECTION */}
      {screen === 'typeSelection' && (
        <div className="screen">
          <h1>Choose Application Type</h1>
          <p className="subtitle">What kind of software are you building?</p>

          {detectedCategory && detectionConfidence && (
            <div className="detection-hint">
              <p>
                ℹ️ We detected: <strong>{getCategoryLabel(detectedCategory)}</strong>
                <span className="confidence-badge">{getConfidencePercent(detectionConfidence)}% match</span>
              </p>
              <p>Select this suggestion or choose a different type below.</p>
            </div>
          )}

          <div className="type-grid">
            {APP_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => handleSelectType(type.id)}
                className={`type-card ${detectedCategory === type.id ? 'suggested' : ''}`}
              >
                {type.label}
                {detectedCategory === type.id && (
                  <span className="badge">Suggested ({getConfidencePercent(detectionConfidence)}%)</span>
                )}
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
              <div>
                <h1>{formTemplates[category].title}</h1>
                {detectedCategory === category && detectionConfidence && (
                  <p className="detection-badge">Auto-detected ({getConfidencePercent(detectionConfidence)}% match)</p>
                )}
              </div>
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

      {/* QA AUTOMATION OUTPUT */}
      {screen === 'qaOutput' && (
        <div className="screen">
          <div className="header">
            <h1>QA Automation Plan</h1>
            <button onClick={() => setScreen('qaForm')} className="btn-back">← Edit</button>
          </div>

          <div className="prd-preview">
            <pre>{getQAPlanText()}</pre>
          </div>

          {error && <div className="error">{error}</div>}

          <div className="prd-actions">
            <button onClick={() => setScreen('qaForm')} className="btn-secondary">Edit</button>
            <button onClick={handleDownloadQAPlan} className="btn-secondary">Download Plan</button>
            <button onClick={handleGenerateTestCases} className="btn-primary">Generate Test Cases</button>
          </div>
        </div>
      )}

      {/* TEST CASES OUTPUT */}
      {screen === 'testCasesOutput' && (
        <div className="screen">
          <div className="header">
            <h1>Test Cases</h1>
            <button onClick={() => setScreen('qaOutput')} className="btn-back">← Back</button>
          </div>

          <div className="prd-preview">
            <pre>{getTestCasesText()}</pre>
          </div>

          {error && <div className="error">{error}</div>}

          <div className="prd-actions">
            <button onClick={() => setScreen('qaOutput')} className="btn-secondary">Back to Plan</button>
            <button onClick={handleDownloadTestCases} className="btn-secondary">Download Test Cases</button>
            <button onClick={handleGenerateArchitecture} className="btn-primary">Generate Architecture</button>
          </div>
        </div>
      )}

      {/* AUTOMATION ARCHITECTURE OUTPUT */}
      {screen === 'architectureOutput' && (
        <div className="screen">
          <div className="header">
            <h1>Automation Architecture Plan</h1>
            <button onClick={() => setScreen('testCasesOutput')} className="btn-back">← Back</button>
          </div>

          <div className="prd-preview">
            <pre>{getArchitectureText()}</pre>
          </div>

          {error && <div className="error">{error}</div>}

          <div className="prd-actions">
            <button onClick={() => setScreen('testCasesOutput')} className="btn-secondary">Back to Test Cases</button>
            <button onClick={handleDownloadArchitecture} className="btn-secondary">Download Architecture</button>
            <button onClick={handleGeneratePlaywrightProject} className="btn-primary">Generate Playwright Project</button>
          </div>
        </div>
      )}

      {/* PLAYWRIGHT PROJECT OUTPUT */}
      {screen === 'playwrightOutput' && (
        <div className="screen">
          <div className="header">
            <h1>Playwright Project Skeleton</h1>
            <button onClick={() => setScreen('architectureOutput')} className="btn-back">← Back</button>
          </div>

          <div className="prd-preview">
            <pre>{getPlaywrightProjectText()}</pre>
          </div>

          {error && <div className="error">{error}</div>}

          <div className="prd-actions">
            <button onClick={() => setScreen('architectureOutput')} className="btn-secondary">Back to Architecture</button>
            <button onClick={handleDownloadPlaywrightProject} className="btn-secondary">Download Project Skeleton</button>
            <button onClick={handleGeneratePlaywrightCode} className="btn-primary">Generate Starter Code</button>
          </div>
        </div>
      )}

      {/* PLAYWRIGHT STARTER CODE OUTPUT */}
      {screen === 'playwrightCodeOutput' && (
        <div className="screen">
          <div className="header">
            <h1>Playwright Starter Code</h1>
            <button onClick={() => setScreen('playwrightOutput')} className="btn-back">← Back</button>
          </div>

          <div className="prd-preview">
            <pre>{getPlaywrightCodeText()}</pre>
          </div>

          {error && <div className="error">{error}</div>}

          <div className="prd-actions">
            <button onClick={() => setScreen('playwrightOutput')} className="btn-secondary">Back to Project</button>
            <button onClick={handleDownloadPlaywrightCode} className="btn-primary">Download Starter Code</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
