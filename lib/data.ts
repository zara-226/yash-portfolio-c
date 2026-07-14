export const personalInfo = {
  name: 'Yash Panchal',
  title: 'Full Stack Developer',
  roles: [
    'Full Stack Developer',
    'React Native Developer',
    'Node.js Backend Engineer',
    'Mobile App Specialist',
  ],
  email: 'yashpanchal1432@gmail.com',
  phone: '+91 7023324279',
  whatsapp: '7023324279',
  location: 'Dungarpur, Rajasthan, India',
  linkedin: 'https://www.linkedin.com/in/yash10110/',
  instagram: 'https://www.instagram.com/i_yashpanchal.226?igsh=MTVmcGR0b2Y4NXc5',
  resume: '/YASH_RESUME.pdf',
  bio: 'Results-driven Full Stack Developer with 2.5+ years of hands-on experience in Node.js, React Native, Express.js, and MongoDB. Specialized in building scalable microservices, RESTful APIs, and high-performance mobile applications. Passionate about writing clean, efficient code and delivering innovative solutions.',
};

export const stats = [
  { label: 'Years Experience', value: '2.5+' },
];

export const experiences = [
  {
    id: 1,
    company: 'Percipience Labs LLP',
    role: 'Node.js + React Native Developer',
    type: 'Full-time',
    location: 'Mumbai (WFH)',
    period: 'Apr 2025 – Present',
    duration: '1+ year',
    description:
      'Leading development of scalable Node.js backend services and React Native mobile applications. Building microservices architecture with RabbitMQ, Docker, and CI/CD pipelines.',
    highlights: [
      'Architected microservices with RabbitMQ message queuing',
      'Built Docker containerization + Jenkins CI/CD pipelines',
      'Developed cross-platform React Native apps with Redux',
      'Implemented JWT/OAuth 2.0 authentication systems',
      'Integrated Firebase real-time features and push notifications',
    ],
    tech: ['Node.js', 'React Native', 'Docker', 'RabbitMQ', 'Jenkins', 'MongoDB', 'Redis'],
    color: '#E62429',
  },
  {
    id: 2,
    company: 'FortuneTalk LLP',
    role: 'Node.js + React Native Developer',
    type: 'Full-time',
    location: 'Noida',
    period: 'Mar 2025 – Apr 2025',
    duration: '1 month',
    description:
      'Delivered RESTful APIs and mobile features for the FortuneTalk platform, focusing on real-time communication and payment integrations.',
    highlights: [
      'Built RESTful APIs with Express.js and MongoDB',
      'Integrated payment gateways for astrology consultation services',
      'Developed real-time chat using WebSockets',
      'Optimized query performance for high-traffic endpoints',
    ],
    tech: ['Node.js', 'Express.js', 'React Native', 'MongoDB', 'WebSockets', 'Redis'],
    color: '#FFB627',
  },
  {
    id: 3,
    company: 'SG Looming Technologies',
    role: 'Node.js + React Native Developer',
    type: 'Full-time',
    location: 'Udaipur',
    period: 'Mar 2024 – Feb 2025',
    duration: '11 months',
    description:
      'Developed full-stack mobile and backend solutions including the SocialOut platform — a role-based vendor and community event management system.',
    highlights: [
      'Designed & built the entire SocialOut platform (Vendor + User)',
      'Implemented Role-Based Access Control (RBAC)',
      'Integrated Cloudinary for media management',
      'Built event discovery and ticket booking system',
      'Developed offline-capable Task Manager with SQLite',
    ],
    tech: ['Node.js', 'React Native', 'MongoDB', 'Firebase', 'Cloudinary', 'SQLite', 'Express.js'],
    color: '#2A6FE6',
  },
];

export const skills = [
  { name: 'React.js', icon: 'SiReact', color: '#61DAFB' },
  { name: 'React Native', icon: 'SiReact', color: '#61DAFB' },
  { name: 'TypeScript', icon: 'SiTypescript', color: '#3178C6' },
  { name: 'Node.js', icon: 'SiNodedotjs', color: '#5FA04E' },
  { name: 'Express.js', icon: 'SiExpress', color: '#FFFFFF' },
  { name: 'NestJS', icon: 'SiNestjs', color: '#E0234E' },
  { name: 'Socket.io', icon: 'SiSocketdotio', color: '#FFFFFF' },
  { name: 'RabbitMQ', icon: 'SiRabbitmq', color: '#FF6600' },
  { name: 'MongoDB', icon: 'SiMongodb', color: '#47A248' },
  { name: 'PostgreSQL', icon: 'SiPostgresql', color: '#4169E1' },
  { name: 'MySQL', icon: 'SiMysql', color: '#4479A1' },
  { name: 'Redis', icon: 'SiRedis', color: '#FF4438' },
  { name: 'Firebase', icon: 'SiFirebase', color: '#FFCA28' },
  { name: 'Docker', icon: 'SiDocker', color: '#2496ED' },
  { name: 'AWS', icon: 'FaAws', color: '#FF9900' },
  { name: 'Jenkins', icon: 'SiJenkins', color: '#D33833' },
  { name: 'Git', icon: 'SiGit', color: '#F05032' },
  { name: 'Postman', icon: 'SiPostman', color: '#FF6C37' },
  { name: 'VS Code', icon: 'VscCode', color: '#007ACC' },
  { name: 'Android Studio', icon: 'SiAndroidstudio', color: '#3DDC84' },
];

export const projects = [
  {
    id: 1,
    title: 'SocialOut — Vendor Dashboard',
    subtitle: 'Role-Based Event Management Platform',
    description:
      'A comprehensive role-based platform for vendors to manage events, bookings, and analytics. Built with Node.js backend and React Native mobile app featuring RBAC, real-time updates, and Cloudinary media management.',
    longDescription:
      'SocialOut Vendor App is a production-ready, role-based event management platform. Vendors can create and manage events, track bookings, view analytics, upload media via Cloudinary, and receive real-time notifications. The backend features JWT authentication with refresh tokens, MongoDB aggregation pipelines for analytics, and a robust role & permission system.',
    tech: ['React Native', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'Firebase', 'Redux', 'JWT'],
    features: [
      'Role-Based Access Control (RBAC) with granular permissions',
      'Event creation with media uploads via Cloudinary',
      'Real-time booking & notification system with Firebase',
      'Vendor analytics dashboard with charts',
      'Secure JWT authentication with refresh token rotation',
      'Push notification integration',
    ],
    category: 'Mobile + Backend',
    color: '#E62429',
    gradient: 'from-cyan-500/20 to-blue-500/10',
    status: 'Production',
    role: 'Lead Developer',
    duration: '6 months',
    challenges: 'Designing a flexible RBAC system that scales across multiple vendor types while maintaining performance at scale.',
    solution: 'Implemented a bitmasked permission system with MongoDB compound indexes, reducing authorization checks by 60%.',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    title: 'SocialOut — User App',
    subtitle: 'Community & Event Discovery Platform',
    description:
      'A social community app where users discover events, follow vendors, purchase tickets, and engage with local communities. Features real-time chat, event feeds, and personalized recommendations.',
    longDescription:
      'SocialOut User App connects communities through events. Users browse a curated event feed, purchase tickets, follow favorite vendors, and communicate via real-time chat. The recommendation engine uses MongoDB aggregation to surface relevant events based on user behavior and preferences.',
    tech: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'Redux', 'Cloudinary', 'WebSockets'],
    features: [
      'Event discovery feed with personalized recommendations',
      'Real-time chat between users and vendors',
      'Ticket purchase & QR code generation',
      'Follow/unfollow vendors with notification subscriptions',
      'Media-rich event pages with image galleries',
      'Location-based event search',
    ],
    category: 'Mobile + Backend',
    color: '#FFB627',
    gradient: 'from-purple-500/20 to-accent/10',
    status: 'Production',
    role: 'Full Stack Developer',
    duration: '5 months',
    challenges: 'Building a performant real-time feed that handles thousands of concurrent users without degrading UX.',
    solution: 'Used Redis pub/sub for real-time updates and MongoDB change streams, achieving sub-100ms feed refresh latency.',
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    title: 'Offline Task Manager',
    subtitle: 'Cross-Platform Productivity App',
    description:
      'A fully offline-capable task management app built with React Native and SQLite. Features sync-on-connect, local notifications, and a clean productivity-focused UI that works without internet.',
    longDescription:
      'Built for professionals who need reliable task management without internet dependency. Uses SQLite for local persistence with a conflict-resolution sync engine. Supports recurring tasks, categories, priorities, and local push notifications for deadlines.',
    tech: ['React Native', 'SQLite', 'Redux', 'TypeScript', 'Expo Notifications'],
    features: [
      'Full offline functionality with SQLite persistence',
      'Sync-on-connect with conflict resolution',
      'Recurring tasks with flexible schedules',
      'Local push notifications for deadlines',
      'Task categories, priorities, and tags',
      'Data export to CSV/JSON',
    ],
    category: 'Mobile',
    color: '#2A6FE6',
    gradient: 'from-red-500/20 to-pink-500/10',
    status: 'Completed',
    role: 'Solo Developer',
    duration: '2 months',
    challenges: 'Handling data conflicts when syncing offline changes with server state.',
    solution: 'Implemented a last-write-wins strategy with timestamp vectors for deterministic conflict resolution.',
    image: 'https://images.pexels.com/photos/3243090/pexels-photo-3243090.jpeg?auto=compress&cs=tinysrgb&w=800',
  },

  {
    id: 6,
    title: 'Firebase Chat App',
    subtitle: 'Real-Time Messaging Platform',
    description:
      'A real-time chat application with Firebase Firestore, featuring group rooms, direct messaging, media sharing, read receipts, and push notifications.',
    longDescription:
      'A WhatsApp-inspired chat app using Firebase as the backend. Supports real-time one-on-one and group messaging, media sharing via Firebase Storage, typing indicators, read receipts, and FCM push notifications. Built with React Native for cross-platform delivery.',
    tech: ['React Native', 'Firebase Firestore', 'Firebase Storage', 'FCM', 'Redux', 'TypeScript'],
    features: [
      'Real-time 1:1 and group messaging with Firestore',
      'Media sharing (images, files) via Firebase Storage',
      'Typing indicators and read receipts',
      'FCM push notifications for offline messages',
      'End-to-end message encryption',
      'Message reactions and reply threading',
    ],
    category: 'Mobile + Firebase',
    color: '#2A6FE6',
    gradient: 'from-red-500/20 to-orange-500/10',
    status: 'Completed',
    role: 'Full Stack Developer',
    duration: '2 months',
    challenges: 'Managing Firestore costs with high message volume and efficient real-time listener cleanup.',
    solution: 'Implemented paginated message loading with Firestore cursors and aggressive listener cleanup, cutting read costs by 70%.',
    image: 'https://images.pexels.com/photos/3184399/pexels-photo-3184399.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const services = [
  {
    title: 'Mobile App Development',
    description: 'Cross-platform iOS & Android apps with React Native. Pixel-perfect UIs, smooth animations, and native performance.',
    icon: 'Smartphone',
    color: '#E62429',
  },
  {
    title: 'Backend API Engineering',
    description: 'Scalable Node.js REST APIs with Express/NestJS. Optimized MongoDB queries, caching with Redis, and microservices architecture.',
    icon: 'Server',
    color: '#FFB627',
  },
  {
    title: 'Authentication Systems',
    description: 'JWT, OAuth 2.0, RBAC, session management, refresh token rotation, and secure auth flows for any application.',
    icon: 'Shield',
    color: '#2A6FE6',
  },
  {
    title: 'Firebase Integration',
    description: 'Firestore real-time databases, Firebase Auth, Cloud Storage, FCM push notifications, and serverless Cloud Functions.',
    icon: 'Flame',
    color: '#E62429',
  },
  {
    title: 'Payment Integration',
    description: 'Stripe, Razorpay, and custom payment gateway integration with webhook handling, subscriptions, and refund flows.',
    icon: 'CreditCard',
    color: '#FFB627',
  },
  {
    title: 'DevOps & Deployment',
    description: 'Docker containerization, Jenkins/GitLab CI/CD pipelines, AWS deployment, and automated testing infrastructure.',
    icon: 'Cloud',
    color: '#2A6FE6',
  },
];

export const aiResponses: Record<string, string> = {
  about: `Yash Panchal is a passionate Full Stack Developer from Dungarpur, Rajasthan with 2.5+ years of professional experience. He specializes in Node.js backend engineering and React Native mobile development. Currently working at Percipience Labs LLP in Mumbai, he has built scalable microservices, mobile apps with 10K+ users, and robust RESTful APIs. He holds a B.Tech degree from Aravali Institute of Technical Studies (RTU Kota).`,

  projects: `Here are Yash's featured projects:

🔹 **SocialOut — Vendor Dashboard** — A role-based event management platform for vendors with RBAC, real-time booking notifications, Cloudinary media management, and analytics. Built with React Native + Node.js. Currently in production.

🔹 **SocialOut — User App** — A community event discovery app where users browse events, follow vendors, purchase tickets, and chat in real time. Built with React Native, Node.js, Firebase, and WebSockets. Currently in production.

🔹 **Offline Task Manager** — A fully offline-capable productivity app built with React Native and SQLite. Features sync-on-connect with conflict resolution, recurring tasks, and local push notifications.

🔹 **Firebase Chat App** — A WhatsApp-inspired real-time messaging platform with 1:1 and group chats, media sharing, typing indicators, read receipts, and FCM push notifications. Built with React Native and Firebase Firestore.`,

  skills: `Yash's core technical skills:

💻 **Backend:** Node.js, NestJS, Express.js, Microservices, RabbitMQ, WebSockets
📱 **Mobile:** React Native, Expo, Redux, TypeScript
🗄️ **Databases:** MongoDB, PostgreSQL, MySQL, Redis, SQLite, Firebase
☁️ **DevOps:** Docker, Jenkins, GitLab CI/CD, AWS
🔐 **Auth:** JWT, OAuth 2.0, RBAC, Firebase Auth
🛠️ **Tools:** Git, Postman, VS Code, Android Studio`,

  resume: `You can download Yash's resume directly from this portfolio. Click the **"Download Resume"** button in the hero section, or scroll to the contact section. His resume covers his 2.5+ years of experience at Percipience Labs, FortuneTalk, and SG Looming Technologies.`,

  contact: `You can reach Yash through multiple channels:

📧 **Email:** yashpanchal1432@gmail.com
📱 **WhatsApp:** +91 7023324279
💼 **LinkedIn:** linkedin.com/in/yash10110/
📍 **Location:** Dungarpur, Rajasthan, India

He typically responds within 24 hours and is open to full-time roles, freelance projects, and collaborations.`,

  hiring: `Yes! Yash is currently **open to exciting opportunities**. He's looking for:

✅ Full-time Full Stack / Backend / Mobile Developer roles
✅ Remote or hybrid positions
✅ Freelance & contract projects
✅ Startups and product companies

With expertise in Node.js microservices, React Native apps, and cloud infrastructure, he can contribute from day one. Reach out via email at yashpanchal1432@gmail.com or WhatsApp +91 7023324279.`,

  technologies: `Yash works with a modern, production-proven tech stack:

**Backend:** Node.js · NestJS · Express.js · REST APIs · GraphQL
**Mobile:** React Native · Expo · Redux · TypeScript
**Databases:** MongoDB · PostgreSQL · Redis · Firebase · SQLite
**Infrastructure:** Docker · AWS · Jenkins · GitLab CI/CD · RabbitMQ
**Auth & Security:** JWT · OAuth 2.0 · RBAC · Bcrypt

He continuously learns new technologies and has recently been exploring NestJS microservices patterns and AWS serverless architectures.`,

  default: `I'm Yash AI, your guide to everything about Yash Panchal! I can tell you about his experience, projects, skills, or how to get in touch. What would you like to know?`,
};
