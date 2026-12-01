import { DoorId } from './portfolioData';

export type Language = 'en' | 'sw';

export interface TranslationContent {
  skipToContent: string;
  nav: {
    home: string;
    projects: string;
    services: string;
    skills: string;
    gallery: string;
    myStory: string;
    whyBookMe: string;
    faq: string;
    contact: string;
    langSwitchLabel: string;
    openMenu: string;
    closeMenu: string;
    bookMe: string;
  };
  pullCord: {
    toLight: string;
    toDark: string;
  };
  hero: {
    greetingPrefix: string;
    iAmA: string;
    roles: [string, string, string];
    clickToFlip: string;
    bio: string;
    startProject: string;
    seeWork: string;
    bookMe: string;
    portraitAlt: string;
  };
  doors: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    clickToEnter: string;
    tapToEnter: string;
    openDoorLabel: (label: string) => string;
    insidePrefix: string;
    backToDoors: string;
    roomLabel: string;
    items: Record<
      DoorId,
      {
        label: string;
        summary: string;
        insideList: string[];
      }
    >;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    pageHeading: string;
    pageIntro: string;
    emptyNotice: string;
    allCategories: string;
    filterLabel: string;
    noCategoryMatches: string;
    featuresLabel: string;
    toolsLabel: string;
    roleLabel: string;
    impactLabel: string;
    problemLabel: string;
    whatIDidLabel: string;
    resultLabel: string;
    viewDetails: string;
    closeDetails: string;
    liveDemoLabel: string;
    codeLabel: string;
    items: Record<
      string,
      {
        title?: string;
        category?: string;
        description?: string;
        role?: string;
        impactStat?: string;
        features?: string[];
        problem?: string;
        whatIDid?: string;
        result?: string;
        liveUrlLabel?: string;
        repoUrlLabel?: string;
      }
    >;
  };
  skills: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    sortingLabel: string;
    sortingDone: string;
    replaySort: string;
    groups: Record<
      string,
      {
        domain: string;
        subtitle: string;
        items: { name: string; context: string }[];
      }
    >;
  };
  certificates: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    showingCount: (count: number) => string;
    verifyBtn: string;
    viewFileBtn: string;
    flipToDetails: string;
    flipBack: string;
    detailsAriaLabel: (title: string) => string;
    items: Record<
      string,
      {
        title: string;
        focus: string;
        credentialId?: string;
      }
    >;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    enlargeLabel: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
    items: Record<
      string,
      {
        title: string;
        caption: string;
      }
    >;
  };
  story: {
    eyebrow: string;
    heading: string;
    activeMarker: string;
    types: {
      Education: string;
      Experience: string;
    };
    entries: Record<
      string,
      {
        title: string;
        summary: string;
        highlights: string[];
      }
    >;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    emailPrefix: string;
    copyEmail: string;
    copied: string;
    emailCopiedToast: string;
    dismissToast: string;
    bookMe: string;
    availabilityLabel: string;
    academicLabel: string;
    locationLabel: string;
    socialLabel: string;
    socialAriaLabel: (name: string) => string;
    footerLinks: {
      home: string;
      doors: string;
      projects: string;
      services: string;
      skills: string;
      gallery: string;
      myStory: string;
      whyBookMe: string;
      faq: string;
    };
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    askForQuote: string;
    bookMe: string;
    quoteMessage: (serviceTitle: string) => string;
    items: {
      id: 'computer-repair' | 'software-installation' | 'network-setup' | 'cctv-installation' | 'graphic-design';
      title: string;
      description: string;
    }[];
  };
  whyBookMe: {
    heading: string;
    intro: string;
    reasons: { title: string; description: string }[];
    closingText: string;
    bookMe: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: {
      id: string;
      question: string;
      answer: string;
    }[];
  };
  booking: {
    title: string;
    subtitle: string;
    closeLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    services: {
      'computer-repair': string;
      'software-installation': string;
      'cctv-installation': string;
      'network-setup': string;
      'graphic-design': string;
      other: string;
    };
    dateLabel: string;
    locationLabel: string;
    locationPlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitBtn: string;
    whatsappNotice: string;
    openWhatsappAgain: string;
    errors: {
      nameRequired: string;
      serviceRequired: string;
      dateRequired: string;
      pastDate: string;
      locationRequired: string;
      detailsRequired: string;
    };
    waMessage: {
      intro: string;
      name: string;
      service: string;
      date: string;
      location: string;
      details: string;
    };
  };
  feedback: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    ratingLabel: string;
    starLabel: (star: number) => string;
    commentLabel: string;
    commentPlaceholder: string;
    publishLabel: string;
    submitBtn: string;
    whatsappNotice: string;
    openWhatsappAgain: string;
    approvedHeading: string;
    errors: {
      nameRequired: string;
      serviceRequired: string;
      ratingRequired: string;
      commentRequired: string;
    };
    waMessage: {
      intro: string;
      name: string;
      service: string;
      rating: string;
      comment: string;
      permission: string;
      permissionYes: string;
      permissionNo: string;
    };
  };
  backToTop: string;
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    skipToContent: 'Skip to content',
    nav: {
      home: 'Home',
      projects: 'Projects',
      services: 'Services',
      skills: 'Skills',
      gallery: 'Gallery',
      myStory: 'My Story',
      whyBookMe: 'Why Book Me',
      faq: 'FAQ',
      contact: 'Contact',
      langSwitchLabel: 'Switch language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      bookMe: 'Book me',
    },
    pullCord: {
      toLight: 'Pull cord to switch to light mode',
      toDark: 'Pull cord to switch to dark mode',
    },
    hero: {
      greetingPrefix: "Hi, I'm",
      iAmA: 'I am a',
      roles: ['Software Developer', 'Data Analyst', 'Maths Tutor'],
      clickToFlip: 'Click page to flip',
      bio: 'BSc Mathematics and Computer Science graduate with a foundation in telecommunication and information systems, experienced in machine learning, graphical design, IoT systems, coding, and ICT support.',
      startProject: 'Start a project',
      seeWork: 'See my work',
      bookMe: 'Book me',
      portraitAlt: 'Graduation portrait of Hiram Karanja Wangari',
    },
    doors: {
      eyebrow: 'Interactive Directory',
      heading: 'Choose a door to step inside',
      subtitle:
        'Hover or focus on any arch to peek inside. Click to swing it open and enter that section.',
      clickToEnter: 'Click to enter',
      tapToEnter: 'Tap to enter',
      openDoorLabel: (label) => `Open ${label}`,
      insidePrefix: 'Inside',
      backToDoors: 'Back to the doors',
      roomLabel: 'Room',
      items: {
        projects: {
          label: 'Projects',
          summary: 'Web apps for shopping and public service requests.',
          insideList: [],
        },
        skills: {
          label: 'Skills',
          summary:
            'Coding, machine learning, data analysis, IoT & CCTV systems, and graphical design.',
          insideList: [
            'Machine Learning & Data Analysis',
            'IoT, Networking & CCTV Systems',
            'VS Code, GitHub, XAMPP & Photoshop',
          ],
        },
        gallery: {
          label: 'Gallery',
          summary: 'Studio portraits and outdoor photography.',
          insideList: ['Studio & Outdoor Photography'],
        },
        certificates: {
          label: 'Certificates',
          summary:
            'BSc degree, ALX Africa programs, Cisco Networking Academy, JKF, and academic awards.',
          insideList: [
            'BSc Mathematics & CS (Second Class Lower)',
            'ALX, JKF & 4x Cisco Credentials',
            'Computer Packages, KCSE & KCPE',
          ],
        },
      },
    },
    projects: {
      eyebrow: 'Selected Work',
      heading: 'My Projects',
      subtitle:
        'Practical work where I use technology and problem solving to meet real needs.',
      pageHeading: 'My Projects',
      pageIntro:
        'Practical work where I use technology and problem solving to meet real needs.',
      emptyNotice: 'Projects coming soon',
      allCategories: 'All',
      filterLabel: 'Filter projects by category',
      noCategoryMatches: 'No projects in this category yet.',
      featuresLabel: 'Features',
      toolsLabel: 'Tools & Stack',
      roleLabel: 'Role',
      impactLabel: 'Impact',
      problemLabel: 'Problem',
      whatIDidLabel: 'What I did',
      resultLabel: 'Result',
      viewDetails: 'View problem, work & result',
      closeDetails: 'Close project details',
      liveDemoLabel: 'Live demo',
      codeLabel: 'Code',
      items: {},
    },
    skills: {
      eyebrow: 'Capabilities',
      heading: 'Core tools & mathematical foundations',
      subtitle:
        'Structured across software engineering, quantitative analysis, and mathematical communication.',
      sortingLabel: 'Capability index',
      sortingDone: 'Sorted',
      replaySort: 'Replay sort',
      groups: {
        'software-systems': {
          domain: 'Software, Systems & Design',
          subtitle: 'Coding, ICT infrastructure, and visual tooling',
          items: [
            { name: 'Coding & System Design', context: 'Visual Studio Code · GitHub · XAMPP' },
            { name: 'IoT & Network Administration', context: 'Telecommunication & Information Systems' },
            { name: 'CCTV & Intercom Systems', context: 'Installation, Configuration & Footage Recovery' },
            { name: 'Graphical Design & Publishing', context: 'Adobe Photoshop · Photoshop Express · Canva · MS Office' },
          ],
        },
        'data-ml': {
          domain: 'Data Analysis & Machine Learning',
          subtitle: 'Collection, management, and analytical modelling',
          items: [
            { name: 'Machine Learning', context: 'Applied Model Exploration & Prediction' },
            { name: 'Data Collection & Analysis', context: 'Structured Data Handling & Reporting' },
            { name: 'Data Management', context: 'Hospital & Education ICT Record Systems' },
            { name: 'ADS Software', context: 'Technical Simulation & Analysis Tooling' },
          ],
        },
        'math-communication': {
          domain: 'Mathematics, Support & Languages',
          subtitle: 'Problem solving, training, and teamwork',
          items: [
            { name: 'Mathematics & Computer Science', context: 'BSc Foundation · Meru University of Science and Technology' },
            { name: 'User Training & ICT Support', context: 'Guiding Teachers, Students & Hospital Staff' },
            { name: 'Interpersonal & Teamwork', context: 'Supervisory & Collaborative Delivery' },
            { name: 'Languages', context: 'English (Professional) · Kiswahili (Professional) · Kikuyu (Native)' },
          ],
        },
      },
    },
    certificates: {
      eyebrow: 'Credentials',
      heading: 'Academic & technical certificates',
      subtitle:
        'Verified qualifications from academic records, ALX Africa, Cisco Networking Academy, and JKF.',
      showingCount: (count) =>
        `Showing ${count} credential${count === 1 ? '' : 's'}`,
      verifyBtn: 'Verify',
      viewFileBtn: 'View file',
      flipToDetails: 'Click or tap for details',
      flipBack: 'Flip back',
      detailsAriaLabel: (title) => `Show details for ${title}`,
      items: {},
    },
    gallery: {
      eyebrow: 'Visual Archive',
      heading: 'Photography',
      subtitle: 'Click any photo to open the full-resolution lightbox view.',
      enlargeLabel: 'Enlarge',
      closeLabel: 'Close enlarged gallery image',
      prevLabel: 'Previous image',
      nextLabel: 'Next image',
      items: {},
    },
    story: {
      eyebrow: 'My Story',
      heading: "Let's go back in time",
      activeMarker: 'Active Timeline Marker',
      types: {
        Education: 'Education',
        Experience: 'Experience',
      },
      entries: {},
    },
    contact: {
      eyebrow: 'Contact',
      heading: "Got a problem? Let's solve it together.",
      subtitle:
        "Whether it's a software build, an analytical study, or one-to-one mathematics tutoring, reach out directly below.",
      emailPrefix: 'Email',
      copyEmail: 'Copy Email to Clipboard',
      copied: 'Copied',
      emailCopiedToast: 'Email copied to clipboard',
      dismissToast: 'Dismiss notification',
      bookMe: 'Book me',
      availabilityLabel: 'Availability Status',
      academicLabel: 'Academic Background',
      locationLabel: 'Location',
      socialLabel: 'Social Media',
      socialAriaLabel: (name) => `${name} profile (opens in a new tab)`,
      footerLinks: {
        home: 'Home',
        doors: 'Doors',
        projects: 'Projects',
        services: 'Services',
        skills: 'Skills',
        gallery: 'Gallery',
        myStory: 'My Story',
        whyBookMe: 'Why Book Me',
        faq: 'FAQ',
      },
    },
    services: {
      eyebrow: 'Services',
      heading: 'Practical technical & design services',
      subtitle:
        'Ask for a quote via WhatsApp or book a service directly using the booking form.',
      askForQuote: 'Ask for a quote',
      bookMe: 'Book me',
      quoteMessage: (serviceTitle) =>
        `Hello Hiram, I would like to ask for a quote for ${serviceTitle}.`,
      items: [
        {
          id: 'computer-repair',
          title: 'Computer repair',
          description:
            'Hardware troubleshooting, upgrades, and repairs to restore reliable computer performance.',
        },
        {
          id: 'software-installation',
          title: 'Software installation',
          description:
            'Clean installation and setup of operating systems, office suites, and essential applications.',
        },
        {
          id: 'network-setup',
          title: 'Network setup',
          description:
            'Configuration and troubleshooting of home, school, or office network connectivity.',
        },
        {
          id: 'cctv-installation',
          title: 'CCTV installation',
          description:
            'Security camera installation, configuration, repairs, and recorded footage recovery.',
        },
        {
          id: 'graphic-design',
          title: 'Graphic design',
          description:
            'Visual materials, posters, and desktop publishing created with Photoshop, Canva, and MS Office.',
        },
      ],
    },
    whyBookMe: {
      heading: 'Why book me?',
      intro: "Tech problems are stressful. Fixing them shouldn't be.",
      reasons: [
        {
          title: 'I listen first.',
          description:
            'You explain the problem in your own words, and I find out what you need before suggesting anything.',
        },
        {
          title: 'Plain language.',
          description:
            "You'll understand what went wrong and what I'm doing about it, without confusing jargon.",
        },
        {
          title: 'Price before work.',
          description:
            'We agree on the cost before I start, so there are no surprises.',
        },
        {
          title: 'I fix the cause.',
          description:
            'I look for why it happened, to reduce the chance of it coming back.',
        },
        {
          title: 'Your privacy matters.',
          description:
            'Your files, photos and passwords are yours. I only access what the job requires.',
        },
        {
          title: 'Honest advice.',
          description:
            "If something isn't worth repairing, or is beyond my skills, I'll tell you.",
        },
        {
          title: 'You leave knowing more.',
          description:
            "I'll share simple tips to keep your equipment working well.",
        },
      ],
      closingText: "Ready? Tell me what's wrong, and let's solve it.",
      bookMe: 'Book me',
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'Frequently asked questions',
      subtitle: 'Quick answers on booking a service, agreeing on pricing, and getting in touch.',
      items: [
        {
          id: 'how-to-book',
          question: 'How do I book a service?',
          answer:
            'Click any "Book me" button on this site, choose the service you need, select your preferred date, add your location and short details, and submit the form to open your prepared booking message in WhatsApp.',
        },
        {
          id: 'how-pricing-agreed',
          question: 'How is pricing agreed?',
          answer:
            'You explain what you need first, and we agree on the cost before any work starts. You can click "Ask for a quote" on any service or send your details through the booking form so everything is clear upfront.',
        },
        {
          id: 'how-to-contact',
          question: 'How can I contact you?',
          answer:
            'You can reach me by email, phone, or WhatsApp in the Contact section below, or click the floating WhatsApp button at the bottom of the screen to start a chat directly.',
        },
      ],
    },
    booking: {
      title: 'Book a service',
      subtitle: 'Fill in the details below and continue in WhatsApp to send your request.',
      closeLabel: 'Close booking form',
      nameLabel: 'Your name *',
      namePlaceholder: 'Enter your full name',
      serviceLabel: 'Service needed *',
      servicePlaceholder: 'Select a service',
      services: {
        'computer-repair': 'Computer repair',
        'software-installation': 'Software installation',
        'cctv-installation': 'CCTV installation',
        'network-setup': 'Network setup',
        'graphic-design': 'Graphic design',
        other: 'Other',
      },
      dateLabel: 'Preferred date *',
      locationLabel: 'Location *',
      locationPlaceholder: 'e.g. Nyeri Town',
      detailsLabel: 'Short details *',
      detailsPlaceholder: 'Briefly describe the task, device, or setup needed...',
      submitBtn: 'Continue to WhatsApp',
      whatsappNotice: 'Message prepared. Press send in WhatsApp.',
      openWhatsappAgain: 'Open WhatsApp',
      errors: {
        nameRequired: 'Please enter your name.',
        serviceRequired: 'Please select a service.',
        dateRequired: 'Please choose a preferred date.',
        pastDate: 'Please select today or a future date.',
        locationRequired: 'Please enter your location.',
        detailsRequired: 'Please add short details about your request.',
      },
      waMessage: {
        intro: 'Hello Hiram, I would like to book a service:',
        name: 'Name',
        service: 'Service',
        date: 'Preferred date',
        location: 'Location',
        details: 'Details',
      },
    },
    feedback: {
      eyebrow: 'Client Feedback',
      heading: 'Share your experience',
      subtitle:
        'Worked with me on a repair, installation, network setup, or design? Send your feedback directly via WhatsApp.',
      nameLabel: 'Your name *',
      namePlaceholder: 'Enter your name',
      serviceLabel: 'Service received *',
      servicePlaceholder: 'Select the service received',
      ratingLabel: 'Star rating *',
      starLabel: (star) => `${star} out of 5 stars`,
      commentLabel: 'Comment *',
      commentPlaceholder: 'Share how the service went...',
      publishLabel: 'You may publish my feedback',
      submitBtn: 'Send feedback via WhatsApp',
      whatsappNotice: 'Press send in WhatsApp to complete your feedback.',
      openWhatsappAgain: 'Open WhatsApp',
      approvedHeading: 'Approved client feedback',
      errors: {
        nameRequired: 'Please enter your name.',
        serviceRequired: 'Please select the service you received.',
        ratingRequired: 'Please choose a star rating from 1 to 5.',
        commentRequired: 'Please write a short comment.',
      },
      waMessage: {
        intro: 'Hello Hiram, here is my client feedback:',
        name: 'Name',
        service: 'Service received',
        rating: 'Rating',
        comment: 'Comment',
        permission: 'Publish permission',
        permissionYes: 'Yes — you may publish my feedback',
        permissionNo: 'No — keep my feedback private',
      },
    },
    backToTop: 'Back to top',
  },
  sw: {
    skipToContent: 'Ruka hadi kwenye maudhui',
    nav: {
      home: 'Nyumbani',
      projects: 'Miradi',
      services: 'Huduma',
      skills: 'Ujuzi',
      gallery: 'Picha',
      myStory: 'Hadithi Yangu',
      whyBookMe: 'Kwa Nini Mimi',
      faq: 'Maswali',
      contact: 'Wasiliana',
      langSwitchLabel: 'Badilisha lugha',
      openMenu: 'Fungua menyu ya urambazaji',
      closeMenu: 'Funga menyu ya urambazaji',
      bookMe: 'Weka miadi',
    },
    pullCord: {
      toLight: 'Vuta kamba kubadili kuwa mwanga',
      toDark: 'Vuta kamba kubadili kuwa giza',
    },
    hero: {
      greetingPrefix: 'Habari, mimi ni',
      iAmA: 'Mimi ni',
      roles: ['Msanidi Programu', 'Mchambuzi wa Data', 'Mkufunzi wa Hisabati'],
      clickToFlip: 'Bofya ukurasa kugeuza',
      bio: 'Mhitimu wa Shahada ya Kwanza ya Hisabati na Sayansi ya Kompyuta mwenye msingi katika mawasiliano ya simu na mifumo ya habari, mwenye uzoefu katika ujifunzaji wa mashine, ubunifu wa picha, mifumo ya IoT, uandishi wa msimbo, na usaidizi wa TEHAMA.',
      startProject: 'Anza mradi',
      seeWork: 'Tazama kazi zangu',
      bookMe: 'Weka miadi',
      portraitAlt: 'Picha ya mahafali ya Hiram Karanja Wangari',
    },
    doors: {
      eyebrow: 'Orodha ya Maingiliano',
      heading: 'Chagua mlango uingie ndani',
      subtitle:
        'Elekeza kipanya au chagua tao lolote kuchungulia ndani. Bofya kufungua na kuingia kwenye sehemu hiyo.',
      clickToEnter: 'Bofya kuingia',
      tapToEnter: 'Gusa kuingia',
      openDoorLabel: (label) => `Fungua ${label}`,
      insidePrefix: 'Ndani ya',
      backToDoors: 'Rudi kwenye milango',
      roomLabel: 'Chumba',
      items: {
        projects: {
          label: 'Miradi',
          summary: 'Web apps for shopping and public service requests.',
          insideList: [],
        },
        skills: {
          label: 'Ujuzi',
          summary:
            'Uandishi wa msimbo, ujifunzaji wa mashine, uchambuzi wa data, mifumo ya IoT na CCTV, na ubunifu wa picha.',
          insideList: [
            'Ujifunzaji wa Mashine na Uchambuzi wa Data',
            'IoT, Mtandao na Mifumo ya CCTV',
            'VS Code, GitHub, XAMPP na Photoshop',
          ],
        },
        gallery: {
          label: 'Picha',
          summary: 'Picha za studio na picha za nje.',
          insideList: ['Picha za Studio na Nje'],
        },
        certificates: {
          label: 'Vyeti',
          summary:
            'Shahada ya Chuo Kikuu, vyeti vya ALX Africa, Cisco Networking Academy, JKF, na vyeti vya masomo.',
          insideList: [
            'BSc Hisabati na Sayansi ya Kompyuta',
            'ALX, JKF na Vyeti 4 vya Cisco',
            'Computer Packages, KCSE na KCPE',
          ],
        },
      },
    },
    projects: {
      eyebrow: 'Kazi Teule',
      heading: 'Miradi Yangu',
      subtitle:
        'Kazi za vitendo ambapo ninatumia teknolojia na utatuzi wa matatizo kukidhi mahitaji halisi.',
      pageHeading: 'Miradi Yangu',
      pageIntro:
        'Kazi za vitendo ambapo ninatumia teknolojia na utatuzi wa matatizo kukidhi mahitaji halisi.',
      emptyNotice: 'Miradi inakuja hivi karibuni',
      allCategories: 'Zote',
      filterLabel: 'Chuja miradi kwa kategoria',
      noCategoryMatches: 'Hakuna miradi katika kategoria hii bado.',
      featuresLabel: 'Vipengele',
      toolsLabel: 'Zana na Teknolojia',
      roleLabel: 'Jukumu',
      impactLabel: 'Matokeo',
      problemLabel: 'Tatizo',
      whatIDidLabel: 'Nilichofanya',
      resultLabel: 'Matokeo',
      viewDetails: 'Tazama tatizo, kazi na matokeo',
      closeDetails: 'Funga maelezo ya mradi',
      liveDemoLabel: 'Onyesho la moja kwa moja',
      codeLabel: 'Msimbo',
      items: {
        'smart-cart': {
          category: 'Programu ya Wavuti',
          description:
            'Programu ya wavuti ya ununuzi wa kujichanganulia bidhaa dukani inayolenga simu kwa Kiingereza na Kiswahili. Wanunuzi huchanganua msimbomilia, kufuatilia jumla na bajeti yao, na kumwonyesha mhudumu msimbo wa kikapu. Malipo hufanyika kwenye kaunta ya malipo.',
          features: [
            'uchanganuzi wa msimbomilia',
            'tahadhari za bajeti',
            'pointi za uaminifu',
            'milango tofauti ya wafanyakazi na usimamizi',
            'uwezo wa kufanya kazi bila intaneti',
            'msaidizi wa AI',
          ],
        },
        'muranga-connect': {
          category: 'Programu ya Wavuti',
          description:
            'Onyesho la mwanafunzi la lango la maombi ya huduma za umma. Watumiaji huwasilisha ombi, hupata nambari ya kumbukumbu na kufuatilia hali yake. Data huhifadhiwa kwenye kivinjari cha mtumiaji pekee. Si mfumo rasmi wa kaunti.',
          features: [
            'fomu ya maombi yenye uthibitishaji',
            'ufuatiliaji wa maombi',
            'dashibodi ya onyesho',
            'uhamishaji wa CSV',
          ],
        },
        hudumalink: {
          category: 'Programu ya Wavuti',
          description:
            'Mfano wa awali wa kiolesura cha lango la maombi ya huduma za umma. Wananchi wanaweza kuripoti tatizo na kulifuatilia, na dashibodi ya onyesho ya msimamizi husasisha hali yake. Data huhifadhiwa kwenye kivinjari pekee. Si huduma rasmi ya serikali.',
          features: [
            'kuingia kwa onyesho',
            'kuripoti tatizo na picha ya hiari',
            'nambari za ufuatiliaji',
            'dashibodi ya msimamizi',
            'vichujio vya hali',
            'kituo cha msaada',
          ],
        },
        'personal-portfolio': {
          title: 'Tovuti ya Wasifu Binafsi',
          category: 'Programu ya Wavuti',
          description:
            'Tovuti yangu inayojirekebisha kwenye skrini zote kwa ajili ya kuonyesha miradi, ujuzi na huduma zangu, pamoja na njia rahisi kwa wateja kuwasiliana na kuweka miadi nami. Imejengwa kwa msaada wa zana za AI.',
          features: [
            'mandhari ya mwanga na giza',
            'kadi za miradi zenye uhuishaji',
            'huduma',
            'maswali ya mara kwa mara',
            'kuweka miadi kupitia WhatsApp',
            'maoni ya wateja',
          ],
        },
      },
    },
    skills: {
      eyebrow: 'Uwezo na Utaalamu',
      heading: 'Zana kuu na misingi ya hisabati',
      subtitle:
        'Imewekwa katika uhandisi wa programu, uchambuzi wa takwimu, na mawasiliano ya kihisabati.',
      sortingLabel: 'Mpangilio wa ujuzi',
      sortingDone: 'Imepangwa',
      replaySort: 'Rudia mpangilio',
      groups: {
        'software-systems': {
          domain: 'Programu, Mifumo na Ubunifu',
          subtitle: 'Uandishi wa msimbo, miundombinu ya TEHAMA, na zana za picha',
          items: [
            { name: 'Uandishi wa Msimbo na Mifumo', context: 'Visual Studio Code · GitHub · XAMPP' },
            { name: 'IoT na Usimamizi wa Mtandao', context: 'Mawasiliano ya Simu na Mifumo ya Habari' },
            { name: 'Mifumo ya CCTV na Intercom', context: 'Ufungaji, Usanidi na Urejeshaji wa Video' },
            { name: 'Ubunifu wa Picha na Uchapishaji', context: 'Adobe Photoshop · Photoshop Express · Canva · MS Office' },
          ],
        },
        'data-ml': {
          domain: 'Uchambuzi wa Data na Ujifunzaji wa Mashine',
          subtitle: 'Ukusanyaji, usimamizi, na uchanganuzi wa mifumo',
          items: [
            { name: 'Ujifunzaji wa Mashine', context: 'Ujenzi wa Mifano na Utabiri wa Data' },
            { name: 'Ukusanyaji na Uchambuzi wa Data', context: 'Usimamizi wa Takwimu na Ripoti' },
            { name: 'Usimamizi wa Kumbukumbu', context: 'Mifumo ya TEHAMA ya Hospitali na Elimu' },
            { name: 'Programu ya ADS', context: 'Zana za Uigaji na Uchambuzi wa Kiufundi' },
          ],
        },
        'math-communication': {
          domain: 'Hisabati, Usaidizi na Lugha',
          subtitle: 'Utatuzi wa matatizo, mafunzo, na ushirikiano',
          items: [
            { name: 'Hisabati na Sayansi ya Kompyuta', context: 'Shahada · Chuo Kikuu cha Sayansi na Teknolojia cha Meru' },
            { name: 'Mafunzo na Usaidizi wa TEHAMA', context: 'Kuongoza Walimu, Wanafunzi na Wafanyakazi' },
            { name: 'Mawasiliano na Kazi ya Pamoja', context: 'Usimamizi na Utoaji Huduma kwa Ushirikiano' },
            { name: 'Lugha', context: 'Kiingereza (Kitaalamu) · Kiswahili (Kitaalamu) · Kikuyu (Lugha Mama)' },
          ],
        },
      },
    },
    certificates: {
      eyebrow: 'Vyeti na Sifa',
      heading: 'Vyeti vya kitaaluma na kiufundi',
      subtitle:
        'Sifa zilizothibitishwa kutoka kwa rekodi za masomo, ALX Africa, Cisco Networking Academy, na JKF.',
      showingCount: (count) => `Inaonyesha vyeti ${count}`,
      verifyBtn: 'Thibitisha',
      viewFileBtn: 'Tazama faili',
      flipToDetails: 'Bofya au gusa kuona maelezo',
      flipBack: 'Geuza nyuma',
      detailsAriaLabel: (title) => `Onyesha maelezo ya ${title}`,
      items: {
        'cert-degree': {
          title: 'Shahada ya Kwanza ya Hisabati na Sayansi ya Kompyuta',
          focus: 'Hisabati, Sayansi ya Kompyuta, Mawasiliano na Mifumo ya Habari',
          credentialId: 'Daraja la Pili (Lower Division)',
        },
        'cert-alx-gd': {
          title: 'Ubunifu wa Picha — Cheti cha Mafanikio (ALX)',
          focus: 'Kuhitimu programu ya Ubunifu wa Picha ya ALX baada ya kukidhi mahitaji yote ya kozi',
        },
        'cert-alx-pf': {
          title: 'Misingi ya Kitaaluma — Cheti cha Kukamilisha (ALX)',
          focus: 'Ujuzi wa Maendeleo ya Kitaaluma kwa Enzi ya Kidijitali',
        },
        'cert-jkf': {
          title: 'Cheti cha Ushiriki — Uchaguzi wa Udhamini wa Elimu (JKF)',
          focus: 'Kushiriki katika mchakato wa uchaguzi wa Mpango wa Udhamini wa Elimu wa Wakfu wa Jomo Kenyatta na Wizara ya Elimu',
        },
        'cert-cisco-sec': {
          title: 'Usaidizi wa Usalama na Muunganisho (Cisco)',
          focus: 'Misingi ya usalama wa mtandao na utatuzi wa matatizo ya muunganisho',
        },
        'cert-cisco-hw': {
          title: 'Usaidizi wa Vifaa na Uboreshaji (Cisco)',
          focus: 'Vipengele vya vifaa vya kompyuta, uboreshaji, na uchunguzi wa kiufundi',
        },
        'cert-cisco-support': {
          title: 'Misingi ya Huduma kwa Wateja wa TEHAMA (Cisco)',
          focus: 'Mbinu za utatuzi wa matatizo kwa watumiaji na huduma za TEHAMA',
        },
        'cert-cisco-pt': {
          title: 'Kuanza na Cisco Packet Tracer',
          focus: 'Uigaji wa mtandao, usanidi wa vifaa, na ukaguzi wa pakiti za data',
        },
        'cert-packages': {
          title: 'Cheti cha TEHAMA na Programu za Kompyuta',
          focus: 'Utangulizi wa Kompyuta, MS Office Suite, Uchapishaji na Uchapaji 24 WPM',
          credentialId: 'Nambari 3407 · Ufaulu wa Juu (MS Word & Publisher) na Credit Pass',
        },
        'cert-kcse': {
          title: 'Cheti cha Elimu ya Sekondari Kenya (K.C.S.E)',
          focus: 'Masomo manane yakiwemo Computer Studies (B+), Hisabati (B-), Jiografia (B-), CRE (B-), Kiingereza na Kiswahili (C+)',
          credentialId: 'Daraja la C+ (Plus) · KCSE/19 3903533',
        },
        'cert-kcpe': {
          title: 'Cheti cha Elimu ya Msingi Kenya (K.C.P.E)',
          focus: 'Sifa ya Elimu ya Msingi',
          credentialId: 'Alama ya B',
        },
      },
    },
    gallery: {
      eyebrow: 'Kumbukumbu za Picha',
      heading: 'Picha',
      subtitle: 'Bofya picha yoyote kuifungua katika mwonekano mkubwa.',
      enlargeLabel: 'Kuza picha',
      closeLabel: 'Funga picha iliyokuzwa',
      prevLabel: 'Picha iliyotangulia',
      nextLabel: 'Picha inayofuata',
      items: {
        'gal-photo-1': {
          title: 'Picha ya Studio — Mandhari ya Bluu',
          caption: '',
        },
        'gal-photo-2': {
          title: 'Picha ya Studio — Mtazamo wa Moja kwa Moja',
          caption: '',
        },
        'gal-photo-3': {
          title: 'Picha ya Studio — Mwanga wa Dirisha',
          caption: '',
        },
        'gal-photo-6': {
          title: 'Nje Juu ya Paa — Mavazi ya Kawaida',
          caption: '',
        },
        'gal-photo-7': {
          title: 'Nje Juu ya Paa — Kwenye Simu',
          caption: '',
        },
        'gal-photo-8': {
          title: 'Nje Juu ya Paa — Picha',
          caption: '',
        },
      },
    },
    story: {
      eyebrow: 'Hadithi Yangu',
      heading: 'Turudi nyuma kwa wakati',
      activeMarker: 'Kipindi Kinachotumika',
      types: {
        Education: 'Elimu',
        Experience: 'Uzoefu',
      },
      entries: {
        'story-education': {
          title: 'Shahada ya Kwanza ya Hisabati na Sayansi ya Kompyuta',
          summary:
            'Nilianza 5 Novemba 2020 na kuhitimu 4 Oktoba 2024 (Daraja la Pili — Lower Division), nikijenga msingi imara katika hisabati, uandishi wa msimbo, ujifunzaji wa mashine, na mifumo ya mawasiliano.',
          highlights: [
            'Shahada ya Kwanza katika Hisabati na Sayansi ya Kompyuta',
            'Msingi katika mawasiliano ya simu, mifumo ya habari, IoT, na ujifunzaji wa mashine',
          ],
        },
        'story-hospital': {
          title: 'Mwanafunzi wa Vitendo — Mtaalamu wa TEHAMA',
          summary:
            'Kuanzia 15 Mei 2023 hadi 7 Julai 2023, nilitoa usaidizi wa TEHAMA hospitalini kote, usimamizi wa mtandao, usimamizi wa data, na matengenezo ya vifaa na mifumo ya usalama.',
          highlights: [
            'Usaidizi wa watumiaji katika Mfumo wa Habari wa Hospitali (HMIS) na Windows',
            'Matengenezo ya kompyuta, ufungaji wa programu, CCTV na mifumo ya intercom',
          ],
        },
        'story-smiles': {
          title: 'Meneja wa Cyber',
          summary:
            'Nilisimamia shughuli za kila siku za huduma za kidijitali, uchapishaji wa kompyuta, huduma kwa wateja, na usimamizi wa vituo vya kazi.',
          highlights: [
            'Uchapishaji (MS Office), ufungaji wa programu, na huduma za mtandaoni',
            'Huduma za M-Pesa, usimamizi wa vituo vya michezo, na huduma kwa wateja',
          ],
        },
        'story-gipps': {
          title: 'Msimamizi (Supervisor)',
          summary:
            'Nilisimamia shughuli za duka, udhibiti wa bidhaa ghalani, huduma kwa wateja, na mifumo ya kamera za usalama.',
          highlights: [
            'Shughuli za keshia, udhibiti wa hesabu za bidhaa, na huduma kwa wateja',
            'Ufungaji wa CCTV, matengenezo, na urejeshaji wa video',
          ],
        },
        'story-moe': {
          title: 'Mafunzo ya Kazi — Afisa wa TEHAMA',
          summary:
            'Nilitoa usaidizi wa kiufundi wa TEHAMA katika shule na programu za utawala za kaunti ndogo, nikisimamia vifaa, mitandao, zana za kujifunza mtandaoni, na kumbukumbu.',
          highlights: [
            'Kufunga na kutunza kompyuta, projekta, vifaa vya IoT, CCTV, na mitandao',
            'Kusaidia majukwaa ya e-learning, usimamizi wa data, mafunzo ya watumiaji, na ripoti',
          ],
        },
      },
    },
    contact: {
      eyebrow: 'Wasiliana',
      heading: 'Una tatizo? Tulitatue pamoja.',
      subtitle:
        'Iwe ni ujenzi wa programu, uchambuzi wa data, au mafunzo ya hisabati ya mtu mmoja mmoja, wasiliana nami moja kwa moja hapa chini.',
      emailPrefix: 'Barua pepe',
      copyEmail: 'Nakili Barua Pepe',
      copied: 'Imenakiliwa',
      emailCopiedToast: 'Barua pepe imenakiliwa',
      dismissToast: 'Funga arifa',
      bookMe: 'Weka miadi',
      availabilityLabel: 'Hali ya Upatikanaji',
      academicLabel: 'Historia ya Masomo',
      locationLabel: 'Mahali',
      socialLabel: 'Mitandao ya Kijamii',
      socialAriaLabel: (name) => `Wasifu wa ${name} (hufunguka kwenye kichupo kipya)`,
      footerLinks: {
        home: 'Nyumbani',
        doors: 'Milango',
        projects: 'Miradi',
        services: 'Huduma',
        skills: 'Ujuzi',
        gallery: 'Picha',
        myStory: 'Hadithi Yangu',
        whyBookMe: 'Kwa Nini Mimi',
        faq: 'Maswali',
      },
    },
    services: {
      eyebrow: 'Huduma',
      heading: 'Huduma za kiufundi na ubunifu',
      subtitle:
        'Omba bei kupitia WhatsApp au weka miadi ya huduma moja kwa moja kwa kutumia fomu ya miadi.',
      askForQuote: 'Omba bei',
      bookMe: 'Weka miadi',
      quoteMessage: (serviceTitle) =>
        `Habari Hiram, ningependa kuomba bei kwa huduma ya ${serviceTitle}.`,
      items: [
        {
          id: 'computer-repair',
          title: 'Ukarabati wa kompyuta',
          description:
            'Uchunguzi wa hitilafu za vifaa, uboreshaji, na matengenezo ili kompyuta ifanye kazi kwa uthabiti.',
        },
        {
          id: 'software-installation',
          title: 'Ufungaji wa programu',
          description:
            'Ufungaji na usanidi safi wa mifumo endeshi, MS Office, na programu muhimu za kazi.',
        },
        {
          id: 'network-setup',
          title: 'Usanidi wa mtandao',
          description:
            'Usanidi na utatuzi wa matatizo ya muunganisho wa mtandao nyumbani, shuleni, au ofisini.',
        },
        {
          id: 'cctv-installation',
          title: 'Ufungaji wa CCTV',
          description:
            'Ufungaji wa kamera za usalama, usanidi, ukarabati, na urejeshaji wa video zilizorekodiwa.',
        },
        {
          id: 'graphic-design',
          title: 'Ubunifu wa picha',
          description:
            'Ubunifu wa mabango, nyaraka, na michoro kwa kutumia Photoshop, Canva, na MS Office.',
        },
      ],
    },
    whyBookMe: {
      heading: 'Kwa nini uweke miadi nami?',
      intro:
        'Matatizo ya teknolojia yanaleta msongo wa mawazo. Kuyatatua hakupaswi kuwa hivyo.',
      reasons: [
        {
          title: 'Nasikiliza kwanza.',
          description:
            'Unaeleza tatizo kwa maneno yako mwenyewe, nami nafahamu unachohitaji kabla ya kupendekeza chochote.',
        },
        {
          title: 'Lugha rahisi.',
          description:
            'Utaelewa kilichoharibika na ninachofanya kukirekebisha, bila maneno magumu ya kitaalamu yanayochanganya.',
        },
        {
          title: 'Bei kabla ya kazi.',
          description:
            'Tunakubaliana gharama kabla sijaanza, ili kusiwe na mshangao wowote.',
        },
        {
          title: 'Ninatibu chanzo.',
          description:
            'Ninatafuta sababu iliyosababisha tatizo kutokea, ili kupunguza uwezekano wa kurudi tena.',
        },
        {
          title: 'Faragha yako ni muhimu.',
          description:
            'Faili zako, picha na nywila ni zako. Ninafikia tu kile ambacho kazi inahitaji.',
        },
        {
          title: 'Ushauri wa uaminifu.',
          description:
            'Kama kitu hakifai kurekebishwa, au kiko nje ya ujuzi wangu, nitakuambia ukweli.',
        },
        {
          title: 'Unaondoka ukijua zaidi.',
          description:
            'Nitashiriki vidokezo rahisi vya kuweka vifaa vyako vikifanya kazi vizuri.',
        },
      ],
      closingText:
        'Uko tayari? Niambie tatizo ni nini, na tulitatue pamoja.',
      bookMe: 'Weka miadi',
    },
    faq: {
      eyebrow: 'Maswali',
      heading: 'Maswali yanayoulizwa mara kwa mara',
      subtitle: 'Majibu mafupi kuhusu jinsi ya kuweka miadi, kukubaliana bei, na kuwasiliana nami.',
      items: [
        {
          id: 'how-to-book',
          question: 'Ninawezaje kuweka miadi ya huduma?',
          answer:
            'Bonyeza kitufe chochote cha "Weka miadi" kwenye tovuti hii, chagua huduma unayohitaji, chagua tarehe unayopendelea, weka mahali na maelezo mafupi, kisha utume fomu ili kufungua ujumbe ulioandaliwa kwenye WhatsApp.',
        },
        {
          id: 'how-pricing-agreed',
          question: 'Bei hukubaliwa vipi?',
          answer:
            'Unaeleza unachohitaji kwanza, kisha tunakubaliana gharama kabla kazi yoyote haijaanza. Unaweza kubonyeza "Omba bei" kwenye huduma yoyote au kutuma maelezo yako kupitia fomu ya miadi.',
        },
        {
          id: 'how-to-contact',
          question: 'Ninawezaje kuwasiliana nawe?',
          answer:
            'Unaweza kuwasiliana nami kupitia barua pepe, simu, au WhatsApp katika sehemu ya Mawasiliano hapa chini, au kubonyeza kitufe cha WhatsApp kilicho chini ya skrini.',
        },
      ],
    },
    booking: {
      title: 'Weka miadi ya huduma',
      subtitle: 'Jaza maelezo hapa chini kisha uendelee kwenye WhatsApp kutuma ombi lako.',
      closeLabel: 'Funga fomu ya miadi',
      nameLabel: 'Jina lako *',
      namePlaceholder: 'Andika jina lako kamili',
      serviceLabel: 'Huduma unayohitaji *',
      servicePlaceholder: 'Chagua huduma',
      services: {
        'computer-repair': 'Ukarabati wa kompyuta',
        'software-installation': 'Ufungaji wa programu',
        'cctv-installation': 'Ufungaji wa CCTV',
        'network-setup': 'Usanidi wa mtandao',
        'graphic-design': 'Ubunifu wa picha',
        other: 'Nyingine',
      },
      dateLabel: 'Tarehe unayopendelea *',
      locationLabel: 'Mahali *',
      locationPlaceholder: 'mf. Nyeri Mjini',
      detailsLabel: 'Maelezo mafupi *',
      detailsPlaceholder: 'Eleza kwa ufupi kazi, kifaa, au mpangilio unaohitajika...',
      submitBtn: 'Endelea kwenye WhatsApp',
      whatsappNotice: 'Ujumbe umeandaliwa. Bonyeza tuma katika WhatsApp.',
      openWhatsappAgain: 'Fungua WhatsApp',
      errors: {
        nameRequired: 'Tafadhali andika jina lako.',
        serviceRequired: 'Tafadhali chagua huduma.',
        dateRequired: 'Tafadhali chagua tarehe unayopendelea.',
        pastDate: 'Tafadhali chagua leo au tarehe ya baadaye.',
        locationRequired: 'Tafadhali andika mahali ulipo.',
        detailsRequired: 'Tafadhali ongeza maelezo mafupi kuhusu ombi lako.',
      },
      waMessage: {
        intro: 'Habari Hiram, ningependa kuweka miadi ya huduma:',
        name: 'Jina',
        service: 'Huduma',
        date: 'Tarehe inayopendelewa',
        location: 'Mahali',
        details: 'Maelezo',
      },
    },
    feedback: {
      eyebrow: 'Maoni ya Wateja',
      heading: 'Shiriki uzoefu wako',
      subtitle:
        'Je, umepata huduma ya ukarabati, ufungaji wa vifaa, mtandao, au ubunifu? Tuma maoni yako moja kwa moja kupitia WhatsApp.',
      nameLabel: 'Jina lako *',
      namePlaceholder: 'Andika jina lako',
      serviceLabel: 'Huduma uliyopokea *',
      servicePlaceholder: 'Chagua huduma uliyopokea',
      ratingLabel: 'Alama ya nyota *',
      starLabel: (star) => `Nyota ${star} kati ya 5`,
      commentLabel: 'Maoni *',
      commentPlaceholder: 'Eleza jinsi huduma ilivyokuwa...',
      publishLabel: 'Unaweza kuchapisha maoni yangu',
      submitBtn: 'Tuma maoni kupitia WhatsApp',
      whatsappNotice: 'Bonyeza tuma kwenye WhatsApp kukamilisha maoni yako.',
      openWhatsappAgain: 'Fungua WhatsApp',
      approvedHeading: 'Maoni ya wateja yaliyoidhinishwa',
      errors: {
        nameRequired: 'Tafadhali andika jina lako.',
        serviceRequired: 'Tafadhali chagua huduma uliyopokea.',
        ratingRequired: 'Tafadhali chagua alama ya nyota 1 hadi 5.',
        commentRequired: 'Tafadhali andika maoni mafupi.',
      },
      waMessage: {
        intro: 'Habari Hiram, haya hapa maoni yangu ya mteja:',
        name: 'Jina',
        service: 'Huduma iliyopokelewa',
        rating: 'Alama',
        comment: 'Maoni',
        permission: 'Ruhusa ya kuchapisha',
        permissionYes: 'Ndiyo — unaweza kuchapisha maoni yangu',
        permissionNo: 'Hapana — weka maoni yangu faragha',
      },
    },
    backToTop: 'Rudi juu',
  },
};
