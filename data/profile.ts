/**
 * Single source of truth for every piece of content on the site.
 * Edit this file to update text, links, numbers and placeholders.
 */

export type IconName =
  | "graduation"
  | "flask"
  | "building"
  | "university"
  | "factory"
  | "wrench"
  | "cpu"
  | "car"
  | "briefcase"
  | "brain"
  | "layers"
  | "book"
  | "badge"
  | "fileCheck"
  | "clipboard"
  | "chart"
  | "users"
  | "presentation"
  | "target"
  | "blocks"
  | "lightbulb"
  | "network"
  | "cog"
  | "pen"
  | "bot"
  | "scroll"
  | "handshake";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: IconName;
}

export interface ExperienceItem {
  period: string;
  organisation: string;
  location: string;
  roles: string[];
  highlights: string[];
  icon: IconName;
}

export interface Achievement {
  title: string;
  description: string;
  icon: IconName;
  metrics?: { value: string; label: string }[];
  tags?: string[];
  featured?: boolean;
}

export interface LeadershipItem {
  title: string;
  description: string;
  icon: IconName;
  stat?: string;
  statLabel?: string;
  wide?: boolean;
}

export interface Book {
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  theme: "royal" | "gold";
  /** Add a file under /public/images/books and set the path here when a cover is available. */
  coverImage: string | null;
}

export interface Profile {
  site: {
    url: string;
    title: string;
    description: string;
    keywords: string[];
    locale: string;
  };
  nav: NavItem[];
  person: {
    name: string;
    displayName: string;
    roleLines: string[];
    institution: string;
    tagline: string;
    intro: string;
    experienceLine: string;
    location: string;
    photo: string;
    photoAlt: string;
    logo: string;
    logoAlt: string;
    profilePdf: string;
  };
  contact: {
    /** PLACEHOLDER: replace with the real email address. */
    email: string;
    emailIsPlaceholder: boolean;
    /** PLACEHOLDER: replace with the real LinkedIn profile URL. */
    linkedinUrl: string;
    linkedinIsPlaceholder: boolean;
    phoneDisplay: string;
    phoneRaw: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    address: string;
  };
  stats: Stat[];
  about: {
    paragraphs: string[];
    focusAreas: string[];
    currentRole: {
      since: string;
      organisation: string;
      scope: string[];
    };
    framework: {
      title: string;
      caption: string;
      steps: { label: string; note: string }[];
      emergingAreas: string[];
    };
  };
  education: {
    degree: string;
    field: string;
    institution: string;
    year: string;
    icon: IconName;
  }[];
  experience: ExperienceItem[];
  achievements: Achievement[];
  research: {
    interests: string[];
    drdoProject: {
      amount: string;
      supporter: string;
      title: string;
      description: string;
      points: string[];
    };
    siuProjects: {
      amount: string;
      title: string;
      description: string;
    };
    publications: {
      count: number;
      title: string;
      description: string;
      highlight: string;
    };
    patents: {
      total: number;
      granted: number;
      underExamination: number;
      focus: string;
      description: string;
      mentoringStat: { value: string; label: string };
      mentoring: string;
    };
  };
  books: Book[];
  leadership: LeadershipItem[];
  teaching: { title: string; description: string; icon: IconName }[];
  memberships: { name: string; icon: IconName }[];
}

export const profile: Profile = {
  site: {
    // Set NEXT_PUBLIC_SITE_URL in your hosting environment to the live domain.
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://drnitinkhedkar.vercel.app",
    title: "Dr. Nitin K. Khedkar | Dean & Director, MIT-WPU Pune",
    description:
      "Academic leader shaping integrated, industry-ready education. Dean – Integrated Education & Upskilling and Director – School of Polytechnic at MIT World Peace University, Pune, with 26+ years of academic experience.",
    keywords: [
      "Dr. Nitin K. Khedkar",
      "Nitin Khedkar",
      "MIT-WPU",
      "MIT World Peace University",
      "Dean Integrated Education and Upskilling",
      "Director School of Polytechnic",
      "Academic Leader Pune",
      "Mechanical Engineering Professor",
      "Advanced Manufacturing",
      "Product Design",
      "NEP 2020",
      "Engineering Education",
    ],
    locale: "en_IN",
  },

  nav: [
    { label: "About", href: "#about", id: "about" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Achievements", href: "#achievements", id: "achievements" },
    { label: "Research", href: "#research", id: "research" },
    { label: "Books", href: "#books", id: "books" },
    { label: "Leadership", href: "#leadership", id: "leadership" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],

  person: {
    name: "Dr. Nitin K. Khedkar",
    displayName: "Dr. Nitin K. Khedkar",
    roleLines: [
      "Dean – Integrated Education & Upskilling",
      "Director – School of Polytechnic",
    ],
    institution: "MIT World Peace University (MIT-WPU), Pune",
    tagline: "Academic leader shaping integrated, industry-ready education",
    intro:
      "For more than 26 years, Dr. Khedkar has connected engineering education with industry, research and innovation — building future-ready programmes and mentoring the next generation of engineers.",
    experienceLine: "26+ years in academia · 1 year in industry",
    location: "Pune, Maharashtra, India",
    photo: "/images/portrait.jpg",
    photoAlt:
      "Portrait of Dr. Nitin K. Khedkar, Dean – Integrated Education & Upskilling and Director – School of Polytechnic, MIT-WPU Pune",
    logo: "/images/mit-wpu-logo.png",
    logoAlt: "MIT World Peace University, Pune (MIT-WPU) logo",
    profilePdf: "/Dr-Nitin-Khedkar-Profile.pdf",
  },

  contact: {
    email: "nkkhedkar@gmail.com",
    emailIsPlaceholder: false,
    linkedinUrl: "https://www.linkedin.com/in/your-profile",
    linkedinIsPlaceholder: true,
    phoneDisplay: "+91 98508 28260",
    phoneRaw: "+919850828260",
    whatsappNumber: "919850828260",
    whatsappDefaultMessage:
      "Hello Dr. Khedkar, I would like to get more information.",
    address: "MIT World Peace University, Kothrud, Pune, Maharashtra",
  },

  stats: [
    { value: 26, suffix: "+", label: "Years of Experience", icon: "briefcase" },
    { value: 70, suffix: "", label: "Research Papers", icon: "scroll" },
    { value: 8, suffix: "", label: "Patents", icon: "badge" },
    { value: 200, suffix: "+", label: "Industry Conclaves", icon: "handshake" },
    { value: 90, suffix: "+", label: "MoUs", icon: "fileCheck" },
    { value: 2, suffix: "", label: "Books", icon: "book" },
  ],

  about: {
    paragraphs: [
      "Academic leader, educator and researcher with over 26 years of academic experience and one year of industrial exposure. His work spans engineering education, advanced manufacturing, product design, research and innovation, institutional quality systems, and industry–academia partnerships.",
      "He combines academic leadership with a strong focus on applied learning, employability, interdisciplinary curriculum development and translational research.",
    ],
    focusAreas: [
      "Engineering Education",
      "Advanced Manufacturing",
      "Product Design",
      "Research & Innovation",
      "Institutional Quality Systems",
      "Industry–Academia Partnerships",
    ],
    currentRole: {
      since: "Since June 2025",
      organisation: "MIT World Peace University (MIT-WPU), Pune",
      scope: [
        "Academic governance and curriculum enhancement",
        "Admissions and quality assurance",
        "Industry engagement and faculty development",
        "Institutional development",
      ],
    },
    framework: {
      title: "Six-Year Integrated Diploma-to-Degree Framework",
      caption:
        "Creates progression pathways from Grade 10 to diploma and degree programmes, aligned with the objectives of NEP 2020.",
      steps: [
        { label: "Grade 10", note: "Starting point" },
        { label: "Diploma", note: "Integrated pathway" },
        { label: "Degree", note: "Progression" },
      ],
      emergingAreas: ["AI", "Data Science", "Automation", "Industry 4.0"],
    },
  },

  education: [
    {
      degree: "Ph.D.",
      field: "Mechanical Engineering",
      institution: "Symbiosis International University",
      year: "2016",
      icon: "graduation",
    },
    {
      degree: "M.Tech. / M.E.",
      field: "Production Engineering",
      institution: "College of Engineering, Pune (COEP)",
      year: "2001",
      icon: "flask",
    },
  ],

  experience: [
    {
      period: "Jun 2025 – Present",
      organisation: "MIT World Peace University (MIT-WPU), Pune",
      location: "Pune, Maharashtra",
      roles: [
        "Dean – Integrated Education & Upskilling",
        "Director – School of Polytechnic",
      ],
      highlights: [
        "Leads the development of a six-year integrated Diploma-to-Degree framework, creating progression pathways from Grade 10 to diploma and degree programmes aligned with NEP 2020.",
        "Oversees academic governance, curriculum enhancement, admissions, quality assurance, industry engagement, faculty development and institutional development.",
        "Promotes emerging areas including AI, Data Science, Automation and Industry 4.0.",
      ],
      icon: "building",
    },
    {
      period: "Aug 2006 – May 2025",
      organisation: "Symbiosis International University (SIU), Pune",
      location: "Pune, Maharashtra",
      roles: [
        "Deputy Director (Administration) & Professor, Mechanical Engineering — Symbiosis Institute of Technology (SIT)",
        "Associate Professor & Head, Product Design — Symbiosis Institute of Design (SID)",
      ],
      highlights: [
        "Part of the SIT leadership team from its formative years, contributing to institutional growth and academic development.",
        "Conceived and established the Product Design Department at SID, and contributed to programme and curriculum development.",
      ],
      icon: "university",
    },
  ],

  achievements: [
    {
      title: "Bajaj Engineering Skills Training (BEST) Centre of Excellence",
      description:
        "Conceptualised and led the establishment of a ₹30-crore Centre of Excellence in collaboration with Bajaj Auto Ltd. The centre was planned and implemented in four months — covering curriculum, laboratories, equipment, infrastructure and operations.",
      icon: "factory",
      metrics: [
        { value: "₹30 Cr", label: "Centre of Excellence" },
        { value: "4", label: "Months to set up" },
        { value: "240", label: "Students trained" },
        { value: "100%", label: "Placement" },
      ],
      featured: true,
    },
    {
      title: "Advanced Manufacturing Technology Lab at SIT",
      description:
        "Developed the Advanced Manufacturing Technology Laboratory at SIT, with facilities in non-conventional machining, advanced machining and digital manufacturing. Also contributed to the 5G Lab, Makers Lab and AICTE IDEA Lab, including ₹55 lakh in AICTE IDEA Lab funding.",
      icon: "wrench",
      tags: ["5G Lab", "Makers Lab", "AICTE IDEA Lab", "₹55 lakh funding"],
    },
    {
      title: "PARAM SHAVAK Supercomputer",
      description:
        "Facilitated acquisition of the PARAM SHAVAK supercomputer through an in-kind sponsorship from C-DAC, strengthening institutional capability for computational research, advanced simulations and interdisciplinary innovation.",
      icon: "cpu",
      tags: ["C-DAC in-kind sponsorship", "High-performance computing"],
    },
    {
      title: "M.Tech. in Automotive Technology with ARAI",
      description:
        "Designed an industry-relevant postgraduate programme in collaboration with ARAI, with a focus on electric vehicles and sustainable mobility.",
      icon: "car",
      tags: ["Electric vehicles", "Sustainable mobility"],
    },
    {
      title: "Mandatory B.Tech. Internship at SIT",
      description:
        "Initiated a six-month mandatory B.Tech. internship at SIT to give students industry-linked, experiential learning.",
      icon: "briefcase",
      tags: ["Six-month internship", "Experiential learning"],
    },
  ],

  research: {
    interests: [
      "Additive Manufacturing",
      "EDM",
      "Non-conventional Machining",
      "Materials & Composites",
      "Robotics",
      "Manufacturing Automation",
      "AI/ML Engineering Diagnostics",
      "Digital Twins",
    ],
    drdoProject: {
      amount: "₹50 lakh",
      supporter: "DRDO-supported research project",
      title: "AI/ML for Aerospace Component Analysis",
      description:
        "A major research project applying AI and machine learning to aerospace component analysis.",
      points: [
        "Digitisation and analysis of rocket-motor NDT X-ray images",
        "Multi-criteria analysis to improve rocket-motor burning efficiency",
      ],
    },
    siuProjects: {
      amount: "~₹24 lakh",
      title: "Three SIU-funded research projects",
      description:
        "Completed three Symbiosis International University-funded projects covering manufacturing optimisation, materials testing and industrial process automation.",
    },
    publications: {
      count: 70,
      title: "Research papers",
      description:
        "Authored and co-authored 70 research papers in international journals and conferences indexed in SCI, Scopus and Elsevier — spanning additive manufacturing, EDM, materials, composites, machine learning and engineering design.",
      highlight: "6 journal papers published in 2026",
    },
    patents: {
      total: 8,
      granted: 1,
      underExamination: 4,
      focus: "Medical instrumentation & assistive devices",
      description:
        "Eight patents, focused largely on medical instrumentation and assistive devices.",
      mentoringStat: { value: "52", label: "patents filed in one month" },
      mentoring:
        "Mentored an institutional patent development programme that supported this filing milestone.",
    },
  },

  books: [
    {
      title: "Reimagining Higher Education for Sustainable Societies",
      subtitle: "A Transdisciplinary University",
      description:
        "Explores the future-ready university, and the responsibilities, capabilities and preparedness its stakeholders need to contribute to sustainable societies.",
      tag: "Higher Education",
      theme: "royal",
      // PLACEHOLDER: add a cover at /public/images/books/ and put its path here.
      coverImage: null,
    },
    {
      title: "KG to PG",
      subtitle: "A guidance book for Gen Z learners",
      description:
        "A guidance-oriented book that helps Gen Z learners make informed choices throughout their educational journey — selecting suitable academic pathways and making considered career decisions.",
      tag: "Career Guidance",
      theme: "gold",
      // PLACEHOLDER: add a cover at /public/images/books/ and put its path here.
      coverImage: null,
    },
  ],

  leadership: [
    {
      title: "NAAC Accreditation",
      description:
        "Contributed to all three NAAC accreditation cycles and to Symbiosis International University's A++ accreditation outcome. Served as Head of the Quality Improvement Cell at SIT and as a member of the SIU Internal Quality Assurance Cell.",
      icon: "badge",
      stat: "3",
      statLabel: "NAAC cycles",
    },
    {
      title: "NBA Accreditation",
      description:
        "Coordinated NBA accreditation for four engineering departments, including six-year accreditation for Mechanical Engineering in the first attempt.",
      icon: "fileCheck",
      stat: "4",
      statLabel: "Departments",
    },
    {
      title: "AICTE Approvals & Compliance",
      description:
        "Contributed to AICTE approvals, documentation, audits and regulatory compliance.",
      icon: "clipboard",
    },
    {
      title: "NIRF, QS & THE Rankings",
      description:
        "Led data collection and validation for NIRF submissions and supported institutional participation in QS, THE and national media ranking processes.",
      icon: "chart",
    },
    {
      title: "NEP 2020 Implementation",
      description:
        "Led implementation initiatives at SIT covering CBCS, Honours and Minors, multidisciplinary curricula, and multiple entry and exit options.",
      icon: "layers",
    },
    {
      title: "Boards & Academic Committees",
      description:
        "Contributed to the Board of Studies, Academic Council, Examination Board, IPR, Admissions, Vigilance and internal quality audit committees.",
      icon: "users",
    },
    {
      title: "AICTE ATAL Faculty Development Programmes",
      description:
        "Organised two AICTE-sponsored ATAL Faculty Development Programmes focused on emerging technologies.",
      icon: "presentation",
      stat: "2",
      statLabel: "ATAL FDPs",
      wide: true,
    },
  ],

  teaching: [
    {
      title: "Outcome-based Education",
      description: "Begin with clear outcomes and measure what learners can do.",
      icon: "target",
    },
    {
      title: "Project-based Learning",
      description: "Learn by building solutions to real problems.",
      icon: "blocks",
    },
    {
      title: "Active Pedagogy",
      description: "Students participate, question and create in class.",
      icon: "lightbulb",
    },
    {
      title: "Multidisciplinary Learning",
      description: "Connect engineering with design, business and society.",
      icon: "network",
    },
    {
      title: "Industry-linked Experiences",
      description: "Bring real industry contexts into the curriculum.",
      icon: "briefcase",
    },
  ],

  memberships: [
    { name: "SAE India", icon: "car" },
    { name: "The Institution of Engineers (India)", icon: "cog" },
    { name: "ADI", icon: "pen" },
    { name: "ISTE", icon: "graduation" },
    { name: "IEEE Robotics & Automation Society", icon: "bot" },
  ],
};
