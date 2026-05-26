// formTemplates.js - Form structure for each software category

const formTemplates = {
  WebApp: {
    title: "Web Application",
    sections: [
      {
        id: "primaryUsers",
        question: "Who will use your app?",
        explanation: "Think about the main people you're building this for. This shapes everything from how simple the interface needs to be, to how much data security you need.",
        whyItMatters: "Different users have different needs. A tool for teenagers looks and works very differently from one for accountants or doctors.",
        examples: "Individual people using it for themselves (like a to-do list app), small business teams (like a project manager for freelancers), large companies (like an enterprise tool), or even just your own internal team.",
        recommendedOptions: "Start specific: 'Freelance photographers', 'Small restaurants', 'Student study groups' rather than just 'everyone'",
        type: "text",
        placeholder: "e.g., Freelancers, Small retail shops, University students, Corporate employees",
        required: true,
        validationMessage: "Who are your users? This is fundamental to your app design."
      },
      {
        id: "estimatedUsers",
        question: "How many people will you realistically have in your first year?",
        explanation: "A guess is fine here. Are you expecting 100 people, 10,000 people, or millions? This helps plan your infrastructure (server size, database capacity).",
        whyItMatters: "1,000 users needs different technology than 1 million users. More users = more expensive servers and more complex infrastructure.",
        examples: "A neighborhood app might have 500 users. A regional service might have 50,000. A viral app could have 1 million.",
        recommendedOptions: "Be realistic and conservative. Start with your best guess, even if it's rough.",
        type: "text",
        placeholder: "e.g., 100, 5,000, 100,000, 1 million",
        required: true,
        validationMessage: "Estimated user count helps determine infrastructure needs."
      },
      {
        id: "performanceTarget",
        question: "How fast should your app load and respond?",
        explanation: "Users hate slow apps. This question is about speed. How fast does a page need to load when someone clicks? Under 1 second? 2 seconds? Or doesn't speed matter much?",
        whyItMatters: "Fast apps need special optimizations (caching, fast databases, etc.) that cost more money and time. Slow is okay if your app doesn't need to be snappy.",
        examples: "Banking apps are super fast (under 1 second). Reporting tools where users wait 5 seconds are fine. Streaming video can take 10+ seconds to load.",
        recommendedOptions: "Most web apps target 2-3 seconds. Unless you're building something like a trading app or multiplayer game, go with 'standard speed'",
        type: "text",
        placeholder: "Very fast (under 1 sec), Standard (1-3 sec), Doesn't matter much"
      },
      {
        id: "securityLevel",
        question: "How sensitive is the data your app will handle?",
        explanation: "Does your app handle sensitive information like passwords, credit cards, medical records, or legal documents? Or is it just public information?",
        whyItMatters: "Sensitive data needs encryption, security audits, and compliance with laws. This adds cost and complexity. Public data is simpler and cheaper.",
        examples: "Low: blog or portfolio site. Medium: user accounts and profiles. High: banking, medical records, payment data, government contracts.",
        recommendedOptions: "Be honest about what you're collecting. If unsure, assume medium security.",
        type: "text",
        placeholder: "Low (public info), Medium (user accounts/profiles), High (payments/medical/legal)"
      },
      {
        id: "needsAuth",
        question: "Should users have accounts and login?",
        explanation: "Do people need to create an account and log in? Or should your app be completely public and anyone can use it without signing up?",
        whyItMatters: "Logins let you save user data and personalize their experience. But they also create friction - some users won't bother signing up. No login is simpler but you lose personalization.",
        examples: "No login: public blog, calculator, weather site. With login: email client, social media, banking app. Optional login: YouTube (browse without account, but upload requires one).",
        recommendedOptions: "Only require login if you need to save user-specific data or personalize their experience.",
        type: "text",
        placeholder: "Yes (required), No (public only), Optional (can use some features without login)"
      },
      {
        id: "authMethods",
        question: "How should users login?",
        explanation: "Username/password is traditional. Social login (Google, Facebook) is easier for users. Two-factor adds security.",
        whyItMatters: "Different methods have different complexity and user experience. Easy login = more signups.",
        examples: "Username/password only. Google/Facebook login. Email magic links. Two-factor authentication.",
        recommendedOptions: "Start with username/password. Add social login if needed.",
        type: "text",
        placeholder: "Email + password, Social login (Google, Facebook), Both, Magic links, Two-factor auth",
        showIf: {
          dependsOn: "needsAuth",
          expectedValue: "Yes"
        },
        requiredIf: {
          dependsOn: "needsAuth",
          expectedValue: "Yes"
        },
        validationMessage: "If users login, you must specify how they authenticate."
      },
      {
        id: "userRoles",
        question: "Do different users have different permissions?",
        explanation: "Admin, regular user, viewer? Or everyone has same access?",
        whyItMatters: "Role management adds complexity but enables team collaboration.",
        examples: "No roles: everyone sees everything. Admin/User: admin manages, users use. Complex: admin, manager, user, viewer.",
        recommendedOptions: "Start with just admin and regular user.",
        type: "text",
        placeholder: "No (everyone equal), Admin + Users, Multiple roles (admin, manager, user, viewer)",
        showIf: {
          dependsOn: "needsAuth",
          expectedValue: "Yes"
        }
      },
      {
        id: "dataRetention",
        question: "How long should you keep user data?",
        explanation: "After users stop using your app, how long do you keep their data? Forever? 1 year? Until they ask you to delete it?",
        whyItMatters: "Keeping data costs money. Also, many countries have laws (like GDPR) that require you to delete data when users ask or after a certain time.",
        examples: "Forever: important documents, financial records. 90 days: chat messages, temporary session data. Until deleted: most social media lets users choose.",
        recommendedOptions: "When in doubt, let users delete their own data anytime. For compliance, 1 year is reasonable.",
        type: "text",
        placeholder: "Forever, 1 year, 90 days, Until user deletes, Until they ask for removal"
      },
      {
        id: "payments",
        question: "Will you charge users money?",
        explanation: "Will people pay to use your app? Or is it free? Or free with a paid version? Payment processing adds cost and complexity.",
        whyItMatters: "Charging money requires payment processing (like Stripe), which adds fees and security requirements. Free apps are simpler but you need another way to make money (ads, investors, etc.).",
        examples: "Completely free. Subscription model ($10/month). One-time purchase. Freemium (free with paid upgrade).",
        recommendedOptions: "Start free to build users. Add payment later once you have traction.",
        type: "text",
        placeholder: "No payments, Subscription ($X/month), One-time purchase, Freemium"
      },
      {
        id: "paymentGateway",
        question: "Which payment processor?",
        explanation: "Stripe, PayPal, Square, etc. Different processors have different fees, setup, and features.",
        whyItMatters: "Payment processor choice affects cost, user trust, and supported payment methods.",
        examples: "Stripe (credit cards), PayPal (PayPal accounts), Square (in-person), Apple Pay, Google Pay.",
        recommendedOptions: "Stripe is industry standard for online payments. Start there.",
        type: "text",
        placeholder: "Stripe, PayPal, Square, Apple Pay, Google Pay, Multiple processors",
        showIf: {
          dependsOn: "payments",
          expectedValue: "Subscription"
        },
        requiredIf: {
          dependsOn: "payments",
          expectedValue: "Subscription"
        },
        validationMessage: "If you're charging for subscriptions, choose a payment processor."
      },
      {
        id: "subscriptionModel",
        question: "Subscription details?",
        explanation: "Monthly, yearly, or both? Different tiers? Annual discount?",
        whyItMatters: "Subscription model affects revenue predictability and user retention.",
        examples: "$10/month, $100/year, Tiered (basic $10, pro $30, enterprise custom).",
        recommendedOptions: "Start with one price. Add tiers later if needed.",
        type: "text",
        placeholder: "Single plan ($X/month), Monthly or annual, Multiple tiers (basic, pro, enterprise)",
        showIf: {
          dependsOn: "payments",
          expectedValue: "Subscription"
        },
        requiredIf: {
          dependsOn: "payments",
          expectedValue: "Subscription"
        },
        validationMessage: "Define your subscription pricing model."
      },
      {
        id: "budget",
        question: "How much development investment can you make?",
        explanation: "How much money can you spend building this? This includes developer time, servers/hosting, tools, and maintenance. Even free apps need investment. Be realistic about what you can afford.",
        whyItMatters: "Budget determines scope and quality. $5k: simple MVP built by you or one junior dev. $25k: solid app with essential features. $100k+: polished product with many features. Free or low-budget apps are possible, but require more creativity and sweat equity.",
        examples: "$5k: you build it yourself or hire a junior dev for basic features. $25k: hire a developer for a few weeks. $100k: hire a small team for months. $500k: professional product with team support. Free: your own time and free services.",
        recommendedOptions: "Most successful startups spend $5-20k on their first version. If budget is tight, start with core features and launch early rather than building everything.",
        type: "text",
        placeholder: "$5k, $25k, $100k, $500k, Bootstrapped/Free (your time only)",
        required: true,
        validationMessage: "Budget is essential for planning scope and timeline."
      }
    ]
  },

  MobileApp: {
    title: "Mobile Application",
    sections: [
      {
        id: "platform",
        question: "Which type of phone(s) should your app work on?",
        explanation: "Should it work on iPhones (Apple), Android phones (Samsung, Google, etc.), or both? Building for both takes more time and money.",
        whyItMatters: "iOS and Android are very different. Building for both roughly doubles development time and cost. Starting with one platform is faster and cheaper.",
        examples: "iOS only: niche apps targeting iPhone users. Android only: targeting developing countries. Both: when you want maximum reach.",
        recommendedOptions: "Start with one platform (usually iOS in wealthy markets, Android for global). Add the second later.",
        type: "text",
        placeholder: "iOS only (iPhone), Android only, Both iOS and Android"
      },
      {
        id: "minOsVersion",
        question: "What's the oldest phone/OS version you need to support?",
        explanation: "Do you want your app to work on brand new phones only? Or older phones too? Supporting old phones means more users but also more complexity.",
        whyItMatters: "New phones have modern features. Old phones don't. Supporting old phones limits which features you can use and adds testing work.",
        examples: "iOS 15+ (recent iPhones). Android 10+ (last few years of phones). Or go all the way back to iOS 12 or Android 9 for maximum reach.",
        recommendedOptions: "Support phones from the last 4-5 years. That's usually the current version and 2-3 versions back.",
        type: "text",
        placeholder: "Current version only, Last 2 years, Last 4-5 years, Go back as far as possible"
      },
      {
        id: "offlineMode",
        question: "Should your app work without internet?",
        explanation: "Can users do things in your app when their phone has no Wi-Fi or cell signal? Or does it need the internet to work?",
        whyItMatters: "Offline support is complex and expensive. It requires saving data on the phone and syncing when back online. Internet-only is much simpler.",
        examples: "Internet required: banking app, GPS navigation (needs online maps). Partial offline: email (read cached emails, sync when online). Full offline: notes app, calculator.",
        recommendedOptions: "Start with 'requires internet' for simplicity. Add offline later if users ask.",
        type: "text",
        placeholder: "Requires internet, Partial offline (cache some data), Full offline (works completely without internet)"
      },
      {
        id: "dataSync",
        question: "How should data sync when back online?",
        explanation: "When user reconnects, how do changes made offline get uploaded? What if same data changed on server too?",
        whyItMatters: "Sync strategy prevents data loss and conflict resolution is complex.",
        examples: "Last-write-wins (latest change wins). Manual approval. Conflict dialog.",
        recommendedOptions: "Last-write-wins for simplicity. More complex conflict resolution if data is critical.",
        type: "text",
        placeholder: "Last-write-wins (latest change), Conflict dialog, Manual approval, Don't sync conflicts",
        showIf: {
          dependsOn: "offlineMode",
          expectedValue: "Full"
        },
        requiredIf: {
          dependsOn: "offlineMode",
          expectedValue: "Full"
        },
        validationMessage: "With full offline mode, you must plan data synchronization."
      },
      {
        id: "estimatedUsers",
        question: "How many users do you expect in your first year?",
        explanation: "A rough guess of how many people will download and use your app in year one.",
        whyItMatters: "More users = need more powerful servers and faster databases. This affects your costs and architecture.",
        examples: "1,000 users: small niche app. 100,000 users: moderately popular. 1 million+ users: very successful app.",
        recommendedOptions: "Be conservative. Most apps start smaller than expected. You can scale up later.",
        type: "text",
        placeholder: "1,000, 10,000, 100,000, 1 million, 10+ million"
      },
      {
        id: "budget",
        question: "How much development investment can you make?",
        explanation: "How much can you spend building and maintaining this mobile app? This includes development time, device testing, app store fees, servers, and ongoing support. Mobile development is typically more expensive than web because you need to build for different platforms and devices.",
        whyItMatters: "Budget determines scope, quality, and timeline. It affects how many platforms you can target, how polished the app is, and how often you can update it. Even bootstrapped apps need some investment.",
        examples: "$10k: simple single-platform app, possibly built by you. $50k: solid app with good design and core features on one platform. $200k: polished app on both iOS and Android with multiple features. Free/Bootstrapped: build yourself or find a co-founder, use free services.",
        recommendedOptions: "Mobile apps cost more than web because of platform requirements and testing. Start with one platform. $10-25k minimum for a basic working app.",
        type: "text",
        placeholder: "$10k, $50k, $150k, $500k+, Bootstrapped/Free"
      }
    ]
  },

  DesktopApp: {
    title: "Desktop Application",
    sections: [
      {
        id: "platforms",
        question: "Which type(s) of computer should your app work on?",
        explanation: "Windows (most common), Mac, Linux, or multiple? Each platform is built and tested separately.",
        whyItMatters: "Building for multiple platforms means you're essentially making multiple apps. Windows only is fastest. All three takes 3x the effort.",
        examples: "Windows only: many business tools. Mac only: some creative software. Both: professional software that needs broad reach. Plus Linux: developer tools.",
        recommendedOptions: "Start with Windows if most users have Windows. Add Mac later if needed.",
        type: "text",
        placeholder: "Windows only, Mac only, Linux only, Windows + Mac, All three"
      },
      {
        id: "osVersions",
        question: "How old should computers be able to be?",
        explanation: "Should your app work on brand new computers only? Or can people use it on 5-year-old laptops too?",
        whyItMatters: "Old computers are less powerful and have older software. Supporting them limits which features you can use.",
        examples: "Windows 11 only: uses newest features, fast, but locks out users on Windows 10. Windows 10+: broader reach. Windows 7+: very broad but limited on features.",
        recommendedOptions: "Support the current version and the one before. That covers ~70% of users.",
        type: "text",
        placeholder: "Current version only, Last 2 versions, Last 3+ versions, All versions"
      },
      {
        id: "installerType",
        question: "How will people install your app?",
        explanation: "Click an installer and it sets everything up? Run a single portable file? Or automatic updates?",
        whyItMatters: "Simple installers are easier for users. Auto-updaters keep everyone current but are complex to build. Portable means users never need to install anything.",
        examples: "Installer: traditional setup wizard. Portable: single .exe file you just double-click. Microsoft Store: auto-updates but restricted. Auto-updates: always latest version.",
        recommendedOptions: "Start with simple installer. Add auto-updates later if needed.",
        type: "text",
        placeholder: "Simple installer, Auto-updating installer, Portable single file, Microsoft/Mac App Store"
      },
      {
        id: "requiresNetwork",
        question: "Does your app need the internet to work?",
        explanation: "Can people use it fully without Wi-Fi or internet? Or does it need constant internet?",
        whyItMatters: "Apps requiring internet are simpler (data always on server). Offline apps need complex sync logic when back online.",
        examples: "Always online: Slack, Google Docs (need connection). Mostly offline: Photoshop, Visual Studio Code (work offline, sync when online). No internet needed: calculator, text editor.",
        recommendedOptions: "Start with 'requires internet' for simplicity.",
        type: "text",
        placeholder: "Requires internet always, Mostly offline (sync when online), Works completely offline"
      },
      {
        id: "estimatedUsers",
        question: "How many people will use your app in year one?",
        explanation: "A rough estimate. Desktop apps typically have smaller audiences than web/mobile.",
        whyItMatters: "More users = need faster servers and better infrastructure. But desktop apps handle small audiences easily.",
        examples: "1,000 users: niche professional tool. 100,000 users: popular industry software. 1+ million: very successful desktop app.",
        recommendedOptions: "Desktop audiences are usually smaller. Conservative estimate is fine.",
        type: "text",
        placeholder: "1,000, 10,000, 100,000, 1+ million"
      },
      {
        id: "budget",
        question: "How much development investment can you make?",
        explanation: "How much can you spend building this desktop app? This includes development time, testing across OS versions, installer setup, code signing, and distribution infrastructure.",
        whyItMatters: "Budget determines scope and polish. Desktop apps need extensive testing on different Windows/Mac/Linux versions. More budget = more features, better design, wider platform support.",
        examples: "$10k: basic app, one developer, single OS. $50k: solid app with good features and design. $200k: professional polished product on multiple OS platforms. Free/Bootstrapped: build yourself, focus on one OS.",
        recommendedOptions: "Budget extra for testing on multiple OS versions. Start with one OS to reduce complexity and cost.",
        type: "text",
        placeholder: "$10k, $50k, $200k, $500k+, Bootstrapped/Free"
      }
    ]
  },

  API: {
    title: "API / Backend Service",
    sections: [
      {
        id: "requestsPerSecond",
        question: "How many requests will hit your API per second?",
        explanation: "This is about volume and speed. Will you get 1 request per minute? 100 per second? Or millions per second? This determines server size.",
        whyItMatters: "More traffic = bigger, more expensive servers. A tiny API can run on cheap servers. A huge API needs powerful infrastructure.",
        examples: "1-10/sec: small internal tool. 100/sec: moderately popular app. 1000+/sec: high-traffic service like Uber or Twitter.",
        recommendedOptions: "Start small (< 100/sec). You can upgrade later if traffic grows.",
        type: "text",
        placeholder: "< 10 per second, 10-100 per second, 100-1000 per second, > 1000 per second"
      },
      {
        id: "rateLimiting",
        question: "Should you limit how fast clients can make requests?",
        explanation: "Rate limiting stops bad actors from overwhelming your servers with requests. It's like a bouncer saying 'not so fast, buddy'.",
        whyItMatters: "Without limits, someone could intentionally crash your API by sending thousands of requests. With limits, you protect yourself.",
        examples: "No limits: internal tools you fully control. Light limits: public APIs. Strict limits: free APIs that protect against abuse.",
        recommendedOptions: "Yes, especially if it's public. Protect yourself from misuse.",
        type: "text",
        placeholder: "Yes (protect from abuse), No (fully trusted users), Light limits (generous)"
      },
      {
        id: "authentication",
        question: "How will clients prove they're allowed to use your API?",
        explanation: "Some APIs are public (anyone can use). Others require proof (API key, login, etc.). Different proof types have different complexity.",
        whyItMatters: "Public APIs anyone can use are simple but insecure. Authenticated APIs are more secure but require setup.",
        examples: "Public: weather API, public data. API Key: most private APIs. OAuth: when APIs integrate with social logins.",
        recommendedOptions: "Start simple. If it's internal-only, simple API keys work. Add complexity later if needed.",
        type: "text",
        placeholder: "Public (no auth), Simple API Keys, Username/password, OAuth 2.0"
      },
      {
        id: "tokenExpiration",
        question: "How long should authentication tokens last?",
        explanation: "Short-lived tokens are more secure but require refresh. Long-lived are simpler but less secure.",
        whyItMatters: "Token lifetime affects security. Compromised token affects users for that duration.",
        examples: "15 minutes (secure, needs refresh), 1 hour (balanced), 1 day (less secure).",
        recommendedOptions: "1 hour is industry standard. 15 minutes for sensitive APIs.",
        type: "text",
        placeholder: "15 minutes, 1 hour, 1 day, 1 week, Custom",
        showIf: {
          dependsOn: "authentication",
          expectedValue: "Key"
        }
      },
      {
        id: "dataPersistence",
        question: "What data does your API need to remember?",
        explanation: "Does it need to store user info? Transaction history? Real-time data? Permanent archives? Different data needs different storage.",
        whyItMatters: "More data = bigger database = more expensive. Simple data = simple database. Complex data = complex database.",
        examples: "Just real-time: sensor readings, stock prices. User data: profiles, preferences. Permanent history: financial records, archives.",
        recommendedOptions: "Describe what data you need to keep and for how long.",
        type: "text",
        placeholder: "Real-time data only, User profiles and sessions, Historical records and archives, All of the above"
      },
      {
        id: "budget",
        question: "How much development investment can you make?",
        explanation: "How much can you spend building and maintaining this API? This includes development, server hosting, database infrastructure, monitoring tools, and ongoing maintenance. APIs often have ongoing costs (not just upfront development).",
        whyItMatters: "Budget determines architecture quality, performance, and scalability. Low budget = simpler design, single server. Higher budget = load balancing, multiple databases, advanced monitoring.",
        examples: "$5k: simple MVP API, basic hosting. $50k: solid production API with proper infrastructure. $200k: enterprise-grade API with high availability. $500k+: complex infrastructure for scale. Free/Bootstrapped: use free tier services, accept performance limits.",
        recommendedOptions: "Remember: APIs have ongoing hosting costs. Budget for at least basic monitoring and backup systems.",
        type: "text",
        placeholder: "$5k, $50k, $200k, $500k+, Bootstrapped/Free"
      }
    ]
  },

  AITool: {
    title: "AI Tool",
    sections: [
      {
        id: "aiPurpose",
        question: "What should your AI do?",
        explanation: "What's the main job? Write text? Analyze images? Answer questions? Recommend products? Be specific.",
        whyItMatters: "Different AI tasks need different tools and approaches. Writing AI is different from image recognition.",
        examples: "Chat with users, Write product descriptions, Analyze customer feedback, Generate images, Summarize documents, Predict demand, Recommend products.",
        recommendedOptions: "Pick ONE specific task for version 1. Add more tasks later.",
        type: "text",
        placeholder: "e.g., Customer service chatbot, Product description writer, Resume analyzer, Image generator"
      },
      {
        id: "modelChoice",
        question: "Use an existing AI or build/train your own?",
        explanation: "Use existing: rent access to OpenAI, Google AI, etc. Train your own: more expensive but totally custom to your data.",
        whyItMatters: "Existing models are 100x faster to launch and much cheaper. Custom training is expensive but gives you full control.",
        examples: "Existing: use ChatGPT API for a chatbot. Your own: train on your company data for a specialized tool.",
        recommendedOptions: "Always start with existing models. Only train custom if existing models don't fit your needs.",
        type: "text",
        placeholder: "Existing AI models (GPT, Claude, etc.), Train my own custom AI, Mix both"
      },
      {
        id: "specificModel",
        question: "Which AI models?",
        explanation: "ChatGPT (OpenAI), Claude (Anthropic), Gemini (Google), etc. Each has different prices and capabilities.",
        whyItMatters: "Different models have different costs and abilities. Some specialize in text, others images.",
        examples: "ChatGPT-4 (best general), GPT-3.5 (cheaper), Claude (good for analysis), Gemini (multimodal).",
        recommendedOptions: "GPT-3.5 or Claude for starting out. Upgrade based on needs.",
        type: "text",
        placeholder: "GPT-3.5, GPT-4, Claude, Gemini, Open-source (Llama, Mistral), Multiple models",
        showIf: {
          dependsOn: "modelChoice",
          expectedValue: "Existing"
        }
      },
      {
        id: "trainingDataSize",
        question: "How much training data do you have?",
        explanation: "If training custom AI, you need labeled examples. More examples = better AI but more expensive.",
        whyItMatters: "Training data volume directly affects AI quality and cost.",
        examples: "100 samples: rough AI. 10K: good AI. 1M: state-of-the-art.",
        recommendedOptions: "Start with 1000-5000 samples. More if budget allows.",
        type: "text",
        placeholder: "< 1000 samples, 1000-10K samples, 10K-100K samples, 100K+ samples",
        showIf: {
          dependsOn: "modelChoice",
          expectedValue: "Train"
        }
      },
      {
        id: "dataNeeds",
        question: "What data does your AI need?",
        explanation: "If using existing AI: you just feed it data to analyze. If training custom: you need lots of example data to learn from.",
        whyItMatters: "Using existing AI: needs maybe 100-1000 examples. Training your own: needs 10,000+ examples. More data = more expensive.",
        examples: "Existing model with data: 100 customer emails to categorize. Custom trained: 50,000 labeled examples to teach the AI.",
        recommendedOptions: "If using existing models, you need much less data. Start with that.",
        type: "text",
        placeholder: "100-500 examples, 1000-10K examples, 100K+ examples, Real-time streaming data"
      },
      {
        id: "processingLatency",
        question: "How fast does the AI need to respond?",
        explanation: "Should it respond in 1 second (real-time conversation)? 10 seconds (acceptable wait)? Or hours (batch processing)?",
        whyItMatters: "Real-time = expensive powerful servers. Batch = cheap but slow. User experience depends on this.",
        examples: "Real-time: chatbot that responds instantly. Fast: image uploaded, result in 10 seconds. Batch: daily email with analysis.",
        recommendedOptions: "Real-time is expensive. Start with 'within 10 seconds' unless you need instant.",
        type: "text",
        placeholder: "Real-time (< 1 second), Fast (1-10 seconds), Acceptable (< 1 minute), Batch (hours/daily)"
      },
      {
        id: "estimatedUsers",
        question: "How many people will use this AI?",
        explanation: "1,000 people using it occasionally is very different from 100,000 using it constantly.",
        whyItMatters: "More usage = more AI API calls = higher costs. AI gets expensive at scale.",
        examples: "Small: internal tool for your team. Medium: several thousand users. Large: platform used by millions.",
        recommendedOptions: "AI is expensive at scale. Estimate conservatively.",
        type: "text",
        placeholder: "< 1000 users, 1000-10K users, 10K-100K users, 100K+ users"
      },
      {
        id: "budget",
        question: "How much development investment can you make?",
        explanation: "How much can you spend building this AI tool? This includes development time, AI API costs (which grow with usage), hosting, and fine-tuning specialized models if needed. AI projects have both upfront and ongoing costs.",
        whyItMatters: "Budget determines which AI service you use (OpenAI, local models, custom training), how fast responses need to be, and how you handle scaling costs. Higher budget = premium APIs and custom models.",
        examples: "$20k: basic tool using free AI APIs and your own hosting. $100k: solid product with paid APIs and good performance. $500k+: fine-tuned models, enterprise APIs, high-scale infrastructure. Free/Bootstrapped: use free AI tiers, accept rate limits.",
        recommendedOptions: "Remember: AI API costs scale with usage. Budget for both development AND ongoing API expenses. Start with free/cheap APIs to validate before scaling.",
        type: "text",
        placeholder: "$20k, $100k, $500k, $1M+, Bootstrapped/Free"
      }
    ]
  },

  AutomationTool: {
    title: "Automation Tool",
    sections: [
      {
        id: "automationScope",
        question: "What boring work do you want to automate?",
        explanation: "What repetitive task wastes time? Pulling data from one system and putting it in another? Sending emails? Updating spreadsheets?",
        whyItMatters: "The clearer you are about the specific task, the easier to automate it. Vague automation is hard.",
        examples: "Syncing Stripe payments to your accounting system. Sending daily reports. Converting PDF forms to spreadsheets. Updating inventory across stores.",
        recommendedOptions: "Focus on ONE specific process first. Automate it well. Add more later.",
        type: "text",
        placeholder: "e.g., Copy data from X to Y, Send automated emails, Sync inventory, Generate reports"
      },
      {
        id: "integrations",
        question: "Which systems and tools need to talk to each other?",
        explanation: "Your automation usually connects multiple tools. Pull data from Salesforce, process it, push to Slack, etc.",
        whyItMatters: "Each connection (integration) adds complexity. Connecting 2 systems is simple. Connecting 10 systems is complex.",
        examples: "Stripe → Excel (2 systems). Salesforce → Slack → Email (3 systems). Complex: 5+ different tools.",
        recommendedOptions: "Start with connecting 2-3 systems. More adds complexity and cost.",
        type: "text",
        placeholder: "Salesforce, Stripe, Excel, Slack, Shopify, AWS, Google Sheets, Email, Zapier, Your custom system"
      },
      {
        id: "triggerFrequency",
        question: "When should automation run?",
        explanation: "Instantly when something happens? Once an hour? Once a day? Once a month?",
        whyItMatters: "Real-time automation is complex and expensive. Scheduled (hourly, daily, weekly) is simple and cheap.",
        examples: "Real-time: Slack notification the moment a customer signs up. Hourly: sync inventory every hour. Daily: send daily digest at 9am.",
        recommendedOptions: "Scheduled tasks (hourly/daily) are easiest. Real-time is harder and pricier.",
        type: "text",
        placeholder: "Real-time (instantly), Hourly, Daily, Weekly, Monthly, On-demand"
      },
      {
        id: "errorHandling",
        question: "What happens if automation breaks?",
        explanation: "If something goes wrong, should it try again? Send you an alert? Just fail silently?",
        whyItMatters: "Critical work needs reliability. If a task fails, you want to know and retry. Less critical tasks can fail quietly.",
        examples: "Not critical: sync social media posts (you can repost later). Critical: payment processing (must succeed).",
        recommendedOptions: "Always add monitoring and alerts. Even if not critical, you want to know when things break.",
        type: "text",
        placeholder: "Best effort (fail quietly), Reliable (retry on failure, alert me), Critical (99.9% uptime required)"
      },
      {
        id: "monitoringAlerts",
        question: "How should you be notified when something fails?",
        explanation: "Email, Slack, SMS, dashboard? Different notification methods have different urgency.",
        whyItMatters: "Quick notification = faster fixes. Slow notification = longer downtime.",
        examples: "Email (not urgent), Slack (medium), SMS (urgent), Dashboard (self-serve).",
        recommendedOptions: "Slack or email for most. SMS only for critical.",
        type: "text",
        placeholder: "Email, Slack, SMS, In-app dashboard, Multiple channels",
        showIf: {
          dependsOn: "errorHandling",
          expectedValue: "Reliable"
        }
      },
      {
        id: "estimatedTasks",
        question: "How many times will this run per month?",
        explanation: "If it runs daily, that's ~30 times/month. If hourly, ~720 times. If 100x/day, that's 3000+/month.",
        whyItMatters: "More frequent = more load on servers = higher costs. Volume affects infrastructure needs.",
        examples: "1000/month: ~once per day. 100,000/month: ~multiple times per hour. 1 million/month: very high volume.",
        recommendedOptions: "Most automations are hundreds to thousands per month. Start there.",
        type: "text",
        placeholder: "100-1000 per month, 1000-100K per month, 100K-1 million per month, 1M+ per month"
      },
      {
        id: "budget",
        question: "How much development investment can you make?",
        explanation: "How much can you spend building and running this automation? Automation tools range from free/cheap (Zapier, Make) with monthly fees to expensive custom development. Budget includes tool subscriptions, development time, and ongoing maintenance.",
        whyItMatters: "Budget determines your approach: use existing tools (Zapier, Make) which are cheap but limited, or build custom which is expensive but can automate anything. Many companies start cheap and upgrade later.",
        examples: "$5k: automation using Zapier, Make, or IFTTT (plus monthly fees). $50k: some custom development, hybrid approach. $200k: full custom automation solution. Free/Bootstrapped: use free automation tiers, accept workflow limitations.",
        recommendedOptions: "Start with cheap off-the-shelf tools (Zapier, Make). Build custom only if existing tools can't handle your specific needs.",
        type: "text",
        placeholder: "$5k, $50k, $200k, $500k+, Bootstrapped/Free"
      }
    ]
  },

  BrowserExtension: {
    title: "Browser Extension",
    sections: [
      {
        id: "browsers",
        question: "Which browser(s) should it work in?",
        explanation: "Chrome/Edge, Firefox, Safari? Each is built separately. Most extensions start with Chrome.",
        whyItMatters: "Chrome has the most users. Firefox and Safari are smaller. Each browser needs separate testing.",
        examples: "Chrome only: reach ~60% of internet users. Chrome + Firefox: ~80% of users. All browsers: maximum reach but 3x work.",
        recommendedOptions: "Start with Chrome. Add Firefox/Safari later if you have demand.",
        type: "text",
        placeholder: "Chrome/Edge only, Firefox only, Chrome + Firefox, All browsers (Chrome, Firefox, Safari, Edge)"
      },
      {
        id: "extensionType",
        question: "What should your extension do when people use it?",
        explanation: "Show a button people click? Modify what they see on websites? Run in the background? Add a whole new sidebar?",
        whyItMatters: "Different types have different complexity and permissions.",
        examples: "Simple button: click it, something happens. Modify pages: change what users see on websites. Background: silently do work while browsing.",
        recommendedOptions: "Start simple with a popup or button. Complex stuff (modify pages) is harder.",
        type: "text",
        placeholder: "Click a button/popup, Modify websites I visit, Background processing, Add a sidebar, Replace a full page"
      },
      {
        id: "dataAccess",
        question: "What information from websites does it need?",
        explanation: "Can it see page content? Your browsing history? Cookies? Typed passwords? More access = more powerful but users are nervous.",
        whyItMatters: "Asking for more permissions makes users less likely to install. Minimal permissions = more installs.",
        examples: "Page content only: see what's on a website. Browsing history: see what sites you visited. Passwords: can see what you type (risky!).",
        recommendedOptions: "Ask for minimum permissions. Users are suspicious of extensions asking for everything.",
        type: "text",
        placeholder: "Only page content, Browsing history, All cookies and data, Passwords and sensitive data, Specific websites only"
      },
      {
        id: "requiresServer",
        question: "Does it need to communicate with a server?",
        explanation: "Local-only: everything happens in the browser (simpler). Server: sync data, store user info, process things.",
        whyItMatters: "Local-only extensions are simple and fast. Server-based need infrastructure and scaling.",
        examples: "Local: password manager just in browser. Server: extensions that sync across devices or store your data.",
        recommendedOptions: "Start local-only if possible. Add server later for sync/collaboration.",
        type: "text",
        placeholder: "Local-only (no server), Needs server to sync, Needs server for processing, Both local and server"
      },
      {
        id: "dataStorage",
        question: "Where should user data be stored?",
        explanation: "Local browser storage is private and simple. Server storage enables sync but needs security.",
        whyItMatters: "Storage choice affects privacy, sync capabilities, and security.",
        examples: "Browser cache (local only). User account (synced). Cloud storage (backup).",
        recommendedOptions: "Start with browser storage. Add server storage for sync.",
        type: "text",
        placeholder: "Browser local storage only, User accounts on server, Cloud storage, Hybrid (local + cloud backup)",
        showIf: {
          dependsOn: "requiresServer",
          expectedValue: "server"
        }
      },
      {
        id: "estimatedUsers",
        question: "How many people will use this?",
        explanation: "1000 power users? 50,000 casual users? 1 million widespread adoption?",
        whyItMatters: "More users = need better infrastructure if you have a server. Scale affects costs.",
        examples: "1000: niche tool for a specific community. 100,000: moderately popular extension. 1M+: viral or mainstream extension.",
        recommendedOptions: "Be realistic. Most extensions start small.",
        type: "text",
        placeholder: "1000, 10,000, 100,000, 1 million+"
      },
      {
        id: "budget",
        question: "How much development investment can you make?",
        explanation: "How much can you spend building this browser extension? This includes development time, optional backend servers, CDN costs, and ongoing maintenance. Extensions are cheaper than full apps but may still need infrastructure.",
        whyItMatters: "Budget determines scope and quality. Low budget = simple extension you build. Medium budget = solid, polished extension. High budget = professional product with servers, analytics, and customer support.",
        examples: "$5k: hobby project, you build it. $30k: solid extension with good UX and key features. $100k: professional product with backend servers and support. Free/Bootstrapped: simple extension you maintain yourself.",
        recommendedOptions: "Extensions are generally cheaper than full apps. Most successful extensions start at $5-30k for development.",
        type: "text",
        placeholder: "$5k, $30k, $100k, $500k+, Bootstrapped/Free"
      }
    ]
  }
};

export default formTemplates;
