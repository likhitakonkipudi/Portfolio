export const profile = {
  name: 'Konkipudi Lakshmi Likhita',
  shortName: 'Likhita',
  headline: 'Software Engineering & Applied AI',
  location: 'Visakhapatnam, India',
  status: 'Open to entry-level opportunities',
  links: {
    github: 'https://github.com/likhitakonkipudi',
    linkedin: 'https://www.linkedin.com/in/konkipudi-lakshmi-likhita-a160ab2a5',
    leetcode: 'https://leetcode.com/u/vnhEd4l9C6/',
    hackerrank: 'https://www.hackerrank.com/profile/likhitakonkipudi',
    email: 'likhitakonkipudi01@gmail.com',
    resume: '/resume.pdf',
  },
}

export const focusAreas = [
  { title: 'Software engineering', text: 'Designing, developing and testing dependable software with clean APIs and structured code.', icon: 'code' },
  { title: 'Applied AI', text: 'Connecting language models, retrieval systems and relevant data to useful workflows.', icon: 'spark' },
  { title: 'Data & machine learning', text: 'Exploring data, training models and evaluating results with meaningful metrics.', icon: 'chart' },
  { title: 'Web development', text: 'Creating responsive web experiences and connecting frontend interfaces to backend services.', icon: 'window' },
]

export const skills = [
  { title: 'Programming & CS', icon: 'code', items: ['Python', 'JavaScript', 'SQL', 'C', 'Object-oriented programming', 'Data structures & algorithms'] },
  { title: 'Full-stack development', icon: 'window', items: ['React.js', 'HTML', 'CSS', 'Node.js', 'Express.js', 'FastAPI', 'Flask', 'REST APIs'] },
  { title: 'Databases', icon: 'database', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { title: 'AI, ML & data', icon: 'spark', items: ['LLM integration', 'RAG', 'Prompt engineering', 'Gemini API', 'FAISS', 'BM25', 'Semantic search', 'pandas', 'scikit-learn', 'Model evaluation', 'Excel', 'Power BI'] },
  { title: 'Testing', icon: 'chart', items: ['Functional testing', 'API testing', 'Regression testing', 'Debugging'] },
  { title: 'Tools & deployment', icon: 'cloud', items: ['Git', 'GitHub', 'Postman', 'GitHub Actions', 'Continuous integration', 'Render', 'Vercel', 'Neon'] },
]

export const experience = [
  {
    role: 'Web Development Intern',
    company: 'CODEC Technologies Pvt. Ltd.',
    dates: 'May 2025 – Jun 2025',
    type: 'Remote',
    summary: 'Developed REST APIs with Python and Flask, using MongoDB for structured data storage and retrieval. Resolved functional issues by testing API behavior and debugging backend components.',
    tools: ['Python', 'Flask', 'MongoDB'],
  },
  {
    role: 'Robotic Process Automation Intern',
    company: 'EDUMOON',
    dates: 'May 2024 – Jun 2024',
    type: 'Remote',
    summary: 'Automated repetitive tasks using three RPA platforms: UiPath, Automation Anywhere and Blue Prism. Identified and corrected errors through workflow testing.',
    tools: ['UiPath', 'Automation Anywhere', 'Blue Prism'],
  },
]

export const education = {
  degree: 'B.Tech · Computer Science & Engineering (AI & ML)',
  institution: 'Anil Neerukonda Institute of Technology and Sciences (ANITS)',
  dates: '2022 – 2026',
  grade: '8.3 / 10',
}

export const certifications = [
  { name: 'AI-first Software Engineering', issuer: 'Infosys Springboard', kind: 'Course completion · June 2025', mark: 'IS', tone: 'blue' },
  { name: 'AWS Cloud Practitioner Preparation', issuer: 'Udemy', kind: 'Course completion · 39 hours · July 2026', mark: 'U', tone: 'lavender', credential: 'https://ude.my/UC-024a1ca1-46d7-4c73-a25b-b9d052ae78ab' },
  { name: 'Artificial Intelligence Fundamentals', issuer: 'IBM', kind: 'AI fundamentals', mark: 'IBM', tone: 'blue', credential: 'https://drive.google.com/file/d/1XRlM_RXTLtpoSGsMSqbvQiQRsHJr7tzT/view?usp=drive_link' },
  { name: 'Claude 101', issuer: 'Anthropic', kind: 'Generative AI', mark: 'A', tone: 'peach', credential: 'https://drive.google.com/file/d/12sJR2W-JFD8UaHimB-r4Pci8InP702VX/view?usp=drive_link' },
  { name: 'Cloud Practitioner Essentials', issuer: 'AWS', kind: 'Cloud training', mark: 'aws', tone: 'yellow' },
  { name: 'Prompt Engineering', issuer: 'Simplilearn', kind: 'Prompt engineering', mark: 'S', tone: 'blue' },
  { name: 'Job Simulation', issuer: 'Accenture', kind: 'Virtual experience', mark: 'ac', tone: 'lavender' },
]

// Featured projects. Each can optionally include image/imageAlt and source.
export const projects = [
  {
    id: 'prepora',
    title: 'Prepora',
    subtitle: 'AI-powered banking exam study studio',
    category: 'Full-stack development · Applied AI',
    description: 'A personalized preparation workspace that brings overlapping banking exam syllabuses, study plans, practice tests and an AI tutor together in one platform.',
    url: 'https://prepora-vbzg.onrender.com',
    tone: 'lavender',
    stat: '13',
    statLabel: 'Banking exam groups',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Gemini API', 'Render'],
    flow: [
      { title: 'Select exam goals', note: 'Shared syllabus targets', icon: 'cap' },
      { title: 'Plan and learn', note: 'Study planner + AI tutor', icon: 'spark' },
      { title: 'Practice and review', note: 'Assessments + performance analytics', icon: 'chart' },
    ],
    problem: 'Preparing for several exams often means repeating common topics and maintaining separate study plans. Learners need a single place to connect preparation, practice and revision.',
    solution: 'Prepora maps exam syllabuses to shared learning targets, allowing progress to count across selected exams. A syllabus-aware Gemini tutor supports explanations, worked examples and practice.',
    architecture: 'React/Vite interface → FastAPI endpoints → PostgreSQL (Neon) for account-scoped learning data. Gemini powers the optional AI tutor. The local knowledge-library mode supports PDF/TXT ingestion and PostgreSQL full-text retrieval for source-grounded answers.',
    contributions: [
      'Built a catalog of 13 exam groups, with up to five exams in a unified plan.',
      'Implemented timed assessments, progress analytics, revision workflows and an AI tutor.',
      'Added email verification, secure password recovery, account-scoped progress and database-backed AI usage limits.',
      'Used automated regression checks and deployed the application through Render with Neon PostgreSQL.',
    ],
    access: 'The live study studio requires a Prepora account. The free hosting service may take a moment to start.',
  },
  {
    id: 'anits-connect',
    title: 'ANITS Connect',
    subtitle: 'AI-powered alumni–student placement mentorship',
    category: 'Full-stack development · Retrieval-augmented AI',
    description: 'A campus mentorship platform that connects students with alumni and makes placement insights easier to discover through an AI assistant grounded in placement records.',
    url: 'https://anits-connect.vercel.app/login',
    tone: 'blue',
    stat: '567+',
    statLabel: 'Placement records for retrieval',
    tags: ['React', 'Node.js', 'MongoDB', 'FAISS', 'BM25', 'Gemini API'],
    flow: [
      { title: 'Placement records', note: 'Student asks a question', icon: 'database' },
      { title: 'Hybrid retrieval', note: 'FAISS semantic search + BM25', icon: 'code' },
      { title: 'Context-aware guidance', note: 'Gemini response + mentorship', icon: 'spark' },
    ],
    problem: 'Students benefit from placement guidance, but relevant alumni experience and past placement records can be scattered or difficult to search.',
    solution: 'ANITS Connect combines alumni mentorship workflows with retrieval-augmented generation. A hybrid search pipeline retrieves relevant records before Gemini generates a contextual response.',
    architecture: 'React frontend → Node.js/Express REST APIs → MongoDB. Socket.io supports real-time communication. For the AI assistant, FAISS vector search and BM25 keyword search retrieve relevant context for Gemini.',
    contributions: [
      'Implemented hybrid RAG over 567+ placement records using vector embeddings and keyword retrieval.',
      'Developed REST APIs for student and alumni workflows, mentor matching and mock interview scheduling.',
      'Integrated real-time chat and role-based access control.',
      'Deployed a web interface with a registered-user sign-in flow.',
    ],
    access: 'The live platform uses its registered-user sign-in flow.',
  },
  {
    id: 'ecoessence',
    title: 'EcoEssence',
    subtitle: 'Sustainable lifestyle and organic product discovery',
    category: 'Frontend development · Responsive web design',
    description: 'A consumer-facing web experience designed to help eco-conscious visitors explore organic meals, natural ingredients and environmentally conscious lifestyle choices through a structured, shopping-inspired interface.',
    url: 'https://ecoessence.netlify.app/',
    documentation: 'https://github.com/likhitakonkipudi/Eco-Essence-',
    tone: 'sage',
    flowLabel: 'Visitor journey',
    tags: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Netlify'],
    flow: [
      { title: 'Discover the lifestyle', note: 'Explore organic living and featured products', icon: 'spark' },
      { title: 'Browse the catalog', note: 'Meal listings, menus and product information', icon: 'window' },
      { title: 'Explore the shopping interface', note: 'Cart, account and contact interface layouts', icon: 'code' },
    ],
    problem: 'Eco-conscious shoppers need an approachable place to explore sustainable alternatives and understand the products available to them. Scattered product information and inconsistent navigation can make discovery difficult.',
    solution: 'EcoEssence brings product discovery and organic lifestyle content into an organized frontend experience. Featured menus, product cards, editorial content and clear navigation make browsing easier across devices.',
    architecture: 'The frontend stack includes React.js, JavaScript, HTML and CSS, deployed on Netlify. The application presents product and shopping interfaces using structured page sections and reusable UI patterns. The live demo is presented as a frontend project, not as a verified transactional commerce system.',
    contributions: [
      'Adapted a themed organic-lifestyle interface into a sustainable product-discovery experience.',
      'Organized product cards, meal menus, lifestyle articles and information sections into a browsable interface.',
      'Worked on responsive layouts, navigation and reusable frontend components.',
      'Deployed the web experience on Netlify for public viewing.',
    ],
    access: 'The live site credits Energetic Themes for its original template. The portfolio describes frontend implementation and adaptation; checkout, account and delivery interfaces are not presented as verified functional services.',
  },
]
