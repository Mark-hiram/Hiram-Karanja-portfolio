export type DoorId = 'projects' | 'skills' | 'gallery' | 'certificates';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tools: string[];
  device: 'laptop' | 'phone';
  image: string;
  imageAlt: string;
  liveUrlLabel: string;
  repoUrlLabel: string;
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
  caption: string;
  date: string;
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
  isCustom?: boolean;
}

export const PROFILE = {
  name: 'Hiram Karanja Wangari',
  discipline: 'BSc Mathematics & Computer Science Graduate',
  university: 'Meru University of Science and Technology',
  graduationYear: '2023',
  email: 'wangarihiramkaranja@gmail.com',
  phone: '0115868897',
  location: 'Nyeri, Kenya',
  availability: '[AVAILABILITY STATUS]',
  cvPdfUrl: '/assets/aistudio/my_final_updated_cv_a15c3185.pdf',
  heroImage: '/src/assets/images/hero_graduate_portrait_1795893969649.jpg',
  flipRoles: ['Software Developer', 'Data Analyst', 'Maths Tutor'] as const,
};

export const DOORS: DoorConfig[] = [
  {
    id: 'projects',
    label: 'Projects',
    plateNumber: '01',
    doorBg: 'bg-[#1E3A8A] dark:bg-[#1E3A8A]',
    doorAccent: 'border-[#93C5FD]/40',
    summary: 'Software builds, machine learning explorations, and quantitative case studies.',
    insideList: [
      '[PROJECT 1 NAME]',
      '[PROJECT 2 NAME]',
      '[PROJECT 3 NAME]',
    ],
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
    summary: 'Photography, visual plates, and graphical design highlights.',
    insideList: [
      '[CAMPUS & FIELD SNAPSHOTS]',
      'Geometric Graph Plates',
      '[DESIGN & PHOTOGRAPHY STILLS]',
    ],
  },
  {
    id: 'certificates',
    label: 'Certificates',
    plateNumber: '04',
    doorBg: 'bg-[#312E81] dark:bg-[#2E2B7A]',
    doorAccent: 'border-[#A5B4FC]/40',
    summary: 'BSc degree, ALX Africa programs, Cisco Networking Academy credentials, and academic awards.',
    insideList: [
      'BSc Mathematics & CS (Second Class)',
      'ALX Graphic Design & Foundations',
      '4x Cisco Networking Academy',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-1',
    title: '[PROJECT 1 NAME]',
    category: '[SOFTWARE DEVELOPMENT · CODING]',
    year: '[YEAR]',
    description:
      '[Describe your software engineering or IoT project, the problem solved, and your implementation approach.]',
    tools: ['Visual Studio Code', 'GitHub', 'XAMPP', '[TOOL 4]'],
    device: 'laptop',
    image: '/src/assets/images/project_software_ui_1795893970638.jpg',
    imageAlt: 'Laptop interface preview for [PROJECT 1 NAME]',
    liveUrlLabel: '[LIVE DEMO LINK]',
    repoUrlLabel: '[SOURCE REPOSITORY]',
  },
  {
    id: 'project-2',
    title: '[PROJECT 2 NAME]',
    category: '[MATHEMATICS · SYSTEM DESIGN]',
    year: '[YEAR]',
    description:
      '[Describe how this project applies mathematical problem-solving, tutoring workflows, or interactive graphical design.]',
    tools: ['[TOOL 1]', 'Canva', 'Adobe Photoshop', '[TOOL 4]'],
    device: 'phone',
    image: '/src/assets/images/project_mobile_math_1795893971291.jpg',
    imageAlt: 'Mobile interface preview for [PROJECT 2 NAME]',
    liveUrlLabel: '[LIVE DEMO LINK]',
    repoUrlLabel: '[SOURCE REPOSITORY]',
  },
  {
    id: 'project-3',
    title: '[PROJECT 3 NAME]',
    category: '[DATA ANALYSIS · MACHINE LEARNING]',
    year: '[YEAR]',
    description:
      '[Summarize your data collection, machine learning model, or statistical analysis workflow and key findings.]',
    tools: ['Machine Learning', 'Data Analysis', 'ADS Software', '[TOOL 4]'],
    device: 'laptop',
    image: '/src/assets/images/project_data_analytics_1795893971246.jpg',
    imageAlt: 'Laptop dashboard preview for [PROJECT 3 NAME]',
    liveUrlLabel: '[LIVE DEMO LINK]',
    repoUrlLabel: '[SOURCE REPOSITORY]',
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
    id: 'gal-1',
    title: '[PHOTO 1 TITLE]',
    caption: '[CAPTION 1 — Campus / Field Location]',
    date: '[DATE / YEAR]',
    kind: 'photo',
    image: '/src/assets/images/gallery_campus_arch_1795893971966.jpg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-2',
    title: '[PHOTO 2 TITLE]',
    caption: '[CAPTION 2 — Study & Coding Desk]',
    date: '[DATE / YEAR]',
    kind: 'photo',
    image: '/src/assets/images/gallery_study_desk_1795893972400.jpg',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    title: 'Harmonic Decomposition Study',
    caption: '[CAPTION 3 — Visual study of Fourier partial sums & phase symmetry]',
    date: '[DATE / YEAR]',
    kind: 'plate',
    plateVariant: 'fourier',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Voronoi Tessellation Plate',
    caption: '[CAPTION 4 — Spatial partitioning diagram]',
    date: '[DATE / YEAR]',
    kind: 'plate',
    plateVariant: 'voronoi',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'Vector Field Topology',
    caption: '[CAPTION 5 — Phase portrait equilibrium trajectories]',
    date: '[DATE / YEAR]',
    kind: 'plate',
    plateVariant: 'topology',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: 'Graph Adjacency Lattice',
    caption: '[CAPTION 6 — Combinatorial network projection]',
    date: '[DATE / YEAR]',
    kind: 'plate',
    plateVariant: 'lattice',
    aspect: 'aspect-[4/3]',
  },
];

export const STORY_ENTRIES: StoryEntry[] = [
  {
    id: 'story-education',
    year: '2020 – 2023',
    type: 'Education',
    title: 'BSc in Mathematics and Computer Science',
    organisation: 'Meru University of Science and Technology',
    location: 'Meru, Kenya',
    summary:
      'Started 5 November 2020 and graduated 4 October 2023 (Achieved Second Class), building a strong foundation in mathematics, coding, machine learning, and telecommunication & information systems.',
    highlights: [
      'Bachelor of Science in Mathematics and Computer Science',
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
    year: '11/2020 – 10/2024',
    credentialId: 'Achieved Second Class',
    focus: 'Mathematics, Computer Science, Telecommunication & Information Systems',
  },
  {
    id: 'cert-alx-gd',
    title: 'Graphic Design — Certificate of Achievement',
    issuer: 'ALX Africa',
    year: '11 Jul 2026',
    credentialId: 'ID: 198c4f17-6ac0-4f3e-a0e9-0529de1f7e6b',
    focus: 'Graduated from the ALX Graphic Design program meeting all course and assessment requirements',
    verifyUrl: 'https://ehub.alxafrica.com/ob3/verify-certificate/198c4f17-6ac0-4f3e-a0e9-0529de1f7e6b',
    attachmentUrl: '/assets/aistudio/MY_ICT_CERTIFICATES_b4023bc9.pdf#page=1',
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
    attachmentUrl: '/assets/aistudio/MY_ICT_CERTIFICATES_b4023bc9.pdf#page=2',
    attachmentName: 'ALX Professional Foundations Certificate',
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
    title: 'Computer Packages',
    issuer: '[ISSUING INSTITUTION]',
    year: '10/2019 – 11/2019',
    credentialId: 'Achieved Credit',
    focus: 'MS Office Suite, Desktop Publishing & Windows Environment',
  },
  {
    id: 'cert-kcse',
    title: 'Kenya Certificate of Secondary Education (K.C.S.E)',
    issuer: '[SECONDARY SCHOOL NAME]',
    year: '02/2016 – 11/2019',
    credentialId: 'Achieved C+',
    focus: 'Secondary Education Qualification',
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
