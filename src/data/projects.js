/**
 * Scalable Project Registry
 * ------------------------------------------------------------
 * Add new projects to `PROJECTS` below.
 * The Projects section automatically renders new entries,
 * applies category filters, and handles missing screenshots
 * or URLs cleanly without redesigning any components.
 *
 * Categories: 'Websites' | 'Dashboards' | 'React Apps' | 'Games'
 */

export const PROJECT_CATEGORIES = [
  'All',
  'Websites',
  'Dashboards',
  'React Apps',
  'Games',
];

export const PROJECTS = [
  {
    id: 'hope3-website',
    title: 'HOPE3 Website',
    category: 'Websites',
    description:
      'A platform that empowers rural students through education, mentorship, and opportunity—featuring student stories, journey milestones, founders, and initiatives.',
    image: '/images/projects/hope3-website.jpg',
    tech: ['React.js', 'Tailwind CSS', 'TypeScript'],
    status: 'Completed',
    liveUrl: 'https://hope3-website.web.app/',
    githubUrl: 'https://github.com/nivedha877',
  },
  {
    id: 'college-pe-website',
    title: 'Physical Education College Website',
    category: 'Websites',
    description:
      'Official website for Koviloor College of Physical Education featuring responsive design, sports gallery & events, academic admissions, fee structure, and college info.',
    image: '/images/projects/college-pe-website.jpg',
    tech: ['HTML', 'CSS', 'JavaScript'],
    status: 'Completed',
    liveUrl: 'https://kacpe.in/',
    githubUrl: 'https://github.com/nivedha877',
  },
  {
    id: 'saiva-sidhandham',
    title: 'Saiva Sidhdhantha Sabhai Americas',
    category: 'Websites',
    description:
      'Cultural and spiritual organization website featuring philosophy, Thirupani, Thirumurai, Thiruneri, events, and community information.',
    image: '/images/projects/saiva-sidhandham.jpg',
    tech: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    status: 'Completed',
    liveUrl: 'https://saiva-sidhandham.firebaseapp.com/',
    githubUrl: 'https://github.com/nivedha877',
  },
  {
    id: 'elarchitek-website',
    title: 'Elarchitek — Design & Tech',
    category: 'Websites',
    description:
      'Electronics education startup website bridging textbook theory and hands-on discovery, featuring kits, workshops, and modern dark UI.',
    image: '/images/projects/elarchitek.jpg',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
    status: 'Completed',
    liveUrl: null,
    githubUrl: 'https://github.com/nivedha877',
  },
  {
    id: 'megham-admin-panel',
    title: 'Megham Naturals Admin Panel',
    category: 'Dashboards',
    description:
      'Admin dashboard for Megham Naturals to manage inventory, customers, orders, reports, and marketing campaigns with secure access.',
    image: '/images/projects/megham-admin.jpg',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
    status: 'Completed',
    liveUrl: null,
    githubUrl: 'https://github.com/nivedha877',
  },
  {
    id: 'lucky-eliminate',
    title: 'Lucky Eliminate',
    category: 'Games',
    description:
      'Multiplayer strategy and luck elimination mobile game built with Flutter — "Think Smart. Choose Carefully. Stay Alive!"',
    image: '/images/projects/lucky-eliminate.jpg',
    tech: ['Flutter', 'Dart', 'Mobile Game'],
    status: 'Completed',
    liveUrl: null,
    githubUrl: 'https://github.com/nivedha877',
  },
  {
    id: 'chola-cabs',
    title: 'Chola Cabs Admin Panel',
    category: 'Dashboards',
    description:
      'Enterprise fleet operations admin panel featuring live trip and driver statistics, real-time fleet tracking, and management tools. Credit: Karthika (Owner of Chola Cabs).',
    image: '/images/projects/chola-cabs.jpg',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
    status: 'Completed',
    liveUrl: 'https://admin.cholacabs.in/',
    githubUrl: 'https://github.com/nivedha877',
  },
  {
    id: 'arjava-cabs',
    title: 'Arjava Cabs Admin Panel',
    category: 'Dashboards',
    description:
      'Fleet operations admin panel featuring driver statistics, trip tracking, driver registration management, and live fleet location monitoring.',
    image: '/images/projects/arjava-cabs.jpg',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
    status: 'Completed',
    liveUrl: null,
    githubUrl: 'https://github.com/nivedha877',
  },
  {
    id: 'react-quiz-game',
    title: 'React Quiz Game',
    category: 'React Apps',
    description:
      'Interactive quiz application built with React featuring dynamic question rendering, score tracking, and responsive UI.',
    image: null,
    tech: ['React.js', 'JavaScript', 'CSS'],
    status: 'Completed',
    liveUrl: null,
    githubUrl: 'https://github.com/nivedha877',
  },
  {
    id: 'guess-the-number-game',
    title: 'Guess The Number Game',
    category: 'Games',
    description:
      'Interactive number guessing game originally implemented in C++ and built in React with attempt tracking and live feedback.',
    image: null,
    tech: ['React.js', 'JavaScript', 'C++'],
    status: 'Completed',
    liveUrl: null,
    githubUrl: 'https://github.com/nivedha877',
    scrollTarget: 'games',
  },
  {
    id: 'connect-four-game',
    title: 'Connect Four Game',
    category: 'Games',
    description:
      'Two-player Connect Four strategy game featuring column-drop mechanics and four-in-a-row win detection.',
    image: null,
    tech: ['C++', 'React.js', 'Game Logic'],
    status: 'Completed',
    liveUrl: null,
    githubUrl: 'https://github.com/nivedha877',
    scrollTarget: 'games',
  },
  {
    id: 'tic-tac-toe-game',
    title: 'Tic Tac Toe Game',
    category: 'Games',
    description:
      'Classic 3×3 two-player Tic Tac Toe game implemented in C++ and playable directly in the Games Playground.',
    image: null,
    tech: ['C++', 'React.js', 'Algorithms'],
    status: 'Completed',
    liveUrl: null,
    githubUrl: 'https://github.com/nivedha877',
    scrollTarget: 'games',
  },
];
