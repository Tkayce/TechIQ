import { QuizQuestion } from '../types';

export const professionalQuizQuestions: QuizQuestion[] = [
  // DevOps Engineer Questions
  {
    id: 1,
    question: "What is the primary purpose of a CI/CD pipeline?",
    options: [
      "To automate the building, testing, and deployment of applications",
      "To monitor application performance in production",
      "To manage user authentication and authorization",
      "To optimize database queries and performance"
    ],
    correctAnswer: 0,
    explanation: "CI/CD (Continuous Integration/Continuous Deployment) pipelines automate the process of building, testing, and deploying applications, ensuring faster and more reliable software delivery.",
    category: "devops",
    difficulty: "Junior",
    tags: ["CI/CD", "automation", "deployment"]
  },
  {
    id: 2,
    question: "Which tool is commonly used for container orchestration?",
    options: [
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Terraform"
    ],
    correctAnswer: 1,
    explanation: "Kubernetes is a container orchestration platform that automates deployment, scaling, and management of containerized applications across clusters of hosts.",
    category: "devops",
    difficulty: "Mid",
    tags: ["kubernetes", "containers", "orchestration"]
  },
  {
    id: 3,
    question: "What does Infrastructure as Code (IaC) enable?",
    options: [
      "Writing application code in infrastructure languages",
      "Managing and provisioning infrastructure through code",
      "Converting legacy infrastructure to modern systems",
      "Monitoring infrastructure performance metrics"
    ],
    correctAnswer: 1,
    explanation: "Infrastructure as Code (IaC) allows you to manage and provision computing infrastructure through machine-readable definition files, rather than physical hardware configuration or interactive configuration tools.",
    category: "devops",
    difficulty: "Mid",
    tags: ["IaC", "automation", "infrastructure"]
  },

  // Mobile Developer Questions
  {
    id: 4,
    question: "What is the main difference between React Native and native development?",
    options: [
      "React Native only works on iOS devices",
      "React Native uses JavaScript to build cross-platform apps",
      "Native development is always slower than React Native",
      "React Native requires separate codebases for each platform"
    ],
    correctAnswer: 1,
    explanation: "React Native allows developers to write mobile applications using JavaScript that can run on both iOS and Android platforms with a shared codebase, while native development requires platform-specific languages and separate codebases.",
    category: "mobile",
    difficulty: "Junior",
    tags: ["react-native", "cross-platform", "javascript"]
  },
  {
    id: 5,
    question: "Which lifecycle method in React Native is called when a component is about to be removed?",
    options: [
      "componentDidMount",
      "componentWillUnmount",
      "componentDidUpdate",
      "shouldComponentUpdate"
    ],
    correctAnswer: 1,
    explanation: "componentWillUnmount is called immediately before a component is unmounted and destroyed. It's used for cleanup tasks like clearing timers or canceling network requests.",
    category: "mobile",
    difficulty: "Mid",
    tags: ["lifecycle", "react-native", "cleanup"]
  },
  {
    id: 6,
    question: "What is the purpose of Metro bundler in React Native?",
    options: [
      "To manage app store submissions",
      "To bundle JavaScript code for React Native apps",
      "To handle push notifications",
      "To manage device permissions"
    ],
    correctAnswer: 1,
    explanation: "Metro is the JavaScript bundler for React Native. It takes in an entry file and various options, and returns a single JavaScript file that includes all your code and its dependencies.",
    category: "mobile",
    difficulty: "Senior",
    tags: ["metro", "bundler", "build-process"]
  },

  // Frontend Developer Questions
  {
    id: 7,
    question: "What is the Virtual DOM in React?",
    options: [
      "A copy of the real DOM stored in memory",
      "A new web standard for DOM manipulation",
      "A database for storing component state",
      "A testing framework for React applications"
    ],
    correctAnswer: 0,
    explanation: "The Virtual DOM is a programming concept where a virtual representation of the real DOM is kept in memory and synced with the real DOM through reconciliation. This makes React apps faster by minimizing expensive DOM manipulations.",
    category: "frontend",
    difficulty: "Junior",
    tags: ["react", "virtual-dom", "performance"]
  },
  {
    id: 8,
    question: "Which CSS property is used to create a flexbox container?",
    options: [
      "display: block",
      "display: flex",
      "flex-direction: row",
      "justify-content: center"
    ],
    correctAnswer: 1,
    explanation: "The 'display: flex' property turns an element into a flex container, enabling flexbox layout for its children. This allows for flexible and responsive layouts.",
    category: "frontend",
    difficulty: "Junior",
    tags: ["css", "flexbox", "layout"]
  },
  {
    id: 9,
    question: "What is the purpose of useEffect hook in React?",
    options: [
      "To manage component state",
      "To handle side effects in functional components",
      "To create reusable component logic",
      "To optimize component performance"
    ],
    correctAnswer: 1,
    explanation: "useEffect hook lets you perform side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount combined.",
    category: "frontend",
    difficulty: "Mid",
    tags: ["react", "hooks", "side-effects"]
  },

  // Data Analyst Questions
  {
    id: 10,
    question: "What is the primary purpose of data normalization?",
    options: [
      "To increase data storage requirements",
      "To reduce data redundancy and improve data integrity",
      "To make data analysis more complex",
      "To encrypt sensitive data"
    ],
    correctAnswer: 1,
    explanation: "Data normalization is the process of organizing data in a database to reduce redundancy and improve data integrity by dividing large tables into smaller, related tables and defining relationships between them.",
    category: "data-analyst",
    difficulty: "Mid",
    tags: ["database", "normalization", "data-integrity"]
  },
  {
    id: 11,
    question: "Which SQL clause is used to filter groups of rows?",
    options: [
      "WHERE",
      "HAVING",
      "ORDER BY",
      "GROUP BY"
    ],
    correctAnswer: 1,
    explanation: "HAVING clause is used to filter groups created by GROUP BY clause. Unlike WHERE, which filters individual rows before grouping, HAVING filters groups after they have been formed.",
    category: "data-analyst",
    difficulty: "Mid",
    tags: ["sql", "having", "group-by"]
  },
  {
    id: 12,
    question: "What is the difference between supervised and unsupervised learning?",
    options: [
      "Supervised learning uses labeled data, unsupervised uses unlabeled data",
      "Supervised learning is faster than unsupervised learning",
      "Supervised learning only works with numerical data",
      "There is no significant difference"
    ],
    correctAnswer: 0,
    explanation: "Supervised learning uses labeled training data to learn a mapping from input to output, while unsupervised learning finds patterns in data without labeled examples, such as clustering or dimensionality reduction.",
    category: "data-analyst",
    difficulty: "Senior",
    tags: ["machine-learning", "supervised", "unsupervised"]
  },

  // Software Engineer Questions
  {
    id: 13,
    question: "What is the time complexity of searching in a balanced binary search tree?",
    options: [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    correctAnswer: 1,
    explanation: "In a balanced binary search tree, the search operation has O(log n) time complexity because the tree height is logarithmic, and we eliminate half of the remaining nodes with each comparison.",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["algorithms", "data-structures", "time-complexity"]
  },
  {
    id: 14,
    question: "Which design pattern ensures a class has only one instance?",
    options: [
      "Factory Pattern",
      "Observer Pattern",
      "Singleton Pattern",
      "Builder Pattern"
    ],
    correctAnswer: 2,
    explanation: "The Singleton pattern ensures that a class has only one instance and provides a global point of access to that instance. It's useful for coordinating actions across the system.",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["design-patterns", "singleton", "object-oriented"]
  },
  {
    id: 15,
    question: "What is the main principle behind Test-Driven Development (TDD)?",
    options: [
      "Write tests after implementation is complete",
      "Write tests first, then implement code to pass them",
      "Only test critical functionality",
      "Avoid writing unit tests for simple functions"
    ],
    correctAnswer: 1,
    explanation: "TDD follows the Red-Green-Refactor cycle: write a failing test first (Red), write the minimum code to pass the test (Green), then refactor the code while keeping tests passing.",
    category: "software-engineer",
    difficulty: "Senior",
    tags: ["tdd", "testing", "development-practices"]
  },

  // UI/UX Designer Questions
  {
    id: 16,
    question: "What is the primary goal of user-centered design?",
    options: [
      "To create visually appealing interfaces",
      "To focus on user needs and behaviors throughout the design process",
      "To minimize development costs",
      "To implement the latest design trends"
    ],
    correctAnswer: 1,
    explanation: "User-centered design is a design philosophy that places the user at the center of the design process. It involves understanding user needs, behaviors, and motivations to create products that are useful, usable, and desirable.",
    category: "ui-ux",
    difficulty: "Junior",
    tags: ["user-centered-design", "ux", "design-process"]
  },
  {
    id: 17,
    question: "What is the difference between wireframes and prototypes?",
    options: [
      "Wireframes are colored, prototypes are black and white",
      "Wireframes show structure, prototypes demonstrate functionality",
      "Wireframes are for mobile, prototypes are for web",
      "There is no difference between them"
    ],
    correctAnswer: 1,
    explanation: "Wireframes are low-fidelity structural blueprints that show the layout and hierarchy of elements, while prototypes are interactive models that demonstrate how the interface will function and behave.",
    category: "ui-ux",
    difficulty: "Mid",
    tags: ["wireframes", "prototypes", "design-process"]
  },

  // Prompt Engineer Questions
  {
    id: 18,
    question: "What is prompt engineering in the context of AI language models?",
    options: [
      "Writing code to train AI models",
      "Designing effective input prompts to get desired outputs from AI",
      "Building hardware for AI computation",
      "Creating databases for AI training data"
    ],
    correctAnswer: 1,
    explanation: "Prompt engineering is the practice of designing and optimizing text prompts to effectively communicate with AI language models to achieve desired outputs, involving techniques like few-shot learning and chain-of-thought prompting.",
    category: "prompt-engineer",
    difficulty: "Junior",
    tags: ["prompt-engineering", "ai", "language-models"]
  },
  {
    id: 19,
    question: "What is 'few-shot learning' in prompt engineering?",
    options: [
      "Training models with minimal data",
      "Providing examples in the prompt to guide model behavior",
      "Using short prompts only",
      "Limiting model responses to few words"
    ],
    correctAnswer: 1,
    explanation: "Few-shot learning in prompt engineering involves providing a few examples in the prompt to demonstrate the desired task or format, helping the model understand what kind of response is expected.",
    category: "prompt-engineer",
    difficulty: "Mid",
    tags: ["few-shot", "examples", "prompt-techniques"]
  },

  // Backend Developer Questions
  {
    id: 20,
    question: "What is the difference between SQL and NoSQL databases?",
    options: [
      "SQL databases are newer than NoSQL databases",
      "SQL databases use structured schemas, NoSQL databases are more flexible",
      "NoSQL databases are always faster than SQL databases",
      "SQL databases only work with small datasets"
    ],
    correctAnswer: 1,
    explanation: "SQL databases use structured schemas with predefined relationships and ACID properties, while NoSQL databases offer more flexibility in data structure and are designed for specific use cases like document storage, key-value pairs, or graph data.",
    category: "backend",
    difficulty: "Junior",
    tags: ["databases", "sql", "nosql"]
  },

  // Additional DevOps Questions
  {
    id: 21,
    question: "What is the purpose of Docker containers?",
    options: [
      "To replace virtual machines entirely",
      "To package applications with their dependencies for consistent deployment",
      "To monitor system performance",
      "To manage user authentication"
    ],
    correctAnswer: 1,
    explanation: "Docker containers package applications and their dependencies into lightweight, portable units that can run consistently across different environments.",
    category: "devops",
    difficulty: "Junior",
    tags: ["docker", "containers", "deployment"]
  },
  {
    id: 22,
    question: "In GitOps, what serves as the single source of truth?",
    options: [
      "Production environment",
      "Git repository",
      "Configuration management tool",
      "CI/CD pipeline"
    ],
    correctAnswer: 1,
    explanation: "In GitOps, the Git repository serves as the single source of truth for infrastructure and application configuration, with automated deployment processes that sync the live environment with the repository state.",
    category: "devops",
    difficulty: "Mid",
    tags: ["gitops", "deployment", "automation"]
  },
  {
    id: 23,
    question: "What is the primary benefit of microservices architecture?",
    options: [
      "Reduced development time",
      "Lower infrastructure costs",
      "Independent deployment and scaling",
      "Simplified testing procedures"
    ],
    correctAnswer: 2,
    explanation: "Microservices architecture allows independent deployment, scaling, and development of different parts of an application, improving agility and fault isolation.",
    category: "devops",
    difficulty: "Senior",
    tags: ["microservices", "architecture", "scalability"]
  },

  // Additional Mobile Questions
  {
    id: 24,
    question: "What is the purpose of useState Hook in React Native?",
    options: [
      "To handle navigation between screens",
      "To manage local component state",
      "To fetch data from APIs",
      "To handle device permissions"
    ],
    correctAnswer: 1,
    explanation: "useState is a React Hook that allows you to add state to functional components, returning the current state value and a function to update it.",
    category: "mobile",
    difficulty: "Junior",
    tags: ["react-native", "hooks", "state"]
  },
  {
    id: 25,
    question: "How do you optimize React Native app performance?",
    options: [
      "Use only class components",
      "Implement lazy loading, optimize images, and use FlatList for large lists",
      "Avoid using any third-party libraries",
      "Write all code in native languages"
    ],
    correctAnswer: 1,
    explanation: "Performance optimization includes lazy loading, image optimization, using FlatList for large datasets, minimizing re-renders, and optimizing bundle size.",
    category: "mobile",
    difficulty: "Mid",
    tags: ["performance", "optimization", "best-practices"]
  },
  {
    id: 26,
    question: "What is the difference between Expo managed and bare workflow?",
    options: [
      "Managed is for iOS, bare is for Android",
      "Managed provides more control over native code",
      "Bare workflow allows direct access to native code and dependencies",
      "There is no difference"
    ],
    correctAnswer: 2,
    explanation: "Bare workflow gives direct access to native iOS and Android code, while managed workflow provides a simplified development experience with limitations on native customization.",
    category: "mobile",
    difficulty: "Senior",
    tags: ["expo", "workflow", "native-development"]
  },

  // Additional Frontend Questions
  {
    id: 27,
    question: "What is the purpose of React Context API?",
    options: [
      "To handle HTTP requests",
      "To manage global state without prop drilling",
      "To create reusable components",
      "To optimize component performance"
    ],
    correctAnswer: 1,
    explanation: "React Context API provides a way to pass data through the component tree without having to pass props down manually at every level (prop drilling).",
    category: "frontend",
    difficulty: "Mid",
    tags: ["react", "context", "state-management"]
  },
  {
    id: 28,
    question: "What is the difference between margin and padding in CSS?",
    options: [
      "Margin is internal spacing, padding is external spacing",
      "Margin is external spacing, padding is internal spacing",
      "There is no difference",
      "Margin only works with block elements"
    ],
    correctAnswer: 1,
    explanation: "Margin creates space outside an element's border, while padding creates space inside an element's border, between the content and the border.",
    category: "frontend",
    difficulty: "Junior",
    tags: ["css", "box-model", "layout"]
  },
  {
    id: 29,
    question: "What is server-side rendering (SSR) and why is it beneficial?",
    options: [
      "Rendering that only works on servers",
      "Pre-rendering pages on the server for better SEO and initial load performance",
      "A way to reduce server costs",
      "A security feature for web applications"
    ],
    correctAnswer: 1,
    explanation: "SSR renders pages on the server before sending them to the client, improving SEO, initial page load times, and providing content for users with disabled JavaScript.",
    category: "frontend",
    difficulty: "Senior",
    tags: ["ssr", "performance", "seo"]
  },

  // Additional Data Analyst Questions
  {
    id: 30,
    question: "What is the purpose of a JOIN in SQL?",
    options: [
      "To delete records from multiple tables",
      "To combine rows from multiple tables based on related columns",
      "To create backup copies of tables",
      "To sort data in ascending order"
    ],
    correctAnswer: 1,
    explanation: "SQL JOINs combine rows from two or more tables based on related columns, allowing you to retrieve data that spans multiple tables in a single query.",
    category: "data-analyst",
    difficulty: "Junior",
    tags: ["sql", "joins", "databases"]
  },
  {
    id: 31,
    question: "What is the difference between INNER JOIN and LEFT JOIN?",
    options: [
      "INNER JOIN returns all rows, LEFT JOIN returns matching rows only",
      "INNER JOIN returns matching rows only, LEFT JOIN returns all rows from left table",
      "There is no difference",
      "LEFT JOIN is faster than INNER JOIN"
    ],
    correctAnswer: 1,
    explanation: "INNER JOIN returns only rows where there's a match in both tables, while LEFT JOIN returns all rows from the left table and matching rows from the right table.",
    category: "data-analyst",
    difficulty: "Mid",
    tags: ["sql", "joins", "data-retrieval"]
  },
  {
    id: 32,
    question: "What is data warehousing and why is it important?",
    options: [
      "A physical storage facility for computer hardware",
      "A centralized repository for storing and analyzing large amounts of data",
      "A backup system for databases",
      "A security protocol for data transmission"
    ],
    correctAnswer: 1,
    explanation: "Data warehousing involves creating a centralized repository that stores integrated data from multiple sources, optimized for analysis and reporting to support business intelligence.",
    category: "data-analyst",
    difficulty: "Senior",
    tags: ["data-warehouse", "business-intelligence", "analytics"]
  },

  // Additional Software Engineer Questions
  {
    id: 33,
    question: "What is Big O notation used for?",
    options: [
      "Measuring code readability",
      "Describing algorithm time and space complexity",
      "Counting lines of code",
      "Measuring software quality"
    ],
    correctAnswer: 1,
    explanation: "Big O notation describes the upper bound of algorithm complexity, helping developers understand how an algorithm's performance scales with input size.",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["algorithms", "complexity", "performance"]
  },
  {
    id: 34,
    question: "What is the difference between a stack and a queue?",
    options: [
      "Stack is FIFO, queue is LIFO",
      "Stack is LIFO, queue is FIFO",
      "Both follow FIFO principle",
      "Both follow LIFO principle"
    ],
    correctAnswer: 1,
    explanation: "Stack follows Last In, First Out (LIFO) principle, while Queue follows First In, First Out (FIFO) principle. Stack operations are push/pop, queue operations are enqueue/dequeue.",
    category: "software-engineer",
    difficulty: "Junior",
    tags: ["data-structures", "stack", "queue"]
  },
  {
    id: 35,
    question: "What is dependency injection and its benefits?",
    options: [
      "A way to import external libraries",
      "A design pattern that provides dependencies rather than creating them internally",
      "A method for optimizing database queries",
      "A security technique for protecting APIs"
    ],
    correctAnswer: 1,
    explanation: "Dependency injection is a design pattern where dependencies are provided to an object rather than the object creating them, improving testability, flexibility, and loose coupling.",
    category: "software-engineer",
    difficulty: "Senior",
    tags: ["design-patterns", "dependency-injection", "architecture"]
  },

  // Additional UI/UX Questions
  {
    id: 36,
    question: "What is the purpose of user personas in UX design?",
    options: [
      "To create fictional characters for entertainment",
      "To represent and understand target user groups",
      "To document technical requirements",
      "To track website analytics"
    ],
    correctAnswer: 1,
    explanation: "User personas are fictional characters based on user research that represent different user types, helping designers make user-centered design decisions.",
    category: "ui-ux",
    difficulty: "Junior",
    tags: ["personas", "user-research", "design-process"]
  },
  {
    id: 37,
    question: "What is the difference between UX and UI design?",
    options: [
      "UX focuses on visual design, UI focuses on user experience",
      "UX focuses on user experience and functionality, UI focuses on visual design and interaction",
      "They are the same thing",
      "UX is for mobile apps, UI is for websites"
    ],
    correctAnswer: 1,
    explanation: "UX (User Experience) design focuses on the overall experience and functionality, while UI (User Interface) design focuses on visual elements and interactive components.",
    category: "ui-ux",
    difficulty: "Mid",
    tags: ["ux", "ui", "design-fundamentals"]
  },
  {
    id: 38,
    question: "What is A/B testing in UX design?",
    options: [
      "Testing two different programming languages",
      "Comparing two versions of a design to see which performs better",
      "Testing app compatibility on different devices",
      "A security testing methodology"
    ],
    correctAnswer: 1,
    explanation: "A/B testing involves comparing two versions of a design or feature with real users to determine which version performs better based on specific metrics.",
    category: "ui-ux",
    difficulty: "Senior",
    tags: ["ab-testing", "optimization", "user-research"]
  },

  // Additional Backend Questions
  {
    id: 39,
    question: "What is RESTful API design?",
    options: [
      "A security protocol for APIs",
      "An architectural style for designing web services using HTTP methods",
      "A database design pattern",
      "A front-end framework"
    ],
    correctAnswer: 1,
    explanation: "REST (Representational State Transfer) is an architectural style that uses standard HTTP methods (GET, POST, PUT, DELETE) and follows specific principles for designing web APIs.",
    category: "backend",
    difficulty: "Mid",
    tags: ["rest", "api", "web-services"]
  },
  {
    id: 40,
    question: "What is database indexing and why is it important?",
    options: [
      "A way to backup database records",
      "A data structure that improves query performance",
      "A security feature for protecting data",
      "A method for compressing database files"
    ],
    correctAnswer: 1,
    explanation: "Database indexing creates data structures that allow faster data retrieval by creating shortcuts to specific data locations, significantly improving query performance.",
    category: "backend",
    difficulty: "Senior",
    tags: ["databases", "indexing", "performance"]
  },

  // Cybersecurity Questions
  {
    id: 41,
    question: "What is the purpose of HTTPS?",
    options: [
      "To make websites load faster",
      "To encrypt data transmission between client and server",
      "To improve search engine rankings",
      "To reduce server costs"
    ],
    correctAnswer: 1,
    explanation: "HTTPS (HTTP Secure) encrypts data transmission between client and server using SSL/TLS protocols, protecting sensitive information from interception.",
    category: "cybersecurity",
    difficulty: "Junior",
    tags: ["https", "encryption", "security"]
  },
  {
    id: 42,
    question: "What is SQL injection and how can it be prevented?",
    options: [
      "A way to optimize database queries",
      "A security vulnerability where malicious SQL code is inserted into application queries",
      "A method for database backup",
      "A performance monitoring technique"
    ],
    correctAnswer: 1,
    explanation: "SQL injection is a security vulnerability that occurs when user input is directly included in SQL queries. It can be prevented using parameterized queries and input validation.",
    category: "cybersecurity",
    difficulty: "Mid",
    tags: ["sql-injection", "security", "prevention"]
  },
  {
    id: 43,
    question: "What is the principle of least privilege in cybersecurity?",
    options: [
      "Giving users the minimum access rights needed to perform their job",
      "Restricting access to the most privileged users only",
      "Providing full access to all resources",
      "Limiting the number of user accounts"
    ],
    correctAnswer: 0,
    explanation: "The principle of least privilege means providing users with the minimum level of access rights needed to perform their job functions, reducing security risks.",
    category: "cybersecurity",
    difficulty: "Senior",
    tags: ["least-privilege", "access-control", "security-principles"]
  },

  // Product Manager Questions
  {
    id: 44,
    question: "What is a product roadmap?",
    options: [
      "A physical map of the company office",
      "A strategic document outlining product development plans and timelines",
      "A user manual for the product",
      "A marketing campaign plan"
    ],
    correctAnswer: 1,
    explanation: "A product roadmap is a strategic document that communicates the vision, direction, priorities, and progress of a product over time.",
    category: "product-manager",
    difficulty: "Junior",
    tags: ["roadmap", "strategy", "planning"]
  },
  {
    id: 45,
    question: "What is an MVP (Minimum Viable Product)?",
    options: [
      "The most expensive version of a product",
      "A product with just enough features to attract early adopters and validate assumptions",
      "A product that has all possible features",
      "A prototype that is never released"
    ],
    correctAnswer: 1,
    explanation: "An MVP is a version of a product with just enough features to be usable by early customers who can then provide feedback for future development.",
    category: "product-manager",
    difficulty: "Mid",
    tags: ["mvp", "product-development", "validation"]
  },
  {
    id: 46,
    question: "What are OKRs in product management?",
    options: [
      "Operating Key Requirements",
      "Objectives and Key Results - a goal-setting framework",
      "Organizational Knowledge Resources",
      "Operational Key Reports"
    ],
    correctAnswer: 1,
    explanation: "OKRs (Objectives and Key Results) is a goal-setting framework that helps organizations set and track objectives and their measurable outcomes.",
    category: "product-manager",
    difficulty: "Senior",
    tags: ["okrs", "goal-setting", "metrics"]
  },

  // Additional Prompt Engineer Questions
  {
    id: 47,
    question: "What is chain-of-thought prompting?",
    options: [
      "Linking multiple AI models together",
      "A technique that guides AI to show its reasoning process step-by-step",
      "A method for training AI models",
      "A way to reduce AI response time"
    ],
    correctAnswer: 1,
    explanation: "Chain-of-thought prompting is a technique that encourages AI models to break down complex problems into step-by-step reasoning, improving accuracy for complex tasks.",
    category: "prompt-engineer",
    difficulty: "Mid",
    tags: ["chain-of-thought", "reasoning", "prompting"]
  },
  {
    id: 48,
    question: "What is prompt injection and how can it be mitigated?",
    options: [
      "A way to improve prompt performance",
      "A security vulnerability where malicious instructions are hidden in user input",
      "A method for training language models",
      "A technique for generating better responses"
    ],
    correctAnswer: 1,
    explanation: "Prompt injection is a security vulnerability where attackers try to manipulate AI behavior through crafted inputs. Mitigation includes input sanitization, system message protection, and output filtering.",
    category: "prompt-engineer",
    difficulty: "Senior",
    tags: ["prompt-injection", "security", "mitigation"]
  },

  // Additional DevOps Questions (5 more)
  {
    id: 49,
    question: "What is the difference between horizontal and vertical scaling?",
    options: [
      "Horizontal adds more servers, vertical adds more power to existing servers",
      "Horizontal is cheaper than vertical scaling",
      "Vertical adds more servers, horizontal adds more power",
      "There is no difference between them"
    ],
    correctAnswer: 0,
    explanation: "Horizontal scaling (scale out) involves adding more servers to handle increased load, while vertical scaling (scale up) involves adding more power (CPU, RAM) to existing servers.",
    category: "devops",
    difficulty: "Mid",
    tags: ["scaling", "infrastructure", "performance"]
  },
  {
    id: 50,
    question: "What is the purpose of load balancing?",
    options: [
      "To reduce server costs",
      "To distribute incoming requests across multiple servers",
      "To backup server data",
      "To monitor server performance"
    ],
    correctAnswer: 1,
    explanation: "Load balancing distributes incoming network traffic across multiple servers to ensure no single server becomes overwhelmed, improving performance and reliability.",
    category: "devops",
    difficulty: "Junior",
    tags: ["load-balancing", "distribution", "reliability"]
  },
  {
    id: 51,
    question: "What is monitoring and observability in DevOps?",
    options: [
      "Only tracking system uptime",
      "Collecting metrics, logs, and traces to understand system behavior",
      "A security practice for protecting servers",
      "A method for optimizing database queries"
    ],
    correctAnswer: 1,
    explanation: "Monitoring and observability involve collecting and analyzing metrics, logs, and traces to gain insights into system performance, health, and behavior.",
    category: "devops",
    difficulty: "Senior",
    tags: ["monitoring", "observability", "metrics"]
  },
  {
    id: 52,
    question: "What is blue-green deployment?",
    options: [
      "A color-coding system for servers",
      "A deployment strategy using two identical production environments",
      "A backup and recovery method",
      "A security protocol for deployments"
    ],
    correctAnswer: 1,
    explanation: "Blue-green deployment is a strategy that uses two identical production environments (blue and green) to enable zero-downtime deployments by switching traffic between them.",
    category: "devops",
    difficulty: "Mid",
    tags: ["deployment", "zero-downtime", "strategy"]
  },
  {
    id: 53,
    question: "What is the role of Ansible in DevOps?",
    options: [
      "A programming language for infrastructure",
      "An automation tool for configuration management and deployment",
      "A monitoring tool for server performance",
      "A container orchestration platform"
    ],
    correctAnswer: 1,
    explanation: "Ansible is an automation tool that simplifies configuration management, application deployment, and task automation using simple, human-readable YAML playbooks.",
    category: "devops",
    difficulty: "Mid",
    tags: ["ansible", "automation", "configuration"]
  },

  // Additional Mobile Questions (5 more)
  {
    id: 54,
    question: "What is the purpose of AsyncStorage in React Native?",
    options: [
      "To handle API requests asynchronously",
      "To store data locally on the device",
      "To manage component state",
      "To handle navigation between screens"
    ],
    correctAnswer: 1,
    explanation: "AsyncStorage is a simple, unencrypted, asynchronous, persistent, key-value storage system for React Native applications, used for storing data locally on the device.",
    category: "mobile",
    difficulty: "Junior",
    tags: ["async-storage", "persistence", "local-storage"]
  },
  {
    id: 55,
    question: "How do you handle navigation in React Native?",
    options: [
      "Using React Router",
      "Using React Navigation library",
      "Using browser history API",
      "Navigation is not possible in React Native"
    ],
    correctAnswer: 1,
    explanation: "React Navigation is the most popular navigation library for React Native, providing stack, tab, drawer, and other navigation patterns for mobile apps.",
    category: "mobile",
    difficulty: "Junior",
    tags: ["navigation", "react-navigation", "routing"]
  },
  {
    id: 56,
    question: "What is the difference between Flexbox in React Native and CSS?",
    options: [
      "React Native Flexbox is identical to CSS Flexbox",
      "React Native defaults to flexDirection: 'column', CSS defaults to 'row'",
      "React Native doesn't support Flexbox",
      "CSS Flexbox is more powerful than React Native Flexbox"
    ],
    correctAnswer: 1,
    explanation: "React Native Flexbox defaults to flexDirection: 'column' and alignItems: 'stretch', while CSS Flexbox defaults to flexDirection: 'row'. Some properties also behave differently.",
    category: "mobile",
    difficulty: "Mid",
    tags: ["flexbox", "layout", "styling"]
  },
  {
    id: 57,
    question: "How do you handle device permissions in React Native?",
    options: [
      "Permissions are automatically granted",
      "Using libraries like react-native-permissions",
      "Only through native code modifications",
      "Permissions cannot be handled in React Native"
    ],
    correctAnswer: 1,
    explanation: "Device permissions in React Native are typically handled using libraries like react-native-permissions or built-in APIs, requiring proper configuration in platform-specific files.",
    category: "mobile",
    difficulty: "Senior",
    tags: ["permissions", "device-access", "security"]
  },
  {
    id: 58,
    question: "What is code push in React Native?",
    options: [
      "A version control system",
      "A service for updating apps without app store approval",
      "A debugging tool for React Native",
      "A performance optimization technique"
    ],
    correctAnswer: 1,
    explanation: "Code push (like Microsoft CodePush) allows you to deploy updates to your React Native app instantly without going through app store approval processes.",
    category: "mobile",
    difficulty: "Senior",
    tags: ["code-push", "updates", "deployment"]
  },

  // Additional Frontend Questions (5 more)
  {
    id: 59,
    question: "What is the difference between let, const, and var in JavaScript?",
    options: [
      "There is no difference between them",
      "var has function scope, let and const have block scope",
      "let and const are older than var",
      "var and let are the same, const is different"
    ],
    correctAnswer: 1,
    explanation: "var has function scope and is hoisted, while let and const have block scope. const cannot be reassigned after declaration, and let can be reassigned.",
    category: "frontend",
    difficulty: "Junior",
    tags: ["javascript", "variables", "scope"]
  },
  {
    id: 60,
    question: "What is a closure in JavaScript?",
    options: [
      "A way to close browser windows",
      "A function that has access to outer function's variables even after the outer function returns",
      "A method for optimizing performance",
      "A security feature for protecting code"
    ],
    correctAnswer: 1,
    explanation: "A closure is created when a function accesses variables from its outer (enclosing) scope even after the outer function has finished executing.",
    category: "frontend",
    difficulty: "Mid",
    tags: ["javascript", "closures", "scope"]
  },
  {
    id: 61,
    question: "What is the difference between == and === in JavaScript?",
    options: [
      "=== is faster than ==",
      "== performs type coercion, === checks strict equality",
      "== is newer than ===",
      "There is no difference"
    ],
    correctAnswer: 1,
    explanation: "== performs type coercion and compares values after converting them to the same type, while === checks for strict equality without type conversion.",
    category: "frontend",
    difficulty: "Junior",
    tags: ["javascript", "equality", "operators"]
  },
  {
    id: 62,
    question: "What is webpack and why is it used?",
    options: [
      "A testing framework for JavaScript",
      "A module bundler that packages JavaScript files and assets",
      "A database for web applications",
      "A server framework for Node.js"
    ],
    correctAnswer: 1,
    explanation: "Webpack is a static module bundler that takes modules with dependencies and generates static assets representing those modules, optimizing them for production.",
    category: "frontend",
    difficulty: "Senior",
    tags: ["webpack", "bundling", "build-tools"]
  },
  {
    id: 63,
    question: "What is the purpose of CSS Grid vs Flexbox?",
    options: [
      "Grid is for 1D layouts, Flexbox is for 2D layouts",
      "Grid is for 2D layouts, Flexbox is for 1D layouts",
      "They serve the same purpose",
      "Grid is older than Flexbox"
    ],
    correctAnswer: 1,
    explanation: "CSS Grid is designed for two-dimensional layouts (rows and columns), while Flexbox is designed for one-dimensional layouts (either row or column).",
    category: "frontend",
    difficulty: "Mid",
    tags: ["css", "grid", "flexbox", "layout"]
  },

  // Additional Data Analyst Questions (5 more)
  {
    id: 64,
    question: "What is the purpose of GROUP BY in SQL?",
    options: [
      "To sort data in ascending order",
      "To aggregate data based on one or more columns",
      "To filter individual rows",
      "To join multiple tables"
    ],
    correctAnswer: 1,
    explanation: "GROUP BY groups rows that have the same values in specified columns into summary rows, often used with aggregate functions like COUNT, SUM, AVG.",
    category: "data-analyst",
    difficulty: "Junior",
    tags: ["sql", "group-by", "aggregation"]
  },
  {
    id: 65,
    question: "What is the difference between COUNT(*) and COUNT(column_name)?",
    options: [
      "COUNT(*) is faster than COUNT(column_name)",
      "COUNT(*) counts all rows, COUNT(column_name) counts non-NULL values",
      "There is no difference",
      "COUNT(column_name) is deprecated"
    ],
    correctAnswer: 1,
    explanation: "COUNT(*) counts all rows in a table including those with NULL values, while COUNT(column_name) counts only non-NULL values in the specified column.",
    category: "data-analyst",
    difficulty: "Mid",
    tags: ["sql", "count", "null-values"]
  },
  {
    id: 66,
    question: "What is data visualization and why is it important?",
    options: [
      "Creating attractive charts for presentations",
      "Representing data graphically to reveal patterns and insights",
      "A way to store data more efficiently",
      "A security measure for protecting data"
    ],
    correctAnswer: 1,
    explanation: "Data visualization represents data graphically through charts, graphs, and dashboards to help identify trends, patterns, and insights that might not be apparent in raw data.",
    category: "data-analyst",
    difficulty: "Junior",
    tags: ["visualization", "charts", "insights"]
  },
  {
    id: 67,
    question: "What is ETL in data processing?",
    options: [
      "Error Testing and Logging",
      "Extract, Transform, Load - a data integration process",
      "Efficient Table Loading",
      "External Tool Library"
    ],
    correctAnswer: 1,
    explanation: "ETL (Extract, Transform, Load) is a data integration process that extracts data from sources, transforms it into a suitable format, and loads it into a destination system.",
    category: "data-analyst",
    difficulty: "Senior",
    tags: ["etl", "data-integration", "processing"]
  },
  {
    id: 68,
    question: "What is the difference between OLTP and OLAP systems?",
    options: [
      "OLTP is for transactions, OLAP is for analytics",
      "OLTP is newer than OLAP",
      "OLAP is for transactions, OLTP is for analytics",
      "There is no difference"
    ],
    correctAnswer: 0,
    explanation: "OLTP (Online Transaction Processing) systems handle day-to-day transactions, while OLAP (Online Analytical Processing) systems are designed for complex analytical queries and reporting.",
    category: "data-analyst",
    difficulty: "Senior",
    tags: ["oltp", "olap", "databases"]
  },

  // Additional Software Engineer Questions (5 more)
  {
    id: 69,
    question: "What is recursion in programming?",
    options: [
      "A loop that runs infinitely",
      "A function that calls itself",
      "A way to optimize memory usage",
      "A sorting algorithm"
    ],
    correctAnswer: 1,
    explanation: "Recursion is a programming technique where a function calls itself to solve a problem by breaking it down into smaller, similar subproblems.",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["recursion", "algorithms", "programming"]
  },
  {
    id: 70,
    question: "What is the difference between a hash table and an array?",
    options: [
      "Hash tables are always faster than arrays",
      "Hash tables use key-value pairs, arrays use numeric indices",
      "Arrays can only store numbers",
      "Hash tables cannot handle collisions"
    ],
    correctAnswer: 1,
    explanation: "Hash tables store data as key-value pairs with O(1) average lookup time, while arrays store elements in contiguous memory locations accessed by numeric indices.",
    category: "software-engineer",
    difficulty: "Junior",
    tags: ["data-structures", "hash-table", "array"]
  },
  {
    id: 71,
    question: "What is the purpose of version control systems like Git?",
    options: [
      "To compile source code",
      "To track changes in code and collaborate with others",
      "To run automated tests",
      "To deploy applications to production"
    ],
    correctAnswer: 1,
    explanation: "Version control systems track changes to files over time, allowing multiple developers to collaborate, revert to previous versions, and maintain a history of code changes.",
    category: "software-engineer",
    difficulty: "Junior",
    tags: ["version-control", "git", "collaboration"]
  },
  {
    id: 72,
    question: "What is polymorphism in object-oriented programming?",
    options: [
      "Having multiple constructors in a class",
      "The ability of objects to take multiple forms",
      "Creating copies of objects",
      "Hiding implementation details"
    ],
    correctAnswer: 1,
    explanation: "Polymorphism allows objects of different types to be treated as instances of the same type through a common interface, enabling flexible and reusable code.",
    category: "software-engineer",
    difficulty: "Senior",
    tags: ["oop", "polymorphism", "design"]
  },
  {
    id: 73,
    question: "What is the difference between unit testing and integration testing?",
    options: [
      "Unit testing tests individual components, integration testing tests component interactions",
      "Integration testing is faster than unit testing",
      "Unit testing requires more setup than integration testing",
      "There is no difference between them"
    ],
    correctAnswer: 0,
    explanation: "Unit testing focuses on testing individual components in isolation, while integration testing verifies that different components work correctly together.",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["testing", "unit-tests", "integration-tests"]
  },

  // Additional UI/UX Questions (5 more)
  {
    id: 74,
    question: "What is information architecture in UX design?",
    options: [
      "The visual design of user interfaces",
      "The structural design of shared information environments",
      "A type of wireframing technique",
      "A coding framework for websites"
    ],
    correctAnswer: 1,
    explanation: "Information architecture is the structural design of shared information environments, organizing and labeling content to support usability and findability.",
    category: "ui-ux",
    difficulty: "Mid",
    tags: ["information-architecture", "structure", "usability"]
  },
  {
    id: 75,
    question: "What is the purpose of user journey mapping?",
    options: [
      "To track website analytics",
      "To visualize the user's experience across all touchpoints",
      "To create visual designs",
      "To write technical documentation"
    ],
    correctAnswer: 1,
    explanation: "User journey mapping visualizes the process a user goes through to accomplish a goal, identifying pain points and opportunities for improvement across all touchpoints.",
    category: "ui-ux",
    difficulty: "Senior",
    tags: ["user-journey", "mapping", "experience"]
  },
  {
    id: 76,
    question: "What is the principle of visual hierarchy in design?",
    options: [
      "Using only one color in designs",
      "Arranging elements to guide users' attention in order of importance",
      "Making all elements the same size",
      "Using as many fonts as possible"
    ],
    correctAnswer: 1,
    explanation: "Visual hierarchy arranges elements in a way that implies importance, guiding users' eyes to the most important information first through size, color, contrast, and positioning.",
    category: "ui-ux",
    difficulty: "Junior",
    tags: ["visual-hierarchy", "design-principles", "attention"]
  },
  {
    id: 77,
    question: "What is accessibility in UX design?",
    options: [
      "Making designs load faster",
      "Designing products usable by people with disabilities",
      "Reducing the number of clicks required",
      "Making designs look modern"
    ],
    correctAnswer: 1,
    explanation: "Accessibility ensures that products are designed to be usable by people with various abilities and disabilities, following guidelines like WCAG to create inclusive experiences.",
    category: "ui-ux",
    difficulty: "Senior",
    tags: ["accessibility", "inclusive-design", "wcag"]
  },
  {
    id: 78,
    question: "What is the difference between UX research and UX design?",
    options: [
      "UX research studies users, UX design creates solutions",
      "UX research is for mobile, UX design is for web",
      "There is no difference",
      "UX research happens after UX design"
    ],
    correctAnswer: 0,
    explanation: "UX research involves studying users to understand their needs and behaviors, while UX design uses those insights to create user-centered solutions and experiences.",
    category: "ui-ux",
    difficulty: "Mid",
    tags: ["ux-research", "ux-design", "user-studies"]
  },

  // Additional Backend Questions (5 more)
  {
    id: 79,
    question: "What is the difference between authentication and authorization?",
    options: [
      "Authentication verifies identity, authorization determines permissions",
      "Authorization verifies identity, authentication determines permissions",
      "They are the same thing",
      "Authentication is for APIs, authorization is for databases"
    ],
    correctAnswer: 0,
    explanation: "Authentication verifies who a user is (identity verification), while authorization determines what resources or actions that authenticated user is allowed to access.",
    category: "backend",
    difficulty: "Mid",
    tags: ["authentication", "authorization", "security"]
  },
  {
    id: 80,
    question: "What is caching and why is it important in backend development?",
    options: [
      "A way to backup data",
      "Storing frequently accessed data in fast storage to improve performance",
      "A security mechanism",
      "A database optimization technique"
    ],
    correctAnswer: 1,
    explanation: "Caching stores frequently accessed data in faster storage layers (memory, CDN) to reduce response times and decrease load on primary data sources.",
    category: "backend",
    difficulty: "Junior",
    tags: ["caching", "performance", "optimization"]
  },
  {
    id: 81,
    question: "What is microservices architecture?",
    options: [
      "An architecture with very small code files",
      "An approach where applications are built as suites of independently deployable services",
      "A way to optimize database queries",
      "A security framework for applications"
    ],
    correctAnswer: 1,
    explanation: "Microservices architecture structures an application as a collection of loosely coupled, independently deployable services that communicate over APIs.",
    category: "backend",
    difficulty: "Senior",
    tags: ["microservices", "architecture", "scalability"]
  },
  {
    id: 82,
    question: "What is the purpose of middleware in web frameworks?",
    options: [
      "To store data in databases",
      "To intercept and process requests/responses between client and server",
      "To create user interfaces",
      "To handle file uploads only"
    ],
    correctAnswer: 1,
    explanation: "Middleware functions execute between the request and response cycle, allowing you to run code, modify request/response objects, and perform operations like authentication, logging, and error handling.",
    category: "backend",
    difficulty: "Mid",
    tags: ["middleware", "request-response", "processing"]
  },
  {
    id: 83,
    question: "What is GraphQL and how does it differ from REST?",
    options: [
      "GraphQL is a database, REST is an API",
      "GraphQL allows clients to request specific data, REST has fixed endpoints",
      "REST is newer than GraphQL",
      "There is no difference"
    ],
    correctAnswer: 1,
    explanation: "GraphQL is a query language that allows clients to request exactly the data they need from a single endpoint, while REST APIs have multiple fixed endpoints that return predefined data structures.",
    category: "backend",
    difficulty: "Senior",
    tags: ["graphql", "rest", "apis"]
  },

  // Additional Cybersecurity Questions (5 more)
  {
    id: 84,
    question: "What is two-factor authentication (2FA)?",
    options: [
      "Using two different passwords",
      "A security process requiring two different authentication factors",
      "Having two user accounts",
      "A backup authentication system"
    ],
    correctAnswer: 1,
    explanation: "Two-factor authentication requires two different authentication factors (something you know, have, or are) to verify identity, significantly improving security over single-factor authentication.",
    category: "cybersecurity",
    difficulty: "Junior",
    tags: ["2fa", "authentication", "security"]
  },
  {
    id: 85,
    question: "What is a firewall and how does it protect systems?",
    options: [
      "A physical barrier around servers",
      "A network security device that monitors and controls traffic",
      "An antivirus software",
      "A backup system for data"
    ],
    correctAnswer: 1,
    explanation: "A firewall is a network security device that monitors incoming and outgoing network traffic and blocks or allows traffic based on predetermined security rules.",
    category: "cybersecurity",
    difficulty: "Junior",
    tags: ["firewall", "network-security", "traffic-control"]
  },
  {
    id: 86,
    question: "What is encryption and why is it important?",
    options: [
      "A way to compress files",
      "The process of converting data into a coded form to prevent unauthorized access",
      "A method for backing up data",
      "A performance optimization technique"
    ],
    correctAnswer: 1,
    explanation: "Encryption converts readable data into an encoded format that can only be accessed with the correct decryption key, protecting sensitive information from unauthorized access.",
    category: "cybersecurity",
    difficulty: "Mid",
    tags: ["encryption", "data-protection", "security"]
  },
  {
    id: 87,
    question: "What is a phishing attack?",
    options: [
      "A type of malware that encrypts files",
      "A social engineering attack that tricks users into revealing sensitive information",
      "A denial of service attack",
      "A way to optimize website performance"
    ],
    correctAnswer: 1,
    explanation: "Phishing is a social engineering attack where attackers impersonate legitimate entities to trick users into revealing sensitive information like passwords or financial details.",
    category: "cybersecurity",
    difficulty: "Mid",
    tags: ["phishing", "social-engineering", "attacks"]
  },
  {
    id: 88,
    question: "What is penetration testing?",
    options: [
      "Testing how fast a network connection is",
      "Authorized simulated attacks to evaluate security posture",
      "Testing database performance",
      "A type of load testing"
    ],
    correctAnswer: 1,
    explanation: "Penetration testing involves authorized simulated cyberattacks on systems to evaluate security defenses and identify vulnerabilities before malicious actors can exploit them.",
    category: "cybersecurity",
    difficulty: "Senior",
    tags: ["penetration-testing", "security-assessment", "vulnerabilities"]
  },

  // Additional Product Manager Questions (5 more)
  {
    id: 89,
    question: "What is product-market fit?",
    options: [
      "When a product matches the target market's needs and drives strong demand",
      "When a product is ready for market launch",
      "When a product has no competitors",
      "When a product is profitable"
    ],
    correctAnswer: 0,
    explanation: "Product-market fit occurs when a product satisfies strong market demand and customers are willing to pay for it, use it regularly, and recommend it to others.",
    category: "product-manager",
    difficulty: "Mid",
    tags: ["product-market-fit", "validation", "demand"]
  },
  {
    id: 90,
    question: "What is user story mapping?",
    options: [
      "Creating geographical maps of user locations",
      "A technique for organizing user stories to understand user journey and prioritize features",
      "Drawing wireframes for user interfaces",
      "Tracking user behavior analytics"
    ],
    correctAnswer: 1,
    explanation: "User story mapping is a technique that arranges user stories in a narrative flow to understand the user journey and help prioritize features based on user needs.",
    category: "product-manager",
    difficulty: "Senior",
    tags: ["user-stories", "mapping", "prioritization"]
  },
  {
    id: 91,
    question: "What is the difference between feature and benefit in product management?",
    options: [
      "Features are what the product does, benefits are what value it provides to users",
      "Benefits are what the product does, features are what value it provides",
      "Features and benefits are the same thing",
      "Features are for technical teams, benefits are for marketing"
    ],
    correctAnswer: 0,
    explanation: "Features describe what a product does or has, while benefits explain the value or positive outcome that users receive from those features.",
    category: "product-manager",
    difficulty: "Junior",
    tags: ["features", "benefits", "value-proposition"]
  },
  {
    id: 92,
    question: "What is A/B testing in product management?",
    options: [
      "Testing two different programming languages",
      "Comparing two versions of a feature with real users to see which performs better",
      "Testing product compatibility on different devices",
      "A quality assurance testing method"
    ],
    correctAnswer: 1,
    explanation: "A/B testing involves exposing different user groups to different versions of a feature to measure which version performs better against specific metrics.",
    category: "product-manager",
    difficulty: "Mid",
    tags: ["ab-testing", "experimentation", "optimization"]
  },
  {
    id: 93,
    question: "What is customer acquisition cost (CAC)?",
    options: [
      "The cost of manufacturing a product",
      "The cost of acquiring a new customer",
      "The cost of customer support",
      "The cost of product development"
    ],
    correctAnswer: 1,
    explanation: "Customer Acquisition Cost (CAC) is the total cost of sales and marketing efforts needed to acquire a new customer, including advertising, sales team costs, and marketing campaigns.",
    category: "product-manager",
    difficulty: "Senior",
    tags: ["cac", "metrics", "customer-acquisition"]
  },

  // Additional Prompt Engineer Questions (5 more)
  {
    id: 94,
    question: "What is temperature in AI language models?",
    options: [
      "The physical temperature of the server",
      "A parameter that controls randomness in model outputs",
      "The speed at which models process text",
      "The accuracy level of the model"
    ],
    correctAnswer: 1,
    explanation: "Temperature is a parameter that controls the randomness of AI model outputs. Lower values make outputs more deterministic, while higher values make them more creative and varied.",
    category: "prompt-engineer",
    difficulty: "Mid",
    tags: ["temperature", "parameters", "randomness"]
  },
  {
    id: 95,
    question: "What is the purpose of system messages in AI prompts?",
    options: [
      "To display error messages to users",
      "To set the AI's behavior, role, and guidelines for the conversation",
      "To log system performance metrics",
      "To handle user authentication"
    ],
    correctAnswer: 1,
    explanation: "System messages establish the AI's role, behavior, and guidelines for the conversation, setting context that influences how the AI responds throughout the interaction.",
    category: "prompt-engineer",
    difficulty: "Junior",
    tags: ["system-messages", "context", "behavior"]
  },
  {
    id: 96,
    question: "What is token limit and why is it important?",
    options: [
      "The maximum number of users who can access the AI",
      "The maximum number of text units the AI can process in one request",
      "The number of API calls allowed per day",
      "The accuracy threshold for AI responses"
    ],
    correctAnswer: 1,
    explanation: "Token limit is the maximum number of text units (tokens) that an AI model can process in a single request, including both input prompt and generated output.",
    category: "prompt-engineer",
    difficulty: "Mid",
    tags: ["tokens", "limits", "context-length"]
  },
  {
    id: 97,
    question: "What is retrieval-augmented generation (RAG)?",
    options: [
      "A way to train AI models faster",
      "A technique that combines AI generation with external knowledge retrieval",
      "A security protocol for AI systems",
      "A method for optimizing AI performance"
    ],
    correctAnswer: 1,
    explanation: "RAG combines large language models with external knowledge retrieval, allowing AI to access up-to-date information and provide more accurate, informed responses.",
    category: "prompt-engineer",
    difficulty: "Senior",
    tags: ["rag", "retrieval", "knowledge"]
  },
  {
    id: 98,
    question: "What is the difference between zero-shot and few-shot prompting?",
    options: [
      "Zero-shot uses examples, few-shot doesn't use examples",
      "Zero-shot provides no examples, few-shot provides several examples",
      "Zero-shot is faster than few-shot",
      "There is no difference"
    ],
    correctAnswer: 1,
    explanation: "Zero-shot prompting asks the AI to perform a task without examples, while few-shot prompting provides several examples to demonstrate the desired output format or behavior.",
    category: "prompt-engineer",
    difficulty: "Mid",
    tags: ["zero-shot", "few-shot", "examples"]
  },

  // Additional DevOps Questions (to reach 20)
  {
    id: 99,
    question: "What is the main benefit of using containerization in DevOps?",
    options: [
      "Reduced hardware costs",
      "Consistent environments across development and production",
      "Faster internet connectivity",
      "Automatic code generation"
    ],
    correctAnswer: 1,
    explanation: "Containerization ensures consistent environments across development, testing, and production, reducing 'works on my machine' issues.",
    category: "devops",
    difficulty: "Junior",
    tags: ["containers", "consistency", "deployment"]
  },
  {
    id: 100,
    question: "Which metric is most important for monitoring application performance?",
    options: [
      "Number of code commits",
      "Response time and throughput",
      "Number of developers",
      "Database size"
    ],
    correctAnswer: 1,
    explanation: "Response time and throughput are key performance metrics that directly impact user experience and system scalability.",
    category: "devops",
    difficulty: "Mid",
    tags: ["monitoring", "performance", "metrics"]
  },
  {
    id: 101,
    question: "What is blue-green deployment?",
    options: [
      "A color-coding system for environments",
      "A deployment strategy with two identical production environments",
      "A type of load balancer",
      "A database backup method"
    ],
    correctAnswer: 1,
    explanation: "Blue-green deployment uses two identical production environments, switching traffic between them to enable zero-downtime deployments.",
    category: "devops",
    difficulty: "Senior",
    tags: ["deployment", "strategy", "zero-downtime"]
  },
  {
    id: 102,
    question: "What is the purpose of a service mesh?",
    options: [
      "To mesh different cloud providers",
      "To handle service-to-service communication in microservices",
      "To create network diagrams",
      "To backup services"
    ],
    correctAnswer: 1,
    explanation: "A service mesh provides a dedicated infrastructure layer for handling service-to-service communication, offering features like load balancing, encryption, and observability.",
    category: "devops",
    difficulty: "Senior",
    tags: ["service-mesh", "microservices", "communication"]
  },
  {
    id: 103,
    question: "What does GitOps primarily focus on?",
    options: [
      "Git repository management",
      "Using Git as the source of truth for infrastructure and deployments",
      "Git performance optimization",
      "Git security"
    ],
    correctAnswer: 1,
    explanation: "GitOps uses Git repositories as the single source of truth for declarative infrastructure and applications, with automated deployment based on Git commits.",
    category: "devops",
    difficulty: "Mid",
    tags: ["gitops", "git", "automation"]
  },
  {
    id: 104,
    question: "What is chaos engineering?",
    options: [
      "Creating chaotic code",
      "Intentionally introducing failures to test system resilience",
      "Unorganized development practices",
      "Random testing approaches"
    ],
    correctAnswer: 1,
    explanation: "Chaos engineering is the practice of intentionally introducing failures into systems to identify weaknesses and improve resilience.",
    category: "devops",
    difficulty: "Senior",
    tags: ["chaos-engineering", "resilience", "testing"]
  },
  {
    id: 105,
    question: "What is the main advantage of immutable infrastructure?",
    options: [
      "Lower costs",
      "Consistent and predictable deployments",
      "Faster development",
      "Easier debugging"
    ],
    correctAnswer: 1,
    explanation: "Immutable infrastructure ensures that servers are never modified after deployment, leading to more consistent and predictable deployments with reduced configuration drift.",
    category: "devops",
    difficulty: "Mid",
    tags: ["immutable", "infrastructure", "consistency"]
  },
  {
    id: 106,
    question: "What is the primary purpose of Prometheus in DevOps?",
    options: [
      "Code deployment",
      "Monitoring and alerting",
      "Container orchestration",
      "Version control"
    ],
    correctAnswer: 1,
    explanation: "Prometheus is an open-source monitoring system that collects metrics from configured targets and provides alerting capabilities.",
    category: "devops",
    difficulty: "Mid",
    tags: ["prometheus", "monitoring", "alerting"]
  },
  {
    id: 107,
    question: "What does 'shift-left testing' mean in DevOps?",
    options: [
      "Moving tests to the left side of the screen",
      "Testing earlier in the development lifecycle",
      "Reducing the number of tests",
      "Using left-handed developers for testing"
    ],
    correctAnswer: 1,
    explanation: "Shift-left testing means performing testing activities earlier in the software development lifecycle to catch issues sooner and reduce costs.",
    category: "devops",
    difficulty: "Mid",
    tags: ["shift-left", "testing", "early-testing"]
  },

  // Additional Mobile Questions (to reach 20)
  {
    id: 108,
    question: "What is the difference between native and hybrid mobile apps?",
    options: [
      "Native apps are faster, hybrid apps work on multiple platforms",
      "Hybrid apps are faster, native apps work on multiple platforms",
      "There is no difference",
      "Native apps are web-based, hybrid apps are not"
    ],
    correctAnswer: 0,
    explanation: "Native apps are built specifically for one platform and typically offer better performance, while hybrid apps use web technologies and can run on multiple platforms.",
    category: "mobile",
    difficulty: "Junior",
    tags: ["native", "hybrid", "performance"]
  },
  {
    id: 109,
    question: "What is the purpose of AsyncStorage in React Native?",
    options: [
      "To handle animations",
      "To store data locally on the device",
      "To manage network requests",
      "To handle navigation"
    ],
    correctAnswer: 1,
    explanation: "AsyncStorage provides an asynchronous key-value storage system for React Native apps to persist data locally on the device.",
    category: "mobile",
    difficulty: "Mid",
    tags: ["AsyncStorage", "storage", "persistence"]
  },
  {
    id: 110,
    question: "What is hot reloading in React Native?",
    options: [
      "Restarting the entire app",
      "Injecting updated code without losing app state",
      "Clearing the cache",
      "Updating dependencies"
    ],
    correctAnswer: 1,
    explanation: "Hot reloading allows developers to see changes immediately by injecting updated code while preserving the app's current state.",
    category: "mobile",
    difficulty: "Junior",
    tags: ["hot-reload", "development", "efficiency"]
  },
  {
    id: 111,
    question: "What is the purpose of Flipper in React Native development?",
    options: [
      "Animation library",
      "Debugging and development tool",
      "Navigation library",
      "UI component library"
    ],
    correctAnswer: 1,
    explanation: "Flipper is a debugging platform that helps React Native developers debug their apps with features like network inspection, device logs, and layout inspection.",
    category: "mobile",
    difficulty: "Mid",
    tags: ["flipper", "debugging", "development-tools"]
  },
  {
    id: 112,
    question: "What is code splitting in React Native?",
    options: [
      "Dividing code into multiple files",
      "Loading code dynamically to reduce initial bundle size",
      "Writing code in different languages",
      "Separating UI from logic"
    ],
    correctAnswer: 1,
    explanation: "Code splitting allows loading parts of the application on-demand, reducing the initial bundle size and improving app startup time.",
    category: "mobile",
    difficulty: "Senior",
    tags: ["code-splitting", "performance", "optimization"]
  },
  {
    id: 113,
    question: "What is the purpose of Hermes in React Native?",
    options: [
      "Navigation library",
      "JavaScript engine optimized for mobile",
      "Animation library",
      "State management"
    ],
    correctAnswer: 1,
    explanation: "Hermes is a JavaScript engine optimized for mobile apps, reducing app startup time, memory usage, and improving performance.",
    category: "mobile",
    difficulty: "Mid",
    tags: ["hermes", "javascript-engine", "performance"]
  },
  {
    id: 114,
    question: "What is the New Architecture (Fabric + TurboModules) in React Native?",
    options: [
      "A new UI framework",
      "Architectural improvements for better performance and developer experience",
      "A cloud service",
      "A testing framework"
    ],
    correctAnswer: 1,
    explanation: "The New Architecture includes Fabric (new rendering system) and TurboModules (new native module system) to improve performance and developer experience.",
    category: "mobile",
    difficulty: "Senior",
    tags: ["new-architecture", "fabric", "turbomodules"]
  },
  {
    id: 115,
    question: "What is the purpose of React Query in React Native apps?",
    options: [
      "Database queries",
      "Server state management and caching",
      "UI queries",
      "Navigation queries"
    ],
    correctAnswer: 1,
    explanation: "React Query helps manage server state by providing caching, synchronization, and updating of server data in React Native applications.",
    category: "mobile",
    difficulty: "Mid",
    tags: ["react-query", "server-state", "caching"]
  },
  {
    id: 116,
    question: "What is deep linking in mobile apps?",
    options: [
      "Linking to deep web content",
      "Creating URLs that open specific screens in the app",
      "Database connections",
      "API integrations"
    ],
    correctAnswer: 1,
    explanation: "Deep linking allows users to navigate directly to specific screens or content within an app using custom URLs.",
    category: "mobile",
    difficulty: "Mid",
    tags: ["deep-linking", "navigation", "urls"]
  },

  // Additional Frontend Questions (to reach 20)
  {
    id: 117,
    question: "What is the purpose of webpack in frontend development?",
    options: [
      "Web server management",
      "Module bundling and asset compilation",
      "Database management",
      "API testing"
    ],
    correctAnswer: 1,
    explanation: "Webpack is a module bundler that compiles JavaScript modules and other assets into optimized bundles for production deployment.",
    category: "frontend",
    difficulty: "Mid",
    tags: ["webpack", "bundling", "optimization"]
  },
  {
    id: 118,
    question: "What is lazy loading in React?",
    options: [
      "Slow loading of components",
      "Loading components only when they're needed",
      "Loading all components at once",
      "Caching components"
    ],
    correctAnswer: 1,
    explanation: "Lazy loading defers the loading of components until they are actually needed, improving initial page load performance.",
    category: "frontend",
    difficulty: "Mid",
    tags: ["lazy-loading", "performance", "optimization"]
  },
  {
    id: 119,
    question: "What is the purpose of ESLint in frontend projects?",
    options: [
      "Code formatting",
      "Code quality and style checking",
      "Testing framework",
      "Build tool"
    ],
    correctAnswer: 1,
    explanation: "ESLint is a tool for identifying and reporting patterns in JavaScript code to maintain code quality and consistent style.",
    category: "frontend",
    difficulty: "Junior",
    tags: ["eslint", "code-quality", "linting"]
  },
  {
    id: 120,
    question: "What is Server-Side Rendering (SSR) primarily used for?",
    options: [
      "Faster client-side rendering",
      "Better SEO and initial page load performance",
      "Reduced server costs",
      "Simpler deployment"
    ],
    correctAnswer: 1,
    explanation: "SSR renders pages on the server before sending them to the client, improving SEO and initial page load performance.",
    category: "frontend",
    difficulty: "Senior",
    tags: ["ssr", "seo", "performance"]
  },
  {
    id: 121,
    question: "What is the purpose of Progressive Web Apps (PWAs)?",
    options: [
      "Web apps that work progressively",
      "Web apps with native app-like features",
      "Apps that load slowly",
      "Apps only for progressive developers"
    ],
    correctAnswer: 1,
    explanation: "PWAs are web applications that use modern web technologies to provide native app-like experiences, including offline functionality and push notifications.",
    category: "frontend",
    difficulty: "Mid",
    tags: ["pwa", "offline", "native-like"]
  },
  {
    id: 122,
    question: "What is tree shaking in JavaScript bundling?",
    options: [
      "Removing unused code from bundles",
      "Organizing code in tree structures",
      "Shaking the dependency tree",
      "Testing code branches"
    ],
    correctAnswer: 0,
    explanation: "Tree shaking is a dead code elimination technique that removes unused exports from JavaScript bundles to reduce bundle size.",
    category: "frontend",
    difficulty: "Mid",
    tags: ["tree-shaking", "bundling", "optimization"]
  },
  {
    id: 123,
    question: "What is the purpose of TypeScript in frontend development?",
    options: [
      "Type checking and better developer experience",
      "Faster runtime performance",
      "Automatic testing",
      "Database integration"
    ],
    correctAnswer: 0,
    explanation: "TypeScript adds static type checking to JavaScript, catching errors at compile time and improving developer experience with better IDE support.",
    category: "frontend",
    difficulty: "Mid",
    tags: ["typescript", "type-checking", "developer-experience"]
  },
  {
    id: 124,
    question: "What is micro-frontend architecture?",
    options: [
      "Very small frontend applications",
      "Breaking frontend into independently deployable pieces",
      "Minimalist design approach",
      "Mobile-first development"
    ],
    correctAnswer: 1,
    explanation: "Micro-frontend architecture breaks down a frontend application into smaller, independently deployable and maintainable pieces.",
    category: "frontend",
    difficulty: "Senior",
    tags: ["micro-frontend", "architecture", "modularity"]
  },
  {
    id: 125,
    question: "What is the purpose of Web Components?",
    options: [
      "Component-based web design",
      "Creating reusable custom elements",
      "Web assembly components",
      "Component testing"
    ],
    correctAnswer: 1,
    explanation: "Web Components are a set of web platform APIs that allow creation of custom, reusable HTML elements with encapsulated functionality.",
    category: "frontend",
    difficulty: "Mid",
    tags: ["web-components", "reusable", "encapsulation"]
  },

  // Additional Data Analyst Questions (to reach 20)
  {
    id: 126,
    question: "What is the purpose of data warehousing?",
    options: [
      "Storing data in warehouses",
      "Centralizing data from multiple sources for analysis",
      "Backing up databases",
      "Distributing data globally"
    ],
    correctAnswer: 1,
    explanation: "Data warehousing involves collecting and storing data from various sources in a central repository optimized for analysis and reporting.",
    category: "data-analyst",
    difficulty: "Mid",
    tags: ["data-warehouse", "centralization", "analysis"]
  },
  {
    id: 127,
    question: "What is ETL in data processing?",
    options: [
      "Error Testing Logic",
      "Extract, Transform, Load",
      "Efficient Table Loading",
      "External Tool Library"
    ],
    correctAnswer: 1,
    explanation: "ETL stands for Extract, Transform, Load - the process of extracting data from sources, transforming it into a suitable format, and loading it into a destination system.",
    category: "data-analyst",
    difficulty: "Mid",
    tags: ["etl", "data-processing", "pipeline"]
  },
  {
    id: 128,
    question: "What is a data lake?",
    options: [
      "A database in the cloud",
      "A storage system for raw data in native format",
      "A type of data visualization",
      "A data analysis tool"
    ],
    correctAnswer: 1,
    explanation: "A data lake is a storage repository that holds raw data in its native format until it's needed for analysis.",
    category: "data-analyst",
    difficulty: "Mid",
    tags: ["data-lake", "raw-data", "storage"]
  },
  {
    id: 129,
    question: "What is the difference between OLTP and OLAP?",
    options: [
      "OLTP is for transactions, OLAP is for analysis",
      "OLAP is for transactions, OLTP is for analysis",
      "They are the same thing",
      "OLTP is newer than OLAP"
    ],
    correctAnswer: 0,
    explanation: "OLTP (Online Transaction Processing) handles day-to-day transactions, while OLAP (Online Analytical Processing) is designed for complex analytical queries.",
    category: "data-analyst",
    difficulty: "Mid",
    tags: ["oltp", "olap", "transactions"]
  },
  {
    id: 130,
    question: "What is data mining?",
    options: [
      "Extracting data from databases",
      "Discovering patterns and insights in large datasets",
      "Backing up data",
      "Deleting old data"
    ],
    correctAnswer: 1,
    explanation: "Data mining is the process of discovering patterns, correlations, and insights in large datasets using statistical and machine learning techniques.",
    category: "data-analyst",
    difficulty: "Senior",
    tags: ["data-mining", "patterns", "insights"]
  },
  {
    id: 131,
    question: "What is A/B testing in data analysis?",
    options: [
      "Testing two databases",
      "Comparing two versions to determine which performs better",
      "Alphabetical testing",
      "Testing API endpoints"
    ],
    correctAnswer: 1,
    explanation: "A/B testing is a method of comparing two versions of something to determine which one performs better based on statistical analysis.",
    category: "data-analyst",
    difficulty: "Mid",
    tags: ["ab-testing", "experimentation", "statistics"]
  },
  {
    id: 132,
    question: "What is the purpose of data governance?",
    options: [
      "Government regulation of data",
      "Managing data quality, security, and compliance",
      "Data storage optimization",
      "Database performance tuning"
    ],
    correctAnswer: 1,
    explanation: "Data governance involves managing the availability, usability, integrity, and security of data used in an organization.",
    category: "data-analyst",
    difficulty: "Senior",
    tags: ["data-governance", "quality", "compliance"]
  },
  {
    id: 133,
    question: "What is feature engineering in machine learning?",
    options: [
      "Engineering software features",
      "Creating and selecting relevant variables for models",
      "Testing model features",
      "Documenting features"
    ],
    correctAnswer: 1,
    explanation: "Feature engineering involves creating, transforming, and selecting the most relevant variables from raw data to improve machine learning model performance.",
    category: "data-analyst",
    difficulty: "Senior",
    tags: ["feature-engineering", "machine-learning", "variables"]
  },
  {
    id: 134,
    question: "What is the purpose of data profiling?",
    options: [
      "Creating user profiles",
      "Understanding data quality and structure",
      "Database optimization",
      "Data visualization"
    ],
    correctAnswer: 1,
    explanation: "Data profiling involves analyzing data to understand its structure, quality, relationships, and patterns to inform data management decisions.",
    category: "data-analyst",
    difficulty: "Mid",
    tags: ["data-profiling", "quality", "analysis"]
  },

  // Additional Software Engineer Questions (to reach 20)
  {
    id: 135,
    question: "What is the purpose of the Observer design pattern?",
    options: [
      "To observe user behavior",
      "To define a one-to-many dependency between objects",
      "To monitor system performance",
      "To watch file changes"
    ],
    correctAnswer: 1,
    explanation: "The Observer pattern defines a one-to-many dependency between objects so that when one object changes state, all its dependents are notified automatically.",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["observer-pattern", "design-patterns", "dependency"]
  },
  {
    id: 136,
    question: "What is polymorphism in object-oriented programming?",
    options: [
      "Having multiple forms or behaviors",
      "Multiple inheritance",
      "Multiple classes",
      "Multiple methods"
    ],
    correctAnswer: 0,
    explanation: "Polymorphism allows objects of different types to be treated as instances of the same type through a common interface, enabling one interface to represent different underlying data types.",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["polymorphism", "oop", "interface"]
  },
  {
    id: 137,
    question: "What is the difference between a process and a thread?",
    options: [
      "Processes share memory, threads don't",
      "Threads share memory within a process, processes are isolated",
      "They are the same thing",
      "Threads are faster than processes"
    ],
    correctAnswer: 1,
    explanation: "Threads share memory and resources within a process, while processes are isolated from each other with their own memory space.",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["process", "thread", "memory"]
  },
  {
    id: 138,
    question: "What is memoization in programming?",
    options: [
      "Writing memory-efficient code",
      "Caching function results to avoid redundant calculations",
      "Memory allocation techniques",
      "Memorizing code patterns"
    ],
    correctAnswer: 1,
    explanation: "Memoization is an optimization technique where function results are cached based on their input parameters to avoid expensive redundant calculations.",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["memoization", "optimization", "caching"]
  },
  {
    id: 139,
    question: "What is the CAP theorem in distributed systems?",
    options: [
      "Consistency, Availability, Performance",
      "Consistency, Availability, Partition tolerance",
      "Capacity, Availability, Performance",
      "Concurrency, Availability, Persistence"
    ],
    correctAnswer: 1,
    explanation: "CAP theorem states that a distributed system can only guarantee two of three properties: Consistency, Availability, and Partition tolerance.",
    category: "software-engineer",
    difficulty: "Senior",
    tags: ["cap-theorem", "distributed-systems", "consistency"]
  },
  {
    id: 140,
    question: "What is garbage collection in programming languages?",
    options: [
      "Cleaning up code comments",
      "Automatic memory management",
      "Removing unused variables",
      "Deleting old files"
    ],
    correctAnswer: 1,
    explanation: "Garbage collection is an automatic memory management feature that reclaims memory used by objects that are no longer reachable or referenced.",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["garbage-collection", "memory-management", "automatic"]
  },
  {
    id: 141,
    question: "What is the difference between composition and inheritance?",
    options: [
      "Composition is 'is-a', inheritance is 'has-a'",
      "Inheritance is 'is-a', composition is 'has-a'",
      "They are the same concept",
      "Composition is only for classes"
    ],
    correctAnswer: 1,
    explanation: "Inheritance represents an 'is-a' relationship (subclass is a type of superclass), while composition represents a 'has-a' relationship (object contains other objects).",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["composition", "inheritance", "relationships"]
  },
  {
    id: 142,
    question: "What is defensive programming?",
    options: [
      "Writing code to defend against security attacks",
      "Writing robust code that handles unexpected inputs gracefully",
      "Protecting source code from copying",
      "Using defensive design patterns"
    ],
    correctAnswer: 1,
    explanation: "Defensive programming involves writing code that continues to function properly even when used in unexpected ways or with invalid input.",
    category: "software-engineer",
    difficulty: "Mid",
    tags: ["defensive-programming", "robustness", "error-handling"]
  },
  {
    id: 143,
    question: "What is the SOLID principle in software development?",
    options: [
      "Five principles for object-oriented design",
      "A type of database design",
      "A testing methodology",
      "A deployment strategy"
    ],
    correctAnswer: 0,
    explanation: "SOLID is an acronym for five design principles intended to make software designs more understandable, flexible, and maintainable: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion.",
    category: "software-engineer",
    difficulty: "Senior",
    tags: ["solid-principles", "design-principles", "oop"]
  },

  // Additional Backend Questions (to reach 20)
  {
    id: 144,
    question: "What is the difference between authentication and authorization?",
    options: [
      "Authentication verifies identity, authorization controls access",
      "Authorization verifies identity, authentication controls access",
      "They are the same thing",
      "Authentication is for APIs, authorization is for UIs"
    ],
    correctAnswer: 0,
    explanation: "Authentication verifies who a user is, while authorization determines what resources a verified user can access.",
    category: "backend",
    difficulty: "Mid",
    tags: ["authentication", "authorization", "security"]
  },
  {
    id: 145,
    question: "What is idempotency in API design?",
    options: [
      "APIs that return the same response",
      "Operations that can be repeated safely without side effects",
      "APIs that work independently",
      "Fast API responses"
    ],
    correctAnswer: 1,
    explanation: "Idempotency means that multiple identical requests should have the same effect as a single request, ensuring operations can be safely retried.",
    category: "backend",
    difficulty: "Mid",
    tags: ["idempotency", "api-design", "safety"]
  },
  {
    id: 146,
    question: "What is the purpose of connection pooling in databases?",
    options: [
      "Pooling multiple databases",
      "Reusing database connections to improve performance",
      "Backing up connections",
      "Distributing connections"
    ],
    correctAnswer: 1,
    explanation: "Connection pooling maintains a cache of database connections that can be reused across requests, reducing the overhead of creating new connections.",
    category: "backend",
    difficulty: "Mid",
    tags: ["connection-pooling", "database", "performance"]
  },
  {
    id: 147,
    question: "What is API rate limiting?",
    options: [
      "Limiting API features",
      "Controlling the number of requests per time period",
      "Limiting API response size",
      "Reducing API latency"
    ],
    correctAnswer: 1,
    explanation: "API rate limiting controls how many requests a client can make within a specific time period to prevent abuse and ensure fair usage.",
    category: "backend",
    difficulty: "Mid",
    tags: ["rate-limiting", "api", "throttling"]
  },
  {
    id: 148,
    question: "What is the purpose of middleware in backend applications?",
    options: [
      "Middle-tier databases",
      "Functions that process requests between client and server",
      "Hardware between servers",
      "API documentation tools"
    ],
    correctAnswer: 1,
    explanation: "Middleware functions execute during the request-response cycle, allowing you to process, modify, or validate requests before they reach route handlers.",
    category: "backend",
    difficulty: "Mid",
    tags: ["middleware", "request-processing", "pipeline"]
  },
  {
    id: 149,
    question: "What is the difference between vertical and horizontal scaling?",
    options: [
      "Vertical adds more servers, horizontal upgrades hardware",
      "Horizontal adds more servers, vertical upgrades hardware",
      "They are the same approach",
      "Vertical is for databases, horizontal is for APIs"
    ],
    correctAnswer: 1,
    explanation: "Horizontal scaling adds more servers to handle increased load, while vertical scaling upgrades the hardware of existing servers.",
    category: "backend",
    difficulty: "Mid",
    tags: ["scaling", "horizontal", "vertical"]
  },
  {
    id: 150,
    question: "What is eventual consistency in distributed systems?",
    options: [
      "Data will eventually be consistent across all nodes",
      "Immediate consistency across all nodes",
      "No consistency guarantees",
      "Consistency only on weekends"
    ],
    correctAnswer: 0,
    explanation: "Eventual consistency guarantees that if no new updates are made, all nodes will eventually converge to the same state, though they may be temporarily inconsistent.",
    category: "backend",
    difficulty: "Senior",
    tags: ["eventual-consistency", "distributed-systems", "consistency"]
  },
  {
    id: 151,
    question: "What is the purpose of load balancing?",
    options: [
      "Balancing server loads physically",
      "Distributing incoming requests across multiple servers",
      "Balancing database tables",
      "Managing server temperatures"
    ],
    correctAnswer: 1,
    explanation: "Load balancing distributes incoming network traffic across multiple servers to ensure no single server becomes overwhelmed.",
    category: "backend",
    difficulty: "Mid",
    tags: ["load-balancing", "distribution", "scalability"]
  },
  {
    id: 152,
    question: "What is database sharding?",
    options: [
      "Breaking databases into pieces",
      "Partitioning data across multiple databases",
      "Backing up databases",
      "Encrypting database data"
    ],
    correctAnswer: 1,
    explanation: "Database sharding is a method of horizontally partitioning data across multiple databases to improve performance and scalability.",
    category: "backend",
    difficulty: "Senior",
    tags: ["sharding", "database", "partitioning"]
  },
  {
    id: 153,
    question: "What is the purpose of caching in backend systems?",
    options: [
      "Storing cash payments",
      "Storing frequently accessed data for faster retrieval",
      "Hiding sensitive data",
      "Compressing data"
    ],
    correctAnswer: 1,
    explanation: "Caching stores frequently accessed data in fast storage (like memory) to reduce response times and database load.",
    category: "backend",
    difficulty: "Mid",
    tags: ["caching", "performance", "optimization"]
  },
  {
    id: 154,
    question: "What is a webhook?",
    options: [
      "A web-based hook for fishing",
      "HTTP callbacks triggered by events",
      "A type of web server",
      "A web debugging tool"
    ],
    correctAnswer: 1,
    explanation: "Webhooks are HTTP callbacks that are triggered by specific events, allowing real-time communication between different systems.",
    category: "backend",
    difficulty: "Mid",
    tags: ["webhook", "callback", "events"]
  },
  {
    id: 155,
    question: "What is the purpose of API versioning?",
    options: [
      "Tracking API age",
      "Managing changes while maintaining backward compatibility",
      "Improving API performance",
      "Adding API features"
    ],
    correctAnswer: 1,
    explanation: "API versioning allows you to make changes and improvements while maintaining backward compatibility for existing clients.",
    category: "backend",
    difficulty: "Mid",
    tags: ["api-versioning", "backward-compatibility", "evolution"]
  },

  // Additional Cybersecurity Questions (to reach 20)
  {
    id: 156,
    question: "What is a DDoS attack?",
    options: [
      "Distributed Denial of Service attack",
      "Data Deletion of Service attack",
      "Direct Database of Service attack",
      "Dynamic Denial of Security attack"
    ],
    correctAnswer: 0,
    explanation: "A DDoS attack overwhelms a target system with traffic from multiple sources, making it unavailable to legitimate users.",
    category: "cybersecurity",
    difficulty: "Junior",
    tags: ["ddos", "attack", "availability"]
  },
  {
    id: 157,
    question: "What is two-factor authentication (2FA)?",
    options: [
      "Authentication using two passwords",
      "Authentication requiring two different types of credentials",
      "Authentication for two users",
      "Authentication twice per day"
    ],
    correctAnswer: 1,
    explanation: "2FA requires two different authentication factors, typically something you know (password) and something you have (phone/token).",
    category: "cybersecurity",
    difficulty: "Junior",
    tags: ["2fa", "authentication", "security"]
  },
  {
    id: 158,
    question: "What is a firewall's primary purpose?",
    options: [
      "Preventing physical fires",
      "Controlling network traffic based on security rules",
      "Backing up data",
      "Monitoring system performance"
    ],
    correctAnswer: 1,
    explanation: "A firewall monitors and controls incoming and outgoing network traffic based on predetermined security rules.",
    category: "cybersecurity",
    difficulty: "Junior",
    tags: ["firewall", "network-security", "traffic-control"]
  },
  {
    id: 159,
    question: "What is social engineering in cybersecurity?",
    options: [
      "Engineering social networks",
      "Manipulating people to reveal confidential information",
      "Building secure social platforms",
      "Engineering social interactions"
    ],
    correctAnswer: 1,
    explanation: "Social engineering involves manipulating people psychologically to divulge confidential information or perform actions that compromise security.",
    category: "cybersecurity",
    difficulty: "Mid",
    tags: ["social-engineering", "manipulation", "human-factor"]
  },
  {
    id: 160,
    question: "What is encryption at rest?",
    options: [
      "Encrypting data while being transmitted",
      "Encrypting data while stored on disk",
      "Encrypting data while processing",
      "Encrypting data during backups"
    ],
    correctAnswer: 1,
    explanation: "Encryption at rest protects data stored on disk or other storage media by encrypting it when not actively being used.",
    category: "cybersecurity",
    difficulty: "Mid",
    tags: ["encryption", "data-at-rest", "storage"]
  },
  {
    id: 161,
    question: "What is a vulnerability assessment?",
    options: [
      "Assessing system vulnerabilities for weaknesses",
      "Assessing user behavior",
      "Assessing network speed",
      "Assessing hardware performance"
    ],
    correctAnswer: 0,
    explanation: "A vulnerability assessment systematically identifies, quantifies, and prioritizes security weaknesses in a system.",
    category: "cybersecurity",
    difficulty: "Mid",
    tags: ["vulnerability-assessment", "security-testing", "weaknesses"]
  },
  {
    id: 162,
    question: "What is the difference between black box and white box penetration testing?",
    options: [
      "Black box tests external systems, white box tests internal systems",
      "Black box has no knowledge, white box has full knowledge of the system",
      "Black box is automated, white box is manual",
      "Black box is cheaper than white box"
    ],
    correctAnswer: 1,
    explanation: "Black box testing simulates an external attacker with no prior knowledge, while white box testing is done with full knowledge of the system architecture.",
    category: "cybersecurity",
    difficulty: "Mid",
    tags: ["penetration-testing", "black-box", "white-box"]
  },
  {
    id: 163,
    question: "What is zero-trust security model?",
    options: [
      "Trusting no one in the organization",
      "Never trust, always verify regardless of location",
      "Zero security measures",
      "Trusting only verified users"
    ],
    correctAnswer: 1,
    explanation: "Zero-trust security model operates on the principle of 'never trust, always verify' regardless of whether requests come from inside or outside the network.",
    category: "cybersecurity",
    difficulty: "Senior",
    tags: ["zero-trust", "security-model", "verification"]
  },
  {
    id: 164,
    question: "What is a Security Information and Event Management (SIEM) system?",
    options: [
      "A system for managing security information",
      "Real-time analysis of security alerts and events",
      "A security training system",
      "A system for storing security policies"
    ],
    correctAnswer: 1,
    explanation: "SIEM systems provide real-time analysis of security alerts generated by various hardware and software components in an IT infrastructure.",
    category: "cybersecurity",
    difficulty: "Senior",
    tags: ["siem", "monitoring", "event-analysis"]
  },
  {
    id: 165,
    question: "What is the purpose of certificate pinning?",
    options: [
      "Pinning certificates to walls",
      "Binding specific certificates to applications to prevent MITM attacks",
      "Creating digital certificates",
      "Organizing security certificates"
    ],
    correctAnswer: 1,
    explanation: "Certificate pinning associates a specific cryptographic certificate with a particular server or application to prevent man-in-the-middle attacks.",
    category: "cybersecurity",
    difficulty: "Senior",
    tags: ["certificate-pinning", "mitm-prevention", "cryptography"]
  },
  {
    id: 166,
    question: "What is threat modeling?",
    options: [
      "Creating models of threats",
      "Systematic identification and evaluation of potential threats",
      "Modeling threat actors",
      "Building threat databases"
    ],
    correctAnswer: 1,
    explanation: "Threat modeling is a structured approach to identify, quantify, and address security threats to an application or system.",
    category: "cybersecurity",
    difficulty: "Mid",
    tags: ["threat-modeling", "risk-assessment", "security-analysis"]
  },
  {
    id: 167,
    question: "What is incident response in cybersecurity?",
    options: [
      "Responding to security incidents systematically",
      "Preventing all security incidents",
      "Reporting security incidents",
      "Ignoring security incidents"
    ],
    correctAnswer: 0,
    explanation: "Incident response is a structured approach to handle and manage security breaches or cyberattacks to limit damage and reduce recovery time.",
    category: "cybersecurity",
    difficulty: "Mid",
    tags: ["incident-response", "breach-management", "recovery"]
  },

  // Additional UI/UX Questions (to reach 20)
  {
    id: 168,
    question: "What is information architecture in UX design?",
    options: [
      "Organizing and structuring content for usability",
      "Building information systems",
      "Documenting software architecture",
      "Managing information databases"
    ],
    correctAnswer: 0,
    explanation: "Information architecture involves organizing and structuring content in a way that helps users find information and complete tasks efficiently.",
    category: "ui-ux",
    difficulty: "Mid",
    tags: ["information-architecture", "content-organization", "usability"]
  },
  {
    id: 169,
    question: "What is the principle of affordances in design?",
    options: [
      "Making designs affordable",
      "Visual cues that suggest how an object should be used",
      "Designing for different abilities",
      "Creating multiple design options"
    ],
    correctAnswer: 1,
    explanation: "Affordances are visual or other sensory cues that suggest how users can interact with an object or interface element.",
    category: "ui-ux",
    difficulty: "Mid",
    tags: ["affordances", "interaction-design", "usability"]
  },
  {
    id: 170,
    question: "What is the 80/20 rule (Pareto Principle) in UX design?",
    options: [
      "80% design, 20% development",
      "80% of effects come from 20% of causes",
      "80% of users use 20% of features",
      "80% mobile, 20% desktop"
    ],
    correctAnswer: 1,
    explanation: "The Pareto Principle suggests that 80% of effects come from 20% of causes, often applied to mean 80% of users use 20% of features.",
    category: "ui-ux",
    difficulty: "Mid",
    tags: ["pareto-principle", "80-20-rule", "prioritization"]
  },
  {
    id: 171,
    question: "What is progressive disclosure in interface design?",
    options: [
      "Gradually revealing information as needed",
      "Progressively improving designs",
      "Disclosing design processes",
      "Progressive web applications"
    ],
    correctAnswer: 0,
    explanation: "Progressive disclosure presents only essential information initially, revealing additional details progressively as users need them.",
    category: "ui-ux",
    difficulty: "Mid",
    tags: ["progressive-disclosure", "information-hierarchy", "complexity"]
  },
  {
    id: 172,
    question: "What is the purpose of heuristic evaluation in UX?",
    options: [
      "Evaluating heuristic algorithms",
      "Quick usability assessment using established principles",
      "Learning about heuristics",
      "Creating evaluation criteria"
    ],
    correctAnswer: 1,
    explanation: "Heuristic evaluation is a quick and cost-effective way to identify usability issues by evaluating interfaces against established usability principles.",
    category: "ui-ux",
    difficulty: "Senior",
    tags: ["heuristic-evaluation", "usability-assessment", "principles"]
  },
  {
    id: 173,
    question: "What is design debt?",
    options: [
      "Money owed for design work",
      "Accumulated design inconsistencies and shortcuts",
      "Design time borrowed from future",
      "Debt paid to designers"
    ],
    correctAnswer: 1,
    explanation: "Design debt refers to accumulated design inconsistencies, shortcuts, and suboptimal decisions that impact user experience over time.",
    category: "ui-ux",
    difficulty: "Senior",
    tags: ["design-debt", "technical-debt", "consistency"]
  },
  {
    id: 174,
    question: "What is the difference between usability and accessibility?",
    options: [
      "Usability is for everyone, accessibility is for disabled users",
      "Usability focuses on ease of use, accessibility ensures use by people with disabilities",
      "They are the same thing",
      "Accessibility is part of usability"
    ],
    correctAnswer: 1,
    explanation: "Usability focuses on how easy and efficient it is for all users to accomplish tasks, while accessibility ensures people with disabilities can use the interface.",
    category: "ui-ux",
    difficulty: "Mid",
    tags: ["usability", "accessibility", "inclusive-design"]
  },
  {
    id: 175,
    question: "What is card sorting in UX research?",
    options: [
      "Sorting playing cards",
      "Method to understand user mental models for organizing information",
      "Organizing design cards",
      "Sorting user feedback cards"
    ],
    correctAnswer: 1,
    explanation: "Card sorting is a UX research technique where users organize content into categories to help designers understand user mental models.",
    category: "ui-ux",
    difficulty: "Mid",
    tags: ["card-sorting", "information-architecture", "user-research"]
  },
  {
    id: 176,
    question: "What is the purpose of design systems?",
    options: [
      "Systematic design approaches",
      "Consistent reusable components and guidelines",
      "Design management systems",
      "Automated design tools"
    ],
    correctAnswer: 1,
    explanation: "Design systems provide a collection of reusable components and clear standards to ensure consistency across products and teams.",
    category: "ui-ux",
    difficulty: "Senior",
    tags: ["design-systems", "consistency", "reusable-components"]
  },
  {
    id: 177,
    question: "What is cognitive load in UX design?",
    options: [
      "Load on computer processors",
      "Mental effort required to use an interface",
      "Loading cognitive functions",
      "Cognitive testing load"
    ],
    correctAnswer: 1,
    explanation: "Cognitive load refers to the mental effort and processing power required for users to understand and interact with an interface.",
    category: "ui-ux",
    difficulty: "Mid",
    tags: ["cognitive-load", "mental-effort", "usability"]
  },

  // Additional Product Manager Questions (to reach 20)
  {
    id: 178,
    question: "What is product-market fit?",
    options: [
      "Fitting products into markets",
      "When a product satisfies strong market demand",
      "Product and market analysis",
      "Marketing products effectively"
    ],
    correctAnswer: 1,
    explanation: "Product-market fit occurs when a product satisfies a strong market demand and customers are willing to pay for and use the product.",
    category: "product-manager",
    difficulty: "Mid",
    tags: ["product-market-fit", "market-demand", "validation"]
  },
  {
    id: 179,
    question: "What is A/B testing in product management?",
    options: [
      "Testing two products",
      "Comparing two versions to determine which performs better",
      "Alpha and beta testing",
      "Testing APIs and backends"
    ],
    correctAnswer: 1,
    explanation: "A/B testing involves comparing two versions of a product feature to determine which performs better based on specific metrics.",
    category: "product-manager",
    difficulty: "Mid",
    tags: ["ab-testing", "experimentation", "data-driven"]
  },
  {
    id: 180,
    question: "What is the MoSCoW prioritization method?",
    options: [
      "Must have, Should have, Could have, Won't have",
      "Moscow-based prioritization",
      "Most, Some, Could, Won't",
      "Management of Scope and Cost Optimization Workflow"
    ],
    correctAnswer: 0,
    explanation: "MoSCoW is a prioritization technique that categorizes features into Must have, Should have, Could have, and Won't have this time.",
    category: "product-manager",
    difficulty: "Mid",
    tags: ["moscow", "prioritization", "feature-planning"]
  },
  {
    id: 181,
    question: "What is a product backlog?",
    options: [
      "Delayed product features",
      "Prioritized list of features and requirements",
      "Product inventory",
      "Product development delays"
    ],
    correctAnswer: 1,
    explanation: "A product backlog is a prioritized list of features, enhancements, and bug fixes that need to be developed for a product.",
    category: "product-manager",
    difficulty: "Junior",
    tags: ["backlog", "prioritization", "agile"]
  },
  {
    id: 182,
    question: "What are KPIs in product management?",
    options: [
      "Key Product Initiatives",
      "Key Performance Indicators",
      "Knowledge Product Integration",
      "Key Product Insights"
    ],
    correctAnswer: 1,
    explanation: "KPIs are Key Performance Indicators - measurable values that demonstrate how effectively a product is achieving business objectives.",
    category: "product-manager",
    difficulty: "Junior",
    tags: ["kpis", "metrics", "performance"]
  },
  {
    id: 183,
    question: "What is user story mapping?",
    options: [
      "Mapping user locations",
      "Visualizing user journey and organizing features chronologically",
      "Creating user profiles",
      "Mapping user interfaces"
    ],
    correctAnswer: 1,
    explanation: "User story mapping visualizes the user journey and helps organize product features in a way that reflects how users will actually use the product.",
    category: "product-manager",
    difficulty: "Mid",
    tags: ["user-story-mapping", "user-journey", "feature-organization"]
  },
  {
    id: 184,
    question: "What is the Jobs to be Done (JTBD) framework?",
    options: [
      "Job descriptions for product teams",
      "Understanding what job customers hire products to do",
      "Task management framework",
      "Job scheduling system"
    ],
    correctAnswer: 1,
    explanation: "JTBD framework focuses on understanding the underlying job or task that customers are trying to accomplish when they use a product.",
    category: "product-manager",
    difficulty: "Senior",
    tags: ["jobs-to-be-done", "customer-needs", "framework"]
  },
  {
    id: 185,
    question: "What is technical debt in product management?",
    options: [
      "Money owed for technical work",
      "Accumulated shortcuts in code that slow future development",
      "Technical training costs",
      "Technology licensing fees"
    ],
    correctAnswer: 1,
    explanation: "Technical debt represents the cost of rework caused by choosing quick solutions over better approaches, which slows down future development.",
    category: "product-manager",
    difficulty: "Mid",
    tags: ["technical-debt", "code-quality", "development-speed"]
  },
  {
    id: 186,
    question: "What is market segmentation?",
    options: [
      "Dividing markets into segments",
      "Dividing target market into distinct groups with similar characteristics",
      "Creating market boundaries",
      "Segmenting product markets"
    ],
    correctAnswer: 1,
    explanation: "Market segmentation involves dividing a target market into distinct groups of customers with similar needs, characteristics, or behaviors.",
    category: "product-manager",
    difficulty: "Mid",
    tags: ["market-segmentation", "target-market", "customer-groups"]
  },
  {
    id: 187,
    question: "What is the Build-Measure-Learn cycle?",
    options: [
      "Building, measuring, and learning cycle",
      "Iterative process of building products, measuring results, and learning",
      "Construction measurement learning",
      "Building measurement tools"
    ],
    correctAnswer: 1,
    explanation: "Build-Measure-Learn is a core principle of Lean Startup methodology that emphasizes rapid iteration to validate assumptions and learn from customer feedback.",
    category: "product-manager",
    difficulty: "Senior",
    tags: ["build-measure-learn", "lean-startup", "iteration"]
  },
  {
    id: 188,
    question: "What is customer lifetime value (CLV)?",
    options: [
      "How long customers live",
      "Total revenue a customer generates over their relationship with the company",
      "Customer service value",
      "Customer loyalty value"
    ],
    correctAnswer: 1,
    explanation: "Customer lifetime value is the total revenue a business can expect from a single customer throughout their entire relationship.",
    category: "product-manager",
    difficulty: "Mid",
    tags: ["clv", "customer-value", "revenue"]
  },
  {
    id: 189,
    question: "What is a go-to-market (GTM) strategy?",
    options: [
      "Strategy for going to markets",
      "Plan for bringing a product to market and reaching target customers",
      "Market entry strategy",
      "Marketing timeline"
    ],
    correctAnswer: 1,
    explanation: "A go-to-market strategy is a plan that details how a company will launch a product and reach its target customers effectively.",
    category: "product-manager",
    difficulty: "Senior",
    tags: ["gtm-strategy", "product-launch", "market-entry"]
  },

  // Additional Prompt Engineer Questions (to reach 20)
  {
    id: 190,
    question: "What is temperature in AI language models?",
    options: [
      "Physical temperature of servers",
      "Parameter controlling randomness in model outputs",
      "Model training temperature",
      "CPU temperature monitoring"
    ],
    correctAnswer: 1,
    explanation: "Temperature is a parameter that controls the randomness of AI model outputs. Lower values make outputs more focused and deterministic.",
    category: "prompt-engineer",
    difficulty: "Mid",
    tags: ["temperature", "randomness", "model-parameters"]
  },
  {
    id: 191,
    question: "What is prompt injection?",
    options: [
      "Injecting prompts into code",
      "Malicious input designed to manipulate AI behavior",
      "Adding prompts to databases",
      "Prompt debugging technique"
    ],
    correctAnswer: 1,
    explanation: "Prompt injection is a security vulnerability where malicious inputs are crafted to manipulate AI model behavior beyond intended use cases.",
    category: "prompt-engineer",
    difficulty: "Senior",
    tags: ["prompt-injection", "security", "manipulation"]
  },
  {
    id: 192,
    question: "What is the difference between fine-tuning and prompt engineering?",
    options: [
      "Fine-tuning modifies model weights, prompt engineering optimizes inputs",
      "They are the same technique",
      "Fine-tuning is faster than prompt engineering",
      "Prompt engineering modifies model weights"
    ],
    correctAnswer: 0,
    explanation: "Fine-tuning involves retraining a model on specific data to modify its weights, while prompt engineering optimizes the input text to get better responses.",
    category: "prompt-engineer",
    difficulty: "Senior",
    tags: ["fine-tuning", "prompt-engineering", "model-optimization"]
  },
  {
    id: 193,
    question: "What is retrieval-augmented generation (RAG)?",
    options: [
      "Retrieving and generating data",
      "Combining external knowledge retrieval with language generation",
      "Rapid application generation",
      "Random answer generation"
    ],
    correctAnswer: 1,
    explanation: "RAG combines information retrieval from external sources with language generation to provide more accurate and up-to-date responses.",
    category: "prompt-engineer",
    difficulty: "Senior",
    tags: ["rag", "retrieval", "knowledge-integration"]
  },
  {
    id: 194,
    question: "What is the purpose of system prompts?",
    options: [
      "System administration prompts",
      "Setting overall behavior and context for AI interactions",
      "Operating system prompts",
      "System debugging prompts"
    ],
    correctAnswer: 1,
    explanation: "System prompts establish the overall behavior, role, and context for an AI model throughout a conversation or interaction session.",
    category: "prompt-engineer",
    difficulty: "Mid",
    tags: ["system-prompts", "context", "behavior-setting"]
  },
  {
    id: 195,
    question: "What is hallucination in AI language models?",
    options: [
      "Visual hallucinations in AI",
      "Generating false or nonsensical information",
      "AI seeing things that don't exist",
      "Imaginary AI responses"
    ],
    correctAnswer: 1,
    explanation: "Hallucination occurs when AI models generate information that appears plausible but is actually false, inaccurate, or unsupported by training data.",
    category: "prompt-engineer",
    difficulty: "Mid",
    tags: ["hallucination", "accuracy", "model-limitations"]
  },
  {
    id: 196,
    question: "What is the purpose of tokens in language models?",
    options: [
      "Security tokens for authentication",
      "Basic units of text processing in language models",
      "Reward tokens for good responses",
      "Programming tokens"
    ],
    correctAnswer: 1,
    explanation: "Tokens are the basic units that language models use to process text, typically representing words, subwords, or characters.",
    category: "prompt-engineer",
    difficulty: "Mid",
    tags: ["tokens", "text-processing", "language-models"]
  },
  {
    id: 197,
    question: "What is context window in language models?",
    options: [
      "Window showing model context",
      "Maximum amount of text a model can process at once",
      "Time window for model training",
      "Visual context window"
    ],
    correctAnswer: 1,
    explanation: "Context window refers to the maximum number of tokens that a language model can process in a single interaction or conversation turn.",
    category: "prompt-engineer",
    difficulty: "Mid",
    tags: ["context-window", "token-limit", "model-constraints"]
  },
  {
    id: 198,
    question: "What is model alignment in AI?",
    options: [
      "Physical alignment of model hardware",
      "Ensuring AI behavior matches human values and intentions",
      "Aligning model parameters",
      "Text alignment in model outputs"
    ],
    correctAnswer: 1,
    explanation: "Model alignment involves ensuring that AI systems behave in ways that are consistent with human values, intentions, and safety requirements.",
    category: "prompt-engineer",
    difficulty: "Senior",
    tags: ["alignment", "safety", "human-values"]
  },
  {
    id: 199,
    question: "What is the difference between completion and chat models?",
    options: [
      "Completion models finish text, chat models handle conversations",
      "Chat models are faster than completion models",
      "They are the same type of model",
      "Completion models are newer than chat models"
    ],
    correctAnswer: 0,
    explanation: "Completion models are designed to continue or finish given text, while chat models are optimized for conversational interactions with back-and-forth dialogue.",
    category: "prompt-engineer",
    difficulty: "Mid",
    tags: ["completion-models", "chat-models", "model-types"]
  },
  {
    id: 200,
    question: "What is reinforcement learning from human feedback (RLHF)?",
    options: [
      "Learning from human reinforcement",
      "Training AI using human preferences and feedback",
      "Human learning from AI feedback",
      "Reinforced human learning"
    ],
    correctAnswer: 1,
    explanation: "RLHF is a training technique that uses human feedback to guide AI model behavior, helping align outputs with human preferences and values.",
    category: "prompt-engineer",
    difficulty: "Senior",
    tags: ["rlhf", "human-feedback", "training-technique"]
  },

  // Networking Questions
  {
    id: 201,
    question: "What is the primary difference between TCP and UDP protocols?",
    options: [
      "TCP is faster than UDP",
      "UDP is more secure than TCP",
      "TCP is connection-oriented and reliable, UDP is connectionless",
      "UDP is used for web traffic, TCP for email"
    ],
    correctAnswer: 2,
    explanation: "TCP (Transmission Control Protocol) establishes a connection and ensures reliable data delivery with error checking, while UDP (User Datagram Protocol) is connectionless and does not guarantee delivery.",
    category: "networking",
    difficulty: "Junior",
    tags: ["tcp", "udp", "protocols"]
  },
  {
    id: 202,
    question: "What does VLAN stand for and what is its purpose?",
    options: [
      "Virtual Local Area Network - logically segments network traffic",
      "Variable Length Area Network - adjusts network size",
      "Verified Link Access Network - ensures secure connections",
      "Vector Linear Access Network - optimizes data flow"
    ],
    correctAnswer: 0,
    explanation: "VLAN (Virtual Local Area Network) allows you to logically segment a physical network into multiple broadcast domains, improving security, performance, and network management.",
    category: "networking",
    difficulty: "Mid",
    tags: ["vlan", "network-segmentation", "switching"]
  },
  {
    id: 203,
    question: "In BGP routing, what is the purpose of AS-PATH?",
    options: [
      "To measure network latency",
      "To prevent routing loops and determine path length",
      "To encrypt routing information",
      "To prioritize traffic types"
    ],
    correctAnswer: 1,
    explanation: "AS-PATH in BGP contains a list of Autonomous System numbers that the route has traversed, preventing loops and helping in path selection based on shortest AS-PATH length.",
    category: "networking",
    difficulty: "Senior",
    tags: ["bgp", "routing", "as-path"]
  },
  {
    id: 204,
    question: "What is the default subnet mask for a Class B network?",
    options: [
      "255.0.0.0 (/8)",
      "255.255.0.0 (/16)",
      "255.255.255.0 (/24)",
      "255.255.255.128 (/25)"
    ],
    correctAnswer: 1,
    explanation: "Class B networks have a default subnet mask of 255.255.0.0 (or /16 in CIDR notation), providing 16 bits for the network and 16 bits for host addressing.",
    category: "networking",
    difficulty: "Junior",
    tags: ["subnetting", "classful-networks", "subnet-mask"]
  },
  {
    id: 205,
    question: "What is the difference between a hub, switch, and router?",
    options: [
      "They all perform the same function at different speeds",
      "Hub operates at Physical layer, Switch at Data Link, Router at Network",
      "Hub is wireless, Switch is wired, Router connects to internet",
      "Switch is faster than Hub, Router is faster than Switch"
    ],
    correctAnswer: 1,
    explanation: "Hub operates at Physical layer (Layer 1) and repeats signals, Switch operates at Data Link layer (Layer 2) with MAC address tables, Router operates at Network layer (Layer 3) with IP routing.",
    category: "networking",
    difficulty: "Mid",
    tags: ["network-devices", "osi-layers", "switching"]
  },
  {
    id: 206,
    question: "What is OSPF and how does it differ from RIP?",
    options: [
      "OSPF is faster but less reliable than RIP",
      "OSPF uses link-state algorithm, RIP uses distance-vector",
      "RIP supports IPv6, OSPF does not",
      "OSPF is proprietary, RIP is open standard"
    ],
    correctAnswer: 1,
    explanation: "OSPF (Open Shortest Path First) uses link-state routing with Dijkstra's algorithm for optimal paths, while RIP (Routing Information Protocol) uses distance-vector with hop count metrics.",
    category: "networking",
    difficulty: "Senior",
    tags: ["ospf", "rip", "routing-protocols"]
  },
  {
    id: 207,
    question: "What is the purpose of NAT (Network Address Translation)?",
    options: [
      "To encrypt network traffic",
      "To translate private IP addresses to public IP addresses",
      "To increase network speed",
      "To create network redundancy"
    ],
    correctAnswer: 1,
    explanation: "NAT allows devices with private IP addresses to communicate with the internet by translating private addresses to public addresses at the gateway router.",
    category: "networking",
    difficulty: "Junior",
    tags: ["nat", "ip-addressing", "network-security"]
  },
  {
    id: 208,
    question: "In network troubleshooting, what does the 'traceroute' command do?",
    options: [
      "Tests network bandwidth",
      "Shows the path packets take to reach destination",
      "Monitors network traffic",
      "Configures routing tables"
    ],
    correctAnswer: 1,
    explanation: "Traceroute shows the path that packets take from source to destination, including all intermediate routers (hops) and their response times.",
    category: "networking",
    difficulty: "Mid",
    tags: ["troubleshooting", "traceroute", "network-diagnostics"]
  },
  {
    id: 209,
    question: "What is MPLS and what are its main benefits?",
    options: [
      "A wireless protocol for mobile networks",
      "Multi-Protocol Label Switching for traffic engineering and VPNs",
      "A security protocol for network encryption",
      "A compression algorithm for network data"
    ],
    correctAnswer: 1,
    explanation: "MPLS (Multi-Protocol Label Switching) uses labels to forward packets efficiently, enabling traffic engineering, Quality of Service (QoS), and VPN services.",
    category: "networking",
    difficulty: "Senior",
    tags: ["mpls", "traffic-engineering", "vpn"]
  },
  {
    id: 210,
    question: "What is the difference between collision domain and broadcast domain?",
    options: [
      "No difference, they are the same concept",
      "Collision domain is for wireless, broadcast domain for wired",
      "Collision domain where frames collide, broadcast domain where broadcasts propagate",
      "Collision domain is Layer 3, broadcast domain is Layer 2"
    ],
    correctAnswer: 2,
    explanation: "Collision domain is where Ethernet frames can collide (separated by switches), while broadcast domain is where broadcast frames propagate (separated by routers or VLANs).",
    category: "networking",
    difficulty: "Mid",
    tags: ["collision-domain", "broadcast-domain", "network-fundamentals"]
  },

  // AI Engineer Questions
  {
    id: 211,
    question: "What is the main difference between supervised and unsupervised learning?",
    options: [
      "Supervised learning is faster than unsupervised learning",
      "Supervised learning uses labeled data, unsupervised uses unlabeled data",
      "Unsupervised learning requires more computational power",
      "Supervised learning only works with neural networks"
    ],
    correctAnswer: 1,
    explanation: "Supervised learning algorithms learn from labeled training data (input-output pairs), while unsupervised learning finds patterns in unlabeled data without known correct outputs.",
    category: "ai-engineer",
    difficulty: "Junior",
    tags: ["supervised-learning", "unsupervised-learning", "machine-learning"]
  },
  {
    id: 212,
    question: "What is the vanishing gradient problem in deep neural networks?",
    options: [
      "When gradients become too large during backpropagation",
      "When gradients become very small, making early layers hard to train",
      "When the model overfits to training data",
      "When the learning rate is set too high"
    ],
    correctAnswer: 1,
    explanation: "The vanishing gradient problem occurs when gradients become exponentially smaller as they propagate backward through deep networks, making it difficult to train early layers effectively.",
    category: "ai-engineer",
    difficulty: "Mid",
    tags: ["vanishing-gradient", "deep-learning", "backpropagation"]
  },
  {
    id: 213,
    question: "What is the purpose of attention mechanism in transformer models?",
    options: [
      "To reduce model size",
      "To allow models to focus on relevant parts of input sequence",
      "To speed up training",
      "To prevent overfitting"
    ],
    correctAnswer: 1,
    explanation: "Attention mechanisms allow models to dynamically focus on different parts of the input sequence when producing each output, enabling better handling of long sequences and dependencies.",
    category: "ai-engineer",
    difficulty: "Senior",
    tags: ["attention", "transformers", "sequence-modeling"]
  },
  {
    id: 214,
    question: "What is transfer learning in deep learning?",
    options: [
      "Moving data between different storage systems",
      "Using pre-trained models as starting point for new tasks",
      "Transferring knowledge from teachers to students",
      "Converting models between different frameworks"
    ],
    correctAnswer: 1,
    explanation: "Transfer learning involves using a pre-trained model (usually trained on a large dataset) as the starting point for training on a related task, often with a smaller dataset.",
    category: "ai-engineer",
    difficulty: "Junior",
    tags: ["transfer-learning", "pre-trained-models", "fine-tuning"]
  },
  {
    id: 215,
    question: "What is the difference between batch normalization and layer normalization?",
    options: [
      "Batch normalization is for CNNs, layer normalization for RNNs",
      "Batch normalization normalizes across batch dimension, layer normalization across feature dimension",
      "Layer normalization is faster than batch normalization",
      "They are the same technique with different names"
    ],
    correctAnswer: 1,
    explanation: "Batch normalization normalizes across the batch dimension (comparing values across different samples), while layer normalization normalizes across the feature dimension within each sample.",
    category: "ai-engineer",
    difficulty: "Mid",
    tags: ["batch-normalization", "layer-normalization", "neural-networks"]
  },
  {
    id: 216,
    question: "What is the purpose of regularization in machine learning?",
    options: [
      "To make models train faster",
      "To prevent overfitting by adding penalties to model complexity",
      "To increase model accuracy on training data",
      "To reduce the amount of training data needed"
    ],
    correctAnswer: 1,
    explanation: "Regularization techniques add penalties to the loss function to discourage overly complex models, helping prevent overfitting and improving generalization to new data.",
    category: "ai-engineer",
    difficulty: "Junior",
    tags: ["regularization", "overfitting", "generalization"]
  },
  {
    id: 217,
    question: "What is a Variational Autoencoder (VAE)?",
    options: [
      "A type of reinforcement learning algorithm",
      "A generative model that learns probabilistic latent representations",
      "A classification algorithm for high-dimensional data",
      "A data preprocessing technique"
    ],
    correctAnswer: 1,
    explanation: "VAE is a generative model that learns to encode data into a probabilistic latent space and decode it back, enabling generation of new samples and learning meaningful representations.",
    category: "ai-engineer",
    difficulty: "Senior",
    tags: ["vae", "generative-models", "latent-space"]
  },
  {
    id: 218,
    question: "What is the role of an activation function in neural networks?",
    options: [
      "To initialize network weights",
      "To introduce non-linearity and determine neuron output",
      "To calculate the learning rate",
      "To prevent gradient descent"
    ],
    correctAnswer: 1,
    explanation: "Activation functions introduce non-linearity into neural networks, allowing them to learn complex patterns and determining whether a neuron should be activated based on its input.",
    category: "ai-engineer",
    difficulty: "Junior",
    tags: ["activation-functions", "neural-networks", "non-linearity"]
  },
  {
    id: 219,
    question: "What is the difference between precision and recall?",
    options: [
      "Precision measures speed, recall measures accuracy",
      "Precision is true positives/(true positives + false positives), recall is true positives/(true positives + false negatives)",
      "They measure the same thing with different formulas",
      "Precision is for classification, recall is for regression"
    ],
    correctAnswer: 1,
    explanation: "Precision measures the accuracy of positive predictions (how many predicted positives were actually positive), while recall measures the completeness of positive predictions (how many actual positives were found).",
    category: "ai-engineer",
    difficulty: "Mid",
    tags: ["precision", "recall", "evaluation-metrics"]
  },
  {
    id: 220,
    question: "What is reinforcement learning and how does it differ from supervised learning?",
    options: [
      "RL learns from rewards/penalties in environment, supervised learns from labeled examples",
      "RL is faster than supervised learning",
      "RL only works with neural networks",
      "RL requires less data than supervised learning"
    ],
    correctAnswer: 0,
    explanation: "Reinforcement learning involves an agent learning optimal actions through trial-and-error interactions with an environment using rewards and penalties, unlike supervised learning which uses labeled input-output pairs.",
    category: "ai-engineer",
    difficulty: "Mid",
    tags: ["reinforcement-learning", "supervised-learning", "learning-paradigms"]
  },

  // Machine Learning Questions
  {
    id: 221,
    question: "What is the bias-variance tradeoff in machine learning?",
    options: [
      "The tradeoff between model speed and accuracy",
      "The tradeoff between training time and prediction time",
      "The tradeoff between model's ability to fit training data and generalize to new data",
      "The tradeoff between feature complexity and model simplicity"
    ],
    correctAnswer: 2,
    explanation: "The bias-variance tradeoff describes the balance between bias (error from oversimplifying the model) and variance (error from sensitivity to small fluctuations in training data). Lower bias often means higher variance and vice versa.",
    category: "machine-learning",
    difficulty: "Mid",
    tags: ["bias-variance", "model-complexity", "generalization"]
  },
  {
    id: 222,
    question: "What is cross-validation and why is it important?",
    options: [
      "A method to validate data quality",
      "A technique to estimate model performance on unseen data by splitting training data",
      "A way to cross-reference different datasets",
      "A method to validate feature selection"
    ],
    correctAnswer: 1,
    explanation: "Cross-validation is a statistical method that estimates how well a model will generalize to independent datasets by partitioning data into complementary subsets for training and testing.",
    category: "machine-learning",
    difficulty: "Junior",
    tags: ["cross-validation", "model-evaluation", "generalization"]
  },
  {
    id: 223,
    question: "What is the difference between bagging and boosting ensemble methods?",
    options: [
      "Bagging trains models in parallel, boosting trains sequentially",
      "Bagging is for regression, boosting for classification",
      "Boosting is faster than bagging",
      "They are the same technique with different names"
    ],
    correctAnswer: 0,
    explanation: "Bagging (Bootstrap Aggregating) trains multiple models in parallel on different subsets of data and averages predictions. Boosting trains models sequentially, with each model learning from previous models' mistakes.",
    category: "machine-learning",
    difficulty: "Mid",
    tags: ["bagging", "boosting", "ensemble-methods"]
  },
  {
    id: 224,
    question: "What is feature engineering and why is it important?",
    options: [
      "The process of selecting hardware features for ML",
      "The process of creating, selecting, and transforming input variables for models",
      "The process of engineering new ML algorithms",
      "The process of optimizing model parameters"
    ],
    correctAnswer: 1,
    explanation: "Feature engineering involves creating, selecting, and transforming raw data into features that better represent the underlying problem for machine learning algorithms, often crucial for model performance.",
    category: "machine-learning",
    difficulty: "Junior",
    tags: ["feature-engineering", "data-preprocessing", "feature-selection"]
  },
  {
    id: 225,
    question: "What is the purpose of dimensionality reduction techniques like PCA?",
    options: [
      "To increase the number of features",
      "To reduce computational complexity while preserving important information",
      "To improve model training speed only",
      "To eliminate all correlations between features"
    ],
    correctAnswer: 1,
    explanation: "Dimensionality reduction techniques like PCA (Principal Component Analysis) reduce the number of features while preserving the most important information, helping with visualization, storage, and avoiding the curse of dimensionality.",
    category: "machine-learning",
    difficulty: "Mid",
    tags: ["pca", "dimensionality-reduction", "feature-extraction"]
  },
  {
    id: 226,
    question: "What is the curse of dimensionality?",
    options: [
      "When models become too complex",
      "When high-dimensional spaces become sparse, making learning difficult",
      "When there are too many training samples",
      "When feature correlations are too high"
    ],
    correctAnswer: 1,
    explanation: "The curse of dimensionality refers to phenomena that arise in high-dimensional spaces, where data becomes increasingly sparse and distance metrics become less meaningful, making learning more difficult.",
    category: "machine-learning",
    difficulty: "Senior",
    tags: ["curse-of-dimensionality", "high-dimensional-data", "sparsity"]
  },
  {
    id: 227,
    question: "What is the difference between parametric and non-parametric models?",
    options: [
      "Parametric models are faster than non-parametric models",
      "Parametric models have fixed number of parameters, non-parametric grow with data",
      "Non-parametric models are more accurate",
      "Parametric models require more training data"
    ],
    correctAnswer: 1,
    explanation: "Parametric models (like linear regression) have a fixed number of parameters regardless of training data size. Non-parametric models (like k-NN) can grow in complexity with more data.",
    category: "machine-learning",
    difficulty: "Mid",
    tags: ["parametric", "non-parametric", "model-complexity"]
  },
  {
    id: 228,
    question: "What is the purpose of regularization parameters like lambda in Ridge regression?",
    options: [
      "To increase model complexity",
      "To control the amount of shrinkage applied to coefficients",
      "To determine the learning rate",
      "To set the number of iterations"
    ],
    correctAnswer: 1,
    explanation: "The regularization parameter (lambda) in Ridge regression controls how much penalty is applied to large coefficients, with higher values leading to more shrinkage and simpler models.",
    category: "machine-learning",
    difficulty: "Mid",
    tags: ["ridge-regression", "regularization", "coefficient-shrinkage"]
  },
  {
    id: 229,
    question: "What is the difference between Type I and Type II errors?",
    options: [
      "Type I is false positive, Type II is false negative",
      "Type I is more serious than Type II",
      "Type I occurs in training, Type II in testing",
      "Type I is for classification, Type II for regression"
    ],
    correctAnswer: 0,
    explanation: "Type I error (false positive) occurs when we reject a true null hypothesis. Type II error (false negative) occurs when we fail to reject a false null hypothesis.",
    category: "machine-learning",
    difficulty: "Junior",
    tags: ["type-1-error", "type-2-error", "hypothesis-testing"]
  },
  {
    id: 230,
    question: "What is the purpose of data normalization/standardization?",
    options: [
      "To remove outliers from the dataset",
      "To scale features to similar ranges for better algorithm performance",
      "To increase the amount of training data",
      "To reduce the number of features"
    ],
    correctAnswer: 1,
    explanation: "Normalization/standardization scales features to similar ranges (e.g., 0-1 or mean=0, std=1) to prevent features with larger scales from dominating algorithms that are sensitive to feature magnitudes.",
    category: "machine-learning",
    difficulty: "Junior",
    tags: ["normalization", "standardization", "feature-scaling"]
  },
  {
    id: 231,
    question: "What is gradient descent and how does it work?",
    options: [
      "A method to evaluate model performance",
      "An optimization algorithm that iteratively minimizes loss by following gradients",
      "A technique for feature selection",
      "A method for data preprocessing"
    ],
    correctAnswer: 1,
    explanation: "Gradient descent is an optimization algorithm that iteratively adjusts model parameters in the direction of steepest decrease (negative gradient) of the loss function to find optimal parameter values.",
    category: "machine-learning",
    difficulty: "Junior",
    tags: ["gradient-descent", "optimization", "loss-function"]
  },
  {
    id: 232,
    question: "What is the difference between L1 and L2 regularization?",
    options: [
      "L1 promotes sparsity, L2 promotes small weights",
      "L1 is faster than L2",
      "L1 is for classification, L2 for regression",
      "L2 removes features, L1 does not"
    ],
    correctAnswer: 0,
    explanation: "L1 regularization (Lasso) adds absolute value penalty that can drive coefficients to exactly zero (feature selection), while L2 (Ridge) adds squared penalty that shrinks coefficients toward zero but rarely to exactly zero.",
    category: "machine-learning",
    difficulty: "Mid",
    tags: ["l1-regularization", "l2-regularization", "lasso", "ridge"]
  },
  {
    id: 233,
    question: "What is the ROC curve and what does AUC represent?",
    options: [
      "ROC plots training vs validation error, AUC is the area",
      "ROC plots True Positive Rate vs False Positive Rate, AUC measures classifier performance",
      "ROC shows feature importance, AUC shows model complexity",
      "ROC is for regression, AUC for classification"
    ],
    correctAnswer: 1,
    explanation: "ROC (Receiver Operating Characteristic) curve plots True Positive Rate vs False Positive Rate at various threshold settings. AUC (Area Under Curve) provides a single measure of classifier performance across all thresholds.",
    category: "machine-learning",
    difficulty: "Mid",
    tags: ["roc-curve", "auc", "classification-metrics"]
  },
  {
    id: 234,
    question: "What is overfitting and how can it be prevented?",
    options: [
      "When model is too simple; add more features",
      "When model memorizes training data; use regularization, more data, or simpler models",
      "When training is too fast; slow down learning rate",
      "When features are highly correlated; remove some features"
    ],
    correctAnswer: 1,
    explanation: "Overfitting occurs when a model learns the training data too well, including noise, leading to poor generalization. It can be prevented through regularization, more training data, simpler models, or cross-validation.",
    category: "machine-learning",
    difficulty: "Junior",
    tags: ["overfitting", "regularization", "generalization"]
  },
  {
    id: 235,
    question: "What is ensemble learning and what are its main benefits?",
    options: [
      "Training multiple models simultaneously for speed",
      "Combining predictions from multiple models to improve performance",
      "Learning from multiple datasets at once",
      "Ensembling features rather than models"
    ],
    correctAnswer: 1,
    explanation: "Ensemble learning combines predictions from multiple models (often diverse) to create a stronger predictor. Benefits include improved accuracy, robustness, and reduced overfitting compared to individual models.",
    category: "machine-learning",
    difficulty: "Mid",
    tags: ["ensemble-learning", "model-combination", "performance-improvement"]
  }
];