import React, { useState, useRef } from 'react';
import { handleRepositoryUpload, handleRepositoryDrop, validateRepositoryStructure } from '../utils/repositoryUpload';
import { buildRepositoryContext } from '../utils/repositoryContext';
import '../styles/RepositoryUploadWidget.css';

function RepositoryUploadWidget({ onRepositoryAnalyzed, onError, onReset }) {
  const [state, setState] = useState('idle'); // idle, loading, success, error, validating
  const [repoSummary, setRepoSummary] = useState(null);
  const [repoContext, setRepoContext] = useState(null);
  const [validationMessage, setValidationMessage] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  // ============================================
  // FILE UPLOAD HANDLERS
  // ============================================

  const processFiles = async (result) => {
    setState('validating');
    setValidationMessage('');

    try {
      if (!result.success) {
        setState('error');
        setValidationMessage(result.error || 'Invalid repository structure');
        onError?.(result.error);
        return;
      }

      // Run analysis
      const context = buildRepositoryContext(
        result.extracted.fileMap,
        result.extracted.fileStructure
      );

      setRepoContext(context);
      setRepoSummary(result.summary);
      setState('success');

      // Notify parent
      onRepositoryAnalyzed?.({
        extracted: result.extracted,
        validation: result.validation,
        summary: result.summary,
        context
      });
    } catch (err) {
      setState('error');
      setValidationMessage(`Analysis failed: ${err.message}`);
      onError?.(err.message);
    }
  };

  const handleInputChange = async (e) => {
    const result = await handleRepositoryUpload(e);
    processFiles(result);
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    setState('loading');
    const result = await handleRepositoryDrop(e.dataTransfer);
    processFiles(result);
  };

  const handleClickUpload = () => {
    fileInputRef.current?.click();
  };

  const handleReset = () => {
    setState('idle');
    setRepoSummary(null);
    setRepoContext(null);
    setValidationMessage('');
    setDragActive(false);
    onReset?.();
  };

  // ============================================
  // RENDER: IDLE STATE
  // ============================================

  if (state === 'idle') {
    return (
      <div className="repo-upload-widget">
        <div className="repo-upload-container">
          <h3 className="repo-upload-title">Repository (Optional)</h3>
          <p className="repo-upload-desc">
            Upload your existing project for smarter code generation. Helps align with your frameworks and patterns.
          </p>

          <div
            className={`repo-upload-dropzone ${dragActive ? 'active' : ''}`}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleClickUpload}
          >
            <div className="dropzone-content">
              <svg className="dropzone-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 2v16m0 0l-4-4m4 4l4-4M2 12h20" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <p className="dropzone-text">Drag folder here or click to select</p>
              <p className="dropzone-hint">Supports folder upload (webkitdirectory)</p>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            webkitdirectory="true"
            mozdirectory="true"
            multiple
            onChange={handleInputChange}
            style={{ display: 'none' }}
          />

          <p className="repo-upload-note">
            💡 Tip: Select your project root folder to analyze frameworks, testing setup, and config patterns.
          </p>
        </div>
      </div>
    );
  }

  // ============================================
  // RENDER: LOADING STATE
  // ============================================

  if (state === 'loading' || state === 'validating') {
    return (
      <div className="repo-upload-widget">
        <div className="repo-upload-container loading">
          <div className="loading-spinner"></div>
          <p className="loading-text">
            {state === 'loading' ? 'Processing files...' : 'Analyzing repository...'}
          </p>
        </div>
      </div>
    );
  }

  // ============================================
  // RENDER: ERROR STATE
  // ============================================

  if (state === 'error') {
    return (
      <div className="repo-upload-widget">
        <div className="repo-upload-container error">
          <div className="error-header">
            <svg className="error-icon" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" opacity="0.1" />
              <path d="M12 7v5m0 4v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <h3 className="error-title">Upload Failed</h3>
          </div>

          <p className="error-message">{validationMessage}</p>

          <div className="error-actions">
            <button className="btn-secondary" onClick={handleReset}>
              Try Again
            </button>
            <button className="btn-tertiary" onClick={() => onReset?.()}>
              Skip Repository
            </button>
          </div>

          <p className="error-hint">
            Make sure you're uploading your project root folder (with package.json or requirements.txt).
          </p>
        </div>
      </div>
    );
  }

  // ============================================
  // RENDER: SUCCESS STATE
  // ============================================

  return (
    <div className="repo-upload-widget">
      <div className="repo-upload-container success">
        <div className="success-header">
          <svg className="success-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
          </svg>
          <h3 className="success-title">Repository Analyzed</h3>
        </div>

        {/* Confidence Score */}
        <div className="confidence-bar">
          <div className="confidence-label">
            <span>Analysis Confidence</span>
            <span className="confidence-percent">{repoContext?.confidence || 0}%</span>
          </div>
          <div className="confidence-track">
            <div
              className="confidence-fill"
              style={{ width: `${repoContext?.confidence || 0}%` }}
            ></div>
          </div>
        </div>

        {/* Detected Technologies */}
        <div className="repo-technologies">
          <h4 className="tech-category-title">Detected Technologies</h4>

          {/* Frameworks */}
          {repoContext?.frameworks.detected?.length > 0 && (
            <div className="tech-group">
              <p className="tech-category">Framework</p>
              <div className="tech-badges">
                {repoContext.frameworks.detected.map((fw, idx) => (
                  <div key={idx} className="tech-badge framework">
                    <span className="tech-name">{fw.framework}</span>
                    <span className="tech-confidence">{fw.confidence}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Testing Stack */}
          {repoContext?.testing.detected?.length > 0 && (
            <div className="tech-group">
              <p className="tech-category">Testing</p>
              <div className="tech-badges">
                {repoContext.testing.detected.map((ts, idx) => (
                  <div key={idx} className="tech-badge testing">
                    <span className="tech-name">{ts.stack}</span>
                    <span className="tech-confidence">{ts.confidence}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Existing Test Structure */}
          {repoContext?.testing.existing?.length > 0 && (
            <div className="tech-group">
              <p className="tech-category">Existing Tests</p>
              <div className="tech-badges">
                {repoContext.testing.existing.map((ts, idx) => (
                  <div key={idx} className="tech-badge structure">
                    <span className="tech-name">{ts.structure}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Package Manager */}
          {repoContext?.infrastructure.packageManager && (
            <div className="tech-group">
              <p className="tech-category">Package Manager</p>
              <div className="tech-badges">
                <div className="tech-badge infra">
                  <span className="tech-name">{repoContext.infrastructure.packageManager.manager}</span>
                  <span className="tech-confidence">{repoContext.infrastructure.packageManager.confidence}%</span>
                </div>
              </div>
            </div>
          )}

          {/* CI/CD */}
          {repoContext?.infrastructure.cicd?.length > 0 && (
            <div className="tech-group">
              <p className="tech-category">CI/CD</p>
              <div className="tech-badges">
                {repoContext.infrastructure.cicd.map((cicd, idx) => (
                  <div key={idx} className="tech-badge cicd">
                    <span className="tech-name">{cicd.cicd}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Recommendations */}
        {repoContext?.recommendations?.length > 0 && (
          <div className="repo-recommendations">
            <h4 className="recommendations-title">Recommendations</h4>
            <ul className="recommendations-list">
              {repoContext.recommendations.map((rec, idx) => (
                <li key={idx} className={`recommendation-item ${rec.priority}`}>
                  <span className="rec-priority">{rec.priority}</span>
                  <span className="rec-message">{rec.message}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Summary Stats */}
        <div className="repo-summary-stats">
          <div className="stat">
            <span className="stat-label">Files Analyzed</span>
            <span className="stat-value">{repoSummary?.extracted.fileCount || 0}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Content Extracted</span>
            <span className="stat-value">{repoSummary?.extracted.extractedContentFiles || 0}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Validation Score</span>
            <span className="stat-value">{repoSummary?.validation.validationScore || 0}%</span>
          </div>
        </div>

        {/* Actions */}
        <div className="repo-actions">
          <button className="btn-primary" onClick={() => onReset?.()}>
            Continue with This Repository
          </button>
          <button className="btn-secondary" onClick={handleReset}>
            Choose Different Repository
          </button>
        </div>
      </div>
    </div>
  );
}

export default RepositoryUploadWidget;
