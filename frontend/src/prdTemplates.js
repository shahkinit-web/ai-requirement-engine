// prdTemplates.js - PRD generation templates for each app type

const prdTemplates = {
  WebApp: {
    sections: [
      {
        heading: "Project Overview",
        fields: ["primaryUsers"],
        format: (answers) => {
          const users = answers.primaryUsers;
          if (!users) return null;
          return `This web application is designed for ${users.toLowerCase()}. The platform aims to deliver value through a user-centric interface and reliable performance.`;
        }
      },
      {
        heading: "Target Users",
        fields: ["estimatedUsers"],
        format: (answers) => {
          const users = answers.estimatedUsers;
          if (!users) return null;
          return `The application expects to reach approximately ${users.toLowerCase()} active users within the first year of operation.`;
        }
      },
      {
        heading: "Performance Requirements",
        fields: ["performanceTarget"],
        format: (answers) => {
          const perf = answers.performanceTarget;
          if (!perf) return null;
          return `The application must meet a performance target of ${perf.toLowerCase()}. This determines the caching strategy and infrastructure requirements.`;
        }
      },
      {
        heading: "Security & Data Protection",
        fields: ["securityLevel", "needsAuth", "authMethods", "dataRetention"],
        format: (answers) => {
          let sec = [];

          if (answers.securityLevel) {
            sec.push(`Security Level: ${answers.securityLevel.toLowerCase()}`);
          }

          if (answers.needsAuth) {
            const authLevel = answers.needsAuth.toLowerCase().includes("yes")
              ? "User authentication will be required"
              : "The application will be accessible without authentication";
            sec.push(authLevel);

            if (answers.authMethods) {
              sec.push(`Authentication methods: ${answers.authMethods.toLowerCase()}`);
            }
          }

          if (answers.dataRetention) {
            sec.push(`User data retention policy: ${answers.dataRetention.toLowerCase()}`);
          }

          return sec.length > 0 ? sec.join(". ") + "." : null;
        }
      },
      {
        heading: "User Access & Roles",
        fields: ["userRoles"],
        format: (answers) => {
          const roles = answers.userRoles;
          if (!roles) return null;
          return `User role management: ${roles.toLowerCase()}.`;
        }
      },
      {
        heading: "Monetization",
        fields: ["payments", "paymentGateway", "subscriptionModel"],
        format: (answers) => {
          let payment = [];

          if (answers.payments) {
            payment.push(`Payment model: ${answers.payments.toLowerCase()}`);
          }

          if (answers.paymentGateway) {
            payment.push(`Payment processor: ${answers.paymentGateway.toLowerCase()}`);
          }

          if (answers.subscriptionModel) {
            payment.push(`Subscription structure: ${answers.subscriptionModel.toLowerCase()}`);
          }

          return payment.length > 0 ? payment.join(". ") + "." : null;
        }
      },
      {
        heading: "Budget & Resources",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return `Approximate development budget: ${budget.toLowerCase()}. This constrains the scope of features and development timeline.`;
        }
      }
    ]
  },

  MobileApp: {
    sections: [
      {
        heading: "Project Overview",
        fields: ["platform"],
        format: (answers) => {
          const platform = answers.platform;
          if (!platform) return null;
          return `This mobile application is designed to run on ${platform.toLowerCase()}.`;
        }
      },
      {
        heading: "Target Users",
        fields: ["estimatedUsers"],
        format: (answers) => {
          const users = answers.estimatedUsers;
          if (!users) return null;
          return `The application expects to reach approximately ${users.toLowerCase()} users within the first year.`;
        }
      },
      {
        heading: "Platform Requirements",
        fields: ["platform", "minOsVersion"],
        format: (answers) => {
          let reqs = [];

          if (answers.platform) {
            reqs.push(`Target platform: ${answers.platform.toLowerCase()}`);
          }

          if (answers.minOsVersion) {
            reqs.push(`Minimum OS version: ${answers.minOsVersion.toLowerCase()}`);
          }

          return reqs.length > 0 ? reqs.join(". ") + "." : null;
        }
      },
      {
        heading: "Offline Functionality",
        fields: ["offlineMode", "dataSync"],
        format: (answers) => {
          let offline = [];

          if (answers.offlineMode) {
            offline.push(`Offline support: ${answers.offlineMode.toLowerCase()}`);
          }

          if (answers.dataSync) {
            offline.push(`Data synchronization: ${answers.dataSync.toLowerCase()}`);
          }

          return offline.length > 0 ? offline.join(". ") + "." : null;
        }
      },
      {
        heading: "Budget & Resources",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return `Approximate development budget: ${budget.toLowerCase()}.`;
        }
      }
    ]
  },

  DesktopApp: {
    sections: [
      {
        heading: "Project Overview",
        fields: ["platforms"],
        format: (answers) => {
          const platforms = answers.platforms;
          if (!platforms) return null;
          return `This desktop application is designed for ${platforms.toLowerCase()}.`;
        }
      },
      {
        heading: "Target Users",
        fields: ["estimatedUsers"],
        format: (answers) => {
          const users = answers.estimatedUsers;
          if (!users) return null;
          return `The application expects to reach approximately ${users.toLowerCase()} users in the first year.`;
        }
      },
      {
        heading: "System Requirements",
        fields: ["platforms", "osVersions", "installerType"],
        format: (answers) => {
          let sys = [];

          if (answers.osVersions) {
            sys.push(`Minimum OS version support: ${answers.osVersions.toLowerCase()}`);
          }

          if (answers.installerType) {
            sys.push(`Installation method: ${answers.installerType.toLowerCase()}`);
          }

          return sys.length > 0 ? sys.join(". ") + "." : null;
        }
      },
      {
        heading: "Connectivity Requirements",
        fields: ["requiresNetwork"],
        format: (answers) => {
          const network = answers.requiresNetwork;
          if (!network) return null;
          return `Network connectivity: ${network.toLowerCase()}.`;
        }
      },
      {
        heading: "Budget & Resources",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return `Approximate development budget: ${budget.toLowerCase()}.`;
        }
      }
    ]
  },

  API: {
    sections: [
      {
        heading: "Project Overview",
        fields: [],
        format: (answers) => {
          return "This API service provides backend functionality for client applications and third-party integrations.";
        }
      },
      {
        heading: "Performance & Scale",
        fields: ["requestsPerSecond"],
        format: (answers) => {
          const rps = answers.requestsPerSecond;
          if (!rps) return null;
          return `Expected throughput: ${rps.toLowerCase()}. This determines database strategy and server sizing.`;
        }
      },
      {
        heading: "Security & Authentication",
        fields: ["authentication", "tokenExpiration", "rateLimiting"],
        format: (answers) => {
          let sec = [];

          if (answers.authentication) {
            sec.push(`Authentication method: ${answers.authentication.toLowerCase()}`);
          }

          if (answers.tokenExpiration) {
            sec.push(`Token expiration: ${answers.tokenExpiration.toLowerCase()}`);
          }

          if (answers.rateLimiting) {
            sec.push(`Rate limiting: ${answers.rateLimiting.toLowerCase()}`);
          }

          return sec.length > 0 ? sec.join(". ") + "." : null;
        }
      },
      {
        heading: "Data Persistence",
        fields: ["dataPersistence"],
        format: (answers) => {
          const data = answers.dataPersistence;
          if (!data) return null;
          return `Data storage requirements: ${data.toLowerCase()}.`;
        }
      },
      {
        heading: "Budget & Resources",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return `Approximate development budget: ${budget.toLowerCase()}.`;
        }
      }
    ]
  },

  AITool: {
    sections: [
      {
        heading: "Project Overview",
        fields: ["aiPurpose"],
        format: (answers) => {
          const purpose = answers.aiPurpose;
          if (!purpose) return null;
          return `This AI tool provides ${purpose.toLowerCase()}.`;
        }
      },
      {
        heading: "AI Model Strategy",
        fields: ["modelChoice", "specificModel", "trainingDataSize"],
        format: (answers) => {
          let model = [];

          if (answers.modelChoice) {
            model.push(`Model approach: ${answers.modelChoice.toLowerCase()}`);
          }

          if (answers.specificModel) {
            model.push(`Specific models: ${answers.specificModel.toLowerCase()}`);
          }

          if (answers.trainingDataSize) {
            model.push(`Training data size: ${answers.trainingDataSize.toLowerCase()}`);
          }

          return model.length > 0 ? model.join(". ") + "." : null;
        }
      },
      {
        heading: "Data Requirements",
        fields: ["dataNeeds"],
        format: (answers) => {
          const data = answers.dataNeeds;
          if (!data) return null;
          return `Data requirements: ${data.toLowerCase()}.`;
        }
      },
      {
        heading: "Performance Requirements",
        fields: ["processingLatency"],
        format: (answers) => {
          const latency = answers.processingLatency;
          if (!latency) return null;
          return `Acceptable response time: ${latency.toLowerCase()}.`;
        }
      },
      {
        heading: "Scale & Users",
        fields: ["estimatedUsers"],
        format: (answers) => {
          const users = answers.estimatedUsers;
          if (!users) return null;
          return `Expected user base in year one: ${users.toLowerCase()}.`;
        }
      },
      {
        heading: "Budget & Resources",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return `Approximate budget: ${budget.toLowerCase()}. Note: AI infrastructure costs scale significantly with usage.`;
        }
      }
    ]
  },

  AutomationTool: {
    sections: [
      {
        heading: "Project Overview",
        fields: ["automationScope"],
        format: (answers) => {
          const scope = answers.automationScope;
          if (!scope) return null;
          return `This automation tool is designed to ${scope.toLowerCase()}.`;
        }
      },
      {
        heading: "System Integrations",
        fields: ["integrations"],
        format: (answers) => {
          const integrations = answers.integrations;
          if (!integrations) return null;
          return `Required integrations: ${integrations.toLowerCase()}.`;
        }
      },
      {
        heading: "Execution Schedule",
        fields: ["triggerFrequency"],
        format: (answers) => {
          const frequency = answers.triggerFrequency;
          if (!frequency) return null;
          return `Automation frequency: ${frequency.toLowerCase()}.`;
        }
      },
      {
        heading: "Reliability & Error Handling",
        fields: ["errorHandling", "monitoringAlerts"],
        format: (answers) => {
          let reliability = [];

          if (answers.errorHandling) {
            reliability.push(`Error handling strategy: ${answers.errorHandling.toLowerCase()}`);
          }

          if (answers.monitoringAlerts) {
            reliability.push(`Notification method: ${answers.monitoringAlerts.toLowerCase()}`);
          }

          return reliability.length > 0 ? reliability.join(". ") + "." : null;
        }
      },
      {
        heading: "Volume & Scale",
        fields: ["estimatedTasks"],
        format: (answers) => {
          const tasks = answers.estimatedTasks;
          if (!tasks) return null;
          return `Expected monthly task volume: ${tasks.toLowerCase()}.`;
        }
      },
      {
        heading: "Budget & Resources",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return `Approximate budget: ${budget.toLowerCase()}.`;
        }
      }
    ]
  },

  BrowserExtension: {
    sections: [
      {
        heading: "Project Overview",
        fields: ["browsers"],
        format: (answers) => {
          const browsers = answers.browsers;
          if (!browsers) return null;
          return `This browser extension is designed for ${browsers.toLowerCase()}.`;
        }
      },
      {
        heading: "Extension Type & Functionality",
        fields: ["extensionType"],
        format: (answers) => {
          const type = answers.extensionType;
          if (!type) return null;
          return `Extension type: ${type.toLowerCase()}.`;
        }
      },
      {
        heading: "Permissions & Data Access",
        fields: ["dataAccess"],
        format: (answers) => {
          const access = answers.dataAccess;
          if (!access) return null;
          return `Required data access: ${access.toLowerCase()}.`;
        }
      },
      {
        heading: "Infrastructure Requirements",
        fields: ["requiresServer", "dataStorage"],
        format: (answers) => {
          let infra = [];

          if (answers.requiresServer) {
            infra.push(`Server requirements: ${answers.requiresServer.toLowerCase()}`);
          }

          if (answers.dataStorage) {
            infra.push(`Data storage: ${answers.dataStorage.toLowerCase()}`);
          }

          return infra.length > 0 ? infra.join(". ") + "." : null;
        }
      },
      {
        heading: "Target Audience",
        fields: ["estimatedUsers"],
        format: (answers) => {
          const users = answers.estimatedUsers;
          if (!users) return null;
          return `Expected users in year one: ${users.toLowerCase()}.`;
        }
      },
      {
        heading: "Budget & Resources",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return `Approximate budget: ${budget.toLowerCase()}.`;
        }
      }
    ]
  }
};

export default prdTemplates;
