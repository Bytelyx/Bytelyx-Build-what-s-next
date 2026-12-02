export const TOPIC_OPTIONS = [
  'General',
  'Business Automation',
  'Software Development',
  'Mobile App Development',
  'UI/UX Design',
];

export const CONTACT_FAQS = [
  {
    question: 'What services does Bytelyx offer?',
    answer: 'We specialize in end-to-end digital solutions including custom software development, mobile app development (iOS & Android), UI/UX design, and business process automation.',
  },
  {
    question: 'How do I start a project with Bytelyx?',
    answer: 'Simply reach out via our contact form or WhatsApp. We’ll schedule a discovery call to understand your vision, requirements, and timeline, then provide a detailed proposal.',
  },
  {
    question: 'What industries do you work with?',
    answer: 'We partner with fintech, government institutions, enterprise logistics, car rental platforms, sports management, and innovative startups across the UAE, Jordan, and globally.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary based on scope. An MVP typically takes 6–10 weeks, while comprehensive enterprise systems are delivered in phased agile sprints over 3–6 months.',
  },
  {
    question: 'Can Bytelyx support ongoing updates and maintenance?',
    answer: 'Yes, we provide dedicated post-launch support, continuous maintenance, performance monitoring, and iterative feature enhancements.',
  },
];

export const SIDE_TICKS = Array.from({ length: 12 });
export const DEFAULT_WHATSAPP_PHONE = '918592943588';
export const INITIAL_CONTACT_FORM = {
  fullName: '',
  phone: '',
  email: '',
  topic: 'General',
  message: '',
};

export const CONTACT_COPY = {
  heroBrandPrefix: 'Get in Touch with',
  heroBrandName: 'Bytelyx',
  heroSubtitle: 'We’re excited to hear about your ideas and challenges. Drop us a message and let’s create solutions that move the world forward.',
  faqBadge: 'Got Questions?',
  faqHeading: 'Frequently asked questions',
  faqSubtitle: 'Find quick answers to the most common questions about our services, process, and how we can help bring your ideas to life.',
  successTitle: 'Continue on WhatsApp',
  successDescription: 'Your message has been prepared. Complete the sending process in WhatsApp to contact our Bytelyx team.',
  continueCta: 'Continue to WhatsApp',
  resetCta: 'Send Another Message',
  submitIdle: 'Send via WhatsApp',
  submitBusy: 'Opening WhatsApp...',
};

export function buildContactWhatsAppUrl(payload, phone = DEFAULT_WHATSAPP_PHONE) {
  const message = [
    'Hello Bytelyx!',
    '',
    'I would like to discuss a project with your team.',
    '',
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    `Topic: ${payload.topic}`,
    '',
    'Project Details:',
    payload.message,
    '',
    'Have a project in mind! We’d love to hear from you and explore how we can make it happen.',
  ].join('\n');

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export default {
  TOPIC_OPTIONS,
  CONTACT_FAQS,
  SIDE_TICKS,
  DEFAULT_WHATSAPP_PHONE,
  INITIAL_CONTACT_FORM,
  CONTACT_COPY,
  buildContactWhatsAppUrl,
};