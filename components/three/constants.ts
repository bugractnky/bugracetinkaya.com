export const navLinks = [
  { id: 'about', title: 'About' },
  { id: 'work', title: 'Work' },
  { id: 'projects', title: 'Projects' },
  { id: 'blog', title: 'Blog' },
  { id: 'contact', title: 'Contact' },
] as const

export const services = [
  {
    title: 'Full-Stack Developer',
    icon: '/three/services/web.png',
  },
  {
    title: 'Backend & Systems',
    icon: '/three/services/backend.png',
  },
  {
    title: 'Mobile Development',
    icon: '/three/services/mobile.png',
  },
  {
    title: 'Software Architecture',
    icon: '/three/services/creator.png',
  },
] as const

export const technologies = [
  { name: 'Python', icon: '/three/tech/python.svg' },
  { name: 'C', icon: '/three/tech/c.png' },
  { name: 'Flutter', icon: '/three/tech/flutter.png' },
  { name: 'SQL', icon: '/three/tech/sql.png' },
  { name: 'Java', icon: '/three/tech/java.svg' },
  { name: 'PostgreSQL', icon: '/three/tech/postgres.png' },
  { name: 'Redis', icon: '/three/tech/redis.png' },
  { name: 'React', icon: '/three/tech/react.png' },
] as const

export const experiences = [
  {
    title: 'Software Engineering Intern',
    company_name: 'VBT Software',
    icon: '/vbt_logo.png',
    iconBg: '#1f2937',
    date: 'May 2025 - Aug 2025',
    points: [
      'Worked on enterprise-level software systems in a production environment.',
      'Contributed to backend and application-layer development, focusing on maintainability and clean architecture.',
      'Fixed bugs, refactored existing modules, and improved system reliability in collaboration with senior engineers.',
      'Participated in technical documentation, code reviews, and team discussions aligned with enterprise workflows.',
      'Supported testing, quality assurance, and deployment preparation processes.',
    ],
  },
  {
    title: 'Software Engineering Intern',
    company_name: 'SANShine Dijital Çözümler',
    icon: '/sanshine_logo.png',
    iconBg: '#111827',
    date: 'Jan 2026 - Feb 2026',
    points: [
      'Took part in building an AI-powered port (harbor) management system, focusing on automation and real-world constraints.',
      'Worked on computer vision-based solutions for object detection and recognition using industrial camera feeds.',
      'Assisted in designing AI pipelines for vehicle and plate detection, data flow, and system integration.',
      'Collaborated on backend services and API integrations to connect AI outputs with operational systems.',
      'Contributed to performance optimization and system reliability in an AI + software hybrid architecture.',
    ],
  },
] as const

export const projects = [
  {
    name: 'hocam connect',
    description:
      'Student-focused social media app built with Flutter. Features real-time messaging, event organization, and academic collaboration tools.',
    tags: [
      { name: 'flutter', color: 'blue-text-gradient' },
      { name: 'firebase', color: 'green-text-gradient' },
      { name: 'mobile', color: 'pink-text-gradient' },
    ],
    image: '/projects/hocam_connect_logo.jpeg',
    iosLink: 'https://apps.apple.com/tr/app/hocam-connect/id6754588602?l=tr',
    androidLink: 'https://play.google.com/store/apps/details?id=com.hocamconnect.android&hl=tr',
  },
  {
    name: 'Port Vision Inspection',
    description:
      'YOLO-based port inspection desktop app with a Tkinter GUI for plate detection, container ISO number reading (ISO 6346 normalization), and seal/damage checks on images and video.',
    tags: [
      { name: 'python', color: 'blue-text-gradient' },
      { name: 'yolo', color: 'green-text-gradient' },
      { name: 'opencv', color: 'pink-text-gradient' },
      { name: 'tkinter', color: 'blue-text-gradient' },
    ],
    image: '/projects/port-vision-inspection.svg',
    source_code_link: 'https://github.com/bugractnky/port-vision-inspection',
  },
  {
    name: 'University DB System',
    description:
      'Comprehensive database management system for university operations, covering student records, course management, and administrative workflows.',
    tags: [
      { name: 'database', color: 'blue-text-gradient' },
      { name: 'sql', color: 'green-text-gradient' },
      { name: 'education', color: 'pink-text-gradient' },
    ],
    image: '/projects/university-db-system.svg',
    source_code_link: 'https://github.com/bugractnky/university-db-system',
  },
  {
    name: 'Orderify',
    description:
      'Microservices demo using Spring Boot, API Gateway, and PostgreSQL for an order management system.',
    tags: [
      { name: 'java', color: 'blue-text-gradient' },
      { name: 'spring-boot', color: 'green-text-gradient' },
      { name: 'postgresql', color: 'pink-text-gradient' },
    ],
    image: '/projects/orderify.svg',
    source_code_link: 'https://github.com/bugractnky/orderify-app',
  },
  {
    name: 'Face Recognition',
    description:
      'Computer vision application for facial recognition and detection using Python and OpenCV.',
    tags: [
      { name: 'python', color: 'blue-text-gradient' },
      { name: 'opencv', color: 'green-text-gradient' },
      { name: 'ml', color: 'pink-text-gradient' },
    ],
    image: '/projects/face-recognition.svg',
    source_code_link: 'https://github.com/bugractnky/face-recognition',
  },
  {
    name: 'JCL Parser',
    description:
      'Python script that parses JCL commands like JOB, EXEC, and DD for mainframe workflows.',
    tags: [
      { name: 'python', color: 'blue-text-gradient' },
      { name: 'mainframe', color: 'green-text-gradient' },
      { name: 'parser', color: 'pink-text-gradient' },
    ],
    image: '/projects/jcl-parser.svg',
    source_code_link: 'https://github.com/bugractnky/jcl-parser',
  },
  {
    name: 'COBOL Calculator',
    description:
      'A simple four-operation calculator written in COBOL with division-by-zero protection.',
    tags: [
      { name: 'cobol', color: 'blue-text-gradient' },
      { name: 'mainframe', color: 'green-text-gradient' },
      { name: 'cli', color: 'pink-text-gradient' },
    ],
    image: '/projects/cobol-calculator.svg',
    source_code_link: 'https://github.com/bugractnky/cobol-calculator',
  },
  {
    name: 'MiniDB',
    description:
      'Terminal-based database engine written in C with a Python client for simple INSERT and SELECT operations.',
    tags: [
      { name: 'c', color: 'blue-text-gradient' },
      { name: 'python', color: 'green-text-gradient' },
      { name: 'database', color: 'pink-text-gradient' },
    ],
    image: '/projects/mini-db.svg',
    source_code_link: 'https://github.com/bugractnky/mini-db',
  },
  {
    name: 'Stock Analyzer',
    description:
      'Financial data analysis tool providing technical indicators, trend analysis, and portfolio insights.',
    tags: [
      { name: 'python', color: 'blue-text-gradient' },
      { name: 'finance', color: 'green-text-gradient' },
      { name: 'data', color: 'pink-text-gradient' },
    ],
    image: '/projects/stock-analyzer.svg',
    source_code_link: 'https://github.com/bugractnky/stock-analyzer',
  },
  {
    name: 'CLI Sorting Visualizer',
    description:
      'Command-line tool that visualizes sorting algorithms in real time for learning and analysis.',
    tags: [
      { name: 'python', color: 'blue-text-gradient' },
      { name: 'cli', color: 'green-text-gradient' },
      { name: 'algorithms', color: 'pink-text-gradient' },
    ],
    image: '/projects/cli-sorting-visualizer.svg',
    source_code_link: 'https://github.com/bugractnky/cli-sorting-visualizer',
  },
] as const
