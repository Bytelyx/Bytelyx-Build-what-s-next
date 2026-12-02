import businessAutomationImage from '../assets/Business.png';
import uiUxDesignImage from '../assets/ui.png';
import softwareDevelopment from '../assets/softwaredevelopment.png';
import mobileApp from '../assets/mobileapp.png';

export const CODE_EDITOR_LINES = [
  {
    lineNumber: 1,
    tokens: [{ text: '// Welcome to ByteLyx', color: '#7B8491' }],
  },
  {
    lineNumber: 2,
    tokens: [
      { text: 'const', color: '#EC4899' },
      { text: ' idea = ', color: '#E5E7EB' },
      { text: '"Your bold idea"', color: '#7DD3FC' },
      { text: ';', color: '#E5E7EB' },
    ],
  },
  {
    lineNumber: 3,
    tokens: [
      { text: 'const', color: '#EC4899' },
      { text: ' team = ', color: '#E5E7EB' },
      { text: 'buildTeam', color: '#818CF8' },
      { text: '([', color: '#E5E7EB' },
      { text: '"Design"', color: '#7DD3FC' },
      { text: ', ', color: '#E5E7EB' },
      { text: '"Development"', color: '#7DD3FC' },
      { text: ', ', color: '#E5E7EB' },
      { text: '"AI"', color: '#7DD3FC' },
      { text: ', ', color: '#E5E7EB' },
      { text: '"Cloud"', color: '#7DD3FC' },
      { text: ']);', color: '#E5E7EB' },
    ],
  },
  {
    lineNumber: 4,
    tokens: [
      { text: 'const', color: '#EC4899' },
      { text: ' product = ', color: '#E5E7EB' },
      { text: 'launchProduct', color: '#818CF8' },
      { text: '({', color: '#E5E7EB' },
    ],
  },
  {
    lineNumber: 5,
    tokens: [{ text: '  idea,', color: '#E5E7EB' }],
  },
  {
    lineNumber: 6,
    tokens: [
      { text: '  strategy', color: '#D9A441' },
      { text: ': ', color: '#E5E7EB' },
      { text: 'defineStrategy', color: '#818CF8' },
      { text: '(idea),', color: '#E5E7EB' },
    ],
  },
  {
    lineNumber: 7,
    tokens: [
      { text: '  design', color: '#D9A441' },
      { text: ': ', color: '#E5E7EB' },
      { text: 'craftUI', color: '#818CF8' },
      { text: '(idea),', color: '#E5E7EB' },
    ],
  },
  {
    lineNumber: 8,
    tokens: [
      { text: '  code', color: '#D9A441' },
      { text: ': ', color: '#E5E7EB' },
      { text: 'writeCleanCode', color: '#818CF8' },
      { text: '(),', color: '#E5E7EB' },
    ],
  },
  {
    lineNumber: 9,
    tokens: [
      { text: '  deploy', color: '#D9A441' },
      { text: ': ', color: '#E5E7EB' },
      { text: 'toCloud', color: '#818CF8' },
      { text: '(', color: '#E5E7EB' },
      { text: '"AWS"', color: '#7DD3FC' },
      { text: ')', color: '#E5E7EB' },
    ],
  },
  {
    lineNumber: 10,
    tokens: [{ text: '});', color: '#E5E7EB' }],
  },
  {
    lineNumber: 11,
    tokens: [{ text: 'if (product.success) {', color: '#6D7785' }],
  },
  {
    lineNumber: 12,
    tokens: [
      { text: '  console.log(', color: '#6D7785' },
      { text: '"🚀 Your product is live – powered by ByteLyx."', color: '#244C63' },
      { text: ');', color: '#6D7785' },
    ],
  },
  {
    lineNumber: 13,
    tokens: [{ text: '}', color: '#293746' }],
  },
];

export const SERVICES_LIST = [
  {
    id: 'business-automation',
    icon: 'cpu',
    title: 'Business Automation',
    description:
      "ByteLyx empowers businesses by automating manual, time-consuming workflows through custom software, integrations, and AI-driven systems. Whether you're streamlining internal operations, digitizing processes, or connecting your existing tools—we help you save time, cut costs, and scale smarter.",
    image: businessAutomationImage,
    imageAlt: 'Business Automation',
    iconClass:
      'border border-blue-400/60 bg-gradient-to-br from-blue-500/30 to-indigo-800/60 text-blue-300',
    glowClass:
      'inset-4 rounded-full bg-blue-500/10 blur-3xl transition-all duration-700 group-hover:scale-110 group-hover:bg-cyan-400/20',
    imageClass:
      'relative block h-[160px] w-full max-w-[240px] object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.25)] transition-all duration-700 ease-out group-hover:scale-110 group-hover:-translate-y-2',
  },
  {
    id: 'ui-ux-design',
    icon: 'sparkles',
    title: 'UI/UX Design',
    description:
      'We craft seamless, visually stunning, and user-friendly interfaces tailored for both web and mobile platforms. Our philosophy harmonizes innovation with practicality, ensuring that every digital product we create is not only aesthetically pleasing but also incredibly easy to navigate and interact with.',
    image: uiUxDesignImage,
    imageAlt: 'UI/UX Design',
    iconClass:
      'border border-cyan-400/60 bg-gradient-to-br from-cyan-400/20 to-blue-700/50 text-cyan-300',
    glowClass:
      'inset-2 rounded-full bg-cyan-500/10 blur-3xl transition-all duration-700 group-hover:scale-110 group-hover:bg-blue-500/20',
    imageClass:
      'relative h-auto max-h-[180px] w-full max-w-[220px] object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.25)] transition-all duration-700 ease-out group-hover:scale-110 group-hover:-translate-y-2 group-hover:rotate-1',
  },
  {
    id: 'mobile-app-development',
    icon: 'layers',
    title: 'Mobile App Development',
    description:
      'ByteLyx specializes in crafting scalable and high-performance mobile applications for both iOS and Android platforms. We take your ideas from initial concept to successful launch, ensuring each app is technically robust, visually stunning, and optimized for performance and user experience.',
    image: mobileApp,
    imageAlt: 'Mobile App Development',
    iconClass:
      'border border-violet-400/60 bg-gradient-to-br from-violet-500/30 to-indigo-700/60 text-violet-300 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.35)]',
    glowClass:
      'inset-2 rounded-full bg-violet-500/10 blur-3xl transition-all duration-700 group-hover:scale-110 group-hover:bg-blue-500/20',
    imageClass:
      'relative h-auto max-h-[180px] w-full max-w-[220px] object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.25)] transition-all duration-700 ease-out group-hover:scale-110 group-hover:-translate-y-2 group-hover:rotate-1',
  },
  {
    id: 'software-development',
    icon: 'code2',
    title: 'Software Development',
    description:
      'At ByteLyx, we create everything from intuitive internal dashboards to comprehensive platforms that are reliable, secure, and scalable. Our team uses modern technology stacks, clean coding practices, and agile development methodologies to deliver software solutions tailored to your business needs.',
    image: softwareDevelopment,
    imageAlt: 'Software Development',
    iconClass:
      'border border-cyan-400/60 bg-gradient-to-br from-cyan-400/20 to-blue-700/50 text-cyan-300',
    glowClass:
      'inset-2 rounded-full bg-cyan-500/10 blur-3xl transition-all duration-700 group-hover:scale-110 group-hover:bg-blue-500/20',
    imageClass:
      'relative h-auto max-h-[180px] w-full max-w-[220px] object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.25)] transition-all duration-700 ease-out group-hover:scale-110 group-hover:-translate-y-2 group-hover:-rotate-1',
  },
];

export const SERVICE_FAQS = [
  {
    question: 'What services does ByteLyx offer?',
    answer:
      'ByteLyx offers business automation, UI/UX design, mobile app development, and custom software development to help businesses build efficient digital solutions.',
  },
  {
    question: 'How can business automation help my company?',
    answer:
      'Business automation can reduce repetitive manual work, minimize errors, improve productivity, and streamline workflows using custom software, integrations, and AI-driven systems.',
  },
  {
    question: 'Can you automate our existing business processes?',
    answer:
      'Yes. We can understand your current workflows and explore suitable automation solutions and integrations based on your business requirements and existing tools.',
  },
  {
    question: 'Do you design websites and mobile app interfaces?',
    answer:
      'Yes. Our UI/UX design service focuses on intuitive layouts, user-friendly navigation, consistent visual design, and smooth experiences across web and mobile platforms.',
  },
  {
    question: 'Will my website or app work on different devices?',
    answer:
      'We consider responsive layouts and different screen sizes during design and development, helping your digital product deliver a consistent experience across supported devices.',
  },
  {
    question: 'Do you develop apps for both Android and iOS?',
    answer:
      'We provide mobile app development for Android and iOS. The recommended approach and supported features depend on your project requirements and technical needs.',
  },
  {
    question: 'Can you develop a custom mobile app for my business idea?',
    answer:
      'Yes. We can discuss your idea, target users, required features, and business goals to plan a mobile application suited to your needs.',
  },
  {
    question: 'What types of custom software can you build?',
    answer:
      'We can develop tailored digital solutions such as business dashboards, internal tools, workflow platforms, and other web-based software based on your requirements.',
  },
  {
    question: 'Can you integrate new software with our existing tools?',
    answer:
      'Integration possibilities depend on the tools, APIs, and systems involved. We assess your existing setup to identify practical ways to connect systems and improve workflows.',
  },
  {
    question: 'Will the software be scalable as my business grows?',
    answer:
      'We consider maintainability, architecture, performance, and future requirements during development so the solution can be designed to support your expected growth.',
  },
  {
    question: 'How much does a project with ByteLyx cost?',
    answer:
      'Pricing depends on the project scope, complexity, features, integrations, and timeline. Share your requirements with us so we can discuss a suitable solution and estimate.',
  },
  {
    question: 'How do I start a project with ByteLyx?',
    answer:
      'Contact our team and explain your idea, business goals, and required features. We can discuss your needs, explore possible solutions, and determine the next steps together.',
  },
];