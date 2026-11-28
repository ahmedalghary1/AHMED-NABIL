/** Portfolio content extracted from Ahmed Nabil Mohamed's CV. */
const portfolioData = {
  settings: {
    defaultLanguage: "en",
    sectionOrder: ["about", "skills", "expertise", "projects", "certificates", "experience", "education", "contact"],
    sections: { about: true, skills: true, expertise: true, projects: true, certificates: true, experience: true, education: true, contact: true }
  },
  personal: {
    name: { en: "Ahmed Nabil Mohamed", ar: "أحمد نبيل محمد" },
    initials: "AN",
    title: { en: "Junior System Administrator | IT Technical Support Specialist", ar: "مسؤول أنظمة مبتدئ | أخصائي دعم فني لتكنولوجيا المعلومات" },
    eyebrow: { en: "Reliable support. Stable systems. Clear solutions.", ar: "دعم موثوق، أنظمة مستقرة، وحلول واضحة" },
    shortBio: {
      en: "I support users, maintain Windows environments and troubleshoot hardware, software and network issues on site and remotely.",
      ar: "أدعم المستخدمين وأحافظ على بيئات Windows وأعالج مشكلات الأجهزة والبرامج والشبكات حضوريًا وعن بُعد."
    },
    about: {
      en: "Junior System Administrator and IT Technical Support Specialist with hands-on experience in help desk operations, end-user support, Windows environments, network troubleshooting, system maintenance and IT infrastructure support. Experienced in diagnosing hardware and software issues, supporting network devices and delivering on-site and remote assistance. Familiar with Windows Server, Active Directory, Group Policy, virtualization, backup concepts and Linux fundamentals.",
      ar: "مسؤول أنظمة مبتدئ وأخصائي دعم فني بخبرة عملية في مكاتب الدعم وخدمة المستخدمين وبيئات Windows ومعالجة أعطال الشبكات وصيانة الأنظمة ودعم البنية التحتية. لدي خبرة في تشخيص مشكلات الأجهزة والبرامج ودعم أجهزة الشبكات وتقديم المساعدة حضوريًا وعن بُعد، مع معرفة بـ Windows Server وActive Directory وGroup Policy والافتراضية ومفاهيم النسخ الاحتياطي وأساسيات Linux."
    },
    image: "assets/images/profile-768.webp",
    email: "ahmed010nabile@gmail.com",
    phone: "+20 111 983 5833",
    location: { en: "New Damietta, Egypt", ar: "دمياط الجديدة، مصر" },
    availability: { en: "Open to system administration and IT support opportunities", ar: "متاح لفرص إدارة الأنظمة والدعم الفني" },
    languages: { en: "Arabic (Native) · English (Good)", ar: "العربية (اللغة الأم) · الإنجليزية (جيد)" },
    linkedin: "",
    github: "",
    cv: "assets/cv/Ahmed-Nabil-CV.pdf"
  },
  navigation: [
    { id: "about", label: { en: "About", ar: "نبذة" } },
    { id: "skills", label: { en: "Skills", ar: "المهارات" } },
    { id: "expertise", label: { en: "Expertise", ar: "الخبرات التقنية" } },
    { id: "projects", label: { en: "Projects", ar: "المشاريع" } },
    { id: "certificates", label: { en: "Certificates", ar: "الشهادات" } },
    { id: "experience", label: { en: "Experience", ar: "الخبرة" } },
    { id: "education", label: { en: "Education", ar: "التعليم" } },
    { id: "contact", label: { en: "Contact", ar: "تواصل" } }
  ],
  stats: [
    { value: 4, suffix: "+", label: { en: "Years of experience", ar: "سنوات خبرة" } },
    { value: 3, suffix: "", label: { en: "Professional roles", ar: "أدوار مهنية" } },
    { value: 2, suffix: "", label: { en: "Technical certificates", ar: "شهادات تقنية" } },
    { value: 6, suffix: "", label: { en: "Training tracks", ar: "مسارات تدريبية" } }
  ],
  values: [
    { number: "01", title: { en: "Reliability", ar: "الموثوقية" }, text: { en: "Predictable services, resilient paths and measurable uptime.", ar: "خدمات مستقرة ومسارات مرنة وتوفّر قابل للقياس." } },
    { number: "02", title: { en: "Security", ar: "الأمان" }, text: { en: "Least privilege, controlled boundaries and verified access.", ar: "أقل قدر من الصلاحيات وحدود محكمة ووصول متحقق منه." } },
    { number: "03", title: { en: "Scalability", ar: "قابلية التوسع" }, text: { en: "Structures that grow without creating operational debt.", ar: "هياكل تنمو دون أن تصنع عبئًا تشغيليًا." } },
    { number: "04", title: { en: "Documentation", ar: "التوثيق" }, text: { en: "Every decision, dependency and recovery path made clear.", ar: "توضيح كل قرار واعتماد ومسار استعادة." } }
  ],
  skillGroups: [
    { name: { en: "System Administration", ar: "إدارة الأنظمة" }, code: "SYS/01", skills: [
      { name: "Windows Server", level: "Familiar", description: { en: "Windows Server environments and core administration concepts.", ar: "بيئات Windows Server ومفاهيم الإدارة الأساسية." } },
      { name: "Active Directory", level: "Familiar", description: { en: "Directory services, users and access administration.", ar: "خدمات الدليل وإدارة المستخدمين والوصول." } },
      { name: "Group Policy", level: "Familiar", description: { en: "Centralized Windows configuration and policy concepts.", ar: "مفاهيم إعداد Windows والسياسات مركزيًا." } },
      { name: "User Management", level: "Hands-on", description: { en: "User accounts, permissions and access support.", ar: "حسابات المستخدمين والصلاحيات ودعم الوصول." } },
      { name: "Backup & Recovery", level: "Foundational", description: { en: "Backup, recovery and system continuity concepts.", ar: "مفاهيم النسخ الاحتياطي والاستعادة واستمرارية الأنظمة." } }
    ]},
    { name: { en: "Networking", ar: "الشبكات" }, code: "NET/02", skills: [
      { name: "TCP/IP", level: "Hands-on", description: { en: "Connectivity diagnosis and network configuration fundamentals.", ar: "تشخيص الاتصال وأساسيات إعداد الشبكات." } },
      { name: "DNS / DHCP", level: "Familiar", description: { en: "Name resolution and automatic address configuration.", ar: "حل الأسماء والتوزيع التلقائي للعناوين." } },
      { name: "VLAN / Routing / Switching", level: "Foundational", description: { en: "Core LAN segmentation, routing and switching concepts.", ar: "المفاهيم الأساسية لتقسيم الشبكات والتوجيه والتحويل." } },
      { name: "Wi-Fi Troubleshooting", level: "Hands-on", description: { en: "Router setup, wireless optimization and connectivity support.", ar: "إعداد أجهزة الراوتر وتحسين الشبكات اللاسلكية ودعم الاتصال." } },
      { name: "Switches & Access Points", level: "Hands-on", description: { en: "Support for switches, access points and end-user connections.", ar: "دعم المحولات ونقاط الوصول واتصالات المستخدمين." } }
    ]},
    { name: { en: "IT Support & Tools", ar: "الدعم الفني والأدوات" }, code: "SUP/03", skills: [
      { name: "Help Desk", level: "Professional", description: { en: "On-site and remote support for end users.", ar: "دعم المستخدمين حضوريًا وعن بُعد." } },
      { name: "Hardware & Software", level: "Hands-on", description: { en: "Installation, configuration, upgrades and fault diagnosis.", ar: "التثبيت والإعداد والترقية وتشخيص الأعطال." } },
      { name: "VMware Workstation", level: "Trained", description: { en: "Virtual machines and virtual networking.", ar: "الأجهزة الافتراضية والشبكات الافتراضية." } },
      { name: "Linux Fundamentals", level: "Trained", description: { en: "Foundational Linux knowledge reinforced through TryHackMe.", ar: "معرفة أساسية بـLinux مدعومة بتدريب TryHackMe." } },
      { name: "CCTV / DVR / NVR", level: "Professional", description: { en: "Installation, configuration, monitoring and maintenance.", ar: "التركيب والإعداد والمراقبة والصيانة." } }
    ]}
  ],
  expertise: {
    intro: { en: "My support approach connects users, endpoints, network access and core services, then isolates faults methodically across that path.", ar: "يربط أسلوبي في الدعم بين المستخدمين والأجهزة والوصول إلى الشبكة والخدمات الأساسية، ثم يعزل الأعطال بمنهجية عبر هذا المسار." },
    points: [
      { title: { en: "End-User Support", ar: "دعم المستخدمين" }, text: { en: "Clear on-site and remote assistance for faculty, staff, students and customers.", ar: "مساعدة واضحة حضوريًا وعن بُعد لأعضاء هيئة التدريس والموظفين والطلاب والعملاء." } },
      { title: { en: "System Maintenance", ar: "صيانة الأنظمة" }, text: { en: "Updates, preventive maintenance, monitoring and incident documentation.", ar: "تحديثات وصيانة وقائية ومراقبة وتوثيق للحوادث." } },
      { title: { en: "Network Troubleshooting", ar: "معالجة أعطال الشبكات" }, text: { en: "Diagnosis of routers, Wi-Fi, switches, access points and end-user connectivity.", ar: "تشخيص أجهزة الراوتر وWi-Fi والمحولات ونقاط الوصول واتصال المستخدمين." } },
      { title: { en: "Hardware & Software", ar: "الأجهزة والبرامج" }, text: { en: "Installation, configuration, upgrades and structured fault resolution.", ar: "التثبيت والإعداد والترقية وحل الأعطال بشكل منظم." } }
    ],
    nodes: [
      { id: "internet", label: { en: "Internet", ar: "الإنترنت" }, x: 50, y: 9, info: { en: "Internet connectivity and remote service access.", ar: "اتصال الإنترنت والوصول إلى الخدمات عن بُعد." } },
      { id: "router", label: { en: "Router / Wi-Fi", ar: "الراوتر / Wi-Fi" }, x: 50, y: 28, info: { en: "Router configuration, wireless setup and connection optimization.", ar: "إعداد الراوتر والشبكة اللاسلكية وتحسين الاتصال." } },
      { id: "switch", label: { en: "Switch / AP", ar: "المحول / نقطة الوصول" }, x: 50, y: 49, info: { en: "Switches, wireless access points and user connectivity.", ar: "المحولات ونقاط الوصول اللاسلكية واتصال المستخدمين." } },
      { id: "endpoint", label: { en: "User Endpoint", ar: "جهاز المستخدم" }, x: 24, y: 72, info: { en: "Desktops, laptops, operating systems, software and peripherals.", ar: "أجهزة الحاسب والمحمول وأنظمة التشغيل والبرامج والملحقات." } },
      { id: "services", label: { en: "Windows Services", ar: "خدمات Windows" }, x: 76, y: 72, info: { en: "Windows Server, Active Directory, Group Policy, DNS and DHCP concepts.", ar: "مفاهيم Windows Server وActive Directory وGroup Policy وDNS وDHCP." } },
      { id: "onsite", label: { en: "On-site Support", ar: "الدعم الحضوري" }, x: 20, y: 92, info: { en: "Hands-on diagnosis, maintenance and user assistance.", ar: "التشخيص العملي والصيانة ومساعدة المستخدمين." } },
      { id: "remote", label: { en: "Remote Support", ar: "الدعم عن بُعد" }, x: 80, y: 92, info: { en: "Guided troubleshooting, escalation and resolution documentation.", ar: "إرشاد معالجة الأعطال والتصعيد وتوثيق الحلول." } }
    ],
    links: [["internet","router"],["router","switch"],["switch","endpoint"],["switch","services"],["endpoint","onsite"],["services","remote"]]
  },
  projectFilters: ["All", "Security"],
  projects: [
    {
      id: "soc-dfir-learning-path",
      title: { en: "SOC & DFIR Learning Path", ar: "مسار تعلّم SOC و DFIR" },
      type: "Blue Team",
      year: "2026",
      featured: true,
      categories: ["Security"],
      status: { en: "In progress", ar: "قيد التنفيذ" },
      technologies: ["SOC", "DFIR", "TryHackMe", "SANS", "CyberDefenders", "LetsDefend"],
      image: "assets/images/project-placeholder-1.jpg",
      github: "https://drive.google.com/file/d/14kQBiI_U17_rzwXpJpSEYnWtblfVYwn1/view",
      description: {
        en: "A self-directed, roughly 34-week roadmap toward a SOC analyst role, covering SOC fundamentals and digital forensics and incident response (DFIR).",
        ar: "خطة تعلّم ذاتية مدتها حوالي 34 أسبوعًا للوصول إلى وظيفة محلل SOC، تغطي أساسيات الـSOC والتحقيق الجنائي الرقمي والاستجابة للحوادث (DFIR)."
      },
      problem: {
        en: "Moving from IT support and system administration into blue team work needs a structured path, not scattered courses.",
        ar: "الانتقال من الدعم الفني وإدارة الأنظمة إلى الـblue team يحتاج مسارًا منظمًا بدل كورسات متفرقة."
      },
      solution: {
        en: "Following a staged plan: Windows and Active Directory fundamentals, SANS defense and incident handling material, DFIR labs, TryHackMe SOC Level 1, eJPT, threat investigation, then forensics and malware analysis, with hands-on labs on BlueTeamLabs, LetsDefend and CyberDefenders.",
        ar: "اتباع خطة على مراحل: أساسيات Windows وActive Directory، ثم مواد SANS للدفاع والتعامل مع الحوادث، ثم لابات DFIR، وTryHackMe SOC Level 1، وeJPT، وتحقيقات التهديدات، وبعدها الـforensics وتحليل البرمجيات الخبيثة، مع لابات عملية على BlueTeamLabs وLetsDefend وCyberDefenders."
      },
      outcomes: {
        en: [
          "Completed the early SOC stages and the free TryHackMe content",
          "Current position: Mostafa Yahia SOC investigation course (about week 24)",
          "Next: SANS SEC504, Windows and memory forensics books, malware analysis fundamentals"
        ],
        ar: [
          "خلصت المراحل الأولى من الـSOC والمحتوى المجاني في TryHackMe",
          "الموضع الحالي: كورس مصطفى يحيى للتحقيق في الـSOC (حوالي الأسبوع 24)",
          "الجاي: SANS SEC504 وكتب Windows وmemory forensics وأساسيات تحليل البرمجيات الخبيثة"
        ]
      }
    }
  ],
  credentialImages: [
    {
      name: { en: "Networking Basics", ar: "أساسيات الشبكات" },
      issuer: "Cisco Networking Academy",
      type: { en: "Certificate", ar: "شهادة" },
      image: "assets/images/certificate-1.png",
      width: 1920,
      height: 1280
    },
    {
      name: { en: "Introduction to Network Security", ar: "مقدمة في أمن الشبكات" },
      issuer: "Mahara-Tech · ITI",
      type: { en: "Course Badge", ar: "شارة إتمام دورة" },
      image: "assets/images/شارة 1.jpeg",
      width: 512,
      height: 512
    },
    {
      name: { en: "Computer Network Fundamentals", ar: "أساسيات شبكات الحاسب" },
      issuer: "Mahara-Tech · ITI",
      type: { en: "Course Badge", ar: "شارة إتمام دورة" },
      image: "assets/images/شارة 2.jpeg",
      width: 512,
      height: 512
    }
  ],
  certificates: [
    { name: { en: "Computer Network Fundamentals", ar: "أساسيات شبكات الحاسب" }, issuer: "Mahara Tech", date: { en: "Certification", ar: "شهادة" }, status: { en: "Completed", ar: "مكتملة" } },
    { name: { en: "Network Basics", ar: "أساسيات الشبكات" }, issuer: "Cisco Networking Academy", date: { en: "Certification", ar: "شهادة" }, status: { en: "Completed", ar: "مكتملة" } },
    { name: { en: "Introduction to Network Security", ar: "مقدمة في أمن الشبكات" }, issuer: "Mahara Tech", date: { en: "Course Badge", ar: "شارة دورة" }, status: { en: "Completed", ar: "مكتملة" } },
    { name: { en: "CCNA", ar: "CCNA" }, issuer: "Technical Training", date: { en: "Training", ar: "تدريب" }, status: { en: "Listed on CV", ar: "مذكور في السيرة الذاتية" } },
    { name: { en: "MCSA", ar: "MCSA" }, issuer: "Technical Training", date: { en: "Training", ar: "تدريب" }, status: { en: "Listed on CV", ar: "مذكور في السيرة الذاتية" } },
    { name: { en: "CompTIA A+", ar: "CompTIA A+" }, issuer: "Technical Training", date: { en: "Training", ar: "تدريب" }, status: { en: "Listed on CV", ar: "مذكور في السيرة الذاتية" } },
    { name: { en: "VMware Virtualization", ar: "VMware Virtualization" }, issuer: "Technical Training", date: { en: "Training", ar: "تدريب" }, status: { en: "Listed on CV", ar: "مذكور في السيرة الذاتية" } },
    { name: { en: "Linux Fundamentals", ar: "أساسيات Linux" }, issuer: "TryHackMe", date: { en: "Training", ar: "تدريب" }, status: { en: "Listed on CV", ar: "مذكور في السيرة الذاتية" } },
    { name: { en: "IC3", ar: "IC3" }, issuer: "Technical Training", date: { en: "Training", ar: "تدريب" }, status: { en: "Listed on CV", ar: "مذكور في السيرة الذاتية" } }
  ],
  experience: [
    { role: { en: "IT Technical Support & Help Desk Specialist", ar: "أخصائي دعم فني ومكتب مساعدة" }, company: { en: "Horus University", ar: "جامعة حورس" }, location: { en: "New Damietta, Egypt", ar: "دمياط الجديدة، مصر" }, start: "Feb 2024", end: { en: "Present", ar: "حتى الآن" }, type: { en: "Full-time", ar: "دوام كامل" }, description: { en: "On-site and remote technical support for faculty, administrative staff and students.", ar: "دعم فني حضوري وعن بُعد لأعضاء هيئة التدريس والموظفين الإداريين والطلاب." }, responsibilities: { en: ["Install, configure, upgrade and maintain computers, operating systems, software, printers and peripherals", "Diagnose hardware, software, user-access, performance and network-connectivity issues", "Support switches, wireless access points and end-user connections", "Perform updates, preventive maintenance, monitoring and incident documentation"], ar: ["تثبيت وإعداد وترقية وصيانة أجهزة الحاسب وأنظمة التشغيل والبرامج والطابعات والملحقات", "تشخيص مشكلات الأجهزة والبرامج ووصول المستخدمين والأداء واتصال الشبكة", "دعم المحولات ونقاط الوصول اللاسلكية واتصالات المستخدمين", "تنفيذ التحديثات والصيانة الوقائية والمراقبة وتوثيق الحوادث"] }, technologies: ["Windows 10/11", "Networking", "Help Desk", "Printers", "Remote Support"] },
    { role: { en: "Technical Support Specialist", ar: "أخصائي دعم فني" }, company: { en: "WE Telecom", ar: "WE للاتصالات" }, location: { en: "Egypt", ar: "مصر" }, start: "May 2022", end: { en: "Mar 2023", ar: "مارس 2023" }, type: { en: "Technical Support", ar: "دعم فني" }, description: { en: "Remote customer support for internet connectivity, routers, Wi-Fi and network performance.", ar: "دعم العملاء عن بُعد لمشكلات اتصال الإنترنت وأجهزة الراوتر وWi-Fi وأداء الشبكة." }, responsibilities: { en: ["Configure routers, wireless settings and passwords", "Guide users through troubleshooting and connection optimization", "Escalate advanced incidents to specialized teams", "Document issues, troubleshooting steps and resolutions"], ar: ["إعداد أجهزة الراوتر والشبكات اللاسلكية وكلمات المرور", "إرشاد المستخدمين خلال خطوات معالجة الأعطال وتحسين الاتصال", "تصعيد الحالات المتقدمة إلى الفرق المتخصصة", "توثيق المشكلات وخطوات المعالجة والحلول"] }, technologies: ["Routers", "Wi-Fi", "TCP/IP", "Remote Support", "Ticket Documentation"] },
    { role: { en: "CCTV Installation & Maintenance Technician", ar: "فني تركيب وصيانة كاميرات المراقبة" }, company: { en: "El Ezaby Security Company", ar: "شركة العزبي للأمن" }, location: { en: "Egypt", ar: "مصر" }, start: "Aug 2021", end: { en: "May 2022", ar: "مايو 2022" }, type: { en: "Field Technical Support", ar: "دعم فني ميداني" }, description: { en: "Installation, configuration and maintenance of CCTV surveillance systems for residential and commercial sites.", ar: "تركيب وإعداد وصيانة أنظمة كاميرات المراقبة للمواقع السكنية والتجارية." }, responsibilities: { en: ["Integrate cameras with DVR and NVR devices", "Configure local and remote monitoring", "Install cabling, power, storage and supporting components", "Diagnose connectivity, recording and image-quality issues"], ar: ["ربط الكاميرات بأجهزة DVR وNVR", "إعداد المراقبة المحلية وعن بُعد", "تركيب الكابلات والطاقة والتخزين والمكونات المساندة", "تشخيص مشكلات الاتصال والتسجيل وجودة الصورة"] }, technologies: ["CCTV", "DVR", "NVR", "Cabling", "Remote Monitoring"] }
  ],
  education: [
    { degree: { en: "Bachelor's Degree", ar: "درجة البكالوريوس" }, institution: { en: "Higher Institute of Management and Computer", ar: "المعهد العالي للإدارة والحاسب" }, field: { en: "Port Said University", ar: "جامعة بورسعيد" }, year: "2014 – 2019", description: { en: "Bachelor's degree completed through the Higher Institute of Management and Computer.", ar: "درجة بكالوريوس من المعهد العالي للإدارة والحاسب." }, topics: ["Computer Studies", "Management", "Information Technology"] }
  ],
  translations: {
    skipToContent: { en: "Skip to content", ar: "انتقل إلى المحتوى" }, downloadCV: { en: "Download CV", ar: "تحميل السيرة الذاتية" }, viewProjects: { en: "View Experience", ar: "استعراض الخبرة" }, systemsOperational: { en: "All systems operational", ar: "جميع الأنظمة تعمل بكفاءة" }, networkStatus: { en: "Network Status", ar: "حالة الشبكة" }, online: { en: "Online", ar: "متصلة" }, systemHealth: { en: "System Health", ar: "صحة النظام" }, stable: { en: "Stable", ar: "مستقر" }, footerMotto: { en: "Reliable support, stable systems and clear solutions.", ar: "دعم موثوق وأنظمة مستقرة وحلول واضحة." }, rights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." }, backToTop: { en: "Back to top", ar: "العودة للأعلى" },
    sectionAbout: { en: "About", ar: "نبذة" }, aboutLead: { en: "Infrastructure is strongest when people can understand it, operate it and recover it with confidence.", ar: "تكون البنية التحتية أقوى عندما يستطيع الفريق فهمها وتشغيلها واستعادتها بثقة." }, mindset: { en: "My Infrastructure Mindset", ar: "منهجي في البنية التحتية" }, quickFacts: { en: "Quick facts", ar: "معلومات سريعة" }, location: { en: "Location", ar: "الموقع" }, availability: { en: "Availability", ar: "التوفر" }, email: { en: "Email", ar: "البريد" }, languages: { en: "Languages", ar: "اللغات" },
    sectionSkills: { en: "Technical Skills", ar: "المهارات التقنية" }, skillsLead: { en: "Capability mapped by discipline and practical depth — never arbitrary percentages.", ar: "قدرات مصنفة حسب المجال والعمق العملي، دون نسب تقديرية غير واقعية." },
    sectionExpertise: { en: "IT Support Expertise", ar: "خبرات الدعم الفني" }, topologyHint: { en: "Select or focus a node to inspect its role and connected path.", ar: "اختر عقدة أو ركز عليها لاستعراض دورها ومسارها المتصل." },
    sectionProjects: { en: "Selected Projects", ar: "مشاريع مختارة" }, projectsLead: { en: "Infrastructure work presented through the problem, the decision and the measurable outcome.", ar: "أعمال بنية تحتية تُعرض من خلال المشكلة والقرار والنتيجة القابلة للقياس." }, all: { en: "All", ar: "الكل" }, openProject: { en: "Open case study", ar: "فتح دراسة الحالة" }, featured: { en: "Featured", ar: "مميز" },
    sectionCertificates: { en: "Certificates & Training", ar: "الشهادات والتدريب" }, certificatesLead: { en: "Certifications and technical training listed in the CV.", ar: "الشهادات والتدريبات التقنية المذكورة في السيرة الذاتية." }, credential: { en: "Credential", ar: "رقم الاعتماد" }, verify: { en: "Verify", ar: "تحقق" }, credentialGallery: { en: "Original certificates and course badges", ar: "الشهادات وشارات الدورات الأصلية" }, openCredential: { en: "View full size", ar: "عرض بالحجم الكامل" },
    sectionExperience: { en: "Experience", ar: "الخبرة" }, experienceLead: { en: "Hands-on environments where design decisions are tested against real failure modes.", ar: "بيئات عملية تُختبر فيها قرارات التصميم أمام حالات فشل واقعية." }, present: { en: "Present", ar: "حتى الآن" },
    sectionEducation: { en: "Education", ar: "التعليم" }, educationLead: { en: "Academic foundations connected to practical systems thinking.", ar: "أساس أكاديمي مرتبط بالتفكير العملي في النظم." }, relatedTopics: { en: "Related topics", ar: "موضوعات ذات صلة" },
    sectionContact: { en: "Start a Conversation", ar: "لنبدأ محادثة" }, contactLead: { en: "Building a reliable network or looking for an infrastructure professional? Send the context — I will respond with clarity.", ar: "هل تبني شبكة موثوقة أو تبحث عن متخصص بنية تحتية؟ أرسل التفاصيل وسأرد عليك بوضوح." }, contactEyebrow: { en: "Available for the right infrastructure team", ar: "متاح للانضمام إلى فريق بنية تحتية جاد" }, fullName: { en: "Full Name", ar: "الاسم الكامل" }, subject: { en: "Subject", ar: "الموضوع" }, message: { en: "Message", ar: "الرسالة" }, sendMessage: { en: "Send Message", ar: "إرسال الرسالة" }, sending: { en: "Sending…", ar: "جارٍ الإرسال…" }, namePlaceholder: { en: "Your name", ar: "اكتب اسمك" }, emailPlaceholder: { en: "you@company.com", ar: "you@company.com" }, subjectPlaceholder: { en: "Role or project context", ar: "تفاصيل الفرصة أو المشروع" }, messagePlaceholder: { en: "Tell me what you are building or hiring for…", ar: "أخبرني عن المشروع أو الوظيفة…" }, requiredError: { en: "This field is required.", ar: "هذا الحقل مطلوب." }, emailError: { en: "Enter a valid email address.", ar: "أدخل بريدًا إلكترونيًا صحيحًا." }, messageError: { en: "Please add at least 20 characters.", ar: "يرجى كتابة 20 حرفًا على الأقل." }, formSuccess: { en: "Demo message received. Connect the handler to Formspree or EmailJS when ready.", ar: "تم استلام الرسالة التجريبية. يمكن ربط النموذج لاحقًا بـ Formspree أو EmailJS." },
    overview: { en: "Overview", ar: "نظرة عامة" }, challenge: { en: "Challenge", ar: "التحدي" }, solution: { en: "Solution", ar: "الحل" }, technologies: { en: "Technologies", ar: "التقنيات" }, outcomes: { en: "Key Outcomes", ar: "النتائج الرئيسية" }, viewRepository: { en: "View Repository", ar: "عرض المستودع" }, caseStudy: { en: "Case Study", ar: "دراسة حالة" },
    linkedin: { en: "LinkedIn", ar: "لينكدإن" }, github: { en: "GitHub", ar: "جيت هب" }, phone: { en: "Phone", ar: "الهاتف" }, closeMenu: { en: "Close menu", ar: "إغلاق القائمة" }, openMenu: { en: "Open menu", ar: "فتح القائمة" }, closeModal: { en: "Close project details", ar: "إغلاق تفاصيل المشروع" }
  }
};

window.portfolioData = portfolioData;
