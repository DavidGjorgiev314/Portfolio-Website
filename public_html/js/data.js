const projects = [
  {
    id: 1,
    title: 'PZU Asklepios - Queue System',
    desc: 'A live patient queue system deployed in a private health facility - patients select a service on a tablet and receive a printed ticket, while staff manage queues in real time across dedicated screens with shift controls, audio notifications, and automated end-of-day resets.',
    tags: ['Client', 'Web', 'HTML', 'CSS', 'Javascript', 'Node.js', 'NoSQL', 'Firebase', 'Firestore'],
    img: './assets/images/project1.webp',
    demo: '#',
    repo: '#',
    media: ['./assets/images/project1_01.png', './assets/images/project1_02.png', './assets/images/project1_03.png'],
  },
  {
    id: 2,
    title: 'Amanet Gastro Point - Employee Portal',
    desc: 'A Firebase-backed shift scheduling web app for restaurant staff. Waiters submit shift requests for the current or next week; owners approve, decline, or edit shifts in real time, with push notifications and conflict detection.',
    tags: ['Client', 'Web', 'HTML', 'CSS', 'JavaScript', 'Firebase', 'Firestore'],
    img: './assets/images/project7.webp',
    demo: '#',
    repo: '#',
    media: ['./assets/images/project7_01.webp', './assets/images/project7_02.webp', './assets/images/project7_03.webp']
  },
  {
    id: 3,
    title: 'Baking Bread - Loyalty App',
    desc: 'A full-stack loyalty rewards app for a 6-location fast food chain in Skopje. Customers earn points, redeem free meals via QR code, and browse a full digital menu. Includes a real-time admin scanner, owner dashboard, bilingual EN/MK support, and push notifications — built with Flutter and Firebase.',
    tags: ['Personal', 'Mobile', 'Flutter', 'Dart', 'Firebase', 'Android', 'iOS'],
    img: './assets/images/project3.webp',
    demo: '#',
    repo: '#',
    media: ['./assets/images/project3_01.jpg', './assets/images/project3_02.jpg', './assets/images/project3_03.jpg', './assets/images/project3_04.jpg', './assets/images/project3_05.jpg', './assets/images/project3_06.jpg', './assets/images/project3_07.jpg', './assets/images/project3_08.jpg', './assets/images/project3_09.jpg', './assets/images/project3_10.jpg']
  },
  {
    id: 4,
    title: 'Watch Next - Mobile App',
    desc: 'A personal movie and TV show tracker for two people, with per-episode progress tracking, custom lists, a friend activity feed, and push notifications for upcoming episodes.',
    tags: ['Personal', 'Mobile', 'Flutter', 'Dart', 'Firebase', 'Riverpod', 'TMDB', 'Shorebird'],
    img: './assets/images/project8.webp',
    demo: '#',
    repo: 'https://github.com/DavidGjorgiev314/watch-next.git',
    media: ['./assets/images/project8_01.png', './assets/images/project8_02.png', './assets/images/project8_03.png', './assets/images/project8_04.png', './assets/images/project8_05.png'],
  },
  {
    id: 5,
    title: 'The Digital Compass - Mobile Game',
    desc: 'A narrative-driven social simulator that puts you inside a simulated smartphone. Navigate relationships, spot scams, and make choices that shape your story across branching paths with multiple endings.',
    tags: ['Personal', 'Mobile', 'Game', 'Flutter', 'Dart', 'Firebase', 'Riverpod'],
    img: './assets/images/project9.webp',
    demo: '#',
    repo: 'https://github.com/DavidGjorgiev314/The-Social-Compass.git',
    media: ['./assets/images/project9_01.png', './assets/images/project9_02.png', './assets/images/project9_03.png', './assets/images/project9_04.png'],
  },
  {
    id: 6,
    title: 'Mango - Discord Bot',
    desc: 'Mango is a custom-built Discord bot focused on community engagement, gamification, moderation, and interactive utilities, designed with scalable command handling and persistent data storage.',
    tags: ['Personal', 'Bot Dev', 'Discord', 'Node.js', 'Javascript', 'Discord.js', 'Express.js', 'JSON', 'REST API', 'Automation'],
    img: './assets/images/project2.webp',
    demo: 'https://discord.com/oauth2/authorize?client_id=988621893726769193&permissions=8&scope=bot+applications.commands',
    repo: 'https://github.com/DavidGjorgiev314/Mango-Bot.git',
    media: []
  },
  {
    id: 7,
    title: 'Investra Solutions - Brand Website',
    desc: 'Multi-page business website for a trucking dispatch company, featuring team profiles, service offerings, and contact info. Built with Bootstrap 5, custom CSS animations, and a video background.',
    tags: ['Client', 'Web', 'HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    img: './assets/images/project4.webp',
    demo: 'https://investra-solutions.com',
    repo: '#',
    media: []
  },
  {
    id: 8,
    title: 'PrimeTech - E-Shop Mockup',
    desc: 'A modern e-commerce platform developed with Spring Boot, Thymeleaf, and Bootstrap for browsing and purchasing tech products.',
    tags: ['Personal', 'Web', 'Java', 'Spring Boot', 'Thymeleaf', 'Bootstrap', 'H2'],
    img: './assets/images/project5.webp',
    demo: '#',
    repo: 'https://github.com/DavidGjorgiev314/primetech.git',
    media: ['./assets/images/project5_01.webp', './assets/images/project5_02.webp', './assets/images/project5_03.webp', './assets/images/project5_04.webp', './assets/images/project5_05.webp', './assets/images/project5_06.webp'],
  },
  {
    id: 9,
    title: 'Crypto Analysis - Web Application',
    desc: 'A full-stack platform providing cryptocurrency technical analysis using indicators and 7-day predictive modeling.',
    tags: ['Personal', 'Web', 'Java', 'PostgreSQL', 'Data Analysis'],
    img: './assets/images/project6.webp',
    demo: 'https://homework4-app-f6cgftfca5cxcvcx.francecentral-01.azurewebsites.net/',
    repo: 'https://gitlab.finki.ukim.mk/213095/das_homework4.git',
    media: []
  },
];

const skills = [
  { category: 'Languages', name: 'Python', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { category: 'Languages', name: 'Java', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { category: 'Languages', name: 'C/C++', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
  { category: 'Languages', name: 'JavaScript', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { category: 'Languages', name: 'Dart', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg' },

  { category: 'Software Development', name: 'Spring', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg' },
  { category: 'Software Development', name: 'Bootstrap', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg' },
  { category: 'Software Development', name: 'Django', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg' },
  { category: 'Software Development', name: 'jQuery', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jquery/jquery-original.svg' },
  { category: 'Software Development', name: 'HTML', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { category: 'Software Development', name: 'CSS', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { category: 'Software Development', name: 'React', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { category: 'Software Development', name: 'Node.js', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },

  { category: 'Databases & Cloud', name: 'PostgreSQL', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { category: 'Databases & Cloud', name: 'Firebase', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg' },
  { category: 'Databases & Cloud', name: 'Firestore', level: 'Advanced', icon: 'https://www.svgrepo.com/show/373598/firestore.svg' },

  { category: 'Mobile Development', name: 'Android', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg' },
  { category: 'Mobile Development', name: 'Flutter', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },

  { category: 'Tools & DevOps', name: 'Git', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { category: 'Tools & DevOps', name: 'Docker', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { category: 'Tools & DevOps', name: 'Linux', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
  { category: 'Tools & DevOps', name: 'Visual Studio Code', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
  { category: 'Tools & DevOps', name: 'WebStorm', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/webstorm/webstorm-original.svg' },
  { category: 'Tools & DevOps', name: 'IntelliJ IDEA Ultimate', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/intellij/intellij-original.svg' },
  { category: 'Tools & DevOps', name: 'PyCharm', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pycharm/pycharm-original.svg' },
  { category: 'Tools & DevOps', name: 'Code::Blocks', level: 'Intermediate', icon: 'https://www.svgrepo.com/show/454417/build-codeblocks-engineering.svg' },

  { category: 'Game Dev & Multimedia', name: 'Godot', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/godot/godot-original.svg' },
  { category: 'Game Dev & Multimedia', name: 'Blender', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg' },
  { category: 'Game Dev & Multimedia', name: 'Adobe Premiere Pro', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/premierepro/premierepro-original.svg' },
  { category: 'Game Dev & Multimedia', name: 'GIMP', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gimp/gimp-original.svg' },

  { category: 'Hardware', name: 'Embedded Systems', level: 'Beginner', icon: 'https://www.svgrepo.com/show/249510/tools-and-utensils-hardware.svg' },

  { category: 'Soft Skills & Business', name: 'Problem Solving', level: 'Advanced', icon: 'https://www.svgrepo.com/show/454720/think-creative-thinking.svg' },
  { category: 'Soft Skills & Business', name: 'Teamwork', level: 'Advanced', icon: 'https://www.svgrepo.com/show/281768/teamwork.svg' },
  { category: 'Soft Skills & Business', name: 'Communication', level: 'Advanced', icon: 'https://www.svgrepo.com/show/388248/people-speak.svg' },
  { category: 'Soft Skills & Business', name: 'Product & Project Management', level: 'Beginner', icon: 'https://www.svgrepo.com/show/502417/business.svg' }
];

const reviews = [
  {
    name: 'Lidija Ristovska',
    role: 'PZU Asklepios',
    avatar: './assets/images/lidija_ristovska.webp',
    rating: 5,
    text: 'David Gjorgiev is a true genius. He created the waiting room management program for the Asklepios Polyclinic in exactly ONE DAY, respecting the personalized needs of my PZU. Since I have been using his creative digital solution, both patients and staff, we are ALL very happy. I highly recommend David Gjorgiev as the answer to your digital, IT challenges.'
  },
  {
    name: 'Teodora Ristovska',
    role: 'Amanet Gastro Point',
    avatar: './assets/images/teodora_ristovska.jpg',
    rating: 5,
    text: 'Beeing a manager of a restaurant is especially hard when you cannot coordinate with your staff, so when David came up with the idea for a website where the waiters can coordinate their own shifts, I was so relieved. This saved us a lot of time and it helps things run more smoothly!'
  }
];

const certifications = [
  {
    name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    date: 'Aug 2026',
    badge: './assets/images/az900-badge.png',
    image: './assets/images/az900-certificate.webp'
  },
  {
    name: 'Cambridge English Level 2 Certificate in ESOL International (First)*',
    issuer: 'Cambridge English',
    date: 'Jan 2020',
    badge: './assets/images/cambridge-badge.jpg',
    image: './assets/images/certificate1.webp'
  }
];
