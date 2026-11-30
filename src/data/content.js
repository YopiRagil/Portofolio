// All portfolio content lives here, separate from layout code.
// Source of truth: the owner's CV. Do not add facts that are not in the CV.
// Phone number and home address are intentionally NOT published (see CLAUDE.md).

export const profile = {
  name: 'Yopi Ragil Permana Putra',
  title: 'Front-End Engineer',
  tagline:
    'I build web and mobile interfaces with React JS, Next JS and React Native, with a focus on a great user experience.',
  summary: [
    'I’m a front-end engineer who cares about one thing above all: building interfaces that people genuinely enjoy using. Since 2020 I’ve shipped web and mobile products with React JS, Next JS and React Native, from a Progressive Web App at Farmacare.id to an app that handles high-volume, real-time trade data.',
    'I’m comfortable across the whole journey. I turn Figma designs into polished code, design UI/UX myself, and have led front-end and Android development for a team. I also understand the back end (Python, Flask, MySQL) and deployment (Docker, AWS), because a great front end starts with knowing where the data comes from.',
    'My background is in physics, where I learned to be curious, analytical and hands-on. I once modified lab equipment because it didn’t fit what my research needed, and I bring the same mindset to every problem I solve. Today I also build with AI tools like Claude Code, using vibe coding and prompt engineering to move faster without losing quality.',
  ],
}

// Email is published with the owner's approval. Phone and home address stay unpublished.
export const links = [
  { label: 'Email', href: 'mailto:yopi.ragil.yrpp@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yopiragil' },
  { label: 'GitHub', href: 'https://github.com/YopiRagil' },
]

export const experience = [
  {
    role: 'Front End Developer',
    company: 'Farmacare.id',
    location: 'Denpasar',
    period: 'Jun 2022 – Present',
    points: [
      'Build a Progressive Web App (PWA) with React JS.',
      'Manage application state with Jotai.',
      'Collaborate with the team on GitLab and manage the project in Jira.',
      'Style the interface with styled-components.',
      'Deliver notifications using WebSocket.',
      'Deploy with Firebase and build the app with Vite.',
      'Turn Figma designs into working code.',
    ],
  },
  {
    role: 'Leader – Front End and Android Developer',
    company: 'PT. Soegee Futures',
    location: 'Jakarta Pusat',
    period: 'Sep 2021 – Jun 2022',
    points: [
      'Built web and Android applications with Next JS and React Native.',
      'Managed state with Redux in Next JS.',
      'Collaborated on GitHub, tracked tasks with GitHub Issues and managed the project in Trello.',
      'Designed UI/UX for web and Android using Whimsical and Figma.',
      'Styled the interface with Tailwind CSS and fixed bugs across the project.',
      'Used WebSocket to consume high-volume trade data.',
    ],
  },
  {
    role: 'Freelance Front End Developer (Remote)',
    company: 'Ella Skincare',
    location: 'Solo',
    period: 'Jul 2021 – Sep 2021',
    points: [
      'Built a web application with Next JS.',
      'Managed state with Redux Persist and Redux Thunk.',
      'Collaborated on GitHub and managed the project in Trello.',
      'Styled the interface with Tailwind CSS and fixed bugs.',
    ],
  },
  {
    role: 'Front End and Android Developer',
    company: 'PT. Sentra Aktiva Indonesia',
    location: 'Grogol, Jakarta Barat',
    period: 'Sep 2020 – Sep 2021',
    points: [
      'Built web and Android applications with React and React Native.',
      'Managed state with Redux in React JS.',
      'Collaborated on GitHub and managed the project in Trello.',
      'Designed UI/UX for web and Android using Whimsical.',
      'Implemented QR code, deep links and push notifications on Android.',
      'Used Material UI and Bootstrap for web design, and fixed bugs.',
    ],
  },
]

export const projects = [
  {
    name: 'Physic: Interactive Physics Learning',
    context: 'Personal project',
    description:
      'An offline-first Progressive Web App for learning physics. Students change variables with sliders and instantly see the result in interactive simulations. It has 11 modules, from gravity and projectile motion to fluids, waves, electrostatics, quantum physics, magnetism and sound, each at three levels (Basic, Intermediate, Advanced). An optional AI study assistant runs entirely in the browser with WebGPU, with no server and no API key.',
    stacks: [
      { label: 'Front end', items: 'Next JS 16, React 19, TypeScript, SVG, GSAP' },
      { label: 'AI', items: 'WebLLM (in-browser model, opt-in)' },
      { label: 'Deployment', items: 'Static export, PWA with service worker, GitHub Pages' },
    ],
    links: [
      { label: 'Live site', href: 'https://fisika.online/' },
      { label: 'GitHub', href: 'https://github.com/YopiRagil/physics-learning' },
    ],
  },
  {
    name: 'Ecommerce',
    context: 'Alterra Academy bootcamp project',
    description:
      'An electronic e-commerce app with registration, login, product search, category filtering and adding products. Built in less than 15 days.',
    stacks: [
      { label: 'Front end', items: 'React JS, Axios, Bootstrap, Redux' },
      { label: 'Back end', items: 'Flask RESTful, SQLAlchemy, MySQL' },
      { label: 'Deployment', items: 'AWS EC2, AWS RDS, Travis CI, Docker, Kubernetes' },
    ],
  },
  {
    name: 'Clone Tokopedia Seller',
    context: 'Alterra Academy bootcamp project',
    description:
      'A clone of the Tokopedia Seller app. Sellers can search received orders, move an order from new to processed and then to shipped or rejected, and sort orders by category, date and more.',
    stacks: [
      { label: 'Front end', items: 'React JS, Axios, Material UI' },
      { label: 'Back end', items: 'Flask RESTful, SQLAlchemy, MySQL' },
    ],
  },
  {
    name: 'Alterra Online Course',
    context: 'Alterra Academy group project',
    description:
      'An online course platform with a leveling flow: users must finish one subject to unlock the next. It has a user side and an admin side. Built in about 14 days, with more of my contribution on the front end.',
    stacks: [
      { label: 'Front end', items: 'Next JS, React Hooks, Material UI' },
      { label: 'Back end', items: 'Flask RESTful, SQLAlchemy, MySQL' },
      { label: 'Deployment', items: 'AWS EC2, AWS RDS, AWS S3, Travis CI, Docker, Vercel' },
    ],
    links: [{ label: 'Live demo', href: 'https://alta-learning.vercel.app/' }],
  },
]

export const skills = [
  {
    group: 'Front end',
    items: [
      'JavaScript',
      'React JS',
      'React Native',
      'Next JS',
      'HTML',
      'CSS',
      'Material UI',
      'MDBootstrap',
      'Redux',
      'WebSocket Client',
      'jQuery',
    ],
  },
  {
    group: 'Back end',
    items: ['Python', 'Flask RESTful', 'Django', 'MySQL', 'MongoDB'],
  },
  {
    group: 'DevOps',
    items: ['Travis CI', 'Docker', 'AWS', 'Vercel', 'Kubernetes'],
  },
  // Not in the CV: items confirmed by the owner in chat (based on real work done with Claude Code).
  {
    group: 'AI',
    items: [
      'Claude Code',
      'Vibe coding',
      'Prompt engineering',
      'AI-assisted development',
      'AI coding guidelines (CLAUDE.md)',
    ],
  },
]

export const education = [
  {
    school: 'Brawijaya University',
    detail: 'Bachelor of Science, Physics',
    period: 'Aug 2014 – Dec 2020',
    highlights: [
      {
        title: 'Research project: Thin film from carbon using a deposition technique',
        text: 'Made a carbon thin film from coconut shell, deposited on SiO2 glass by sputtering, using plasma voltage as the parameter. I also modified the research equipment, because the original could not be used for this research as it was.',
        meta: 'Tools: Radio Frequency Plasma System, substrate heater, optical emission spectroscopy (OES) Aurora 4000, spectral analysis software, Autodesk Inventor, ultrasonic cleaner, scanning electron microscope. Materials: carbon from coconut shell, argon plasma.',
      },
      {
        title: 'Event organizer: Lead of Physic Sports, Arts and Games',
        text: 'A competition in sports, games and arts, with games such as Dota 2 and PES. We also added traditional games to help preserve our culture.',
      },
    ],
  },
  {
    school: 'Alterra Academy',
    detail: 'Full Stack Engineer program',
    period: 'Mar 2020 – Jul 2020',
    highlights: [
      {
        title: 'Built three projects',
        text: 'Ecommerce, Clone Tokopedia Seller and Alterra Online Course. See the Projects section.',
      },
    ],
  },
]
