import { hasPlaceholder } from '../utils/placeholders';

export type DoorId = 'projects' | 'skills' | 'gallery' | 'certificates';

export type ProjectIconKey =
  | 'code'
  | 'cpu'
  | 'chart'
  | 'calculator'
  | 'smartphone'
  | 'layers';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description?: string;
  role?: string;
  problem?: string;
  whatIDid?: string;
  result?: string;
  impactStat?: string;
  features?: string[];
  tools: string[];
  icon?: ProjectIconKey;
  device?: 'laptop' | 'phone';
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  liveUrlLabel?: string;
  repoUrl?: string;
  repoUrlLabel?: string;
}

export interface DoorConfig {
  id: DoorId;
  label: string;
  plateNumber: string;
  doorBg: string;
  doorAccent: string;
  summary: string;
  insideList: string[];
}

export interface SkillGroup {
  id: string;
  domain: string;
  subtitle: string;
  items: { name: string; context: string }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption?: string;
  date?: string;
  kind: 'photo' | 'plate';
  image?: string;
  plateVariant?: 'fourier' | 'voronoi' | 'topology' | 'lattice';
  aspect: string;
}

export interface StoryEntry {
  id: string;
  year: string;
  type: 'Education' | 'Experience';
  title: string;
  organisation: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  focus: string;
  verifyUrl?: string;
  attachmentUrl?: string;
  attachmentName?: string;
  attachmentType?: 'image' | 'pdf';
}

export type BookingServiceKey =
  | 'computer-repair'
  | 'cctv-installation'
  | 'network-setup'
  | 'graphic-design'
  | 'other';

export interface ClientFeedbackItem {
  id: string;
  name: string;
  service: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  date?: string;
  approved: boolean;
}

export const PROFILE = {
  name: 'Hiram Karanja Wangari',
  monogram: 'HK',
  heroImage: '/assets/aistudio/graduation_photo_96ec7e3b.jpeg',
  discipline: 'BSc Mathematics & Computer Science Graduate',
  university: 'Meru University of Science and Technology',
  graduationYear: '2024',
  email: 'wangarihiramkaranja@gmail.com',
  phone: '0115868897',
  location: 'Nyeri, Kenya',
  availability: '[AVAILABILITY STATUS]',
  flipRoles: ['Software Developer', 'Data Analyst', 'Maths Tutor'] as const,
};

export function toWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `254${digits.slice(1)}`;
  }
  return digits;
}

export const WHATSAPP_NUMBER = toWhatsAppNumber(PROFILE.phone);

export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'instagram' | 'whatsapp' | 'facebook';
  label: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/Mark-hiram' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com' },
  { id: 'whatsapp', label: 'WhatsApp', url: `https://wa.me/${WHATSAPP_NUMBER}` },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com' },
];

// Add real projects below using the ProjectItem fields:
// { id, title, category, year, description, role, problem, whatIDid, result, impactStat, features, tools, image, device, icon, liveUrl, repoUrl }
export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-cart',
    title: 'Smart Cart',
    category: 'Web App',
    year: '2026',
    description:
      'A mobile-first supermarket scan-as-you-shop web app in English and Kiswahili. Shoppers scan barcodes, track their total and budget, and show a cart code to the cashier. Payment happens at the till.',
    features: [
      'barcode scanning',
      'budget alerts',
      'loyalty points',
      'separate staff and management portals',
      'offline support',
      'AI assistant',
    ],
    tools: ['React', 'TypeScript', 'Vite', 'Express', 'Gemini AI'],
    icon: 'smartphone',
    device: 'phone',
    repoUrl: 'https://github.com/Mark-hiram/smartCart-scan-shop',
    liveUrl: 'https://smart-scan-cart.onrender.com',
  },
  {
    id: 'muranga-connect',
    title: "Murang'a Connect",
    category: 'Web App',
    year: '2026',
    description:
      "A student demonstration of a public service request portal. Users submit a request, get a reference number and track its status. Data is saved only in the user's browser. It is not an official county system.",
    features: [
      'request form with validation',
      'request tracking',
      'demo dashboard',
      'CSV export',
    ],
    tools: ['HTML', 'CSS', 'JavaScript'],
    icon: 'code',
    device: 'laptop',
    repoUrl: 'https://github.com/Mark-hiram/murang-a-public-service-request',
    liveUrl: 'https://murang-a-public-service-request.vercel.app/',
  },
  {
    id: 'hudumalink',
    title: 'HudumaLink',
    category: 'Web App',
    year: '2026',
    description:
      'A front-end prototype of a public service request portal. Citizens can report an issue and track it, and a demo admin dashboard updates its status. Data is saved only in the browser. It is not an official government service.',
    features: [
      'demo sign-in',
      'issue reporting with optional photo',
      'tracking numbers',
      'admin dashboard',
      'status filters',
      'help centre',
    ],
    tools: ['HTML', 'CSS', 'JavaScript'],
    icon: 'layers',
    device: 'laptop',
    repoUrl: 'https://github.com/Mark-hiram/hudumalink_public_service_request_system',
    liveUrl: 'https://hudumalinkpublicservicerequestsyste.vercel.app/',
  },
];

export const HAS_REAL_PROJECTS = PROJECTS.some(
  (project) => !hasPlaceholder(project.title) && Boolean(project.title.trim())
);

export const DOORS: DoorConfig[] = [
  {
    id: 'projects',
    label: 'Projects',
    plateNumber: '01',
    doorBg: 'bg-[#1E3A8A] dark:bg-[#1E3A8A]',
    doorAccent: 'border-[#93C5FD]/40',
    summary: 'Software builds, machine learning explorations, and quantitative case studies.',
    insideList: [],
  },
  {
    id: 'skills',
    label: 'Skills',
    plateNumber: '02',
    doorBg: 'bg-[#115E59] dark:bg-[#0F514D]',
    doorAccent: 'border-[#5EEAD4]/40',
    summary: 'Coding, machine learning, data analysis, IoT & CCTV systems, and graphical design.',
    insideList: [
      'Machine Learning & Data Analysis',
      'IoT, Networking & CCTV Systems',
      'VS Code, GitHub, XAMPP & Photoshop',
    ],
  },
  {
    id: 'gallery',
    label: 'Gallery',
    plateNumber: '03',
    doorBg: 'bg-[#881337] dark:bg-[#7F1D3A]',
    doorAccent: 'border-[#FDA4AF]/40',
    summary: 'Studio portraits and outdoor photography.',
    insideList: [
      'Studio & Outdoor Photography',
    ],
  },
  {
    id: 'certificates',
    label: 'Certificates',
    plateNumber: '04',
    doorBg: 'bg-[#312E81] dark:bg-[#2E2B7A]',
    doorAccent: 'border-[#A5B4FC]/40',
    summary: 'BSc degree, ALX Africa programs, Cisco Networking Academy, JKF & hospital recommendation, and academic awards.',
    insideList: [
      'BSc Mathematics & CS (Second Class Lower)',
      'ALX, JKF & 4x Cisco Credentials',
      'ICT Recommendation, Packages & KCSE',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'software-systems',
    domain: 'Software, Systems & Design',
    subtitle: 'Coding, ICT infrastructure, and visual tooling',
    items: [
      { name: 'Coding & System Design', context: 'Visual Studio Code · GitHub · XAMPP' },
      { name: 'IoT & Network Administration', context: 'Telecommunication & Information Systems' },
      { name: 'CCTV & Intercom Systems', context: 'Installation, Configuration & Footage Recovery' },
      { name: 'Graphical Design & Publishing', context: 'Adobe Photoshop · Photoshop Express · Canva · MS Office' },
    ],
  },
  {
    id: 'data-ml',
    domain: 'Data Analysis & Machine Learning',
    subtitle: 'Collection, management, and analytical modelling',
    items: [
      { name: 'Machine Learning', context: 'Applied Model Exploration & Prediction' },
      { name: 'Data Collection & Analysis', context: 'Structured Data Handling & Reporting' },
      { name: 'Data Management', context: 'Hospital & Education ICT Record Systems' },
      { name: 'ADS Software', context: 'Technical Simulation & Analysis Tooling' },
    ],
  },
  {
    id: 'math-communication',
    domain: 'Mathematics, Support & Languages',
    subtitle: 'Problem solving, training, and teamwork',
    items: [
      { name: 'Mathematics & Computer Science', context: 'BSc Foundation · Meru University of Science and Technology' },
      { name: 'User Training & ICT Support', context: 'Guiding Teachers, Students & Hospital Staff' },
      { name: 'Interpersonal & Teamwork', context: 'Supervisory & Collaborative Delivery' },
      { name: 'Languages', context: 'English (Professional) · Kiswahili (Professional) · Kikuyu (Native)' },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-photo-1',
    title: 'Studio Portrait — Blue Backdrop',
    kind: 'photo',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_23.45.27__2__0921c693.jpeg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-photo-2',
    title: 'Studio Portrait — Direct Gaze',
    kind: 'photo',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_23.45.27__1__53a29593.jpeg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-photo-3',
    title: 'Studio Portrait — Window Light',
    kind: 'photo',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_23.45.27_7b824b59.jpeg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-photo-4',
    title: 'Formal Attire — Navy Blazer',
    kind: 'photo',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_23.45.26__2__64a284fe.jpeg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-photo-5',
    title: 'At the National Treasury & Internal Audit',
    kind: 'photo',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_23.45.26__1__6f8b0c85.jpeg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-photo-6',
    title: 'Outdoor Rooftop — Casual',
    kind: 'photo',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_23.45.25__1__d3d33f58.jpeg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-photo-7',
    title: 'Outdoor Rooftop — On a Call',
    kind: 'photo',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_23.45.25_a73a2738.jpeg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-photo-8',
    title: 'Outdoor Rooftop — Portrait',
    kind: 'photo',
    image: '/assets/aistudio/WhatsApp_Image_2026-11-28_at_23.45.23_82036131.jpeg',
    aspect: 'aspect-[4/3]',
  },
];

export const STORY_ENTRIES: StoryEntry[] = [
  {
    id: 'story-education',
    year: '2020 – 2024',
    type: 'Education',
    title: 'BSc in Mathematics and Computer Science',
    organisation: 'Meru University of Science and Technology',
    location: 'Meru, Kenya',
    summary:
      'Started 5 November 2020 and graduated 4 October 2024 (Second Class Honours, Lower Division), building a strong foundation in mathematics, coding, machine learning, and telecommunication & information systems.',
    highlights: [
      'Bachelor of Science in Mathematics and Computer Science (Cert. No. 6671)',
      'Foundation in telecommunication, information systems, IoT, and machine learning',
    ],
  },
  {
    id: 'story-hospital',
    year: '05/2023 – 08/2023',
    type: 'Experience',
    title: 'Attaché (IT Specialist)',
    organisation: 'Nyeri Provincial General Hospital',
    location: 'Nyeri, Kenya',
    summary:
      'Delivered hospital-wide IT support, network administration, data management, and hardware/security infrastructure maintenance.',
    highlights: [
      'End-user support in the Hospital Management Information System & Windows environment',
      'Computer repair, software installation, CCTV & intercom installation and footage recovery',
    ],
  },
  {
    id: 'story-smiles',
    year: '09/2023 – 12/2023',
    type: 'Experience',
    title: 'Cyber Manager',
    organisation: 'Smiles Hub',
    location: 'Nyeri, Kenya',
    summary:
      'Managed daily digital service operations, desktop publishing, client assistance, and workstation administration.',
    highlights: [
      'Desktop publishing (MS Office suite), software installation, and online cyber services',
      'M-Pesa services, gaming station control, and customer service management',
    ],
  },
  {
    id: 'story-gipps',
    year: '05/2024 – 12/2024',
    type: 'Experience',
    title: 'Supervisor',
    organisation: 'Gipps Hardware',
    location: 'Nyeri, Kenya',
    summary:
      'Oversaw store operations, inventory tracking, customer service, and security camera systems.',
    highlights: [
      'Cashier operations, stock control, and customer service',
      'CCTV installation, repair, and footage recovery',
    ],
  },
  {
    id: 'story-moe',
    year: '02/2025 – 02/2026',
    type: 'Experience',
    title: 'Internship — ICT Officer',
    organisation: 'MOE-Tetu Subcounty',
    location: 'Tetu, Nyeri, Kenya',
    summary:
      'Provided subcounty-level ICT technical support across schools and administrative programs, maintaining hardware, networks, e-learning tools, and documentation.',
    highlights: [
      'Installed and maintained computers, projectors, IoT devices, CCTV systems, and network connectivity',
      'Supported e-learning platforms, data handling/management, user training, and system reporting',
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-degree',
    title: 'Bachelor of Science in Mathematics and Computer Science',
    issuer: 'Meru University of Science and Technology',
    year: '4 Oct 2024',
    credentialId: 'Second Class Honours (Lower Division) · Cert No. 6671',
    focus: 'Mathematics, Computer Science, Telecommunication & Information Systems',
    attachmentUrl: '/assets/aistudio/my_degree_certificate__0fa0f094.pdf',
    attachmentName: 'BSc Degree Certificate',
    attachmentType: 'pdf',
  },
  {
    id: 'cert-alx-gd',
    title: 'Graphic Design — Certificate of Achievement',
    issuer: 'ALX Africa',
    year: '11 Jul 2026',
    credentialId: 'ID: 198c4f17-6ac0-4f3e-a0e9-0529de1f7e6b',
    focus: 'Graduated from the ALX Graphic Design program meeting all course and assessment requirements',
    verifyUrl: 'https://ehub.alxafrica.com/ob3/verify-certificate/198c4f17-6ac0-4f3e-a0e9-0529de1f7e6b',
    attachmentUrl: '/assets/aistudio/graphics_design_certificate__64902e8a.pdf',
    attachmentName: 'ALX Graphic Design Certificate',
    attachmentType: 'pdf',
  },
  {
    id: 'cert-alx-pf',
    title: 'Professional Foundations — Certificate of Completion',
    issuer: 'ALX Africa',
    year: '26 May 2026',
    credentialId: 'ID: 2FhZYprx7P',
    focus: 'Professional Development Skills for the Digital Age',
    verifyUrl: 'https://savanna.alxafrica.com/certificates/2FhZYprx7P',
    attachmentUrl: '/assets/aistudio/ALX_foundations_certificate___1__compressed_e7624da5.pdf',
    attachmentName: 'ALX Professional Foundations Certificate',
    attachmentType: 'pdf',
  },
  {
    id: 'cert-jkf',
    title: 'Certificate of Participation — Elimu Scholarship Selection',
    issuer: 'The Jomo Kenyatta Foundation & Ministry of Education',
    year: '13 Jan 2026',
    credentialId: 'Nyeri DCC Boardroom · Supported by GPE & The World Bank',
    focus: 'Participated in the Elimu Scholarship Program Selection Process',
    attachmentUrl: '/assets/aistudio/jkf_certificate__fea9962e.pdf',
    attachmentName: 'JKF Certificate of Participation',
    attachmentType: 'pdf',
  },
  {
    id: 'cert-rec-nyeri',
    title: 'ICT Attachment Recommendation Letter',
    issuer: 'Nyeri County Referral Hospital (Dept. of Health Services)',
    year: '16 Aug 2023',
    credentialId: 'Ref: PGH/NYI/ADM/1/55/VOL.V/(103)',
    focus: 'Commendation for computer repair, network admin, HMIS support, CCTV & intercom installation (15 May – 7 Jul 2023)',
    attachmentUrl: '/assets/aistudio/my_recommendation_letter__3a753269.pdf',
    attachmentName: 'Hospital ICT Recommendation Letter',
    attachmentType: 'pdf',
  },
  {
    id: 'cert-cisco-sec',
    title: 'Security and Connectivity Support',
    issuer: 'Cisco Networking Academy',
    year: '31 Oct 2026',
    credentialId: 'Cert ID: 609760ad-8fae-4d72-bb69-ca835a8d20f0',
    focus: 'Network security fundamentals and connectivity troubleshooting',
    attachmentUrl: '/assets/aistudio/MY_ICT_CERTIFICATES_b4023bc9.pdf#page=6',
    attachmentName: 'Cisco Security and Connectivity Support',
    attachmentType: 'pdf',
  },
  {
    id: 'cert-cisco-hw',
    title: 'Hardware and Upgrade Support',
    issuer: 'Cisco Networking Academy',
    year: '17 Oct 2026',
    credentialId: 'Cert ID: 33cd51cf-1fc8-4718-a5f1-fcbeb91b369a',
    focus: 'Computer hardware components, upgrades, and technical diagnostics',
    attachmentUrl: '/assets/aistudio/MY_ICT_CERTIFICATES_b4023bc9.pdf#page=3',
    attachmentName: 'Cisco Hardware and Upgrade Support',
    attachmentType: 'pdf',
  },
  {
    id: 'cert-cisco-support',
    title: 'IT Customer Support Basics',
    issuer: 'Cisco Networking Academy',
    year: '16 Oct 2026',
    credentialId: 'Cert ID: 18873ded-9460-41ee-a5d1-531151499331',
    focus: 'End-user troubleshooting workflows and professional IT service delivery',
    attachmentUrl: '/assets/aistudio/MY_ICT_CERTIFICATES_b4023bc9.pdf#page=4',
    attachmentName: 'Cisco IT Customer Support Basics',
    attachmentType: 'pdf',
  },
  {
    id: 'cert-cisco-pt',
    title: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    year: '15 Oct 2026',
    credentialId: 'Cert ID: 04dfce1d-39a4-4ac5-852d-1ca31eed996b',
    focus: 'Network topology simulation, device configuration, and packet inspection',
    attachmentUrl: '/assets/aistudio/MY_ICT_CERTIFICATES_b4023bc9.pdf#page=5',
    attachmentName: 'Cisco Packet Tracer Certificate',
    attachmentType: 'pdf',
  },
  {
    id: 'cert-packages',
    title: 'ICT & Computer Packages Certificate',
    issuer: 'Muguru Boys High School (Kangema)',
    year: '28 Nov 2019',
    credentialId: 'Adm No: 3407 · Distinctions (MS Word & Publisher), Credit Pass (Windows, Excel, Access, PowerPoint, Internet)',
    focus: 'Introduction to Computers, MS Office Suite, Desktop Publishing & 24 WPM Typing',
    attachmentUrl: '/assets/aistudio/computer_packages_certificate_25e5092c.pdf',
    attachmentName: 'Computer Packages Certificate',
    attachmentType: 'pdf',
  },
  {
    id: 'cert-kcse',
    title: 'Kenya Certificate of Secondary Education (K.C.S.E)',
    issuer: 'Kenya National Examinations Council · Muguru Secondary School',
    year: '2019',
    credentialId: 'Mean Grade C+ (Plus) · Computer Studies B+, Maths B- · KCSE/19 3903533',
    focus: 'Eight subjects examined including Computer Studies (B+), Mathematics (B-), Geography (B-), CRE (B-), English & Kiswahili (C+)',
    attachmentUrl: '/assets/aistudio/my_kcse_certificate_2e6000c3.pdf',
    attachmentName: 'KCSE Certificate',
    attachmentType: 'pdf',
  },
  {
    id: 'cert-kcpe',
    title: 'Kenya Certificate of Primary Education (K.C.P.E)',
    issuer: '[PRIMARY SCHOOL NAME]',
    year: '01/2007 – 10/2015',
    credentialId: 'Achieved B',
    focus: 'Primary Education Qualification',
  },
];

export const CLIENT_FEEDBACK: ClientFeedbackItem[] = [];
