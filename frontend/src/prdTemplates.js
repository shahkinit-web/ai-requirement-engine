// prdTemplates.js - PRD generation templates for each app type

const prdTemplates = {
  WebApp: {
    sections: [
      {
        heading: "Primary Users",
        fields: ["primaryUsers"],
        format: (answers) => {
          const users = answers.primaryUsers;
          if (!users) return null;
          return users;
        }
      },
      {
        heading: "Target Scale",
        fields: ["estimatedUsers"],
        format: (answers) => {
          const users = answers.estimatedUsers;
          if (!users) return null;
          return `Approximately ${users} active users within the first year.`;
        }
      },
      {
        heading: "Performance Target",
        fields: ["performanceTarget"],
        format: (answers) => {
          const perf = answers.performanceTarget;
          if (!perf) return null;
          return perf;
        }
      },
      {
        heading: "Security & Authentication",
        fields: ["securityLevel", "needsAuth", "authMethods"],
        format: (answers) => {
          let sec = [];

          if (answers.securityLevel) {
            sec.push(`Security Level: ${answers.securityLevel}`);
          }

          if (answers.needsAuth) {
            const needsIt = answers.needsAuth.toLowerCase().includes("yes");
            sec.push(needsIt ? "Authentication: Required" : "Authentication: Not required");

            if (needsIt && answers.authMethods) {
              sec.push(`Methods: ${answers.authMethods}`);
            }
          }

          if (answers.dataRetention) {
            sec.push(`Data Retention: ${answers.dataRetention}`);
          }

          return sec.length > 0 ? sec.join("\n") : null;
        }
      },
      {
        heading: "User Roles",
        fields: ["userRoles"],
        format: (answers) => {
          const roles = answers.userRoles;
          if (!roles) return null;
          return roles;
        }
      },
      {
        heading: "Monetization Model",
        fields: ["payments", "paymentGateway", "subscriptionModel"],
        format: (answers) => {
          let payment = [];

          if (answers.payments) {
            payment.push(`Model: ${answers.payments}`);
          }

          if (answers.paymentGateway) {
            payment.push(`Processor: ${answers.paymentGateway}`);
          }

          if (answers.subscriptionModel) {
            payment.push(`Structure: ${answers.subscriptionModel}`);
          }

          return payment.length > 0 ? payment.join("\n") : null;
        }
      },
      {
        heading: "Development Investment",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return budget;
        }
      }
    ]
  },

  MobileApp: {
    sections: [
      {
        heading: "Target Platform",
        fields: ["platform"],
        format: (answers) => {
          const platform = answers.platform;
          if (!platform) return null;
          return platform;
        }
      },
      {
        heading: "Target Scale",
        fields: ["estimatedUsers"],
        format: (answers) => {
          const users = answers.estimatedUsers;
          if (!users) return null;
          return `Approximately ${users} users within the first year.`;
        }
      },
      {
        heading: "Platform Requirements",
        fields: ["platform", "minOsVersion"],
        format: (answers) => {
          let reqs = [];

          if (answers.minOsVersion) {
            reqs.push(`Minimum OS Version: ${answers.minOsVersion}`);
          }

          return reqs.length > 0 ? reqs.join("\n") : null;
        }
      },
      {
        heading: "Offline & Sync",
        fields: ["offlineMode", "dataSync"],
        format: (answers) => {
          let offline = [];

          if (answers.offlineMode) {
            offline.push(`Offline Support: ${answers.offlineMode}`);
          }

          if (answers.dataSync) {
            offline.push(`Data Sync: ${answers.dataSync}`);
          }

          return offline.length > 0 ? offline.join("\n") : null;
        }
      },
      {
        heading: "Development Investment",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return budget;
        }
      }
    ]
  },

  DesktopApp: {
    sections: [
      {
        heading: "Target Platforms",
        fields: ["platforms"],
        format: (answers) => {
          const platforms = answers.platforms;
          if (!platforms) return null;
          return platforms;
        }
      },
      {
        heading: "Target Scale",
        fields: ["estimatedUsers"],
        format: (answers) => {
          const users = answers.estimatedUsers;
          if (!users) return null;
          return `Approximately ${users} users in the first year.`;
        }
      },
      {
        heading: "System Requirements",
        fields: ["platforms", "osVersions", "installerType"],
        format: (answers) => {
          let sys = [];

          if (answers.osVersions) {
            sys.push(`Minimum OS Version: ${answers.osVersions}`);
          }

          if (answers.installerType) {
            sys.push(`Installation Method: ${answers.installerType}`);
          }

          return sys.length > 0 ? sys.join("\n") : null;
        }
      },
      {
        heading: "Network Requirements",
        fields: ["requiresNetwork"],
        format: (answers) => {
          const network = answers.requiresNetwork;
          if (!network) return null;
          return `Network: ${network}`;
        }
      },
      {
        heading: "Development Investment",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return budget;
        }
      }
    ]
  },

  API: {
    sections: [
      {
        heading: "Primary Purpose",
        fields: ["apiPurpose"],
        format: (answers) => {
          const purpose = answers.apiPurpose;
          if (!purpose) return null;
          return purpose;
        }
      },
      {
        heading: "Performance & Scale",
        fields: ["requestsPerSecond"],
        format: (answers) => {
          const rps = answers.requestsPerSecond;
          if (!rps) return null;
          return `Expected Throughput: ${rps}`;
        }
      },
      {
        heading: "Authentication & Security",
        fields: ["authentication", "tokenExpiration", "rateLimiting"],
        format: (answers) => {
          let sec = [];

          if (answers.authentication) {
            sec.push(`Method: ${answers.authentication}`);
          }

          if (answers.tokenExpiration) {
            sec.push(`Token Expiration: ${answers.tokenExpiration}`);
          }

          if (answers.rateLimiting) {
            sec.push(`Rate Limiting: ${answers.rateLimiting}`);
          }

          return sec.length > 0 ? sec.join("\n") : null;
        }
      },
      {
        heading: "Data Storage",
        fields: ["dataPersistence"],
        format: (answers) => {
          const data = answers.dataPersistence;
          if (!data) return null;
          return data;
        }
      },
      {
        heading: "Development Investment",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return budget;
        }
      }
    ]
  },

  AITool: {
    sections: [
      {
        heading: "AI Purpose",
        fields: ["aiPurpose"],
        format: (answers) => {
          const purpose = answers.aiPurpose;
          if (!purpose) return null;
          return purpose;
        }
      },
      {
        heading: "Model Strategy",
        fields: ["modelChoice", "specificModel", "trainingDataSize"],
        format: (answers) => {
          let model = [];

          if (answers.modelChoice) {
            model.push(`Approach: ${answers.modelChoice}`);
          }

          if (answers.specificModel) {
            model.push(`Models: ${answers.specificModel}`);
          }

          if (answers.trainingDataSize) {
            model.push(`Training Data: ${answers.trainingDataSize}`);
          }

          return model.length > 0 ? model.join("\n") : null;
        }
      },
      {
        heading: "Data Requirements",
        fields: ["dataNeeds"],
        format: (answers) => {
          const data = answers.dataNeeds;
          if (!data) return null;
          return data;
        }
      },
      {
        heading: "Performance Latency",
        fields: ["processingLatency"],
        format: (answers) => {
          const latency = answers.processingLatency;
          if (!latency) return null;
          return `Acceptable Response Time: ${latency}`;
        }
      },
      {
        heading: "Target Scale",
        fields: ["estimatedUsers"],
        format: (answers) => {
          const users = answers.estimatedUsers;
          if (!users) return null;
          return `Expected Users (Year 1): ${users}`;
        }
      },
      {
        heading: "Development Investment",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return budget;
        }
      }
    ]
  },

  AutomationTool: {
    sections: [
      {
        heading: "Automation Scope",
        fields: ["automationScope"],
        format: (answers) => {
          const scope = answers.automationScope;
          if (!scope) return null;
          return scope;
        }
      },
      {
        heading: "System Integrations",
        fields: ["integrations"],
        format: (answers) => {
          const integrations = answers.integrations;
          if (!integrations) return null;
          return integrations;
        }
      },
      {
        heading: "Execution Frequency",
        fields: ["triggerFrequency"],
        format: (answers) => {
          const frequency = answers.triggerFrequency;
          if (!frequency) return null;
          return `Automation Frequency: ${frequency}`;
        }
      },
      {
        heading: "Reliability & Monitoring",
        fields: ["errorHandling", "monitoringAlerts"],
        format: (answers) => {
          let reliability = [];

          if (answers.errorHandling) {
            reliability.push(`Error Handling: ${answers.errorHandling}`);
          }

          if (answers.monitoringAlerts) {
            reliability.push(`Notifications: ${answers.monitoringAlerts}`);
          }

          return reliability.length > 0 ? reliability.join("\n") : null;
        }
      },
      {
        heading: "Volume & Scale",
        fields: ["estimatedTasks"],
        format: (answers) => {
          const tasks = answers.estimatedTasks;
          if (!tasks) return null;
          return `Expected Monthly Tasks: ${tasks}`;
        }
      },
      {
        heading: "Development Investment",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return budget;
        }
      }
    ]
  },

  BrowserExtension: {
    sections: [
      {
        heading: "Target Browsers",
        fields: ["browsers"],
        format: (answers) => {
          const browsers = answers.browsers;
          if (!browsers) return null;
          return browsers;
        }
      },
      {
        heading: "Extension Type",
        fields: ["extensionType"],
        format: (answers) => {
          const type = answers.extensionType;
          if (!type) return null;
          return type;
        }
      },
      {
        heading: "Permissions & Data Access",
        fields: ["dataAccess"],
        format: (answers) => {
          const access = answers.dataAccess;
          if (!access) return null;
          return access;
        }
      },
      {
        heading: "Infrastructure",
        fields: ["requiresServer", "dataStorage"],
        format: (answers) => {
          let infra = [];

          if (answers.requiresServer) {
            infra.push(`Server: ${answers.requiresServer}`);
          }

          if (answers.dataStorage) {
            infra.push(`Data Storage: ${answers.dataStorage}`);
          }

          return infra.length > 0 ? infra.join("\n") : null;
        }
      },
      {
        heading: "Target Audience",
        fields: ["estimatedUsers"],
        format: (answers) => {
          const users = answers.estimatedUsers;
          if (!users) return null;
          return `Expected Users (Year 1): ${users}`;
        }
      },
      {
        heading: "Development Investment",
        fields: ["budget"],
        format: (answers) => {
          const budget = answers.budget;
          if (!budget) return null;
          return budget;
        }
      }
    ]
  }
};

export default prdTemplates;
