export const DEGREES = [
  "Computer Science",
  "Data Science",
  "Software Engineering",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Industrial Engineering and Management",
  "Biomedical Engineering"
];

export const JOB_PATHS = {
  "Computer Science": [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Mobile Developer",
    "Data Analyst",
    "QA Automation Engineer",
    "DevOps Junior",
    "Cyber Security Junior",
    "AI / Machine Learning Junior"
  ]
};

export const JOB_PATH_DETAILS = {
  "Frontend Developer": {
    description: "Frontend developers create the visual and interactive parts of websites and web applications. You'll turn designs into responsive, performant user interfaces using modern frameworks.",
    dayToDay: "Write UI components in React, collaborate with designers via Figma, integrate REST APIs, write unit tests, and do code reviews.",
    skills: ["HTML & CSS", "JavaScript / TypeScript", "React.js", "Responsive Design", "REST API Integration", "Git & GitHub", "UI/UX Basics", "Testing (Jest, Cypress)"],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vite", "Figma", "Storybook"],
    portfolioProjects: [
      "Personal portfolio website with animations",
      "Task management app with drag & drop",
      "Weather dashboard with live API integration",
      "E-commerce product page with cart",
      "Job search tracker with filters"
    ],
    linkedinTips: [
      "Headline: 'Frontend Developer | React | TypeScript'",
      "List all projects with links and descriptions",
      "Add relevant skills and get endorsements",
      "Share articles about web development",
      "Connect with recruiters in the tech industry"
    ],
    githubTips: [
      "Pin your best 6 repositories",
      "Write clear README files with screenshots",
      "Maintain a consistent contribution graph",
      "Use meaningful commit messages",
      "Add live demo links to projects"
    ],
    learningSteps: [
      "Master HTML, CSS, and JavaScript fundamentals",
      "Learn React and component-based architecture",
      "Study TypeScript for type safety",
      "Practice responsive design and accessibility",
      "Build 3-5 portfolio projects",
      "Learn testing basics",
      "Contribute to open source"
    ],
    jobTitles: ["Junior Frontend Developer", "Frontend Engineer", "React Developer", "UI Developer", "Web Developer"],
    interviewTips: [
      "Practice explaining Virtual DOM and React lifecycle",
      "Be ready for live coding (CSS layouts, JS algorithms)",
      "Prepare to discuss portfolio projects in detail",
      "Study common React design patterns",
      "Practice debugging in browser DevTools"
    ]
  },
  "Backend Developer": {
    description: "Backend developers build the server-side logic, databases, and APIs that power applications. You'll ensure reliability, performance, and security of the system.",
    dayToDay: "Design and build REST APIs, manage databases, write business logic, handle authentication, monitor server performance, and collaborate with frontend teams.",
    skills: ["Node.js / Python / Java", "REST APIs & GraphQL", "SQL & NoSQL Databases", "Authentication (JWT, OAuth)", "Docker & Containers", "Git & GitHub", "Testing", "Cloud Basics"],
    technologies: ["Node.js", "Python", "FastAPI", "Express", "PostgreSQL", "MongoDB", "Redis", "Docker", "AWS/GCP"],
    portfolioProjects: [
      "RESTful API for a blog platform",
      "Authentication microservice with JWT",
      "Task management backend with real-time updates",
      "File upload service with cloud storage",
      "Rate-limited API with caching"
    ],
    linkedinTips: [
      "Headline: 'Backend Developer | Node.js | Python | PostgreSQL'",
      "Highlight API design and system reliability work",
      "Mention cloud platforms you've used",
      "Share backend architecture articles",
      "Connect with DevOps and infrastructure communities"
    ],
    githubTips: [
      "Document API endpoints clearly in README",
      "Include Postman collections or OpenAPI specs",
      "Show database schema diagrams",
      "Add Docker support to all projects",
      "Write integration tests"
    ],
    learningSteps: [
      "Learn Node.js or Python fundamentals",
      "Master SQL and relational database design",
      "Build REST APIs with authentication",
      "Study NoSQL databases (MongoDB, Redis)",
      "Learn Docker and containerization",
      "Explore cloud deployment (AWS/GCP basics)",
      "Build 3-4 backend projects end-to-end"
    ],
    jobTitles: ["Junior Backend Developer", "Backend Engineer", "Node.js Developer", "Python Developer", "API Developer"],
    interviewTips: [
      "Be ready for SQL query questions",
      "Understand REST API design principles",
      "Study database indexing and performance",
      "Know JWT and OAuth authentication flows",
      "Practice explaining system architecture"
    ]
  },
  "Full Stack Developer": {
    description: "Full Stack developers handle both the frontend and backend of applications. You'll build complete systems from user interfaces to databases, APIs, and deployment.",
    dayToDay: "Build UI components, design and implement APIs, manage databases, review code, deploy features, and work closely with product and design teams.",
    skills: ["React / Frontend Framework", "Node.js or Python", "REST APIs & GraphQL", "SQL & NoSQL Databases", "Auth & Security", "Deployment & DevOps Basics", "Git & Version Control", "Testing"],
    technologies: ["React", "Node.js", "Express", "FastAPI", "PostgreSQL", "MongoDB", "Firebase", "Docker", "AWS/GCP Basics"],
    portfolioProjects: [
      "Student management system with auth",
      "CV builder with PDF export",
      "Real-time chat application",
      "Appointment booking system",
      "Blog platform with admin panel"
    ],
    linkedinTips: [
      "Headline: 'Full Stack Developer | React | Node.js | Python'",
      "Showcase both frontend and backend skills",
      "Highlight system design thinking",
      "Share full-stack project case studies",
      "Engage with developer communities"
    ],
    githubTips: [
      "Show diverse projects (frontend + backend + full stack)",
      "Include architecture diagrams in READMEs",
      "Use monorepos for full-stack projects",
      "Document API endpoints",
      "Add deployment instructions"
    ],
    learningSteps: [
      "Master frontend fundamentals (HTML, CSS, JS, React)",
      "Learn backend with Node.js or Python",
      "Study databases (SQL and NoSQL)",
      "Build REST APIs and understand authentication",
      "Learn deployment basics (Docker, cloud platforms)",
      "Build 3-5 full-stack projects end to end",
      "Study system design basics"
    ],
    jobTitles: ["Junior Full Stack Developer", "Full Stack Engineer", "Software Developer", "Web Application Developer"],
    interviewTips: [
      "Be ready to discuss both frontend and backend architecture",
      "Prepare for system design questions",
      "Practice SQL queries and database design",
      "Explain authentication flows (JWT, OAuth)",
      "Show ability to debug across the full stack"
    ]
  },
  "Mobile Developer": {
    description: "Mobile developers build iOS and Android apps. You'll create smooth, native-feeling user experiences on smartphones, working with device APIs and mobile-specific design patterns.",
    dayToDay: "Build screens and navigation flows, integrate device APIs (camera, GPS, notifications), test on real devices and simulators, and publish apps to app stores.",
    skills: ["React Native or Flutter", "JavaScript / Dart", "Mobile UI/UX Patterns", "State Management", "Device APIs", "App Store Deployment", "REST API Integration", "Git"],
    technologies: ["React Native", "Flutter", "Expo", "Firebase", "Redux / Zustand", "AsyncStorage", "Xcode (iOS)", "Android Studio"],
    portfolioProjects: [
      "Fitness tracking app with charts",
      "Recipe finder with camera integration",
      "Local events app with maps",
      "Weather app with location detection",
      "Personal finance tracker"
    ],
    linkedinTips: [
      "Headline: 'Mobile Developer | React Native | Flutter'",
      "Share App Store / Google Play published apps",
      "Include screenshots or GIFs of app UIs",
      "Highlight cross-platform experience",
      "Connect with mobile dev communities"
    ],
    githubTips: [
      "Add app screenshots to README files",
      "Include APK/TestFlight links where possible",
      "Document setup instructions for both iOS and Android",
      "Show state management architecture",
      "Highlight offline-first features"
    ],
    learningSteps: [
      "Learn React Native or Flutter basics",
      "Study mobile UI/UX design patterns",
      "Understand navigation libraries",
      "Integrate device APIs (camera, location)",
      "Learn state management (Redux, Provider)",
      "Deploy a test app to both platforms",
      "Study performance optimization for mobile"
    ],
    jobTitles: ["Junior Mobile Developer", "React Native Developer", "Flutter Developer", "iOS/Android Developer", "App Developer"],
    interviewTips: [
      "Explain the difference between iOS and Android development",
      "Discuss performance optimization on mobile",
      "Show published or deployed apps in your portfolio",
      "Know state management patterns",
      "Prepare to demo apps live on your phone"
    ]
  },
  "Data Analyst": {
    description: "Data analysts transform raw data into actionable insights. You'll work with large datasets, create visualizations, and help business decisions through data storytelling.",
    dayToDay: "Write SQL queries, analyze datasets in Python/Excel, create dashboards, prepare reports, identify trends, and present findings to stakeholders.",
    skills: ["Python (Pandas, NumPy)", "SQL", "Data Visualization", "Excel / Google Sheets", "Statistical Analysis", "Business Intelligence Tools", "Data Cleaning", "Communication"],
    technologies: ["Python", "SQL", "Pandas", "Matplotlib / Seaborn", "Tableau / Power BI", "Jupyter Notebooks", "BigQuery", "Excel"],
    portfolioProjects: [
      "COVID-19 data analysis with visualizations",
      "E-commerce sales dashboard",
      "Student performance analysis",
      "Job market trends analysis",
      "Personal finance data visualization"
    ],
    linkedinTips: [
      "Headline: 'Data Analyst | Python | SQL | Tableau'",
      "Share data projects with visual screenshots",
      "Write articles about insights from data",
      "Highlight business impact of your analyses",
      "Join data and analytics LinkedIn groups"
    ],
    githubTips: [
      "Share Jupyter Notebooks with clean analysis",
      "Include sample datasets or data sources",
      "Show visualizations in README previews",
      "Document your analytical process clearly",
      "Add interactive dashboards where possible"
    ],
    learningSteps: [
      "Master Python (Pandas, NumPy, Matplotlib)",
      "Learn SQL deeply (joins, aggregations, window functions)",
      "Study statistics and probability basics",
      "Learn a BI tool (Tableau or Power BI)",
      "Work on 3-5 real datasets from Kaggle",
      "Practice presenting insights clearly",
      "Explore SQL databases and data warehousing"
    ],
    jobTitles: ["Junior Data Analyst", "Business Intelligence Analyst", "Data Reporting Analyst", "SQL Analyst", "Analytics Associate"],
    interviewTips: [
      "Practice SQL window functions and complex queries",
      "Be ready to explain a past data project end-to-end",
      "Prepare to interpret charts and visualizations",
      "Study A/B testing basics",
      "Know how to handle missing data and outliers"
    ]
  },
  "QA Automation Engineer": {
    description: "QA Automation Engineers ensure software quality by writing automated tests and finding bugs before they reach users. You'll build test frameworks and advocate for quality throughout development.",
    dayToDay: "Write automated test scripts, execute test plans, report bugs with detailed reproduction steps, work with developers on fixes, and maintain test pipelines.",
    skills: ["Test Automation Frameworks", "Python or JavaScript", "Selenium / Playwright / Cypress", "API Testing", "CI/CD Integration", "Bug Reporting", "SQL Basics", "Git"],
    technologies: ["Selenium", "Playwright", "Cypress", "Pytest", "Jest", "Postman", "JIRA", "Jenkins / GitHub Actions"],
    portfolioProjects: [
      "Automated test suite for an e-commerce website",
      "API testing framework with Postman/Pytest",
      "End-to-end tests for a login flow",
      "Performance testing scripts",
      "Test coverage report dashboard"
    ],
    linkedinTips: [
      "Headline: 'QA Automation Engineer | Selenium | Cypress | Pytest'",
      "Highlight bug reduction or quality improvements",
      "Mention CI/CD pipelines you've worked with",
      "Share articles on software testing best practices",
      "Connect with QA communities"
    ],
    githubTips: [
      "Showcase test frameworks and automation scripts",
      "Document what each test covers",
      "Include sample test reports",
      "Show integration with CI/CD (GitHub Actions)",
      "Add bug report templates"
    ],
    learningSteps: [
      "Learn Python or JavaScript for automation",
      "Study Selenium or Playwright basics",
      "Understand types of testing (unit, integration, E2E)",
      "Practice API testing with Postman",
      "Learn to write clear bug reports",
      "Integrate tests into a CI/CD pipeline",
      "Build a complete test suite for a real app"
    ],
    jobTitles: ["Junior QA Engineer", "QA Automation Engineer", "Test Engineer", "Software Tester", "SDET (Software Development Engineer in Test)"],
    interviewTips: [
      "Explain the testing pyramid",
      "Demonstrate writing a test case from scratch",
      "Discuss how you prioritize what to test",
      "Know the difference between manual and automated testing",
      "Be ready to write a simple Selenium/Playwright script live"
    ]
  },
  "DevOps Junior": {
    description: "DevOps engineers bridge the gap between development and operations. You'll automate deployments, manage infrastructure, and ensure systems are reliable, scalable, and fast.",
    dayToDay: "Set up CI/CD pipelines, manage Docker containers, monitor cloud infrastructure, automate repetitive tasks, respond to production incidents, and collaborate with dev teams.",
    skills: ["Linux / Bash Scripting", "Docker & Containers", "CI/CD Pipelines", "Cloud Platforms (AWS/GCP/Azure)", "Git", "Infrastructure as Code", "Networking Basics", "Monitoring Tools"],
    technologies: ["Docker", "Kubernetes", "GitHub Actions", "Jenkins", "Terraform", "AWS / GCP", "Prometheus", "Grafana", "Linux"],
    portfolioProjects: [
      "Dockerized full-stack application",
      "CI/CD pipeline with GitHub Actions",
      "Infrastructure as Code with Terraform",
      "Kubernetes deployment for a web app",
      "Monitoring dashboard with Prometheus + Grafana"
    ],
    linkedinTips: [
      "Headline: 'DevOps Engineer | Docker | AWS | CI/CD'",
      "Highlight infrastructure projects and automation",
      "Mention cloud certifications (AWS, GCP)",
      "Share DevOps and cloud articles",
      "Join DevOps and cloud computing communities"
    ],
    githubTips: [
      "Share Docker Compose files and configs",
      "Document CI/CD pipeline setups",
      "Include Terraform or CloudFormation templates",
      "Add architecture diagrams",
      "Show monitoring and alerting configurations"
    ],
    learningSteps: [
      "Master Linux command line and Bash scripting",
      "Learn Docker and container concepts",
      "Study CI/CD with GitHub Actions or Jenkins",
      "Get started with AWS or GCP basics",
      "Learn Infrastructure as Code (Terraform)",
      "Understand Kubernetes basics",
      "Get a cloud certification (AWS Solutions Architect)"
    ],
    jobTitles: ["Junior DevOps Engineer", "Cloud Engineer", "Site Reliability Engineer", "Infrastructure Engineer", "Platform Engineer"],
    interviewTips: [
      "Be ready to explain Docker vs VM",
      "Know basic Linux commands",
      "Understand CI/CD pipeline stages",
      "Study cloud services (compute, storage, networking)",
      "Practice explaining a deployment process end-to-end"
    ]
  },
  "Cyber Security Junior": {
    description: "Cyber Security professionals protect systems, networks, and data from threats. You'll analyze vulnerabilities, monitor for attacks, and implement security best practices across the organization.",
    dayToDay: "Monitor security alerts, perform vulnerability scans, analyze incidents, write security reports, test systems for weaknesses, and educate teams on security practices.",
    skills: ["Network Security", "Linux & Bash", "Ethical Hacking Basics", "OWASP Top 10", "Security Tools (Wireshark, Nmap)", "Incident Response", "Python Basics", "Security Frameworks (NIST, ISO 27001)"],
    technologies: ["Wireshark", "Nmap", "Burp Suite", "Kali Linux", "Metasploit", "SIEM Tools", "Python", "Splunk"],
    portfolioProjects: [
      "Home lab with attack and defense scenarios",
      "OWASP vulnerability writeup on a test app",
      "Network traffic analysis report",
      "CTF (Capture the Flag) challenge writeups",
      "Security audit report for a sample system"
    ],
    linkedinTips: [
      "Headline: 'Cyber Security Analyst | Penetration Testing | Network Security'",
      "Share CTF writeups and security research",
      "Highlight certifications (CompTIA Security+, CEH)",
      "Engage with the cyber security community",
      "Mention any bug bounty findings (if public)"
    ],
    githubTips: [
      "Share CTF solutions and security scripts",
      "Post penetration testing tools (ethical only)",
      "Document security research and reports",
      "Show networking projects and firewall configs",
      "Contribute to open-source security tools"
    ],
    learningSteps: [
      "Learn networking fundamentals (TCP/IP, DNS, HTTP)",
      "Study Linux deeply (commands, permissions, processes)",
      "Get CompTIA Security+ or CEH certification",
      "Practice on TryHackMe or HackTheBox platforms",
      "Learn OWASP Top 10 web vulnerabilities",
      "Study incident response and threat hunting",
      "Build a home lab for practice"
    ],
    jobTitles: ["Junior Security Analyst", "Cyber Security Analyst", "Penetration Tester", "SOC Analyst", "Information Security Analyst"],
    interviewTips: [
      "Explain common attack vectors (phishing, SQL injection, XSS)",
      "Discuss how you would respond to a data breach",
      "Know the CIA triad (Confidentiality, Integrity, Availability)",
      "Show CTF achievements or home lab experience",
      "Be ready to explain network protocols"
    ]
  },
  "AI / Machine Learning Junior": {
    description: "AI/ML engineers build intelligent systems that learn from data. You'll develop models that can predict, classify, and automate tasks, working at the intersection of data science and software engineering.",
    dayToDay: "Collect and preprocess data, train and evaluate ML models, tune hyperparameters, deploy models to production, and collaborate with data scientists and engineers.",
    skills: ["Python (Pandas, NumPy, Scikit-learn)", "Machine Learning Algorithms", "Deep Learning Basics", "Data Preprocessing", "Model Evaluation", "SQL", "Git", "Linear Algebra & Statistics"],
    technologies: ["Python", "TensorFlow / PyTorch", "Scikit-learn", "Pandas", "NumPy", "Jupyter Notebooks", "HuggingFace", "OpenCV", "MLflow"],
    portfolioProjects: [
      "Image classification with CNN (cats vs dogs)",
      "Sentiment analysis on product reviews",
      "House price prediction model",
      "Chatbot using OpenAI API",
      "Recommendation system for movies"
    ],
    linkedinTips: [
      "Headline: 'AI/ML Engineer | Python | TensorFlow | Data Science'",
      "Share project demos with results and metrics",
      "Write articles about ML concepts you've learned",
      "Highlight Kaggle competition placements",
      "Join AI and data science communities"
    ],
    githubTips: [
      "Share Jupyter Notebooks with model results",
      "Include performance metrics in README",
      "Show model comparison experiments",
      "Document data preprocessing steps",
      "Add visualizations of training progress"
    ],
    learningSteps: [
      "Master Python for data science",
      "Study statistics and linear algebra basics",
      "Learn machine learning with Scikit-learn",
      "Explore deep learning with TensorFlow or PyTorch",
      "Work through Kaggle competitions",
      "Build 3-5 ML projects with real datasets",
      "Learn MLOps basics (model deployment, monitoring)"
    ],
    jobTitles: ["Junior ML Engineer", "AI Engineer", "Data Scientist", "Machine Learning Developer", "NLP Engineer"],
    interviewTips: [
      "Explain the difference between supervised and unsupervised learning",
      "Know how to evaluate a model (accuracy, precision, recall, F1)",
      "Be ready to code a simple ML pipeline",
      "Discuss overfitting and how to prevent it",
      "Prepare to walk through a past ML project end-to-end"
    ]
  }
};

export const MOCK_AI_CV_SUGGESTIONS = [
  "💡 Add measurable impact to your projects (e.g., 'Improved load time by 40%')",
  "🔧 Mention specific technologies used in each project",
  "🔗 Add your GitHub and LinkedIn profile links",
  "✍️ Use action verbs: Developed, Built, Implemented, Designed, Optimized",
  "📊 Quantify your achievements where possible",
  "🎯 Tailor your summary to your target role",
  "📝 Include at least 2-3 technical projects with descriptions",
  "🌐 Add a link to your deployed portfolio or live projects",
  "⚡ Remove generic phrases like 'hard worker' or 'team player'",
  "📚 List relevant coursework or certifications"
];

export const MOCK_CHAT_RESPONSES = {
  "How do I improve my LinkedIn?": "Great question! Here's a step-by-step plan for your LinkedIn:\n\n1. **Professional Headline**: Use 'Computer Science Student at Afeka | Aspiring [Your Target Role]'\n2. **About Section**: Write 3-4 paragraphs about your passion, skills, and goals\n3. **Experience**: Add all relevant projects, internships, and volunteer work\n4. **Skills**: List your top 10 technical skills\n5. **Recommendations**: Ask 2-3 professors or peers for recommendations\n6. **Activity**: Share tech articles and engage with posts weekly\n7. **Banner Image**: Create a custom banner showing your tech stack\n\n🎯 **Next Step**: Update your headline and about section today!",
  
  "What should I add to GitHub?": "Your GitHub is your developer portfolio! Here's what to focus on:\n\n1. **Pin Your Best 6 Repos**: Choose projects that showcase different skills\n2. **README Files**: Every project needs a clear README with:\n   - Project description\n   - Screenshots/GIFs\n   - Tech stack\n   - How to run locally\n   - Live demo link\n3. **Contribution Graph**: Aim for consistent commits (even small ones count!)\n4. **Profile README**: Create a special profile README with your bio and skills\n5. **Clean Code**: Ensure your code is well-organized and commented\n\n💡 **Pro tip**: Quality over quantity. 5 polished projects > 20 messy ones.",
  
  "How do I prepare for junior developer interviews?": "Here's your interview preparation roadmap:\n\n**Technical Preparation (2-4 weeks):**\n1. Review data structures: Arrays, Objects, Maps, Sets\n2. Practice 30-50 LeetCode Easy problems\n3. Study your framework deeply (React, Node.js, etc.)\n4. Review SQL basics and database concepts\n5. Practice system design at a basic level\n\n**Behavioral Preparation:**\n1. Prepare STAR method stories (Situation, Task, Action, Result)\n2. Practice explaining your projects clearly\n3. Prepare 'Why this company?' answers\n4. Have questions ready for the interviewer\n\n**Mock Interviews:**\n- Practice with a friend or use Pramp.com\n- Record yourself and review\n\n🎯 **Start today**: Solve 2 LeetCode problems and review one project!",
  
  "Which projects should I build?": "Here are project ideas that will impress recruiters:\n\n**Beginner-Friendly:**\n- 📋 Task Manager with drag & drop\n- 🌤️ Weather Dashboard with API\n- 📝 Personal Blog with CMS\n\n**Intermediate:**\n- 🛒 E-commerce Store (React + Backend)\n- 💬 Real-time Chat App\n- 📊 Analytics Dashboard\n\n**Advanced (Stand Out!):**\n- 🤖 AI-powered tool (using ChatGPT API)\n- 📱 Full-stack mobile app\n- 🔄 CI/CD Pipeline with automated testing\n\n**Key Rules:**\n1. Each project should be deployed and live\n2. Write clean, documented code\n3. Include tests\n4. Add to both GitHub and portfolio\n\n🎯 **Start with**: A task manager — it covers CRUD, state management, and UI skills!",
  
  "How do I search for my first job?": "Finding your first tech job — a strategic approach:\n\n**Where to Search:**\n- LinkedIn Jobs (set alerts for junior roles)\n- AllJobs, Drushim, and GotFriends\n- Company career pages directly\n- Afeka job board and career center\n- Tech meetups and hackathons\n\n**Application Strategy:**\n1. Apply to 5-10 positions per week\n2. Customize your CV for each application\n3. Write a brief cover email (3-4 sentences)\n4. Follow up after 1 week\n\n**Networking:**\n- Attend tech meetups and events\n- Connect with alumni on LinkedIn\n- Join Discord/Telegram tech communities\n- Ask for referrals from connections\n\n**Timeline:**\n- Expect 1-3 months of active searching\n- Don't get discouraged by rejections\n\n🎯 **Today**: Update your LinkedIn and apply to 3 positions!",
  
  "Check if my CV is strong enough": "Let me evaluate your CV based on key criteria:\n\n**Essential Sections Check:**\n- ✅ Contact info with LinkedIn & GitHub\n- ✅ Professional summary (2-3 lines)\n- ✅ Education with GPA (if above 80)\n- ✅ Technical skills section\n- ✅ 2-3 projects with descriptions\n- ✅ Work experience (if any)\n\n**Common Issues I See:**\n- ❌ Generic summary without target role\n- ❌ Projects without tech stack details\n- ❌ Missing links to live demos\n- ❌ No action verbs in descriptions\n- ❌ Too long (keep it to 1 page!)\n\n**Improvement Tips:**\n1. Start bullets with action verbs\n2. Add metrics where possible\n3. List technologies in each project\n4. Include a skills section organized by category\n\n🎯 **Go to the CV Builder** to improve your CV step by step!",
  
  "Give me a weekly preparation plan": "Here's your 4-week career preparation plan:\n\n**Week 1 - Foundation:**\n- Mon-Tue: Update LinkedIn profile completely\n- Wed-Thu: Polish GitHub with READMEs\n- Fri: Start/update your portfolio\n- Weekend: Solve 5 LeetCode Easy problems\n\n**Week 2 - Content:**\n- Mon-Tue: Build/polish Project #1\n- Wed-Thu: Build/polish Project #2\n- Fri: Update CV with new projects\n- Weekend: 5 more LeetCode problems\n\n**Week 3 - Practice:**\n- Mon-Tue: Mock interview practice\n- Wed-Thu: Behavioral interview prep\n- Fri: Research target companies\n- Weekend: System design basics\n\n**Week 4 - Launch:**\n- Mon-Tue: Apply to 10 positions\n- Wed-Thu: Network on LinkedIn\n- Fri: Follow up on applications\n- Weekend: Continue LeetCode + relax!\n\n🎯 **Set a daily reminder** and track your progress!"
};

export const MOCK_ADMIN_DATA = {
  totalUsers: 247,
  activeToday: 38,
  stage1Completed: 189,
  stage2Completed: 142,
  stage3Completed: 98,
  avgProgress: 67,
  cvsCreated: 156,
  chatConversations: 312,
  topDegrees: [
    { name: "Computer Science", count: 98 },
    { name: "Software Engineering", count: 56 },
    { name: "Data Science", count: 34 },
    { name: "Electrical Engineering", count: 28 },
    { name: "Industrial Engineering", count: 18 },
    { name: "Mechanical Engineering", count: 8 },
    { name: "Biomedical Engineering", count: 5 }
  ],
  topJobPaths: [
    { name: "Full Stack Developer", count: 87 },
    { name: "Frontend Developer", count: 64 },
    { name: "Backend Developer", count: 52 },
    { name: "Data Analyst", count: 31 },
    { name: "DevOps Junior", count: 22 },
    { name: "Mobile Developer", count: 18 }
  ],
  commonTopics: [
    { topic: "Interview Preparation", count: 89 },
    { topic: "LinkedIn Optimization", count: 76 },
    { topic: "Portfolio Projects", count: 68 },
    { topic: "CV Improvement", count: 62 },
    { topic: "Job Search Strategy", count: 55 },
    { topic: "GitHub Profile", count: 48 }
  ],
  weeklyActivity: [
    { day: "Sun", users: 45 },
    { day: "Mon", users: 62 },
    { day: "Tue", users: 58 },
    { day: "Wed", users: 71 },
    { day: "Thu", users: 55 },
    { day: "Fri", users: 32 },
    { day: "Sat", users: 18 }
  ]
};