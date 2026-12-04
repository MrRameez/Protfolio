export const PROFILE = {
  name: 'Rameez Ali',
  title: 'Python Developer | Web Developer | AI & Data Science Enthusiast',
  location: 'Karachi, Pakistan',
  githubUrl: 'https://github.com/MrRameez',
  githubHandle: '@MrRameez',
  email: 'rameez329732@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/rameez-ali-2b5bab2b8/',
  isEmailConfigured: false,
  isLinkedinConfigured: false,
  heroHeadline: 'Building Digital Experiences with Python, Web Technologies & AI.',
  heroDescription:
    "I'm passionate about Python programming, modern web development, data analysis, and artificial intelligence. I enjoy learning new technologies and building practical projects that solve real-world problems.",
  introQuote:
    "Hi, I'm Rameez Ali, an aspiring Python Developer, Web Developer, and AI & Data Science enthusiast. I enjoy building web applications, solving programming problems, exploring data, and learning modern AI technologies. I am passionate about turning ideas into practical digital solutions through continuous learning and hands-on projects.",
  aboutParagraphs: [
    'I am an aspiring developer from Karachi, Pakistan, with a strong interest in Python Development, Web Development, and AI & Data Science.',
    'I enjoy exploring programming concepts, developing web applications, analyzing datasets, and understanding artificial intelligence technologies.',
    'Through practical projects and continuous learning, I am developing my technical skills and working toward becoming a skilled software and AI professional.',
  ],
  contactHeading: "Let's Build Something Together",
  contactDescription:
    "I'm open to internship opportunities, collaborations, and learning experiences in Python Development, Web Development, and AI & Data Science.",
  footerSignature: 'Designed & Built by Rameez Ali',
  copyright: '© 2026 Rameez Ali. All Rights Reserved.',
};

export const CAREER_INTERESTS = [
  {
    id: 'python',
    title: 'Python Development',
    summary:
      'Writing structured, readable Python code using core data structures, functions, and Object-Oriented Programming to power utilities, Streamlit apps, and analytical workflows.',
    focus: 'Core Python · OOP · Streamlit',
  },
  {
    id: 'web',
    title: 'Web Development',
    summary:
      'Building responsive, accessible user interfaces and modern frontend applications with semantic HTML5, CSS3, JavaScript, React.js, Tailwind CSS, and Firebase.',
    focus: 'React.js · Tailwind CSS · Firebase',
  },
  {
    id: 'ai-data',
    title: 'AI & Data Science',
    summary:
      'Cleaning datasets, conducting exploratory data analysis, creating informative visualizations, and exploring object detection and computer vision models.',
    focus: 'Pandas · NumPy · YOLO & Computer Vision',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'python-dev',
    category: 'Python Development',
    filterGroup: 'python',
    featured: true,
    summary: 'Core language mastery and object-oriented software design.',
    items: [
      'Python Fundamentals',
      'Functions',
      'Loops',
      'Conditional Statements',
      'Lists, Tuples, Sets, and Dictionaries',
      'Object-Oriented Programming',
    ],
  },
  {
    id: 'languages',
    category: 'Programming Languages',
    filterGroup: 'python',
    featured: true,
    summary: 'Primary languages for scripting, data workflows, and web apps.',
    items: ['Python', 'JavaScript'],
  },
  {
    id: 'frontend',
    category: 'Frontend Development',
    filterGroup: 'web',
    summary: 'Modern UI engineering, component systems, and responsive styling.',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Ant Design'],
  },
  {
    id: 'database-backend',
    category: 'Database & Backend Technologies',
    filterGroup: 'web',
    summary: 'Structured relational data, NoSQL stores, and cloud app services.',
    items: ['MongoDB', 'MySQL', 'Firebase'],
  },
  {
    id: 'data-science',
    category: 'Data Science',
    filterGroup: 'ai-data',
    summary: 'Data preparation, statistical exploration, and visual storytelling.',
    items: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Data Visualization',
    ],
  },
  {
    id: 'ai-ml',
    category: 'AI & Machine Learning',
    filterGroup: 'ai-data',
    summary: 'Foundational ML workflows and practical computer vision exploration.',
    items: [
      'Artificial Intelligence Fundamentals',
      'Machine Learning Fundamentals',
      'YOLO Object Detection',
      'Roboflow',
      'Computer Vision Fundamentals',
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    filterGroup: 'tools',
    summary: 'Version control, notebooks, IDEs, and rapid Python app prototyping.',
    items: ['Git', 'GitHub', 'VS Code', 'Google Colab', 'Jupyter Notebook', 'Streamlit'],
  },
];

export const PROJECTS = [
  {
    id: 'bank-management',
    title: 'Bank Management System',
    category: 'python-ai',
    domainLabel: 'Python & OOP Application',
    technologies: ['Python', 'Streamlit', 'OOP'],
    description:
      'A basic bank management application demonstrating Python programming and Object-Oriented Programming concepts using a BankAccount class.',
    highlights: [
      'Encapsulates account state and transactions inside a structured BankAccount class.',
      'Provides interactive deposit, withdrawal, and balance inspection workflows via Streamlit.',
      'Validates account operations and maintains clean Python OOP separation of concerns.',
    ],
    liveUrl: 'https://pythonatm-wpdc3s9jjccetomigwn2vg.streamlit.app/',
    githubUrl: null,
    relatedRepoLabel: 'Python Learning Repository',
    relatedRepoUrl: 'https://github.com/MrRameez/Python-bignner-to-advance',
  },
  {
    id: 'loan-approval-eda',
    title: 'Loan Approval Data Analysis',
    category: 'python-ai',
    domainLabel: 'Data Science & EDA',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Google Colab'],
    description:
      'An exploratory data analysis project involving loan approval data, data cleaning, data manipulation, and visualization.',
    highlights: [
      'Cleaned missing values, formatted categorical columns, and inspected numerical distributions.',
      'Analyzed applicant income, credit history, and loan approval correlations with Pandas and NumPy.',
      'Built comparative charts in Matplotlib and Seaborn inside Google Colab.',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/MrRameez/Ai-and-data-sicence-Assignment',
    relatedRepoLabel: 'AI & Data Science Repository',
    relatedRepoUrl: 'https://github.com/MrRameez/Ai-and-data-sicence-Assignment',
  },
  {
    id: 'manhole-detection',
    title: 'Open Manhole & Drain Hazard Detection',
    category: 'python-ai',
    domainLabel: 'Computer Vision Concept',
    technologies: ['YOLO', 'Roboflow', 'Computer Vision'],
    description:
      'A computer vision project concept focused on detecting open manholes and drain hazards using object detection techniques and annotated datasets.',
    highlights: [
      'Designed around urban safety scenarios to flag open manholes and uncovered drainage hazards.',
      'Explores dataset annotation, bounding-box labeling, and augmentation workflows in Roboflow.',
      'Structured for YOLO-based object detection experimentation and model evaluation.',
    ],
    liveUrl: null,
    githubUrl: null,
    relatedRepoLabel: 'AI & Data Science Repository',
    relatedRepoUrl: 'https://github.com/MrRameez/Ai-and-data-sicence-Assignment',
  },
  {
    id: 'auction-website',
    title: 'Auction Website',
    category: 'web',
    domainLabel: 'React & Firebase Application',
    technologies: ['React.js', 'Firebase', 'Ant Design', 'Tailwind CSS', 'React Query', 'Day.js'],
    description:
      'An auction website project built using React.js and modern frontend technologies, with Firebase integration.',
    highlights: [
      'Combines Ant Design interface components with Tailwind CSS responsive layouts.',
      'Uses React Query for asynchronous state management and Day.js for auction time formatting.',
      'Integrates Firebase services for data persistence and interactive auction workflows.',
    ],
    liveUrl: 'https://auction-bikes.vercel.app/',
    githubUrl: null,
  },
  {
    id: 'weather-application',
    title: 'Weather Application',
    category: 'web',
    domainLabel: 'React & Weather API App',
    technologies: ['React.js', 'JavaScript', 'CSS', 'Weather API'],
    description:
      'A React.js weather application developed to display real-time weather information using API integration and component-based UI.',
    highlights: [
      'Fetches live weather metrics asynchronously from an external Weather API.',
      'Renders dynamic temperature, conditions, and forecast details cleanly for searched cities.',
      'Built with React.js components, state management, and responsive CSS styling.',
    ],
    liveUrl: 'https://weather-app-by-react-4y6z.vercel.app/',
    githubUrl: null,
  },
  {
    id: 'trello-clone',
    title: 'Trello Clone',
    category: 'web',
    domainLabel: 'Interactive Task Board',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description:
      'A Trello-inspired task management application developed to practice frontend development and user interface design.',
    highlights: [
      'Supports creating task lists and organizing cards across clean workflow columns.',
      'Focuses on DOM manipulation, event handling, and clear visual board hierarchy.',
      'Designed to strengthen core JavaScript and responsive layout fundamentals.',
    ],
    liveUrl: 'https://trello-practices-clone.netlify.app/',
    githubUrl: null,
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'intermediate',
    qualification: 'Intermediate',
    institution: 'Degree Boys College',
    year: '2025',
    focus: 'Higher secondary studies alongside self-directed programming and web development projects.',
  },
  {
    id: 'matriculation',
    qualification: 'Matriculation – Computer Science',
    institution: 'Gulistan School',
    year: '2023',
    focus: 'Foundational coursework in Computer Science, algorithmic thinking, and core mathematics.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'smit-web-dev',
    title: 'SMIT – Web Development Course',
    provider: 'Saylani Mass IT Training (SMIT)',
    status: 'Completed',
    summary:
      'Hands-on training covering HTML5, CSS3, modern JavaScript, responsive frontend workflows, and React.js application development.',
  },
];

export const GITHUB_REPOSITORIES = [
  {
    id: 'profile',
    title: 'GitHub Profile',
    handle: 'github.com/MrRameez',
    description:
      'Main developer profile hosting source code, learning milestones, assignments, and ongoing experiments across Python, Web, and AI.',
    url: 'https://github.com/MrRameez',
    focusAreas: ['Python', 'JavaScript', 'React.js', 'Data Science'],
  },
  {
    id: 'ai-ds-repo',
    title: 'AI & Data Science Repository',
    handle: 'MrRameez/Ai-and-data-sicence-Assignment',
    description:
      'Collection of AI and Data Science notebooks and assignments exploring NumPy, Pandas, data cleaning, visualization, and machine learning fundamentals.',
    url: 'https://github.com/MrRameez/Ai-and-data-sicence-Assignment',
    focusAreas: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'EDA'],
  },
  {
    id: 'python-repo',
    title: 'Python Learning Repository',
    handle: 'MrRameez/Python-bignner-to-advance',
    description:
      'Structured Python practice repository progressing from core syntax, functions, and data structures to Object-Oriented Programming concepts.',
    url: 'https://github.com/MrRameez/Python-bignner-to-advance',
    focusAreas: ['Python Fundamentals', 'Data Structures', 'Functions', 'OOP'],
  },
];

export const HERO_CODE_TABS = [
  {
    id: 'bank-oop',
    filename: 'bank_account.py',
    label: 'Python OOP',
    language: 'Python',
    lines: [
      {
        tokens: [
          {text: 'class ', tone: 'keyword'},
          {text: 'BankAccount', tone: 'type'},
          {text: ':', tone: 'plain'},
        ],
      },
      {
        tokens: [
          {text: '    ', tone: 'plain'},
          {text: 'def ', tone: 'keyword'},
          {text: '__init__', tone: 'fn'},
          {text: '(self, owner: ', tone: 'plain'},
          {text: 'str', tone: 'type'},
          {text: ', balance: ', tone: 'plain'},
          {text: 'float ', tone: 'type'},
          {text: '= ', tone: 'plain'},
          {text: '0.0', tone: 'number'},
          {text: '):', tone: 'plain'},
        ],
      },
      {
        tokens: [{text: '        self.owner = owner', tone: 'plain'}],
      },
      {
        tokens: [{text: '        self._balance = balance', tone: 'plain'}],
      },
      {tokens: [{text: '', tone: 'plain'}]},
      {
        tokens: [
          {text: '    ', tone: 'plain'},
          {text: 'def ', tone: 'keyword'},
          {text: 'deposit', tone: 'fn'},
          {text: '(self, amount: ', tone: 'plain'},
          {text: 'float', tone: 'type'},
          {text: ') -> ', tone: 'plain'},
          {text: 'float', tone: 'type'},
          {text: ':', tone: 'plain'},
        ],
      },
      {
        tokens: [
          {text: '        ', tone: 'plain'},
          {text: 'if ', tone: 'keyword'},
          {text: 'amount <= ', tone: 'plain'},
          {text: '0', tone: 'number'},
          {text: ':', tone: 'plain'},
        ],
      },
      {
        tokens: [
          {text: '            ', tone: 'plain'},
          {text: 'raise ', tone: 'keyword'},
          {text: 'ValueError', tone: 'type'},
          {text: '(', tone: 'plain'},
          {text: '"Amount must be positive"', tone: 'string'},
          {text: ')', tone: 'plain'},
        ],
      },
      {
        tokens: [{text: '        self._balance += amount', tone: 'plain'}],
      },
      {
        tokens: [
          {text: '        ', tone: 'plain'},
          {text: 'return ', tone: 'keyword'},
          {text: 'self._balance', tone: 'plain'},
        ],
      },
    ],
  },
  {
    id: 'loan-eda',
    filename: 'loan_analysis.py',
    label: 'Data Science',
    language: 'Python',
    lines: [
      {
        tokens: [
          {text: 'import ', tone: 'keyword'},
          {text: 'pandas ', tone: 'plain'},
          {text: 'as ', tone: 'keyword'},
          {text: 'pd', tone: 'plain'},
        ],
      },
      {
        tokens: [
          {text: 'import ', tone: 'keyword'},
          {text: 'seaborn ', tone: 'plain'},
          {text: 'as ', tone: 'keyword'},
          {text: 'sns', tone: 'plain'},
        ],
      },
      {tokens: [{text: '', tone: 'plain'}]},
      {
        tokens: [
          {text: 'df = pd.', tone: 'plain'},
          {text: 'read_csv', tone: 'fn'},
          {text: '(', tone: 'plain'},
          {text: '"loan_data.csv"', tone: 'string'},
          {text: ')', tone: 'plain'},
        ],
      },
      {
        tokens: [
          {text: 'df = df.', tone: 'plain'},
          {text: 'dropna', tone: 'fn'},
          {text: '(subset=[', tone: 'plain'},
          {text: '"Credit_History"', tone: 'string'},
          {text: ', ', tone: 'plain'},
          {text: '"LoanAmount"', tone: 'string'},
          {text: '])', tone: 'plain'},
        ],
      },
      {tokens: [{text: '', tone: 'plain'}]},
      {
        tokens: [
          {text: 'summary = df.', tone: 'plain'},
          {text: 'groupby', tone: 'fn'},
          {text: '(', tone: 'plain'},
          {text: '"Loan_Status"', tone: 'string'},
          {text: ')[', tone: 'plain'},
          {text: '"ApplicantIncome"', tone: 'string'},
          {text: '].', tone: 'plain'},
          {text: 'median', tone: 'fn'},
          {text: '()', tone: 'plain'},
        ],
      },
      {
        tokens: [
          {text: 'sns.', tone: 'plain'},
          {text: 'countplot', tone: 'fn'},
          {text: '(data=df, x=', tone: 'plain'},
          {text: '"Credit_History"', tone: 'string'},
          {text: ', hue=', tone: 'plain'},
          {text: '"Loan_Status"', tone: 'string'},
          {text: ')', tone: 'plain'},
        ],
      },
    ],
  },
  {
    id: 'react-ui',
    filename: 'AuctionCard.jsx',
    label: 'React UI',
    language: 'JavaScript',
    lines: [
      {
        tokens: [
          {text: 'export function ', tone: 'keyword'},
          {text: 'AuctionCard', tone: 'fn'},
          {text: '({ item, onBid }) {', tone: 'plain'},
        ],
      },
      {
        tokens: [
          {text: '  ', tone: 'plain'},
          {text: 'const ', tone: 'keyword'},
          {text: 'endsIn = dayjs(item.endTime).', tone: 'plain'},
          {text: 'fromNow', tone: 'fn'},
          {text: '();', tone: 'plain'},
        ],
      },
      {tokens: [{text: '', tone: 'plain'}]},
      {
        tokens: [
          {text: '  ', tone: 'plain'},
          {text: 'return ', tone: 'keyword'},
          {text: '(', tone: 'plain'},
        ],
      },
      {
        tokens: [
          {text: '    <article className=', tone: 'plain'},
          {text: '"rounded-xl border border-slate-800 p-5"', tone: 'string'},
          {text: '>', tone: 'plain'},
        ],
      },
      {
        tokens: [{text: '      <h3>{item.title}</h3>', tone: 'plain'}],
      },
      {
        tokens: [{text: '      <p>Closes {endsIn}</p>', tone: 'plain'}],
      },
      {
        tokens: [
          {text: '      <button onClick={() => ', tone: 'plain'},
          {text: 'onBid', tone: 'fn'},
          {text: '(item.id)}>Place Bid</button>', tone: 'plain'},
        ],
      },
      {
        tokens: [{text: '    </article>', tone: 'plain'}],
      },
      {
        tokens: [{text: '  );', tone: 'plain'}],
      },
      {
        tokens: [{text: '}', tone: 'plain'}],
      },
    ],
  },
];
