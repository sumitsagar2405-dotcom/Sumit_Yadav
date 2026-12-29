// Single source of truth for all portfolio copy, links, and structured data.
// Edit this file to update any text, project details, or links.

export const portfolioData = {
  meta: {
    name: 'Sumit Yadav',
    title: 'AI Engineer (AI Orchestrator)',
    tagline: 'I build AI-integrated software and agents.',
    heroImage: '/hero.webp',
    heroImageAlt:
      'Young man seen from behind sitting at a desk with an open laptop in a dark room lit by deep red rim light.',
  },

  ctas: {
    hireMe: {
      id: 'hire',
      label: 'Hire Me',
      audience: 'Recruiters',
      emailSubject: 'Hiring Inquiry — AI Engineer Role | Sumit Yadav',
      description: 'For full-time roles, internships, or engineering teams.',
    },
    startProject: {
      id: 'project',
      label: 'Start a Project',
      audience: 'Clients',
      emailSubject: 'Project Inquiry — AI Software & Agents | Sumit Yadav',
      description: 'For custom AI-integrated software and agent workflows.',
    },
  },

  heroAnimation: {
    tools: ['Claude', 'ChatGPT', 'DeepSeek', 'Antigravity', 'Codex', 'VS Code'],
    stamps: ['VERIFY', 'REFINE', 'APPROVE'],
    outputLabel: 'PUSH',
  },

  about: {
    heading: 'About',
    bio: 'I am a second-year B.Tech Computer Science and Engineering student from Jhansi, India. I build AI-integrated software and agents, and I direct AI tools to design, write code and complete tasks.',
    role: 'Core Lead Tech Member, The Coder Hub (department club)',
    languages: ['Hindi', 'English'],
  },

  multiAgentSystem: {
    heading: 'My Multi-Agent System',
    badge: 'In development',
    subtitle:
      'An orchestration architecture designed to turn browser research into verified, presentation-ready output.',
    rootNode: {
      id: 'me',
      label: 'Me',
      detail: 'Sets the objective, constraints, and final approval.',
    },
    controllerNode: {
      id: 'controller',
      label: 'Controller Agent',
      detail:
        'Designed to route tasks between specialized agents and coordinate revisions from verification feedback.',
    },
    agents: [
      {
        id: 'extractor',
        step: '01',
        name: 'Extractor',
        description: 'Designed to collect data from the browser.',
      },
      {
        id: 'refiner',
        step: '02',
        name: 'Refiner',
        description:
          'Designed to refine the data and check it is true and relevant to the query.',
      },
      {
        id: 'presenter',
        step: '03',
        name: 'Presenter',
        description: 'Designed to turn it into a clear PPT or PDF.',
      },
      {
        id: 'verifier',
        step: '04',
        name: 'Verifier',
        description: 'Designed to decide whether the result is ready to present.',
      },
    ],
    feedbackLabel:
      'Feedback loop: Verifier routes revisions through Controller Agent back to the agents.',
  },

  projects: {
    heading: 'Projects',
    items: [
      {
        id: 'contract-analyzer',
        title: 'Contract Analyzer',
        badge: 'Built',
        featured: true,
        description:
          'Upload a contract PDF before signing and get a summary of the important information in plain language.',
        tech: [
          'HTML',
          'CSS',
          'JavaScript',
          'React',
          'Vite',
          'FastAPI',
          'PyMongo',
          'Google Gemini API',
        ],
        codeLabel: 'Project repository',
        websiteUrl: 'https://ai-summary-weld.vercel.app/',
        codeUrl: 'https://github.com/sumitsagar2405-dotcom/ai_summary',
        note: 'Not a substitute for legal advice.',
      },
      {
        id: 'ai-receptionist',
        title: 'AI Receptionist',
        badge: 'Built',
        featured: false,
        description:
          'An AI receptionist agent for hospitals that books and cancels appointments and checks doctor availability for a specific date and time, sharing one backend across a Vapi voice agent and the hospital booking website.',
        tech: [
          'Vapi Voice Agent',
          'AI Agent',
          'Shared Backend',
          'Hospital Booking Web',
        ],
        codeLabel: 'Project repository',
        websiteUrl: 'https://ai-hospital-receptionist-58p3xq1t9.vercel.app/',
        codeUrl:
          'https://github.com/sumitsagar2405-dotcom/ai_hospital_receptionist',
        note: '',
      },
      {
        id: 'ceremony-look',
        title: 'Ceremony Look',
        badge: 'Idea',
        featured: false,
        description: 'Virtual try-on so people can see clothes on themselves.',
        tech: [],
        codeLabel: '',
        codeUrl: '',
        note: '',
      },
      {
        id: 'gym-buddy',
        title: 'Gym Buddy',
        badge: 'Idea',
        featured: false,
        description:
          'Search exercises to build a specific muscle, or yoga for a specific body part or body problem.',
        tech: [],
        codeLabel: '',
        codeUrl: '',
        note: '',
      },
    ],
  },

  skills: {
    heading: 'Skills',
    groups: [
      {
        category: 'Frontend',
        items: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'],
      },
      {
        category: 'Backend',
        items: ['FastAPI', 'SQLAlchemy', 'PyMongo'],
      },
      {
        category: 'Databases',
        items: ['MongoDB', 'SQL', 'SQLite'],
      },
      {
        category: 'AI',
        items: ['Google Gemini API', 'AI agents'],
      },
      {
        category: 'Coding tools',
        items: ['VS Code', 'Antigravity', 'Codex'],
      },
    ],
  },

  contact: {
    heading: 'Contact',
    email: 'sumitsagar2405@gmail.com',
    phoneDisplay: '+91 9711734541',
    phoneHref: 'tel:+919711734541',
    phoneHint: 'Tap to call',
  },
};
