import type {
  Experience,
  LeadershipItem,
  Metric,
  Project,
  SkillGroup,
} from "@/lib/types";

export const profile = {
  name: "Shahab Kiyani",
  eyebrow: "SWE Intern @ Liberty Mutual | UMass Honors CS '26",
  headline:
    "I build full-stack products, AI workflows, and reliable systems that turn messy real-world problems into usable software.",
  summary:
    "Computer Science student at UMass Amherst in the Honors College with five internships across software engineering, AI, fintech, and IT. I care about building useful products, learning quickly, and communicating technical ideas clearly.",
  location: "Greater Boston Area",
  email: "skiyani109@gmail.com",
  resumePath:
    "https://github.com/ShahabKiyani/Portfolio/raw/main/my-app/public/Shahab_Kiyani_Resume.pdf",
  avatar: "https://avatars.githubusercontent.com/u/173304569?v=4",
  links: [
    {
      label: "GitHub",
      href: "https://github.com/ShahabKiyani",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shahab-kiyani/",
    },
  ],
};

export const metrics: Metric[] = [
  {
    value: "5",
    label: "internships secured across software, AI, fintech, and IT",
  },
  {
    value: "400+",
    label: "students supported through RA and career development work",
  },
  {
    value: "8K+",
    label: "LLM chat logs processed weekly in a compliance workflow",
  },
  {
    value: "60K",
    label: "data points processed during privacy and ML research",
  },
];

export const aboutHighlights = [
  "Current Software Engineer intern at Liberty Mutual working in a large-scale engineering environment.",
  "Built AI and ML systems at Best Egg using Whisper, AWS S3, Zendesk APIs, OpenAI APIs, and Pytest.",
  "Completed an honors thesis comparing AI-powered and traditional search systems, evaluated with retrieval metrics.",
  "Led student-facing programs through GDSC, RA, and CICS Career Developer roles.",
];

export const projects: Project[] = [
  {
    title: "Weli",
    subtitle: "Social restaurant discovery for Amherst-region diners",
    timeframe: "Jan 2026 - May 2026",
    description:
      "A full-stack social platform for discovering, reviewing, rating, and sharing local restaurants with friends.",
    role: "Full-stack developer on a four-person Agile team",
    image: "/images/project-weli.svg",
    accent: "tide",
    skills: ["React", "TypeScript", "Google Maps API", "Authentication"],
    bullets: [
      "Built social review feeds, restaurant discovery flows, ratings, and friend connection features.",
      "Collaborated across planning, implementation, and iteration in a team-based Agile environment.",
      "Designed the product around local discovery instead of generic restaurant listing pages.",
    ],
    links: [],
  },
  {
    title: "HireMap",
    subtitle: "Job application tracker for structured recruiting",
    timeframe: "2025",
    description:
      "A full-stack application that helps users manage job applications, organize search activity, and stay accountable through the recruiting process.",
    role: "Full-stack engineer",
    image: "/images/project-hiremap.svg",
    accent: "moss",
    skills: ["Next.js", "React", "Full-stack", "Product Design"],
    bullets: [
      "Created a focused workflow for tracking roles, application states, and recruiting progress.",
      "Balanced clean UI with practical job-search organization for repeated daily use.",
      "Built as a portfolio-ready product with a real user problem and practical scope.",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ShahabKiyani/HireMap",
      },
    ],
  },
  {
    title: "SpeakHire",
    subtitle: "AI-assisted candidate interview practice",
    timeframe: "Hackathon project",
    description:
      "An AI-based interview platform designed to help candidates practice, receive feedback, and build confidence before real interviews.",
    role: "Product-minded engineer",
    image: "/images/project-speakhire.svg",
    accent: "ember",
    skills: ["AI", "React", "APIs", "Hackathon"],
    bullets: [
      "Explored AI-assisted interview feedback in a fast-moving hackathon environment.",
      "Focused the experience around candidate preparation and practical career outcomes.",
      "Connected technical implementation with a strong user-centered problem.",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ShahabKiyani/Speak-Hire",
      },
    ],
  },
  {
    title: "Honors Thesis",
    subtitle: "Comparing AI-powered and traditional search systems",
    timeframe: "Sep 2025 - May 2026",
    description:
      "Research comparing semantic retrieval and AI-generated answers against traditional information retrieval workflows.",
    role: "Researcher and builder",
    image: "/images/project-search.svg",
    accent: "tide",
    skills: ["Python", "Embeddings", "RAG", "nDCG", "Information Retrieval"],
    bullets: [
      "Built semantic retrieval and RAG-style pipelines using sentence-transformer embeddings.",
      "Evaluated search quality with Precision, Recall, F1, and nDCG metrics.",
      "Analyzed tradeoffs between lexical search, semantic retrieval, transparency, and user trust.",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ShahabKiyani/ai-search-engine-evaluation",
      },
    ],
  },
  {
    title: "KiyaniTicketing",
    subtitle: "IT ticketing platform",
    timeframe: "2025",
    description:
      "A ticketing platform inspired by real IT workflows and support operations experience.",
    role: "Full-stack builder",
    image: "/images/project-ticketing.svg",
    accent: "moss",
    skills: ["Full-stack", "Support Workflows", "UI", "Operations"],
    bullets: [
      "Modeled ticket intake and support workflows around real IT support experience.",
      "Translated operational pain points into a focused software product.",
      "Built to demonstrate practical systems thinking beyond classroom projects.",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ShahabKiyani/KiyaniTicketing",
      },
    ],
  },
];

export const experiences: Experience[] = [
  {
    role: "Software Engineer",
    company: "Liberty Mutual Insurance",
    dates: "May 2026 - Present",
    location: "Portsmouth, NH",
    type: "Internship",
    summary:
      "Current software engineering internship in a large-scale insurance technology environment.",
    bullets: [
      "Contributing to production-oriented engineering work while learning from teams that build and maintain large-scale applications.",
      "Developing stronger habits around reliability, collaboration, code quality, and enterprise software delivery.",
    ],
    skills: ["Software Engineering", "Enterprise Systems", "Collaboration"],
    featured: true,
  },
  {
    role: "AI/Software Engineer Intern",
    company: "Best Egg",
    dates: "Jun 2025 - Aug 2025",
    location: "United States",
    type: "Internship",
    summary:
      "Built ML and compliance systems in a fintech environment using modern APIs, AWS, and LLM workflows.",
    bullets: [
      "Built and deployed an end-to-end ML pipeline using Whisper, AWS S3, and Zendesk API to generate support tickets from call transcripts, reducing manual workload from 3 FTEs to 1.",
      "Developed a compliance monitoring system integrating OpenAI APIs with AWS S3 to store and analyze internal LLM chat logs, processing 8K+ logs per week.",
      "Engineered a secondary LLM detection layer to identify sensitive data exposure in real time.",
      "Improved reliability through modular OOP design, version control practices, and automated testing with Pytest.",
    ],
    skills: [
      "Python",
      "AWS S3",
      "OpenAI APIs",
      "Whisper",
      "Zendesk API",
      "Pytest",
    ],
    featured: true,
  },
  {
    role: "IT Intern",
    company: "Independent Pipe & Supply",
    dates: "May 2023 - Sep 2024",
    location: "Massachusetts",
    type: "Internship",
    summary:
      "Supported business-critical IT operations, infrastructure administration, documentation, and user support.",
    bullets: [
      "Worked across host servers, domain controllers, terminal servers, Microsoft 365, RingCentral, and user support workflows.",
      "Created procedures for recurring IT work and helped improve department documentation and consistency.",
      "Cleaned up Active Directory, created workstation images, restored images to new devices, and supported onboarding/offboarding across ADs and applications.",
      "Assisted with Hyper-V hosts, virtual machines, file servers, shared files, security permissions, printers, and endpoint administration.",
    ],
    skills: [
      "Active Directory",
      "Hyper-V",
      "Microsoft 365",
      "System Administration",
      "Documentation",
    ],
    featured: true,
  },
  {
    role: "Career Developer",
    company: "Manning CICS, UMass Amherst",
    dates: "Dec 2024 - Aug 2025",
    location: "Amherst, MA",
    type: "Part-time",
    summary:
      "Mentored students on resumes, interviews, networking, and technical recruiting strategy.",
    bullets: [
      "Provided one-on-one coaching on resumes, LinkedIn profiles, interviews, internship searches, and professional storytelling.",
      "Supported programming and workshops that helped students navigate technical recruiting pipelines.",
      "Helped peers communicate technical skills and project work more clearly to employers.",
    ],
    skills: ["Mentorship", "Public Speaking", "Career Coaching"],
  },
  {
    role: "Resident Assistant",
    company: "University of Massachusetts Amherst",
    dates: "Aug 2025 - May 2026",
    location: "Amherst, MA",
    type: "Part-time",
    summary:
      "Supported a residential community through mentorship, operations, programming, and incident response.",
    bullets: [
      "Oversaw a residential community of 400+ students while fostering an inclusive living environment.",
      "Collaborated with a 12-person RA team to plan events, manage operations, and respond to student needs.",
      "Built one-on-one relationships with residents through mentorship, guidance, and campus resource referrals.",
    ],
    skills: ["Leadership", "Communication", "Operations"],
  },
  {
    role: "Events Coordinator and Outreach Lead",
    company: "Google Developer Student Club",
    dates: "Sep 2024 - May 2026",
    location: "Amherst, MA",
    type: "Part-time",
    summary:
      "Organized events and outreach initiatives for a student developer community.",
    bullets: [
      "Served as an executive board member building an inclusive tech community on campus.",
      "Organized events, workshops, speaker sessions, and networking opportunities.",
      "Led outreach initiatives to recruit members and build connections with other student organizations.",
    ],
    skills: ["Community Building", "Teamwork", "Outreach"],
  },
];

export const leadership: LeadershipItem[] = [
  {
    title: "Developer community builder",
    organization: "GDSC",
    dates: "2024 - 2026",
    summary:
      "Organized technical events and outreach for a campus developer community.",
    bullets: [
      "Built partnerships with student organizations and encouraged hands-on learning.",
      "Helped make technical programming feel approachable for students at different skill levels.",
    ],
  },
  {
    title: "Peer mentor and career coach",
    organization: "Manning CICS Careers",
    dates: "2024 - 2025",
    summary:
      "Helped students tell stronger stories about their experience, projects, and goals.",
    bullets: [
      "Reviewed resumes and LinkedIn profiles with a focus on clarity and recruiter impact.",
      "Supported students preparing for behavioral and technical interviews.",
    ],
  },
  {
    title: "Community leader",
    organization: "UMass Residence Life",
    dates: "2025 - 2026",
    summary:
      "Led residential programming and student support in a 400+ student community.",
    bullets: [
      "Handled time-sensitive situations with professionalism and care.",
      "Designed educational programming that strengthened connection and belonging.",
    ],
  },
];

export const research = {
  title: "Honors Thesis: AI-Powered vs Traditional Search Systems",
  description:
    "A research project studying how AI-enhanced search systems compare to traditional retrieval methods, with attention to performance, transparency, and user trust.",
  methods: [
    "BEIR Natural Questions dataset",
    "Sentence-transformer embeddings",
    "Vector similarity retrieval",
    "RAG-style response synthesis",
    "Precision, Recall, F1, and nDCG evaluation",
  ],
  outcome:
    "The work connects practical AI engineering with evaluation discipline, showing how retrieval quality and user perception both matter when AI systems answer real questions.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "Java", "C", "HTML", "CSS"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Responsive UI", "Product UX"],
  },
  {
    title: "AI / Data",
    skills: [
      "OpenAI APIs",
      "Whisper",
      "Embeddings",
      "RAG",
      "Pytest",
      "Matplotlib",
    ],
  },
  {
    title: "Cloud / APIs",
    skills: ["AWS S3", "Zendesk API", "Google Maps API", "REST APIs"],
  },
  {
    title: "Systems / Tools",
    skills: ["Git", "Active Directory", "Hyper-V", "Microsoft 365", "Figma"],
  },
];

export const contact = {
  email: profile.email,
  formEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ?? "",
  links: profile.links,
};
