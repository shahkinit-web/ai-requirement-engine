// workflowTemplates.js - Workflow-specific form templates and output generators

const workflowTemplates = {
  ApplicationDevelopment: {
    title: 'Application Development',
    subtitle: 'Build requirements and PRD for your application',
    description: 'Answer questions about your application idea and we\'ll generate a detailed PRD',
    sections: [
      {
        id: 'appType',
        question: 'What type of application are you building?',
        explanation: 'This helps us ask relevant technical questions about architecture, deployment, and scaling.',
        required: true,
        placeholder: 'e.g., Web App, Mobile App, API, Browser Extension, Desktop App, AI Tool, Automation Tool'
      },
      {
        id: 'appIdea',
        question: 'Describe your application idea',
        explanation: 'What problem does it solve? Who are the users? What makes it unique?',
        required: true,
        placeholder: 'Describe your application...'
      }
    ]
  },

  QAAutomation: {
    title: 'QA Automation',
    subtitle: 'Create automated test cases and test strategy',
    description: 'Provide application details and we\'ll generate test cases, test scenarios, and automation strategy',
    sections: [
      {
        id: 'appUrl',
        question: 'Application URL or name',
        explanation: 'The URL or name of the application you want to test (e.g., https://myapp.com or SocialPilot)',
        required: true,
        placeholder: 'https://app.example.com'
      },
      {
        id: 'environment',
        question: 'Which environment do you want to test?',
        explanation: 'Are you testing staging, production, or both?',
        required: true,
        placeholder: 'Staging / Production / Both'
      },
      {
        id: 'credentials',
        question: 'Do you have test credentials available?',
        explanation: 'For login-protected applications, do you have test user accounts?',
        required: false,
        placeholder: 'Yes / No / Will provide separately'
      },
      {
        id: 'browsers',
        question: 'Which browsers should be tested?',
        explanation: 'Chrome, Firefox, Safari, Edge? Desktop only or include mobile browsers?',
        required: true,
        placeholder: 'Chrome, Firefox, Safari, Edge, Mobile browsers'
      },
      {
        id: 'framework',
        question: 'Preferred test automation framework?',
        explanation: 'Playwright, Selenium, Cypress, or other preference?',
        required: true,
        placeholder: 'Playwright / Selenium / Cypress / Other'
      },
      {
        id: 'testType',
        question: 'What type of testing do you need?',
        explanation: 'Smoke tests (quick validation), regression tests (full feature coverage), or both?',
        required: true,
        placeholder: 'Smoke / Regression / Full Suite'
      },
      {
        id: 'existingTests',
        question: 'Do you have existing test cases or documentation?',
        explanation: 'If you have existing tests or test documentation, we can reference or extend them',
        required: false,
        placeholder: 'Yes / No / Will upload separately'
      },
      {
        id: 'apiTesting',
        question: 'Do you need API testing?',
        explanation: 'Should we include API tests in addition to UI automation?',
        required: false,
        placeholder: 'Yes / No'
      },
      {
        id: 'mobileTesting',
        question: 'Do you need mobile testing?',
        explanation: 'Should we generate mobile-specific tests or responsive design tests?',
        required: false,
        placeholder: 'Yes / No / Only mobile'
      },
      {
        id: 'cicd',
        question: 'Do you need CI/CD integration?',
        explanation: 'Should tests be configured to run in a CI/CD pipeline (GitHub Actions, Jenkins, etc.)?',
        required: false,
        placeholder: 'Yes / No / Already set up'
      },
      {
        id: 'fileUpload',
        question: 'Does the application support file uploads?',
        explanation: 'Should test cases include file upload/download scenarios?',
        required: false,
        placeholder: 'Yes / No'
      }
    ]
  },

  OCRWorkflow: {
    title: 'Document Processing (OCR)',
    subtitle: 'Plan OCR solution for document extraction',
    description: 'Tell us about your documents and we\'ll create an OCR implementation plan',
    sections: [
      {
        id: 'documentType',
        question: 'What type of documents are you processing?',
        explanation: 'e.g., invoices, receipts, forms, contracts, IDs, etc.',
        required: true,
        placeholder: 'Invoices / Receipts / Forms / Contracts / IDs'
      },
      {
        id: 'volume',
        question: 'Estimated monthly document volume',
        explanation: 'How many documents will you process per month?',
        required: true,
        placeholder: '100 / 1000 / 10000 / 100000+'
      }
    ]
  },

  TestCaseGeneration: {
    title: 'Test Case Generation',
    subtitle: 'Create comprehensive test cases and test plans',
    description: 'Describe your features and we\'ll generate detailed test cases',
    sections: [
      {
        id: 'features',
        question: 'What features do you want to test?',
        explanation: 'List the main features or user flows',
        required: true,
        placeholder: 'Feature list...'
      }
    ]
  },

  AutomationScript: {
    title: 'Automation Script Planning',
    subtitle: 'Plan automation for repetitive tasks',
    description: 'Describe the task and we\'ll create an automation strategy',
    sections: [
      {
        id: 'task',
        question: 'What task do you want to automate?',
        explanation: 'Describe the repetitive task in detail',
        required: true,
        placeholder: 'Task description...'
      }
    ]
  },

  PRDGeneration: {
    title: 'PRD Generation',
    subtitle: 'Generate a product requirements document',
    description: 'Answer questions about your product and we\'ll generate a PRD',
    sections: [
      {
        id: 'productIdea',
        question: 'Describe your product idea',
        explanation: 'What is it? Who will use it? What problem does it solve?',
        required: true,
        placeholder: 'Product description...'
      }
    ]
  }
};

export default workflowTemplates;
