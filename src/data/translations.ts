import { DoorId } from './portfolioData';

export type Language = 'en' | 'sw';

export interface TranslationContent {
  skipToContent: string;
  nav: {
    home: string;
    projects: string;
    skills: string;
    gallery: string;
    myStory: string;
    contact: string;
    langSwitchLabel: string;
    openMenu: string;
    closeMenu: string;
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
    portraitAlt: string;
  };
  doors: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    clickToEnter: string;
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
    toolsLabel: string;
    items: Record<
      string,
      {
        title: string;
        category: string;
        description: string;
        liveUrlLabel: string;
        repoUrlLabel: string;
      }
    >;
  };
  skills: {
    eyebrow: string;
    heading: string;
    subtitle: string;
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
    availabilityLabel: string;
    academicLabel: string;
    locationLabel: string;
    footerLinks: {
      home: string;
      doors: string;
      projects: string;
      skills: string;
      gallery: string;
      myStory: string;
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
      skills: 'Skills',
      gallery: 'Gallery',
      myStory: 'My Story',
      contact: 'Contact',
      langSwitchLabel: 'Switch language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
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
      portraitAlt: 'Graduation portrait of Hiram Karanja Wangari',
    },
    doors: {
      eyebrow: 'Interactive Directory',
      heading: 'Choose a door to step inside',
      subtitle:
        'Hover or focus on any arch to peek inside. Click to swing it open and enter that section.',
      clickToEnter: 'Click to enter',
      insidePrefix: 'Inside',
      backToDoors: 'Back to the doors',
      roomLabel: 'Room',
      items: {
        projects: {
          label: 'Projects',
          summary:
            'Software builds, machine learning explorations, and quantitative case studies.',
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
          summary: 'Mathematical visual studies and geometric graph plates.',
          insideList: ['Geometric Graph Plates'],
        },
        certificates: {
          label: 'Certificates',
          summary:
            'BSc degree, ALX Africa programs, Cisco Networking Academy, JKF & hospital recommendation, and academic awards.',
          insideList: [
            'BSc Mathematics & CS (Second Class Lower)',
            'ALX, JKF & 4x Cisco Credentials',
            'ICT Recommendation, Packages & KCSE',
          ],
        },
      },
    },
    projects: {
      eyebrow: 'Selected Work',
      heading: 'Projects built from theory to execution',
      subtitle:
        'Scroll to stack through software engineering, mathematical tooling, and data analysis builds.',
      toolsLabel: 'Tools & Stack',
      items: {},
    },
    skills: {
      eyebrow: 'Capabilities',
      heading: 'Core tools & mathematical foundations',
      subtitle:
        'Structured across software engineering, quantitative analysis, and mathematical communication.',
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
        'Verified qualifications from academic records, ALX Africa, Cisco Networking Academy, JKF, and ICT recommendations.',
      showingCount: (count) =>
        `Showing ${count} credential${count === 1 ? '' : 's'}`,
      verifyBtn: 'Verify',
      viewFileBtn: 'View file',
      items: {},
    },
    gallery: {
      eyebrow: 'Visual Archive',
      heading: 'Geometric plates',
      subtitle: 'Click any frame to open the full-resolution lightbox view.',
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
      copyEmail: 'Copy email',
      copied: 'Copied',
      availabilityLabel: 'Availability Status',
      academicLabel: 'Academic Background',
      locationLabel: 'Location',
      footerLinks: {
        home: 'Home',
        doors: 'Doors',
        projects: 'Projects',
        skills: 'Skills',
        gallery: 'Gallery',
        myStory: 'My Story',
      },
    },
    backToTop: 'Back to top',
  },
  sw: {
    skipToContent: 'Ruka hadi kwenye maudhui',
    nav: {
      home: 'Nyumbani',
      projects: 'Miradi',
      skills: 'Ujuzi',
      gallery: 'Picha',
      myStory: 'Hadithi Yangu',
      contact: 'Wasiliana',
      langSwitchLabel: 'Badilisha lugha',
      openMenu: 'Fungua menyu ya urambazaji',
      closeMenu: 'Funga menyu ya urambazaji',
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
      portraitAlt: 'Picha ya mahafali ya Hiram Karanja Wangari',
    },
    doors: {
      eyebrow: 'Orodha ya Maingiliano',
      heading: 'Chagua mlango uingie ndani',
      subtitle:
        'Elekeza kipanya au chagua tao lolote kuchungulia ndani. Bofya kufungua na kuingia kwenye sehemu hiyo.',
      clickToEnter: 'Bofya kuingia',
      insidePrefix: 'Ndani ya',
      backToDoors: 'Rudi kwenye milango',
      roomLabel: 'Chumba',
      items: {
        projects: {
          label: 'Miradi',
          summary:
            'Kazi za uundaji wa programu, tafiti za ujifunzaji wa mashine, na uchambuzi wa takwimu.',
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
          summary: 'Michoro ya kijiometri na tafiti za kihisabati.',
          insideList: ['Michoro ya Kijiometri ya Grafu'],
        },
        certificates: {
          label: 'Vyeti',
          summary:
            'Shahada ya Chuo Kikuu, vyeti vya ALX Africa, Cisco Networking Academy, JKF, barua ya mapendekezo, na vyeti vya masomo.',
          insideList: [
            'BSc Hisabati na Sayansi ya Kompyuta',
            'ALX, JKF na Vyeti 4 vya Cisco',
            'Barua ya Mapendekezo, Packages na KCSE',
          ],
        },
      },
    },
    projects: {
      eyebrow: 'Kazi Teule',
      heading: 'Miradi iliyojengwa kutoka nadharia hadi utekelezaji',
      subtitle:
        'Sogeza chini kutazama kadi za miradi ya uhandisi wa programu, zana za hisabati, na uchambuzi wa data.',
      toolsLabel: 'Zana na Teknolojia',
      items: {},
    },
    skills: {
      eyebrow: 'Uwezo na Utaalamu',
      heading: 'Zana kuu na misingi ya hisabati',
      subtitle:
        'Imewekwa katika uhandisi wa programu, uchambuzi wa takwimu, na mawasiliano ya kihisabati.',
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
        'Sifa zilizothibitishwa kutoka kwa rekodi za masomo, ALX Africa, Cisco Networking Academy, JKF, na mapendekezo ya TEHAMA.',
      showingCount: (count) => `Inaonyesha vyeti ${count}`,
      verifyBtn: 'Thibitisha',
      viewFileBtn: 'Tazama faili',
      items: {
        'cert-degree': {
          title: 'Shahada ya Kwanza ya Hisabati na Sayansi ya Kompyuta',
          focus: 'Hisabati, Sayansi ya Kompyuta, Mawasiliano na Mifumo ya Habari',
          credentialId: 'Daraja la Pili (Lower Division) · Nambari 6671',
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
        'cert-rec-nyeri': {
          title: 'Barua ya Mapendekezo ya Mafunzo ya TEHAMA',
          focus: 'Ushuhuda wa ukarabati wa kompyuta, mtandao, usaidizi wa HMIS, CCTV na intercom (Mei – Julai 2023)',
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
      eyebrow: 'Kumbukumbu za Michoro',
      heading: 'Michoro ya kijiometri',
      subtitle: 'Bofya mchoro wowote kuufungua katika mwonekano mkubwa.',
      enlargeLabel: 'Kuza picha',
      closeLabel: 'Funga picha iliyokuzwa',
      prevLabel: 'Picha iliyotangulia',
      nextLabel: 'Picha inayofuata',
      items: {
        'gal-3': {
          title: 'Utafiti wa Mawimbi ya Fourier',
          caption: '[CAPTION 3 — Utafiti wa picha wa mawimbi ya Fourier na ulinganifu]',
        },
        'gal-4': {
          title: 'Mchoro wa Voronoi Tessellation',
          caption: '[CAPTION 4 — Mchoro wa mgawanyo wa nafasi kijiometri]',
        },
        'gal-5': {
          title: 'Topolojia ya Sehemu ya Vekta',
          caption: '[CAPTION 5 — Mwelekeo wa mistari ya msawazo]',
        },
        'gal-6': {
          title: 'Mtandao wa Grafu ya Adjacency',
          caption: '[CAPTION 6 — Mchoro wa mtandao wa kijumla]',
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
            'Shahada ya Kwanza katika Hisabati na Sayansi ya Kompyuta (Nambari 6671)',
            'Msingi katika mawasiliano ya simu, mifumo ya habari, IoT, na ujifunzaji wa mashine',
          ],
        },
        'story-hospital': {
          title: 'Mwanafunzi wa Vitendo — Mtaalamu wa TEHAMA',
          summary:
            'Nilitoa usaidizi wa TEHAMA hospitalini kote, usimamizi wa mtandao, usimamizi wa data, na matengenezo ya vifaa na mifumo ya usalama.',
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
      copyEmail: 'Nakili barua pepe',
      copied: 'Imenakiliwa',
      availabilityLabel: 'Hali ya Upatikanaji',
      academicLabel: 'Historia ya Masomo',
      locationLabel: 'Mahali',
      footerLinks: {
        home: 'Nyumbani',
        doors: 'Milango',
        projects: 'Miradi',
        skills: 'Ujuzi',
        gallery: 'Picha',
        myStory: 'Hadithi Yangu',
      },
    },
    backToTop: 'Rudi juu',
  },
};
