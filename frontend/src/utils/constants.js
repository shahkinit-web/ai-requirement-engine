// constants.js - Application constants and configuration

/**
 * Available application types users can select.
 * Used in type selection screen.
 */
export const APP_TYPES = [
  { id: 'WebApp', label: 'Web Application' },
  { id: 'MobileApp', label: 'Mobile Application' },
  { id: 'DesktopApp', label: 'Desktop Application' },
  { id: 'API', label: 'API / Backend Service' },
  { id: 'AITool', label: 'AI Tool' },
  { id: 'AutomationTool', label: 'Automation Tool' },
  { id: 'BrowserExtension', label: 'Browser Extension' }
];

/**
 * Screens in the application flow.
 */
export const SCREENS = {
  HOME: 'home',
  TYPE_SELECTION: 'typeSelection',
  FORM: 'form',
  PRD: 'prd'
};

/**
 * API endpoints for backend communication.
 */
export const API_ENDPOINTS = {
  BASE_URL: 'http://localhost:5000',
  CREATE_PROJECT: '/api/projects',
  GET_PROJECT: '/api/projects/:id',
  UPDATE_PROJECT: '/api/projects/:id',
  LIST_PROJECTS: '/api/projects'
};
