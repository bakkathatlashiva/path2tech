// Expanded career roadmap data for all BTech branches and domains

export const BRANCHES = [
    "CSE", "IT", "AIML", "Data Science", "Cyber Security",
    "ECE", "EEE", "Mechanical", "Civil", "Chemical", "Biotech"
];

export const GOALS = [
    "Full Stack Development",
    "Frontend Development",
    "Backend Development",
    "AI / Machine Learning",
    "Data Science",
    "Cyber Security",
    "Cloud Computing",
    "DevOps",
    "Mobile App Development",
    "UI/UX Design",
    "Blockchain",
    "Competitive Programming",
    "Software Engineering",
    "Game Development",
    "Core Engineering",
];

// Branch → recommended domains
export const BRANCH_DOMAINS = {
    CSE: ["Full Stack Development", "AI / Machine Learning", "Data Science", "Cyber Security", "Cloud Computing", "DevOps", "Competitive Programming", "Software Engineering"],
    IT: ["Full Stack Development", "Cloud Computing", "DevOps", "Cyber Security", "Backend Development", "Software Engineering"],
    AIML: ["AI / Machine Learning", "Data Science", "Full Stack Development", "Cloud Computing", "Competitive Programming"],
    "Data Science": ["Data Science", "AI / Machine Learning", "Full Stack Development", "Cloud Computing"],
    "Cyber Security": ["Cyber Security", "Cloud Computing", "Backend Development", "DevOps"],
    ECE: ["Embedded Systems", "IoT", "Core Engineering", "AI / Machine Learning", "VLSI"],
    EEE: ["Core Engineering", "Power Systems", "IoT"],
    Mechanical: ["Core Engineering", "CAD/CAM", "Robotics"],
    Civil: ["Core Engineering", "CAD/CAM"],
    Chemical: ["Core Engineering", "Data Science"],
    Biotech: ["Core Engineering", "AI / Machine Learning", "Data Science"],
};

const roadmaps = {
    "Full Stack Development": {
        techStack: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "REST APIs", "GraphQL", "Git", "Docker"],
        certifications: ["Meta Front-End Developer (Coursera)", "MongoDB Atlas Developer", "AWS Certified Developer", "freeCodeCamp Full Stack"],
        year1: [
            { id: "fs-1-1", title: "HTML5 & CSS3 Mastery", category: "Frontend", description: "Semantic HTML, Flexbox, Grid, animations, responsive design" },
            { id: "fs-1-2", title: "JavaScript Fundamentals", category: "Frontend", description: "ES6+, DOM manipulation, events, async/await, fetch API" },
            { id: "fs-1-3", title: "Git & GitHub", category: "Tools", description: "Version control, branching, pull requests, GitHub Actions basics" },
            { id: "fs-1-4", title: "C Programming", category: "Academics", description: "Pointers, structures, memory management — university curriculum" },
            { id: "fs-1-5", title: "Problem Solving (50+ problems)", category: "DSA", description: "Arrays, strings, basic math on HackerRank/LeetCode" },
            { id: "fs-1-6", title: "Python Basics", category: "Academics", description: "Syntax, loops, OOP, file handling" },
            { id: "fs-1-7", title: "Bootstrap / Tailwind CSS", category: "Frontend", description: "Rapid UI development, responsive frameworks" },
            { id: "fs-1-8", title: "Build a Portfolio Website", category: "Mini Project", description: "Personal portfolio deployed on GitHub Pages / Netlify" },
            { id: "fs-1-9", title: "JavaScript DOM Projects", category: "Mini Project", description: "Calculator, quiz app, todo list" },
            { id: "fs-1-10", title: "Linux & Command Line Basics", category: "Tools", description: "File system, bash scripting, SSH basics" },
        ],
        year2: [
            { id: "fs-2-1", title: "Data Structures & Algorithms", category: "DSA", description: "Arrays, linked lists, trees, graphs, sorting, dynamic programming" },
            { id: "fs-2-2", title: "React.js Deep Dive", category: "Frontend", description: "Hooks, Context API, Redux Toolkit, React Router, performance" },
            { id: "fs-2-3", title: "TypeScript Fundamentals", category: "Frontend", description: "Types, interfaces, generics, TypeScript with React" },
            { id: "fs-2-4", title: "Node.js & Express REST API", category: "Backend", description: "REST APIs, middleware, authentication, CRUD operations" },
            { id: "fs-2-5", title: "MongoDB & Mongoose", category: "Backend", description: "NoSQL, schema design, aggregation, indexing" },
            { id: "fs-2-6", title: "Authentication & Security", category: "Backend", description: "JWT, OAuth2, bcrypt, HTTPS, CORS, rate limiting" },
            { id: "fs-2-7", title: "Full Stack Project (MERN)", category: "Project", description: "Blog platform or social app with auth, CRUD, deployment" },
            { id: "fs-2-8", title: "SQL & PostgreSQL", category: "Backend", description: "Joins, indexes, transactions, ORM (Prisma/Sequelize)" },
            { id: "fs-2-9", title: "DSA Practice (150+ LeetCode)", category: "DSA", description: "Medium problems, company-specific sets, contest participation" },
            { id: "fs-2-10", title: "Resume + LinkedIn + Apply to Internships", category: "Internship Prep", description: "Internshala, LinkedIn, AngelList, 30+ applications" },
        ],
        interviewTopics: ["JavaScript closures & prototypes", "React lifecycle & hooks", "REST vs GraphQL", "System Design basics", "SQL vs NoSQL", "DSA (arrays, trees, DP)", "CORS & security", "CI/CD basics"],
    },

    "Frontend Development": {
        techStack: ["HTML", "CSS", "JavaScript", "React.js", "Vue.js", "TypeScript", "Tailwind CSS", "Next.js", "Figma", "Webpack", "Storybook"],
        certifications: ["Meta Front-End Developer (Coursera)", "freeCodeCamp Responsive Web Design", "Google UX Design"],
        year1: [
            { id: "fe-1-1", title: "HTML5 & Semantic Web", category: "Frontend", description: "Semantic tags, accessibility, SEO basics, web standards" },
            { id: "fe-1-2", title: "CSS Advanced", category: "Frontend", description: "Flexbox, Grid, animations, transitions, CSS variables" },
            { id: "fe-1-3", title: "JavaScript (ES6-ES2023)", category: "Frontend", description: "Destructuring, spread, modules, Promises, async/await" },
            { id: "fe-1-4", title: "Responsive & Mobile-First Design", category: "Frontend", description: "Media queries, mobile-first approach, touch events" },
            { id: "fe-1-5", title: "Git & GitHub", category: "Tools", description: "Version control, PR workflows, GitHub Pages deployment" },
            { id: "fe-1-6", title: "Figma Basics", category: "Tools", description: "Design mockups, wireframes, prototypes, developer handoff" },
            { id: "fe-1-7", title: "Build 5 Static Projects", category: "Mini Project", description: "Landing pages, pricing pages, UI clones (Netflix, Airbnb)" },
            { id: "fe-1-8", title: "Browser DevTools Mastery", category: "Tools", description: "Debugging, performance profiling, network analysis" },
            { id: "fe-1-9", title: "Problem Solving (40+)", category: "DSA", description: "Arrays, strings, basic algorithms" },
            { id: "fe-1-10", title: "Web Accessibility (a11y)", category: "Frontend", description: "ARIA roles, screen readers, keyboard navigation" },
        ],
        year2: [
            { id: "fe-2-1", title: "React.js Mastery", category: "Frontend", description: "Hooks, state management, performance, testing" },
            { id: "fe-2-2", title: "Next.js (React Framework)", category: "Frontend", description: "SSR, SSG, ISR, API routes, SEO optimization" },
            { id: "fe-2-3", title: "TypeScript with React", category: "Frontend", description: "Typed props, hooks, API responses" },
            { id: "fe-2-4", title: "State Management (Redux/Zustand)", category: "Frontend", description: "Global state, Redux Toolkit, Zustand basics" },
            { id: "fe-2-5", title: "Testing (Jest + Testing Library)", category: "Frontend", description: "Unit tests, integration tests, snapshot tests" },
            { id: "fe-2-6", title: "Build a Full Frontend App", category: "Project", description: "E-commerce UI or dashboard with Next.js + TypeScript" },
            { id: "fe-2-7", title: "Web Performance Optimization", category: "Frontend", description: "Lazy loading, code splitting, bundle optimization, Core Web Vitals" },
            { id: "fe-2-8", title: "DSA Practice (100+ LeetCode)", category: "DSA", description: "Arrays, trees, sorting — frontend interview patterns" },
            { id: "fe-2-9", title: "Component Library with Storybook", category: "Project", description: "Build reusable UI components, document them" },
            { id: "fe-2-10", title: "Apply for Frontend Internships", category: "Internship Prep", description: "Build portfolio with 3+ deployed projects" },
        ],
        interviewTopics: ["JavaScript event loop", "Virtual DOM", "React hooks internals", "CSS specificity", "Browser rendering pipeline", "Web vitals", "Accessibility"],
    },

    "Backend Development": {
        techStack: ["Node.js", "Python", "Express.js", "FastAPI", "PostgreSQL", "MongoDB", "Redis", "Docker", "Nginx", "RabbitMQ", "gRPC", "REST/GraphQL"],
        certifications: ["AWS Certified Developer", "MongoDB Atlas Developer", "Google Cloud Associate", "Linux Foundation Certified"],
        year1: [
            { id: "be-1-1", title: "Python or Node.js Fundamentals", category: "Backend", description: "Choose one: Python (FastAPI/Flask) or Node (Express)" },
            { id: "be-1-2", title: "SQL & PostgreSQL", category: "Backend", description: "DDL, DML, complex joins, indexes, transactions" },
            { id: "be-1-3", title: "HTTP & REST APIs", category: "Backend", description: "HTTP verbs, status codes, request/response lifecycle, Postman" },
            { id: "be-1-4", title: "Linux & Terminal", category: "Tools", description: "File system, processes, scripting, SSH, cron jobs" },
            { id: "be-1-5", title: "Git & GitHub", category: "Tools", description: "Version control, branching strategies" },
            { id: "be-1-6", title: "C/C++ Fundamentals", category: "Academics", description: "Memory management, pointers, data types" },
            { id: "be-1-7", title: "Problem Solving (50+)", category: "DSA", description: "Algorithms, data structures, coding platforms" },
            { id: "be-1-8", title: "Build a CRUD REST API", category: "Mini Project", description: "Simple REST API for a todo/blog app" },
            { id: "be-1-9", title: "Authentication (JWT/Sessions)", category: "Backend", description: "Login/register flow, token management, secure cookies" },
            { id: "be-1-10", title: "NoSQL Basics (MongoDB)", category: "Backend", description: "Collections, documents, aggregation pipeline" },
        ],
        year2: [
            { id: "be-2-1", title: "Data Structures & Algorithms", category: "DSA", description: "Trees, graphs, DP, system design concepts" },
            { id: "be-2-2", title: "Microservices Architecture", category: "Backend", description: "Service decomposition, communication, API gateway" },
            { id: "be-2-3", title: "Docker & Containerization", category: "DevOps", description: "Containers, images, Docker Compose, networking" },
            { id: "be-2-4", title: "Caching (Redis)", category: "Backend", description: "Cache strategies, Redis data structures, session caching" },
            { id: "be-2-5", title: "Message Queues (RabbitMQ/Kafka basics)", category: "Backend", description: "Event-driven architecture, async processing" },
            { id: "be-2-6", title: "System Design Fundamentals", category: "Architecture", description: "Load balancing, CAP theorem, DB sharding, rate limiting" },
            { id: "be-2-7", title: "Build a Production-Grade API", category: "Project", description: "API with auth, caching, logging, Docker deployment" },
            { id: "be-2-8", title: "DSA Practice (150+ LeetCode)", category: "DSA", description: "Medium/Hard problems, system design mock interviews" },
            { id: "be-2-9", title: "Monitoring & Logging (Grafana/ELK)", category: "DevOps", description: "Observability, alerting, log aggregation" },
            { id: "be-2-10", title: "Apply for Backend/SDE Internships", category: "Internship Prep", description: "Focus on system design prep + API projects portfolio" },
        ],
        interviewTopics: ["REST vs GraphQL vs gRPC", "Database indexing", "CAP theorem", "Rate limiting", "JWT security", "Microservices", "Docker", "System design"],
    },

    "AI / Machine Learning": {
        techStack: ["Python", "NumPy", "Pandas", "scikit-learn", "TensorFlow", "PyTorch", "Keras", "Hugging Face", "OpenCV", "MLflow", "FastAPI", "Jupyter"],
        certifications: ["DeepLearning.AI ML Specialization", "Google ML Crash Course", "Kaggle Competitions", "AWS ML Specialty", "TensorFlow Developer Certificate"],
        year1: [
            { id: "ai-1-1", title: "Python for ML (NumPy, Pandas)", category: "Basics", description: "Arrays, DataFrames, vectorized operations, data wrangling" },
            { id: "ai-1-2", title: "Mathematics for AI", category: "Basics", description: "Linear algebra, calculus, probability & statistics" },
            { id: "ai-1-3", title: "Data Visualization", category: "Tools", description: "Matplotlib, Seaborn, Plotly — EDA storytelling" },
            { id: "ai-1-4", title: "C Programming Fundamentals", category: "Academics", description: "University curriculum — pointers, memory" },
            { id: "ai-1-5", title: "Problem Solving (50+)", category: "DSA", description: "Arrays, strings, basic algorithms" },
            { id: "ai-1-6", title: "Git & GitHub", category: "Tools", description: "Version control, Jupyter notebooks in GitHub" },
            { id: "ai-1-7", title: "Jupyter & Google Colab", category: "Tools", description: "Interactive computing, GPU access, notebook workflows" },
            { id: "ai-1-8", title: "EDA Project on Kaggle Dataset", category: "Mini Project", description: "Full analysis with visualizations and insights" },
            { id: "ai-1-9", title: "Statistics Deep Dive", category: "Basics", description: "Distributions, hypothesis testing, Bayesian basics" },
            { id: "ai-1-10", title: "Introduction to Machine Learning", category: "ML", description: "Supervised, unsupervised, overfitting, train/test split" },
        ],
        year2: [
            { id: "ai-2-1", title: "Data Structures & Algorithms", category: "DSA", description: "Arrays, trees, graphs, DP — for FAANG interviews" },
            { id: "ai-2-2", title: "ML Algorithms (scikit-learn)", category: "ML", description: "Regression, SVM, Random Forest, XGBoost, clustering" },
            { id: "ai-2-3", title: "Deep Learning (TensorFlow/PyTorch)", category: "ML", description: "ANNs, CNNs, RNNs, transformers, transfer learning" },
            { id: "ai-2-4", title: "Natural Language Processing", category: "ML", description: "Tokenization, embeddings, BERT, GPT fine-tuning" },
            { id: "ai-2-5", title: "Computer Vision (OpenCV + CNN)", category: "ML", description: "Image classification, object detection, face recognition" },
            { id: "ai-2-6", title: "ML Deployment (FastAPI + Docker)", category: "MLOps", description: "Serve ML models as APIs, containerize, cloud deploy" },
            { id: "ai-2-7", title: "Build an End-to-End ML Project", category: "Project", description: "From EDA → model → API → deployment (Hugging Face Spaces)" },
            { id: "ai-2-8", title: "DSA Practice (120+ LeetCode)", category: "DSA", description: "Arrays, DP, graphs — FAANG ML engineering rounds" },
            { id: "ai-2-9", title: "Kaggle Competitions (2+)", category: "Internship Prep", description: "Earn medals, build profile, learn from notebooks" },
            { id: "ai-2-10", title: "Apply for AI/ML Internships", category: "Internship Prep", description: "Research labs (IIT/IISc), AI startups, Google Summer of Code" },
        ],
        interviewTopics: ["Bias-variance tradeoff", "Gradient descent variants", "Regularization (L1/L2)", "CNN architectures", "Attention mechanism", "Feature engineering", "Model evaluation metrics", "LLMs & fine-tuning"],
    },

    "Data Science": {
        techStack: ["Python", "R", "Pandas", "NumPy", "SQL", "Tableau", "Power BI", "scikit-learn", "Spark", "dbt", "Airflow", "Streamlit"],
        certifications: ["Google Data Analytics (Coursera)", "IBM Data Science Cert", "Tableau Desktop Specialist", "AWS Data Analytics Specialty", "Databricks Associate"],
        year1: [
            { id: "ds-1-1", title: "Python + NumPy + Pandas", category: "Basics", description: "DataFrames, series, merging, groupby, reshaping" },
            { id: "ds-1-2", title: "Statistics & Probability", category: "Basics", description: "Descriptive stats, distributions, hypothesis testing, p-values" },
            { id: "ds-1-3", title: "SQL Fundamentals", category: "Basics", description: "SELECT, JOIN, GROUP BY, subqueries, window functions" },
            { id: "ds-1-4", title: "Data Visualization", category: "Tools", description: "Matplotlib, Seaborn, Plotly — compelling data stories" },
            { id: "ds-1-5", title: "Excel & Google Sheets Mastery", category: "Tools", description: "Pivot tables, VLOOKUP, charts, dashboards" },
            { id: "ds-1-6", title: "C Programming Fundamentals", category: "Academics", description: "University curriculum essentials" },
            { id: "ds-1-7", title: "Git & GitHub", category: "Tools", description: "Version control for data notebooks and pipelines" },
            { id: "ds-1-8", title: "EDA on 2+ Real Datasets", category: "Mini Project", description: "Kaggle datasets — analysis, insights, visualization" },
            { id: "ds-1-9", title: "Introduction to ML", category: "ML", description: "Regression, classification concepts, train/test split" },
            { id: "ds-1-10", title: "Business Analytics Basics", category: "Soft Skills", description: "Metrics, KPIs, business problem framing" },
        ],
        year2: [
            { id: "ds-2-1", title: "Data Structures & Algorithms", category: "DSA", description: "Arrays, trees, DP — analytics engineering interviews" },
            { id: "ds-2-2", title: "Advanced SQL & Data Warehousing", category: "Backend", description: "CTEs, recursive queries, OLAP, partitioning, dbt" },
            { id: "ds-2-3", title: "Machine Learning with scikit-learn", category: "ML", description: "Regression, classification, feature engineering, pipelines" },
            { id: "ds-2-4", title: "Tableau / Power BI", category: "Tools", description: "Interactive dashboards, calculated fields, publishing" },
            { id: "ds-2-5", title: "Big Data (Spark basics)", category: "Tools", description: "PySpark, distributed processing, Hadoop ecosystem" },
            { id: "ds-2-6", title: "A/B Testing & Statistics", category: "ML", description: "Experiment design, statistical significance, lift metrics" },
            { id: "ds-2-7", title: "End-to-End Data Science Project", category: "Project", description: "Business problem → data → model → dashboard → presentation" },
            { id: "ds-2-8", title: "DSA Practice (100+ LeetCode)", category: "DSA", description: "Focus on SQL + algorithmic problems" },
            { id: "ds-2-9", title: "Data Pipeline with Airflow", category: "MLOps", description: "Build automated ETL pipelines, orchestration" },
            { id: "ds-2-10", title: "Apply for Data Analytics Internships", category: "Internship Prep", description: "Consulting firms, analytics teams, fintech, e-commerce" },
        ],
        interviewTopics: ["SQL advanced queries", "Statistical hypothesis testing", "Model evaluation metrics", "Feature selection", "Time series analysis", "Business case studies", "Python pandas tricks"],
    },

    "Cyber Security": {
        techStack: ["Python", "Linux/Kali", "Wireshark", "Nmap", "Metasploit", "Burp Suite", "Bash Scripting", "Docker", "SIEM tools", "Splunk"],
        certifications: ["CompTIA Security+", "CEH (Certified Ethical Hacker)", "OSCP", "Google Cybersecurity Certificate", "AWS Security Specialty"],
        year1: [
            { id: "cs-1-1", title: "Linux Fundamentals & Bash Scripting", category: "Core", description: "File system, permissions, processes, bash automation" },
            { id: "cs-1-2", title: "Computer Networks (TCP/IP, OSI)", category: "Core", description: "Protocols, subnetting, DNS, HTTP/HTTPS, firewalls" },
            { id: "cs-1-3", title: "Python & C Programming", category: "Basics", description: "Scripting for automation, exploitation basics" },
            { id: "cs-1-4", title: "Basic Cryptography", category: "Core", description: "AES, RSA, hashing, digital signatures, PKI" },
            { id: "cs-1-5", title: "Web Technologies Basics", category: "Core", description: "HTML, HTTP, cookies, sessions — to understand attacks" },
            { id: "cs-1-6", title: "Problem Solving (40+)", category: "DSA", description: "Logical reasoning and algorithmic challenges" },
            { id: "cs-1-7", title: "Set Up Kali Linux Lab", category: "Tools", description: "Virtual machines, networking, practice environment" },
            { id: "cs-1-8", title: "CTF Challenges (Beginner)", category: "Mini Project", description: "PicoCTF, OverTheWire, HackTheBox Starting Point" },
            { id: "cs-1-9", title: "Git & GitHub for Security Projects", category: "Tools", description: "Track security tools and scripts" },
            { id: "cs-1-10", title: "Communication & Report Writing", category: "Soft Skills", description: "Security reports, incident documentation, CVE writing" },
        ],
        year2: [
            { id: "cs-2-1", title: "Data Structures & Algorithms", category: "DSA", description: "Interview preparation for security-focused companies" },
            { id: "cs-2-2", title: "Web App Security (OWASP Top 10)", category: "Security", description: "SQL injection, XSS, CSRF, SSRF, IDOR, XXE" },
            { id: "cs-2-3", title: "Network Penetration Testing", category: "Security", description: "Nmap, Wireshark, ARP poisoning, man-in-the-middle" },
            { id: "cs-2-4", title: "Ethical Hacking & Metasploit", category: "Security", description: "Exploitation, post-exploitation, privilege escalation" },
            { id: "cs-2-5", title: "Cloud Security (AWS/Azure)", category: "Security", description: "IAM misconfigurations, S3 bucket vulnerabilities, CloudTrail" },
            { id: "cs-2-6", title: "Build a Vulnerability Scanner", category: "Project", description: "Python tool to scan web apps for common vulns" },
            { id: "cs-2-7", title: "SIEM & Incident Response", category: "Security", description: "Splunk basics, log analysis, alert creation, IR workflow" },
            { id: "cs-2-8", title: "DSA Practice (80+ LeetCode)", category: "DSA", description: "Coding interview preparation" },
            { id: "cs-2-9", title: "Bug Bounty Hunting (HackerOne/Bugcrowd)", category: "Internship Prep", description: "Real-world vulnerability hunting, responsible disclosure" },
            { id: "cs-2-10", title: "Apply for Security Internships", category: "Internship Prep", description: "SOC analyst, security researcher, pen tester roles" },
        ],
        interviewTopics: ["OWASP Top 10", "Symmetric vs asymmetric encryption", "Network attack types", "Incident response process", "Zero-day vs known vulnerabilities", "Security frameworks (NIST, ISO 27001)", "Firewalls vs IDS/IPS"],
    },

    "Cloud Computing": {
        techStack: ["AWS", "Azure", "GCP", "Terraform", "Docker", "Kubernetes", "Linux", "Python", "Bash", "CI/CD (GitHub Actions)", "Prometheus", "Grafana"],
        certifications: ["AWS Solutions Architect Associate", "Google Associate Cloud Engineer", "Azure AZ-900 → AZ-104", "Terraform Associate", "Kubernetes CKAD"],
        year1: [
            { id: "cc-1-1", title: "Linux & Networking Fundamentals", category: "Core", description: "OS concepts, TCP/IP, DNS, load balancers, HTTP" },
            { id: "cc-1-2", title: "Python & Bash Scripting", category: "Core", description: "Automation, infrastructure scripting, CLI tools" },
            { id: "cc-1-3", title: "Git & Version Control", category: "Tools", description: "Branching, CI basics, infrastructure as code intro" },
            { id: "cc-1-4", title: "AWS Free Tier Exploration", category: "Cloud", description: "EC2, S3, IAM, VPC, RDS — hands-on from day 1" },
            { id: "cc-1-5", title: "Docker Fundamentals", category: "DevOps", description: "Containers, images, Dockerfile, Docker Compose" },
            { id: "cc-1-6", title: "Problem Solving (40+)", category: "DSA", description: "Basic algorithms for coding interviews" },
            { id: "cc-1-7", title: "C/Python University Curriculum", category: "Academics", description: "Core programming subjects" },
            { id: "cc-1-8", title: "Deploy a Web App on AWS", category: "Mini Project", description: "EC2 + S3 static hosting + RDS database" },
            { id: "cc-1-9", title: "IAM & Security Basics", category: "Cloud", description: "Roles, policies, MFA, least privilege principle" },
            { id: "cc-1-10", title: "AWS Certified Cloud Practitioner Prep", category: "Certification", description: "Foundation certification for cloud concepts" },
        ],
        year2: [
            { id: "cc-2-1", title: "Data Structures & Algorithms", category: "DSA", description: "Technical interview preparation" },
            { id: "cc-2-2", title: "AWS Solutions Architect Associate", category: "Cloud", description: "VPC, EC2, S3, RDS, Lambda, CloudFront, Route53" },
            { id: "cc-2-3", title: "Kubernetes Fundamentals", category: "DevOps", description: "Pods, deployments, services, ingress, Helm charts" },
            { id: "cc-2-4", title: "Terraform (Infrastructure as Code)", category: "DevOps", description: "Write, plan, apply infrastructure declaratively" },
            { id: "cc-2-5", title: "CI/CD Pipelines", category: "DevOps", description: "GitHub Actions, Jenkins, ArgoCD — automate deploy" },
            { id: "cc-2-6", title: "Build a Cloud-Native App", category: "Project", description: "Serverless functions + microservices + K8s deployment" },
            { id: "cc-2-7", title: "Monitoring & Observability", category: "DevOps", description: "Prometheus, Grafana, CloudWatch, alerting" },
            { id: "cc-2-8", title: "DSA Practice (100+ LeetCode)", category: "DSA", description: "Arrays, trees, system design interview prep" },
            { id: "cc-2-9", title: "Multi-Cloud Architecture", category: "Cloud", description: "Compare AWS/Azure/GCP, hybrid cloud patterns" },
            { id: "cc-2-10", title: "Apply for Cloud/DevOps Internships", category: "Internship Prep", description: "SRE, cloud engineer, DevOps roles in tech companies" },
        ],
        interviewTopics: ["AWS core services", "Horizontal vs vertical scaling", "Load balancing types", "Serverless vs containers", "Kubernetes pod lifecycle", "IaC benefits", "Cloud security model"],
    },

    "DevOps": {
        techStack: ["Linux", "Docker", "Kubernetes", "Jenkins", "Ansible", "Terraform", "Git", "Prometheus", "Grafana", "GitHub Actions", "Python", "Bash"],
        certifications: ["Docker Certified Associate", "CKA (Kubernetes Admin)", "AWS DevOps Professional", "HashiCorp Terraform Associate", "Linux Foundation LFCS"],
        year1: [
            { id: "do-1-1", title: "Linux Administration Deep Dive", category: "Core", description: "Systemd, cron, networking, firewalls, process management" },
            { id: "do-1-2", title: "Bash & Python Scripting", category: "Core", description: "Automation, file manipulation, REST API scripts" },
            { id: "do-1-3", title: "Git & Git Workflows", category: "Tools", description: "Git flow, trunk-based development, PR reviews" },
            { id: "do-1-4", title: "Docker Mastery", category: "DevOps", description: "Multi-stage builds, volumes, networks, Docker Compose" },
            { id: "do-1-5", title: "CI/CD Basics (GitHub Actions)", category: "DevOps", description: "Build, test, deploy pipelines, secrets management" },
            { id: "do-1-6", title: "Networking & DNS", category: "Core", description: "TCP/IP, load balancers, reverse proxies (Nginx), CDN" },
            { id: "do-1-7", title: "Problem Solving (40+)", category: "DSA", description: "Coding challenges and algorithms" },
            { id: "do-1-8", title: "Set Up a CI/CD Pipeline Project", category: "Mini Project", description: "Automate build + test + deploy for a sample app" },
            { id: "do-1-9", title: "Cloud Basics (AWS/GCP)", category: "Cloud", description: "EC2, S3, IAM, VPC, basic cloud concepts" },
            { id: "do-1-10", title: "Configuration Management (Ansible)", category: "DevOps", description: "Playbooks, roles, inventory management" },
        ],
        year2: [
            { id: "do-2-1", title: "Kubernetes In-Depth", category: "DevOps", description: "StatefulSets, RBAC, networking, storage, Helm" },
            { id: "do-2-2", title: "Terraform & IaC", category: "DevOps", description: "Modules, state management, remote backends, workspaces" },
            { id: "do-2-3", title: "Monitoring Stack (Prometheus + Grafana)", category: "DevOps", description: "Metrics collection, dashboards, alerting rules" },
            { id: "do-2-4", title: "Logging (ELK Stack)", category: "DevOps", description: "Elasticsearch, Logstash, Kibana — centralized logging" },
            { id: "do-2-5", title: "GitOps with ArgoCD/FluxCD", category: "DevOps", description: "Declarative app delivery, drift detection" },
            { id: "do-2-6", title: "Build a Full DevOps Pipeline", category: "Project", description: "App → GitHub Actions → Docker → K8s → Monitoring" },
            { id: "do-2-7", title: "Security in DevOps (DevSecOps)", category: "Security", description: "SAST, DAST, secrets scanning, container scanning" },
            { id: "do-2-8", title: "DSA Practice (100+ LeetCode)", category: "DSA", description: "Arrays, trees, system design" },
            { id: "do-2-9", title: "SRE Principles", category: "Architecture", description: "SLOs, SLAs, error budgets, toil reduction" },
            { id: "do-2-10", title: "Apply for DevOps/SRE Internships", category: "Internship Prep", description: "Build a GitHub portfolio showing IaC + CI/CD projects" },
        ],
        interviewTopics: ["CI/CD pipeline design", "Docker vs VMs", "Kubernetes architecture", "IaC benefits", "Blue-green vs canary deployments", "SRE concepts", "Log aggregation", "Auto-scaling patterns"],
    },

    "Mobile App Development": {
        techStack: ["React Native", "Flutter", "Kotlin", "Swift", "Dart", "Firebase", "REST APIs", "SQLite", "Redux", "Expo", "Fastlane"],
        certifications: ["Google Associate Android Developer", "Meta React Native (Coursera)", "Flutter Certified Application Developer"],
        year1: [
            { id: "mob-1-1", title: "JavaScript & React Fundamentals", category: "Frontend", description: "ES6+, React hooks, component patterns — React Native prereq" },
            { id: "mob-1-2", title: "React Native Basics", category: "Mobile", description: "Components, navigation, Expo setup, Flexbox mobile layout" },
            { id: "mob-1-3", title: "Firebase Setup & Auth", category: "Backend", description: "Authentication, Firestore, real-time database, storage" },
            { id: "mob-1-4", title: "Git & GitHub", category: "Tools", description: "Version control, feature branches, PR reviews" },
            { id: "mob-1-5", title: "C Programming / Java Basics", category: "Academics", description: "University curriculum, OOP concepts" },
            { id: "mob-1-6", title: "Problem Solving (40+)", category: "DSA", description: "Arrays, strings, basic algorithms" },
            { id: "mob-1-7", title: "UI/UX Mobile Principles", category: "Design", description: "Mobile HIG (iOS/Android), gesture design, accessibility" },
            { id: "mob-1-8", title: "Build 2 Simple Apps", category: "Mini Project", description: "Weather app + Notes app with React Native" },
            { id: "mob-1-9", title: "Figma for Mobile Design", category: "Tools", description: "Mobile mockups, component libraries, prototypes" },
            { id: "mob-1-10", title: "REST APIs & Async Data", category: "Backend", description: "Fetch, Axios, loading states, error handling in apps" },
        ],
        year2: [
            { id: "mob-2-1", title: "Data Structures & Algorithms", category: "DSA", description: "Interview preparation, competitive programming" },
            { id: "mob-2-2", title: "React Native Advanced", category: "Mobile", description: "Deep linking, offline sync, performance optimization, native modules" },
            { id: "mob-2-3", title: "State Management (Redux/MobX/Zustand)", category: "Mobile", description: "Complex app state, persistence, sync" },
            { id: "mob-2-4", title: "Flutter Basics (Optional)", category: "Mobile", description: "Dart language, widget tree, cross-platform apps" },
            { id: "mob-2-5", title: "App Store Deployment", category: "Tools", description: "Play Store + App Store submission, signing, OTA updates" },
            { id: "mob-2-6", title: "Build a Full-Featured App", category: "Project", description: "Social app / marketplace / LMS with auth + backend + payments" },
            { id: "mob-2-7", title: "Push Notifications & Analytics", category: "Mobile", description: "FCM, OneSignal, Firebase Analytics, crash reporting" },
            { id: "mob-2-8", title: "DSA Practice (100+ LeetCode)", category: "DSA", description: "Arrays, trees, graph problems" },
            { id: "mob-2-9", title: "Publish App to Play Store", category: "Internship Prep", description: "Real published app shows initiative to employers" },
            { id: "mob-2-10", title: "Apply for Mobile Dev Internships", category: "Internship Prep", description: "Startups, product companies, FAANG mobile teams" },
        ],
        interviewTopics: ["React Native bridge", "Mobile performance (FlatList vs ScrollView)", "State management patterns", "Offline-first architecture", "Push notification architecture", "App signing & security"],
    },

    "UI/UX Design": {
        techStack: ["Figma", "Adobe XD", "Protopie", "HTML/CSS", "Framer", "Principle", "Maze (user testing)", "Lottie", "Adobe Illustrator"],
        certifications: ["Google UX Design Certificate (Coursera)", "Interaction Design Foundation", "Meta UI/UX Design (Coursera)", "Nielsen Norman UX Certification"],
        year1: [
            { id: "ux-1-1", title: "Design Fundamentals", category: "Design", description: "Color theory, typography, spacing, visual hierarchy, Gestalt principles" },
            { id: "ux-1-2", title: "Figma Mastery", category: "Tools", description: "Components, auto-layout, prototyping, variants, developer handoff" },
            { id: "ux-1-3", title: "UX Research Methods", category: "UX", description: "User interviews, surveys, personas, empathy maps, journey maps" },
            { id: "ux-1-4", title: "Information Architecture", category: "UX", description: "Sitemaps, card sorting, navigation design, content hierarchy" },
            { id: "ux-1-5", title: "Wireframing & Prototyping", category: "UX", description: "Lo-fi → Hi-fi wireframes, interactive prototypes" },
            { id: "ux-1-6", title: "HTML & CSS Basics", category: "Frontend", description: "Understand developer constraints, implement simple designs" },
            { id: "ux-1-7", title: "Problem Solving (30+)", category: "DSA", description: "Basic logical reasoning, UI problem statements" },
            { id: "ux-1-8", title: "Design 3 App Concepts", category: "Mini Project", description: "Finance app, food delivery app, travel app — full Figma designs" },
            { id: "ux-1-9", title: "Accessibility & Inclusive Design", category: "UX", description: "WCAG guidelines, color contrast, screen reader design" },
            { id: "ux-1-10", title: "Build a Design Portfolio", category: "Soft Skills", description: "Behance/Dribbble portfolio with case studies" },
        ],
        year2: [
            { id: "ux-2-1", title: "Advanced Prototyping (Framer/ProtoPie)", category: "Tools", description: "Micro-interactions, complex animations, scroll behavior" },
            { id: "ux-2-2", title: "Design Systems", category: "Design", description: "Component libraries, tokens, documentation, Storybook" },
            { id: "ux-2-3", title: "Usability Testing", category: "UX", description: "Moderated testing, A/B tests, heat maps, analytics" },
            { id: "ux-2-4", title: "Motion Design (Lottie/After Effects)", category: "Design", description: "UI animations, micro-interactions, loading states" },
            { id: "ux-2-5", title: "React Basics for Designers", category: "Frontend", description: "Implement your designs in code, collaborate with developers" },
            { id: "ux-2-6", title: "End-to-End Case Study Project", category: "Project", description: "Research → UX → UI → Prototype → User Testing → Iteration" },
            { id: "ux-2-7", title: "B2B SaaS Design Patterns", category: "Design", description: "Dashboards, data tables, forms, enterprise UX" },
            { id: "ux-2-8", title: "Product Thinking & Metrics", category: "Soft Skills", description: "OKRs, user metrics, north star metrics, product strategy" },
            { id: "ux-2-9", title: "Pitch Your Design Work", category: "Soft Skills", description: "Case study presentations, design critiques, stakeholder management" },
            { id: "ux-2-10", title: "Apply for UX/Product Design Internships", category: "Internship Prep", description: "Product companies, design agencies, startups" },
        ],
        interviewTopics: ["Design thinking process", "How to present a case study", "Heuristic evaluation", "Design for accessibility", "Mobile vs desktop UX", "Design system benefits", "Metrics for UX success"],
    },

    "Competitive Programming": {
        techStack: ["C++", "Python", "Java", "STL", "LeetCode", "Codeforces", "CodeChef", "AtCoder", "HackerRank", "CSES Problem Set"],
        certifications: ["ICPC Participation", "Google Code Jam/Kickstart", "Meta Hacker Cup", "Codeforces Rating"],
        year1: [
            { id: "cp-1-1", title: "C++ for Competitive Programming", category: "Core", description: "STL, fast I/O, templates, OOP basics" },
            { id: "cp-1-2", title: "Mathematics for CP", category: "Core", description: "Modular arithmetic, prime sieve, GCD, combinatorics" },
            { id: "cp-1-3", title: "Sorting & Searching Algorithms", category: "DSA", description: "Binary search, merge sort, two pointers, sliding window" },
            { id: "cp-1-4", title: "Arrays, Strings, Hashing", category: "DSA", description: "100+ problems on core data structures" },
            { id: "cp-1-5", title: "Stacks, Queues, Linked Lists", category: "DSA", description: "Implementation + application problems" },
            { id: "cp-1-6", title: "Trees & Binary Trees", category: "DSA", description: "DFS, BFS, level order, BST operations" },
            { id: "cp-1-7", title: "Codeforces Div 3 Contests", category: "Practice", description: "Weekly rated contests — build rating from 0 to 1000+" },
            { id: "cp-1-8", title: "CSES Problem Set (Basic)", category: "Practice", description: "Introductory + sorting + searching problems" },
            { id: "cp-1-9", title: "Graph Fundamentals", category: "DSA", description: "DFS, BFS, connected components, cycle detection" },
            { id: "cp-1-10", title: "Basic DP (Knapsack, LCS, LIS)", category: "DSA", description: "Memoization, tabulation, 1D & 2D DP patterns" },
        ],
        year2: [
            { id: "cp-2-1", title: "Advanced Graph Algorithms", category: "DSA", description: "Dijkstra, Bellman-Ford, Floyd-Warshall, MST, bridges" },
            { id: "cp-2-2", title: "Advanced DP Patterns", category: "DSA", description: "Bitmask DP, interval DP, digit DP, DP on trees" },
            { id: "cp-2-3", title: "Segment Trees & BIT/Fenwick", category: "DSA", description: "Range queries, lazy propagation, BIT" },
            { id: "cp-2-4", title: "String Algorithms", category: "DSA", description: "KMP, Z-function, Trie, Suffix Array, Aho-Corasick" },
            { id: "cp-2-5", title: "Number Theory & Combinatorics", category: "Core", description: "Euler's theorem, Chinese Remainder, inclusion-exclusion" },
            { id: "cp-2-6", title: "LeetCode 200+ Medium/Hard", category: "Practice", description: "Company-tagged problems, interview patterns" },
            { id: "cp-2-7", title: "Codeforces Div 2 A-D Problems", category: "Practice", description: "Target: solve D regularly, reach 1400+ rating" },
            { id: "cp-2-8", title: "ICPC Regional Preparation", category: "Practice", description: "Team contests, past problems, strategy" },
            { id: "cp-2-9", title: "Google/Meta/Amazon Coding Interviews", category: "Internship Prep", description: "Mock interviews, LeetCode premium, System Design basics" },
            { id: "cp-2-10", title: "Apply for FAANG SDE Internships", category: "Internship Prep", description: "Strong CP + LeetCode profile → FAANG shortlisting" },
        ],
        interviewTopics: ["DP patterns", "Graph shortest paths", "Binary search on answer", "Segment tree operations", "String pattern matching", "Greedy proofs", "Time/space complexity"],
    },

    "Blockchain": {
        techStack: ["Solidity", "JavaScript", "Web3.js", "ethers.js", "Hardhat", "Truffle", "IPFS", "MetaMask", "React.js", "Node.js", "Foundry"],
        certifications: ["Consensys Blockchain Developer Bootcamp", "Certified Blockchain Developer (CBDH)", "Ethereum Foundation Developer"],
        year1: [
            { id: "bc-1-1", title: "Blockchain Fundamentals", category: "Core", description: "Distributed ledger, consensus mechanisms, cryptographic hashing" },
            { id: "bc-1-2", title: "JavaScript & Node.js", category: "Frontend", description: "ES6+, async/await, REST APIs — Web3 frontend prereq" },
            { id: "bc-1-3", title: "Cryptography Basics", category: "Core", description: "Public/private keys, digital signatures, hashing (SHA-256)" },
            { id: "bc-1-4", title: "Ethereum & Smart Contracts Intro", category: "Blockchain", description: "EVM, gas, addresses, wallets, MetaMask" },
            { id: "bc-1-5", title: "Solidity Basics", category: "Blockchain", description: "Data types, functions, modifiers, events, mappings" },
            { id: "bc-1-6", title: "Git & GitHub", category: "Tools", description: "Version control for smart contract repositories" },
            { id: "bc-1-7", title: "Problem Solving (40+)", category: "DSA", description: "Algorithms and data structures" },
            { id: "bc-1-8", title: "Deploy Your First Smart Contract", category: "Mini Project", description: "Simple token or voting contract on testnet" },
            { id: "bc-1-9", title: "Hardhat Setup & Testing", category: "Tools", description: "Local blockchain, unit tests, deployment scripts" },
            { id: "bc-1-10", title: "DeFi & NFT Concepts", category: "Core", description: "AMMs, liquidity pools, ERC-20, ERC-721, NFT marketplaces" },
        ],
        year2: [
            { id: "bc-2-1", title: "Data Structures & Algorithms", category: "DSA", description: "Technical interview preparation" },
            { id: "bc-2-2", title: "Advanced Solidity", category: "Blockchain", description: "Proxy patterns, upgradeable contracts, security patterns, gas optimization" },
            { id: "bc-2-3", title: "Smart Contract Security", category: "Security", description: "Reentrancy, flash loans, overflow attacks, audit methodology" },
            { id: "bc-2-4", title: "DeFi Protocol Development", category: "Blockchain", description: "Build AMM, lending protocol, or yield farming contracts" },
            { id: "bc-2-5", title: "Web3 Frontend (React + ethers.js)", category: "Frontend", description: "Wallet connect, contract interactions, events, state" },
            { id: "bc-2-6", title: "Build a Full DApp", category: "Project", description: "NFT marketplace / DeFi dashboard / DAO voting system" },
            { id: "bc-2-7", title: "Layer 2 & Cross-Chain", category: "Blockchain", description: "Polygon, Optimism, Arbitrum, bridges, rollups" },
            { id: "bc-2-8", title: "DSA Practice (100+ LeetCode)", category: "DSA", description: "Coding interview preparation" },
            { id: "bc-2-9", title: "Open Source Blockchain Contribution", category: "Internship Prep", description: "Contribute to protocols, earn bug bounties" },
            { id: "bc-2-10", title: "Apply for Web3/Blockchain Internships", category: "Internship Prep", description: "DeFi protocols, NFT startups, blockchain labs" },
        ],
        interviewTopics: ["Consensus mechanisms", "Smart contract security", "Gas optimization", "DeFi architecture", "Solidity storage vs memory", "Upgradeable contract patterns"],
    },

    "Game Development": {
        techStack: ["C#", "C++", "Unity", "Unreal Engine", "Python", "Blender", "OpenGL/WebGL", "Three.js", "Git LFS", "Godot"],
        certifications: ["Unity Certified Associate", "Unreal Online Learning Certificates", "CG Spectrum Game Development"],
        year1: [
            { id: "gd-1-1", title: "C# & OOP Fundamentals", category: "Core", description: "Classes, inheritance, polymorphism, interfaces — Unity prereq" },
            { id: "gd-1-2", title: "Unity Basics", category: "Game Dev", description: "GameObjects, components, scenes, prefabs, physics" },
            { id: "gd-1-3", title: "Game Mathematics", category: "Core", description: "Vectors, matrices, trigonometry, collision math" },
            { id: "gd-1-4", title: "2D Game Development with Unity", category: "Game Dev", description: "Sprites, tilemaps, 2D physics, animation" },
            { id: "gd-1-5", title: "Git & GitHub (with Git LFS)", category: "Tools", description: "Version control for game assets, large file handling" },
            { id: "gd-1-6", title: "Problem Solving (40+)", category: "DSA", description: "Algorithms and logical thinking" },
            { id: "gd-1-7", title: "3D Modeling Basics (Blender)", category: "Design", description: "Modeling, UV unwrapping, basic materials" },
            { id: "gd-1-8", title: "Build a Platformer Game", category: "Mini Project", description: "Complete 2D platformer with levels, enemies, collectibles" },
            { id: "gd-1-9", title: "C/C++ University Curriculum", category: "Academics", description: "Low-level programming essential for game engines" },
            { id: "gd-1-10", title: "Unity Asset Store & Third-Party Packages", category: "Tools", description: "Using third-party assets responsibly" },
        ],
        year2: [
            { id: "gd-2-1", title: "Data Structures & Algorithms", category: "DSA", description: "Pathfinding (A*), spatial data structures, game-specific patterns" },
            { id: "gd-2-2", title: "3D Game Development with Unity", category: "Game Dev", description: "3D physics, shaders, lighting, post-processing" },
            { id: "gd-2-3", title: "Shader Programming (HLSL/GLSL)", category: "Game Dev", description: "Vertex/fragment shaders, visual effects, URP/HDRP" },
            { id: "gd-2-4", title: "Multiplayer Networking", category: "Game Dev", description: "Photon/Mirror, client-server model, lag compensation" },
            { id: "gd-2-5", title: "AI for Games", category: "Game Dev", description: "Finite state machines, behavior trees, A* pathfinding, NavMesh" },
            { id: "gd-2-6", title: "Unreal Engine Introduction", category: "Game Dev", description: "Blueprints, C++ in Unreal, comparison with Unity" },
            { id: "gd-2-7", title: "Build a Complete 3D Game", category: "Project", description: "FPS / RPG / strategy game — full build and publish" },
            { id: "gd-2-8", title: "DSA Practice (100+ LeetCode)", category: "DSA", description: "Technical interviews for game studios" },
            { id: "gd-2-9", title: "Game Jam Participation (Global Game Jam)", category: "Internship Prep", description: "48hr hackathon — shows creativity and execution" },
            { id: "gd-2-10", title: "Apply for Game Dev Internships", category: "Internship Prep", description: "Game studios, VR/AR startups, game engine companies" },
        ],
        interviewTopics: ["Object pooling", "ECS architecture", "Quaternions vs Euler angles", "Memory management in games", "Rendering pipeline", "A* pathfinding", "LOD and culling"],
    },

    "Software Engineering": {
        techStack: ["Java", "Python", "Spring Boot", "Design Patterns", "UML", "Docker", "PostgreSQL", "Git", "Agile/Scrum", "JIRA", "REST APIs"],
        certifications: ["Oracle Java SE Developer", "Certified Scrum Master", "AWS Developer Associate", "Software Architecture (Coursera)"],
        year1: [
            { id: "se-1-1", title: "Java OOP Fundamentals", category: "Core", description: "Classes, inheritance, polymorphism, interfaces, SOLID principles" },
            { id: "se-1-2", title: "Data Structures & Algorithms", category: "DSA", description: "Core DS + algorithms with Java — LeetCode Easy/Medium" },
            { id: "se-1-3", title: "Software Development Lifecycle (SDLC)", category: "Core", description: "Agile, Scrum, Waterfall, sprint planning, user stories" },
            { id: "se-1-4", title: "Design Patterns (GoF)", category: "Core", description: "Singleton, Factory, Observer, Strategy, Decorator" },
            { id: "se-1-5", title: "SQL & Database Design", category: "Backend", description: "ER diagrams, normalization, queries, indexes" },
            { id: "se-1-6", title: "Git & Collaborative Development", category: "Tools", description: "Gitflow, code reviews, merge conflicts" },
            { id: "se-1-7", title: "C Programming", category: "Academics", description: "University curriculum — memory, pointers" },
            { id: "se-1-8", title: "Build a Java OOP Project", category: "Mini Project", description: "Library management or bank system using OOP" },
            { id: "se-1-9", title: "Unit Testing (JUnit/PyTest)", category: "Core", description: "Test-driven development, mock objects, coverage" },
            { id: "se-1-10", title: "Linux & Development Tools", category: "Tools", description: "IDE setup, build tools (Maven/Gradle), debugging" },
        ],
        year2: [
            { id: "se-2-1", title: "Advanced DSA (200+ LeetCode)", category: "DSA", description: "Graphs, trees, DP, greedy — FAANG-level problems" },
            { id: "se-2-2", title: "Spring Boot REST API", category: "Backend", description: "Controllers, services, JPA/Hibernate, Spring Security" },
            { id: "se-2-3", title: "System Design", category: "Architecture", description: "CAP theorem, DB scaling, caching, message queues, microservices" },
            { id: "se-2-4", title: "Microservices Architecture", category: "Architecture", description: "Service decomposition, API gateway, inter-service communication" },
            { id: "se-2-5", title: "Docker & Kubernetes Basics", category: "DevOps", description: "Containerize apps, deploy on K8s" },
            { id: "se-2-6", title: "Build an Enterprise-Grade App", category: "Project", description: "Multi-tier Spring Boot app with auth, caching, Docker, tests" },
            { id: "se-2-7", title: "Code Quality & Clean Code", category: "Core", description: "SOLID, DRY, code smells, refactoring, SonarQube" },
            { id: "se-2-8", title: "Concurrency & Multi-threading", category: "Core", description: "Thread safety, locks, async patterns, Java concurrency" },
            { id: "se-2-9", title: "Technical Interview Prep", category: "Internship Prep", description: "Behavioral (STAR method), system design, coding rounds" },
            { id: "se-2-10", title: "Apply for SDE Internships", category: "Internship Prep", description: "FAANG, unicorns, product companies — strong DSA + projects" },
        ],
        interviewTopics: ["SOLID principles", "Design patterns usage", "System design (URL shortener, Twitter)", "Concurrency", "REST API design", "Database normalization", "Agile methodology", "OOPS concepts"],
    },

    "Core Engineering": {
        techStack: ["C", "C++", "Python", "MATLAB", "Arduino", "Raspberry Pi", "AutoCAD", "SolidWorks", "ANSYS", "LABVIEW"],
        certifications: ["MATLAB Onramp (MathWorks)", "AutoCAD Certified User", "Arduino Fundamentals", "Cisco CCNA (for ECE)"],
        year1: [
            { id: "ce-1-1", title: "C Programming Mastery", category: "Basics", description: "Pointers, structures, file I/O, dynamic memory" },
            { id: "ce-1-2", title: "Engineering Mathematics", category: "Academics", description: "Calculus, differential equations, linear algebra, numerical methods" },
            { id: "ce-1-3", title: "Physics for Engineers", category: "Academics", description: "Mechanics, thermodynamics, electromagnetic theory" },
            { id: "ce-1-4", title: "Basic Electronics / Circuits", category: "Core", description: "Ohm's law, circuit analysis, semiconductor devices, lab work" },
            { id: "ce-1-5", title: "Technical Drawing / CAD Basics", category: "Tools", description: "AutoCAD, SolidWorks, engineering drawing standards" },
            { id: "ce-1-6", title: "Problem Solving (30+)", category: "DSA", description: "Logical reasoning, aptitude, basic coding challenges" },
            { id: "ce-1-7", title: "Python for Engineers", category: "Core", description: "NumPy, SciPy, simulation, data analysis" },
            { id: "ce-1-8", title: "Workshop / Lab Mini Project", category: "Mini Project", description: "Simple circuit, mechanical model, or sensor project" },
            { id: "ce-1-9", title: "Communication Skills", category: "Soft Skills", description: "Technical report writing, group presentations" },
            { id: "ce-1-10", title: "Industry Awareness", category: "Soft Skills", description: "PSUs, manufacturing companies, GATE preparation overview" },
        ],
        year2: [
            { id: "ce-2-1", title: "Domain-Specific Core Subjects", category: "Core", description: "Thermodynamics/Signal Systems/Structures — branch-specific" },
            { id: "ce-2-2", title: "MATLAB / Simulink", category: "Tools", description: "Simulation, control systems, signal processing" },
            { id: "ce-2-3", title: "Embedded Systems (Arduino/RPi)", category: "Core", description: "Microcontrollers, sensors, actuators, IoT basics" },
            { id: "ce-2-4", title: "Data Structures Basics", category: "DSA", description: "Arrays, linked lists, stacks — programming interviews" },
            { id: "ce-2-5", title: "ANSYS / Simulation Software", category: "Tools", description: "FEM analysis, stress simulation, thermal analysis" },
            { id: "ce-2-6", title: "Build a Hardware + Software Project", category: "Project", description: "Smart system: robot, weather station, or automation device" },
            { id: "ce-2-7", title: "Technical Paper Writing", category: "Academics", description: "Research paper on a domain topic for conferences" },
            { id: "ce-2-8", title: "Aptitude & Reasoning Practice", category: "Internship Prep", description: "Quantitative, logical, verbal reasoning for placement tests" },
            { id: "ce-2-9", title: "Resume & LinkedIn", category: "Internship Prep", description: "Highlight projects, certifications, academic achievements" },
            { id: "ce-2-10", title: "Apply for Core Internships", category: "Internship Prep", description: "PSUs, manufacturing, R&D, core engineering companies" },
        ],
        interviewTopics: ["Thermodynamics laws", "Signal processing basics", "Embedded C programming", "Control systems", "Manufacturing processes", "Circuit analysis", "GATE syllabus topics"],
    },
};

const projects = {
    "Full Stack Development": {
        beginner: [
            { title: "Personal Portfolio Website", description: "Responsive portfolio with HTML, CSS, JS showcasing your work. Deploy on Netlify.", tech: ["HTML", "CSS", "JavaScript"], xp: 50 },
            { title: "Weather App", description: "Fetch live weather from OpenWeather API with city search and 5-day forecast.", tech: ["JavaScript", "REST API", "CSS"], xp: 60 },
            { title: "Todo App with Local Storage", description: "CRUD tasks, categories, priorities — persisted in localStorage.", tech: ["HTML", "CSS", "JavaScript"], xp: 55 },
        ],
        intermediate: [
            { title: "Full Stack Blog Platform", description: "MERN stack blog with auth, rich text editor, comments, dark mode.", tech: ["React", "Node.js", "MongoDB", "Express"], xp: 150 },
            { title: "Real-Time Chat App", description: "WebSocket chat with rooms, typing indicators, user presence, message history.", tech: ["React", "Socket.io", "Node.js"], xp: 160 },
            { title: "Job Board Platform", description: "Job listings, company profiles, search filters, application tracking.", tech: ["React", "Node.js", "PostgreSQL"], xp: 170 },
        ],
        advanced: [
            { title: "E-Commerce Platform", description: "Full-featured store with cart, Stripe payments, admin dashboard, inventory.", tech: ["Next.js", "Node.js", "Stripe", "MongoDB"], xp: 250 },
            { title: "LMS Platform", description: "Course management, video streaming, quizzes, progress tracking, certifications.", tech: ["React", "Node.js", "AWS S3", "PostgreSQL"], xp: 280 },
        ],
    },
    "Frontend Development": {
        beginner: [
            { title: "UI Clone Challenge", description: "Pixel-perfect clone of Netflix / Airbnb / Apple homepage.", tech: ["HTML", "CSS"], xp: 40 },
            { title: "Animated Landing Page", description: "Product landing page with scroll animations and responsive design.", tech: ["HTML", "CSS", "JavaScript"], xp: 55 },
            { title: "Interactive Quiz App", description: "Multi-category quiz with timer, score, and results animation.", tech: ["React", "CSS"], xp: 65 },
        ],
        intermediate: [
            { title: "Admin Dashboard UI", description: "Data-rich dashboard with charts, tables, sidebar navigation.", tech: ["React", "Recharts", "Tailwind"], xp: 130 },
            { title: "Design System Component Library", description: "Documented reusable components published on Storybook.", tech: ["React", "TypeScript", "Storybook"], xp: 150 },
            { title: "E-Commerce Frontend", description: "Product pages, cart, filters, wishlist — full shopping experience.", tech: ["Next.js", "TypeScript", "Tailwind"], xp: 160 },
        ],
        advanced: [
            { title: "Real-Time Collaboration Tool", description: "Figma-like canvas with multi-user cursors, WebSockets.", tech: ["React", "Socket.io", "Canvas API"], xp: 240 },
        ],
    },
    "Backend Development": {
        beginner: [
            { title: "REST API for Notes App", description: "CRUD API with JWT auth, input validation, error handling.", tech: ["Node.js", "Express", "MongoDB"], xp: 70 },
            { title: "URL Shortener", description: "Generate short URLs, track clicks, expiry support.", tech: ["Node.js", "Redis", "PostgreSQL"], xp: 80 },
            { title: "File Upload Service", description: "Multipart upload, S3 storage, file type validation, presigned URLs.", tech: ["Node.js", "AWS S3", "Express"], xp: 85 },
        ],
        intermediate: [
            { title: "Authentication Microservice", description: "JWT + Refresh tokens, OAuth (Google/GitHub), rate limiting.", tech: ["Node.js", "Redis", "PostgreSQL"], xp: 140 },
            { title: "Real-Time Notification System", description: "WebSocket server, event-driven notifications, pub/sub.", tech: ["Node.js", "Redis", "Socket.io"], xp: 155 },
            { title: "E-Commerce Backend API", description: "Products, orders, payments (Stripe), inventory, admin APIs.", tech: ["Node.js", "PostgreSQL", "Stripe"], xp: 170 },
        ],
        advanced: [
            { title: "Distributed Task Queue", description: "Background job processing with Bull, worker pools, retry logic.", tech: ["Node.js", "Redis", "Bull", "Docker"], xp: 240 },
        ],
    },
    "AI / Machine Learning": {
        beginner: [
            { title: "Iris Flower Classifier", description: "Classic ML classification with data visualization and model evaluation.", tech: ["Python", "scikit-learn", "Matplotlib"], xp: 60 },
            { title: "Movie Recommendation System", description: "Content-based filtering using movie metadata and cosine similarity.", tech: ["Python", "Pandas", "scikit-learn"], xp: 70 },
            { title: "Spam Email Classifier", description: "NLP-based text classifier using Naive Bayes and TF-IDF.", tech: ["Python", "NLTK", "scikit-learn"], xp: 75 },
        ],
        intermediate: [
            { title: "Image Classification CNN", description: "Train CNN on CIFAR-10 or custom dataset with transfer learning.", tech: ["Python", "TensorFlow", "Keras"], xp: 150 },
            { title: "Sentiment Analysis API", description: "NLP sentiment analysis deployed as a REST API.", tech: ["Python", "Transformers", "FastAPI"], xp: 160 },
            { title: "Face Recognition System", description: "Real-time face detection and recognition using OpenCV + DeepFace.", tech: ["Python", "OpenCV", "DeepFace"], xp: 165 },
        ],
        advanced: [
            { title: "AI Chatbot with RAG", description: "LLM-powered chatbot with Retrieval Augmented Generation on custom docs.", tech: ["Python", "LangChain", "Pinecone", "OpenAI"], xp: 250 },
            { title: "Real-Time Object Detection", description: "YOLOv8 based object detector deployed as web service.", tech: ["Python", "YOLOv8", "FastAPI", "Docker"], xp: 260 },
        ],
    },
    "Data Science": {
        beginner: [
            { title: "Titanic Survival Prediction", description: "EDA + feature engineering + model selection on classic Kaggle dataset.", tech: ["Python", "Pandas", "scikit-learn"], xp: 60 },
            { title: "COVID-19 Data Dashboard", description: "Track global trends, animated charts, country comparisons.", tech: ["Python", "Plotly", "Streamlit"], xp: 65 },
            { title: "Superstore Sales Analysis", description: "Deep dive into retail data — seasonality, product performance, regions.", tech: ["Python", "Pandas", "Seaborn"], xp: 60 },
        ],
        intermediate: [
            { title: "Customer Churn Predictor", description: "Predict telecom churn with feature importance and business insights.", tech: ["Python", "XGBoost", "SHAP"], xp: 140 },
            { title: "Stock Price Forecasting", description: "LSTM time series model for stock price prediction with backtesting.", tech: ["Python", "PyTorch", "Pandas"], xp: 160 },
            { title: "Interactive BI Dashboard", description: "Business metrics dashboard built in Tableau or Streamlit.", tech: ["Python", "Tableau", "Streamlit"], xp: 145 },
        ],
        advanced: [
            { title: "End-to-End ML Pipeline", description: "Data ingestion → preprocessing → training → monitoring → API.", tech: ["Python", "MLflow", "Airflow", "Docker"], xp: 240 },
        ],
    },
    "Cyber Security": {
        beginner: [
            { title: "Password Strength Analyzer", description: "CLI tool evaluating password entropy, common patterns, suggestions.", tech: ["Python", "Regex", "CLI"], xp: 55 },
            { title: "Network Port Scanner", description: "Multi-threaded port scanner with OS detection and service identification.", tech: ["Python", "Sockets", "Scapy"], xp: 65 },
            { title: "Caesar Cipher Tool", description: "Encryption/decryption with frequency analysis brute-force cracker.", tech: ["Python", "Cryptography"], xp: 50 },
        ],
        intermediate: [
            { title: "Web Vulnerability Scanner", description: "Scan for XSS, SQL injection, CSRF, open redirects automatically.", tech: ["Python", "BeautifulSoup", "Requests"], xp: 150 },
            { title: "AES File Encryption Tool", description: "Encrypt/decrypt files with AES-256, key management, CLI + GUI.", tech: ["Python", "Cryptography", "Tkinter"], xp: 140 },
            { title: "Packet Sniffer & Analyzer", description: "Capture network traffic, decode protocols, detect anomalies.", tech: ["Python", "Scapy", "Wireshark API"], xp: 155 },
        ],
        advanced: [
            { title: "Intrusion Detection System", description: "ML-based IDS that classifies network traffic as normal or attack.", tech: ["Python", "scikit-learn", "Scapy"], xp: 230 },
        ],
    },
    "Cloud Computing": {
        beginner: [
            { title: "Static Website on AWS S3 + CloudFront", description: "Host a static site with CDN, custom domain, HTTPS.", tech: ["AWS S3", "CloudFront", "Route53"], xp: 65 },
            { title: "Dockerized CRUD App", description: "Containerize a Node.js + MongoDB app with Docker Compose.", tech: ["Docker", "Node.js", "MongoDB"], xp: 75 },
        ],
        intermediate: [
            { title: "Serverless API (AWS Lambda)", description: "REST API with Lambda + API Gateway + DynamoDB, no servers.", tech: ["AWS Lambda", "API Gateway", "DynamoDB"], xp: 145 },
            { title: "CI/CD Pipeline", description: "Auto-deploy app on push: GitHub Actions → Docker → EC2.", tech: ["GitHub Actions", "Docker", "EC2"], xp: 150 },
        ],
        advanced: [
            { title: "Kubernetes Microservices Deployment", description: "Deploy 3 microservices on K8s with Helm, HPA, Ingress.", tech: ["Kubernetes", "Helm", "Terraform", "AWS EKS"], xp: 250 },
        ],
    },
    "Mobile App Development": {
        beginner: [
            { title: "Weather App (React Native)", description: "Location-based weather with forecast, Expo, OpenWeather API.", tech: ["React Native", "Expo", "REST API"], xp: 65 },
            { title: "Notes App with Firebase", description: "CRUD notes with real-time sync, auth, offline support.", tech: ["React Native", "Firebase", "Expo"], xp: 70 },
        ],
        intermediate: [
            { title: "Social Media App Clone", description: "Instagram-like app with feed, stories, DMs, notifications.", tech: ["React Native", "Firebase", "Redux"], xp: 160 },
            { title: "Fitness Tracker App", description: "Workout logging, progress charts, reminders, health stats.", tech: ["React Native", "SQLite", "Victory Charts"], xp: 155 },
        ],
        advanced: [
            { title: "E-Commerce Mobile App", description: "Full store: products, cart, Stripe payments, order tracking.", tech: ["React Native", "Node.js", "Stripe", "Firebase"], xp: 250 },
        ],
    },
    "Competitive Programming": {
        beginner: [
            { title: "100 LeetCode Easy Problems", description: "Solve 100 easy problems covering all major DS categories.", tech: ["C++", "Python", "Java"], xp: 100 },
            { title: "CSES Introductory Problems", description: "Complete all 19 introductory problems on CSES judge.", tech: ["C++"], xp: 80 },
        ],
        intermediate: [
            { title: "200 LeetCode Medium Problems", description: "Focus on trees, DP, graphs, sliding window.", tech: ["C++", "Python"], xp: 200 },
            { title: "Codeforces Div 3 — 20 Contests", description: "Participate in 20 Div 3 contests, targeting 1000+ rating.", tech: ["C++"], xp: 180 },
        ],
        advanced: [
            { title: "ICPC Regionals Preparation", description: "Team practice, past ICPC problems, advanced algorithms.", tech: ["C++", "Algorithms"], xp: 280 },
        ],
    },
    "Blockchain": {
        beginner: [
            { title: "Simple Token (ERC-20)", description: "Deploy your own ERC-20 token on Ethereum testnet.", tech: ["Solidity", "Hardhat", "MetaMask"], xp: 70 },
            { title: "Voting Smart Contract", description: "Decentralized voting with proposals, deadlines, results.", tech: ["Solidity", "Hardhat"], xp: 75 },
        ],
        intermediate: [
            { title: "NFT Marketplace", description: "Mint, buy, sell NFTs with ERC-721. React frontend + smart contract.", tech: ["Solidity", "React", "ethers.js", "IPFS"], xp: 160 },
            { title: "DeFi Lending Protocol", description: "Collateralized lending with interest rates and liquidation.", tech: ["Solidity", "OpenZeppelin", "Hardhat"], xp: 170 },
        ],
        advanced: [
            { title: "DAO with Governance", description: "Full DAO with proposals, on-chain voting, treasury, timelock.", tech: ["Solidity", "OpenZeppelin", "React", "Hardhat"], xp: 260 },
        ],
    },
    "Game Development": {
        beginner: [
            { title: "Platformer Game (Unity 2D)", description: "Side-scroller with player, enemies, coins, multiple levels.", tech: ["Unity", "C#"], xp: 80 },
            { title: "Endless Runner", description: "Infinite runner with obstacles, score, speed increase, UI.", tech: ["Unity", "C#"], xp: 75 },
        ],
        intermediate: [
            { title: "3D FPS Prototype", description: "First-person shooter with enemies, health, inventory, win/lose.", tech: ["Unity", "C#", "NavMesh"], xp: 160 },
            { title: "Multiplayer Card Game", description: "Online card game with Photon networking, matchmaking.", tech: ["Unity", "C#", "Photon"], xp: 170 },
        ],
        advanced: [
            { title: "Open World RPG (Unreal)", description: "Unreal Engine RPG with quests, NPCs, dialogue system, inventory.", tech: ["Unreal", "C++", "Blueprints"], xp: 260 },
        ],
    },
    "Software Engineering": {
        beginner: [
            { title: "Library Management System", description: "OOP-based Java app — books, members, borrow/return, search.", tech: ["Java", "OOP", "File I/O"], xp: 65 },
            { title: "Online Exam System", description: "MCQ exam with timer, auto-grade, result report.", tech: ["Java", "Spring Boot", "SQL"], xp: 70 },
        ],
        intermediate: [
            { title: "E-Learning Platform API", description: "Courses, enrollments, progress tracking, certification — Spring Boot.", tech: ["Spring Boot", "PostgreSQL", "JWT"], xp: 155 },
            { title: "Hospital Management System", description: "Patients, doctors, appointments, billing — full enterprise app.", tech: ["Spring Boot", "React", "PostgreSQL"], xp: 165 },
        ],
        advanced: [
            { title: "Microservices E-Commerce", description: "Separate services: auth, product, order, payment — API Gateway, K8s.", tech: ["Spring Boot", "Docker", "Kubernetes", "Kafka"], xp: 270 },
        ],
    },
    "Core Engineering": {
        beginner: [
            { title: "Smart LED Controller (Arduino)", description: "Control LEDs via Bluetooth app with different patterns.", tech: ["Arduino", "C++", "Electronics"], xp: 60 },
            { title: "Temperature Monitoring System", description: "Arduino + sensor + LCD + serial logging to PC.", tech: ["Arduino", "Sensors", "C++"], xp: 65 },
        ],
        intermediate: [
            { title: "Home Automation with IoT", description: "Control appliances via smartphone over WiFi/Bluetooth.", tech: ["Raspberry Pi", "Python", "IoT", "MQTT"], xp: 150 },
            { title: "Line Following Robot", description: "Autonomous robot with IR sensors, PID control.", tech: ["Arduino", "Motors", "C++", "PID"], xp: 160 },
        ],
        advanced: [
            { title: "Weather Station + Data Dashboard", description: "Sensors + Raspberry Pi + Python dashboard + cloud upload.", tech: ["Raspberry Pi", "Python", "Flask", "SQLite"], xp: 230 },
        ],
    },
    "DevOps": {
        beginner: [
            { title: "Dockerize a Web App", description: "Containerize Node.js/Python app, multi-stage build, Docker Compose.", tech: ["Docker", "Node.js"], xp: 70 },
            { title: "Basic CI/CD with GitHub Actions", description: "Auto-run tests + build Docker image on every push.", tech: ["GitHub Actions", "Docker"], xp: 75 },
        ],
        intermediate: [
            { title: "Full DevOps Pipeline", description: "Code → GitHub → CI/CD → Docker → EC2 → Nginx — end-to-end.", tech: ["GitHub Actions", "Docker", "EC2", "Nginx"], xp: 155 },
            { title: "Kubernetes Deployment", description: "Deploy 2 microservices on K8s with HPA and Ingress.", tech: ["Kubernetes", "Helm", "Docker"], xp: 165 },
        ],
        advanced: [
            { title: "Full GitOps Platform", description: "Terraform infra + ArgoCD GitOps + Prometheus monitoring stack.", tech: ["Terraform", "ArgoCD", "Prometheus", "Grafana"], xp: 255 },
        ],
    },
    "UI/UX Design": {
        beginner: [
            { title: "Mobile App Redesign", description: "Pick a popular app, identify UX issues, redesign 5 screens.", tech: ["Figma"], xp: 55 },
            { title: "Landing Page Design System", description: "Typography, colors, components, spacing — all in Figma.", tech: ["Figma"], xp: 60 },
        ],
        intermediate: [
            { title: "E-Commerce UX Case Study", description: "Research → wireframes → hi-fi → prototype → user testing.", tech: ["Figma", "Maze"], xp: 145 },
            { title: "SaaS Dashboard Design", description: "Data-rich dashboard with charts, tables, onboarding flows.", tech: ["Figma", "Framer"], xp: 150 },
        ],
        advanced: [
            { title: "Full Product Design Sprint", description: "5-day design sprint — problem statement to tested prototype.", tech: ["Figma", "ProtoPie", "Miro"], xp: 240 },
        ],
    },
};

export function getRoadmap(goal) {
    // Normalize common aliases
    const map = { "Web Development": "Full Stack Development" };
    const normalized = map[goal] || goal;
    return roadmaps[normalized] || roadmaps["Full Stack Development"];
}

export function getProjects(goal) {
    const map = { "Web Development": "Full Stack Development" };
    const normalized = map[goal] || goal;
    return projects[normalized] || projects["Full Stack Development"];
}

export function getRecommendedDomains(branch) {
    return BRANCH_DOMAINS[branch] || GOALS.slice(0, 8);
}