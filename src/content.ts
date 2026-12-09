import projects1 from './assets/projects1.webp';
import projects2 from './assets/projects2.webp';
import projects3 from './assets/projects3.webp';
import projects4 from './assets/projects4.webp';
import projects5 from './assets/projects5.webp';

export const person = {
  name: 'Mohammad',
  fullName: 'Mohammad Abbasi',
  handle: '@moe1362',
  role: 'Front-End & Full-Stack Software Engineer',
  location: 'San Jose, CA · U.S. Citizen',
  email: 'moe.abbasi136262@gmail.com',
  phone: '(408) 429-4147',
  resume: '/Mohammad AbbasiResume.pdf',
};

export const nav = [
  {label: 'Work', href: '#work'},
  {label: 'Experience', href: '#experience'},
  {label: 'Contact', href: '#contact'},
];

export const bio = [
  'I build interfaces people want to touch.',
  'Front-end & full-stack engineer with 8+ years shipping responsive, component-driven React, JavaScript and Node.js apps for healthcare, life sciences and small-business clients.',
  'These days I also diagnose enterprise AI and cloud servers at Quanta, which keeps my debugging honest. Open to front-end and full-stack roles:',
];

/** The stack strip under the hero, each set in its own wordmark face. */
export const stack = [
  {name: 'React', font: 'font-display font-black lowercase tracking-[-0.04em]'},
  {name: 'TypeScript', font: 'font-serif italic'},
  {name: 'NODE.JS', font: 'font-wide tracking-[0.08em]'},
  {name: 'PostgreSQL', font: 'font-serif'},
  {name: 'AWS/LAMBDA', font: 'font-mono tracking-[0.04em]'},
  {name: 'GraphQL', font: 'font-display font-medium italic'},
];

export const social = [
  {label: 'GitHub', href: 'https://github.com/Moe1362'},
  {label: 'LinkedIn', href: 'https://www.linkedin.com/in/moeabbasi1983/'},
  {label: 'X / Twitter', href: 'https://x.com/mohammad_a55922'},
];

/**
 * Every expression is registered to the same 2:3 bust framing, padded to a
 * square, so they swap in place. A file that fails to load falls back to the base face
 * (a missing grab face falls back to g_grimace).
 */
export const faces = {
  base: {src: '/faces/base.webp', mood: 'chill'},
  l_left: {src: '/faces/l_left.webp', mood: 'watching you'},
  l_right: {src: '/faces/l_right.webp', mood: 'watching you'},
  x_cross: {src: '/faces/x_cross.webp', mood: 'suspicious'},
  x_tongue: {src: '/faces/x_tongue.webp', mood: 'goofy'},
  x_shock: {src: '/faces/x_shock.webp', mood: 'startled'},
  x_laugh: {src: '/faces/x_laugh.webp', mood: 'cackling'},
  x_skeptic: {src: '/faces/x_skeptic.webp', mood: 'unconvinced'},
  x_whistle: {src: '/faces/x_whistle.webp', mood: 'innocent'},
  x_smug: {src: '/faces/x_smug.webp', mood: 'smug'},
  x_dizzy: {src: '/faces/x_dizzy.webp', mood: 'seeing stars'},
  g_grimace: {src: '/faces/g_grimace.webp', mood: 'being squeezed'},
  g_ouch: {src: '/faces/g_ouch.webp', mood: 'OW'},
  g_squish: {src: '/faces/g_squish.webp', mood: 'pinched'},
} as const;

export type FaceKey = keyof typeof faces;

/** Faces dealt at random when a stretch is let go. */
export const releaseFaces: FaceKey[] = ['x_tongue', 'x_laugh', 'x_skeptic', 'x_whistle', 'x_smug', 'x_cross'];

/**
 * Landmarks in image UV (0–1, v from the top) measured on the prepared faces
 * (2:3 busts padded to square, so the jacket spans u 0.167–0.833 and meets
 * the frame edge from v 0.845 down). The disc is drawn in the same space and
 * sized so its arc clips the shoulders before they reach those edges.
 * Re-measure these whenever the portrait in public/faces is replaced.
 */
export const rig = {
  disc: {x: 0.5, y: 0.58, r: 0.41},
  nose: {x: 0.505, y: 0.505, r: 0.04},
  cheeks: [
    {x: 0.385, y: 0.53},
    {x: 0.625, y: 0.53},
  ],
  face: {x: 0.5, y: 0.51, rx: 0.175, ry: 0.23},
  hairLine: 0.26,
  /** |u − 0.5| beyond which a grab above the jaw is the ears / side hair. */
  sides: 0.19,
};

export const about = [
  'I am a front-end and full-stack engineer with 8+ years of experience building responsive, component-driven web applications in React, JavaScript and Node.js for healthcare, life sciences and small-business clients. I ship reusable UI libraries and design systems backed by RESTful APIs, PostgreSQL and AWS, and I have cut page load times by up to 30%.',
  'Today I diagnose about 10 enterprise AI and cloud servers a day for Microsoft and NVIDIA programs at Quanta, which adds hands-on root-cause analysis, testing and documentation discipline to how I build software.',
];

export const projects = [
  {name: 'Coeus', description: 'Take a quiz and discover your wild side!', image: projects1, link: 'https://github.com/nbruggeman92/get-wetto'},
  {
    name: 'SoccerSphere HQ',
    description: 'Club and league information for the five main European football leagues.',
    image: projects2,
    link: 'https://github.com/Moe1362/soccer-info',
  },
  {name: 'Groove', description: 'A user-friendly tool that streamlines building playlists.', image: projects3, link: 'https://github.com/GaviDev8/music-idea'},
  {name: 'Game Hub', description: 'Browse games across every console category.', image: projects4, link: 'https://github.com/Moe1362/game-clone'},
  {name: 'Movie-Guide', description: 'Movie search powered by the OMDB API.', image: projects5, link: 'https://github.com/Moe1362/movie-guide'},
];

export const experiences = [
  {
    years: 'Mar 2026 — Present',
    title: 'Technical Diagnostics Specialist',
    company: 'Quanta Manufacturing',
    location: 'Fremont, CA',
    points: [
      'Diagnose and repair about 10 enterprise AI and cloud servers per day for Microsoft and NVIDIA data center programs in a high-volume production environment.',
      'Isolate faults across CPU, memory, GPU, storage, power and networking components, and perform root-cause analysis that feeds back to engineering to improve product reliability.',
      'Run system testing, validation and quality checks to confirm each unit meets customer standards before release.',
      'Maintain detailed technical documentation of diagnostics, repairs and test results for engineering and QA teams, and recommend process improvements that reduce defect rates.',
    ],
  },
  {
    years: 'Jan 2025 — Feb 2026',
    title: 'Freelance Full-Stack Web Developer',
    company: 'Self-employed',
    location: 'Remote',
    points: [
      'Built and deployed full-stack web applications for small-business and organizational clients, with responsive front ends in React, Vite and Tailwind CSS.',
      'Developed the RESTful APIs and database layers behind each site, connecting UI components to live data and business logic.',
      'Hosted client applications on AWS, running servers on EC2 and serverless functions on Lambda.',
      'Designed a reusable component library and design system, so new pages were assembled from shared modules instead of rebuilt.',
      'Cut page load time by up to 30% through code splitting, lazy loading and asset optimization.',
      'Gathered requirements directly from clients and turned them into technical specifications and delivery plans.',
    ],
  },
  {
    years: 'Apr 2021 — Dec 2024',
    title: 'Front-End Developer',
    company: 'Cancer Care Institute',
    location: 'San Jose, CA',
    points: [
      'Designed and built scalable, reusable React components for patient- and staff-facing applications.',
      'Improved application load times by 20% through performance profiling and optimization.',
      'Implemented responsive, mobile-first interfaces with Bootstrap that worked consistently across devices and browsers.',
      'Diagnosed and resolved production front-end issues with Chrome DevTools, keeping deployed sites stable.',
      'Worked with designers, back-end developers and clinical stakeholders to deliver UI features on schedule.',
    ],
  },
  {
    years: 'Jun 2018 — Mar 2021',
    title: 'Front-End Developer',
    company: 'BaseHealth',
    location: 'Sunnyvale, CA',
    points: [
      'Developed responsive web applications in React and Tailwind CSS, integrated with RESTful back-end services.',
      'Reduced CSS maintenance time by 30% by moving to a library of reusable, component-driven UI modules.',
      'Improved application performance by 25% through code optimization.',
      'Implemented React Hooks and the Context API for predictable, maintainable state management.',
    ],
  },
  {
    years: 'May 2017 — May 2018',
    title: 'Full-Stack Developer',
    company: 'Clear Lab Inc.',
    location: 'Menlo Park, CA',
    points: [
      'Built data-driven web applications with HTML, CSS, JavaScript and Python, and enhanced back-end data processing workflows supporting lab operations.',
      'Developed Java-based RESTful services and integrated them with the JavaScript front end.',
      'Deployed applications to AWS through automated CI/CD pipelines that ran builds and checks on each merge.',
      'Delivered features on schedule in an Agile team, using Git for version control and code review.',
    ],
  },
];

export const skills = [
  {category: 'Front-End', items: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS', 'Bootstrap', 'jQuery', 'Responsive & mobile-first design', 'Cross-browser compatibility']},
  {category: 'Frameworks & Architecture', items: ['React (Hooks, Context API)', 'Vite', 'Component-driven development', 'Reusable UI libraries', 'Design systems']},
  {category: 'Back-End & APIs', items: ['Node.js', 'Express', 'Java', 'Python', 'RESTful services', 'GraphQL', 'MERN stack']},
  {category: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Sequelize', 'Mongoose']},
  {category: 'Cloud & DevOps', items: ['AWS (EC2, Lambda)', 'CI/CD pipelines']},
  {category: 'Performance & Quality', items: ['Code splitting', 'Lazy loading', 'Asset optimization', 'Chrome DevTools profiling']},
  {category: 'Workflow', items: ['Git', 'GitHub', 'Agile/Scrum', 'Requirements gathering', 'Stakeholder communication']},
  {category: 'Systems & Hardware', items: ['Server diagnostics', 'Root-cause analysis', 'System testing & validation', 'Technical documentation']},
];

export const education = [
  {years: '2024', title: 'Full-Stack Web Development Certificate', school: 'UC Berkeley Extension (Coding Boot Camp)', location: 'Berkeley, CA'},
  {years: '2012 — 2015', title: 'Computer Science Coursework', school: 'University of Saskatchewan', location: 'Saskatoon, Canada'},
];
