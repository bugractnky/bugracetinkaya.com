import { motion } from 'framer-motion';
import { useTranslation } from '../utils/i18n'

type Project = {
  title: string;
  description: string;
  tech: string[];
  image?: string;
  link?: string;
  iosLink?: string;
  androidLink?: string;
};

const projects: Project[] = [
  {
    title: 'hocam connect',
    description:
      'This app, which I lead, is a student-focused social media app built with Flutter. Features include real-time messaging, event organization, and academic collaboration tools.',
    image: '/projects/hocam_connect_logo.jpeg',
    iosLink: 'https://apps.apple.com/tr/app/hocam-connect/id6754588602?l=tr',
    androidLink: 'https://play.google.com/store/apps/details?id=com.hocamconnect.android&hl=tr',
    tech: ['Flutter', 'Firebase', 'Mobile'],
  },
  {
    title: 'Port Vision Inspection',
    description:
      'YOLO-based port inspection desktop app with a Tkinter GUI for plate detection, container ISO number reading (ISO 6346 normalization), and seal/damage checks on images and video.',
    image: '/projects/port-vision-inspection.svg',
    link: 'https://github.com/bugractnky/port-vision-inspection',
    tech: ['Python', 'YOLO', 'OpenCV', 'Tkinter'],
  },
  {
    title: 'University DB System',
    description:
      'Comprehensive database management system for university operations. Handles student records, course management, and administrative functions with a user-friendly interface.',
    image: '/projects/university-db-system.svg',
    link: 'https://github.com/bugractnky/university-db-system',
    tech: ['Database', 'Management', 'Education'],
  },
  {
    title: 'Orderify',
    description:
      'Microservices demo using Spring Boot, API Gateway, and PostgreSQL. Implements order management system with distributed architecture.',
    image: '/projects/orderify.svg',
    link: 'https://github.com/bugractnky/orderify-app',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Microservices'],
  },
  {
    title: 'Face Recognition',
    description:
      'Computer vision application for facial recognition and detection. Uses machine learning algorithms to identify and analyze human faces in images and video streams.',
    image: '/projects/face-recognition.svg',
    link: 'https://github.com/bugractnky/face-recognition',
    tech: ['Python', 'OpenCV', 'ML'],
  },
  {
    title: 'JCL Parser',
    description:
      'A Python script that parses and interprets JCL (Job Control Language) commands like JOB, EXEC, and DD. Designed for mainframe education and development.',
    image: '/projects/jcl-parser.svg',
    link: 'https://github.com/bugractnky/jcl-parser',
    tech: ['Python', 'Mainframe', 'Parser'],
  },
  {
    title: 'COBOL Calculator',
    description:
      'A simple 4-operation calculator written in COBOL as a warm-up project before a mainframe internship. Supports addition, subtraction, multiplication, and division with zero division check.',
    image: '/projects/cobol-calculator.svg',
    link: 'https://github.com/bugractnky/cobol-calculator',
    tech: ['COBOL', 'Mainframe'],
  },
  {
    title: 'MiniDB',
    description:
      'Low-level terminal-based database engine written in C. Supports simple INSERT and SELECT operations with a Python client interface for data manipulation.',
    image: '/projects/mini-db.svg',
    link: 'https://github.com/bugractnky/mini-db',
    tech: ['C', 'Python', 'Database'],
  },
  {
    title: 'Stock Analyzer',
    description:
      'Financial data analysis tool for stock market research. Provides technical indicators, trend analysis, and portfolio management features.',
    image: '/projects/stock-analyzer.svg',
    link: 'https://github.com/bugractnky/stock-analyzer',
    tech: ['Python', 'Finance', 'Data Analysis'],
  },
  {
    title: 'CLI Sorting Visualizer',
    description:
      'Command-line interface tool that visualizes various sorting algorithms in real-time. Helps understand algorithm complexity and performance characteristics.',
    image: '/projects/cli-sorting-visualizer.svg',
    link: 'https://github.com/bugractnky/cli-sorting-visualizer',
    tech: ['Python', 'CLI', 'Algorithms'],
  },
];

export default function Projects() {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full"
    >
      <div className="space-y-12">
        <div>
          <h3 className="text-4xl md:text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-300 to-purple-300">
            My Projects
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500/30 via-blue-500/30 to-purple-500/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-gray-800/60 via-gray-800/40 to-gray-900/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-6 lg:p-8 overflow-hidden group-hover:border-white/20 transition-all duration-500">
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-teal-400/20 via-blue-400/20 to-purple-400/20 rounded-full blur-3xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />

                  <div className="flex items-start space-x-4 mb-6 relative z-10">
                    <div className="relative flex-shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-br from-teal-400/30 to-blue-500/30 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                      <div className="relative w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center shadow-xl border border-white/20 backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                        <img
                          src={project.image || '/projects/github.svg'}
                          alt={project.title}
                          className="w-10 h-10 lg:w-12 lg:h-12 object-contain"
                        />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xl lg:text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-teal-300 group-hover:to-blue-300 transition-all duration-300">
                        {project.title}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="bg-gradient-to-r from-white/15 to-white/10 text-white px-3 py-1 rounded-lg text-xs font-medium border border-white/10 backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-6 text-sm lg:text-base leading-relaxed relative z-10">
                    {t(
                      project.description === 'This app, which I lead, is a student-focused social media app built with Flutter. Features include real-time messaging, event organization, and academic collaboration tools.' ? 'projectFlutterDesc' :
                      project.description === 'Comprehensive database management system for university operations. Handles student records, course management, and administrative functions with a user-friendly interface.' ? 'projectDbDesc' :
                      project.description === 'Microservices demo using Spring Boot, API Gateway, and PostgreSQL. Implements order management system with distributed architecture.' ? 'projectMicroservicesDesc' :
                      project.description === 'Computer vision application for facial recognition and detection. Uses machine learning algorithms to identify and analyze human faces in images and video streams.' ? 'projectVisionDesc' :
                      project.description === 'A Python script that parses and interprets JCL (Job Control Language) commands like JOB, EXEC, and DD. Designed for mainframe education and development.' ? 'projectJclDesc' :
                      project.description === 'A simple 4-operation calculator written in COBOL as a warm-up project before a mainframe internship. Supports addition, subtraction, multiplication, and division with zero division check.' ? 'projectCobolDesc' :
                      project.description === 'Low-level terminal-based database engine written in C. Supports simple INSERT and SELECT operations with a Python client interface for data manipulation.' ? 'projectDbEngineDesc' :
                      project.description === 'Financial data analysis tool for stock market research. Provides technical indicators, trend analysis, and portfolio management features.' ? 'projectFinanceDesc' :
                      project.description === 'Command-line interface tool that visualizes various sorting algorithms in real-time. Helps understand algorithm complexity and performance characteristics.' ? 'projectSortDesc' :
                      project.description
                    )}
                  </p>

                  <div className="relative z-10">
                    {(project.iosLink || project.androidLink) ? (
                      <div className="flex flex-wrap gap-3">
                        {project.iosLink && (
                          <a
                            href={project.iosLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block transition-all duration-300 hover:scale-105 hover:opacity-90"
                          >
                            <img
                              src="/projects/apple_store_logo.png"
                              alt="Download on the App Store"
                              className="h-10 w-auto rounded-lg"
                            />
                          </a>
                        )}
                        {project.androidLink && (
                          <a
                            href={project.androidLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg hover:from-green-500 hover:to-green-600 transition-all duration-300 hover:scale-105 hover:shadow-xl border border-green-500/30"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0004.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993 0 .5511-.4483.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.2439 13.8533 7.8508 12 7.8508s-3.5902.3931-5.1349 1.0987L4.8429 5.4465a.4161.4161 0 00-.5676-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.186.8535 12.3074.8535 13.8211c0 .3193.1662.6042.4136.7627l-.3639.6294a.9548.9548 0 101.6539.9548l.364-.6294a.955.955 0 00.7627.4136H22.36c.3193 0 .6042-.1662.7627-.4136l.3639.6294a.9548.9548 0 101.6539-.9548l-.3639-.6294c.2474-.1585.4136-.4434.4136-.7627 0-1.5137-1.8354-2.6347-4.1349-3.4997"/>
                            </svg>
                            <span>Play Store</span>
                          </a>
                        )}
                      </div>
                    ) : project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg hover:from-teal-400 hover:to-blue-400 transition-all duration-300 hover:scale-105 hover:shadow-xl border border-teal-400/30 group/link"
                      >
                        <span>{t('viewProject')}</span>
                        <svg
                          className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
