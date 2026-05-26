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
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  BASE_URL: API_BASE_URL,
  CREATE_PROJECT: `${API_BASE_URL}/api/projects`,
  GET_PROJECT: `${API_BASE_URL}/api/projects/:id`,
  UPDATE_PROJECT: `${API_BASE_URL}/api/projects/:id`,
  LIST_PROJECTS: `${API_BASE_URL}/api/projects`
};
