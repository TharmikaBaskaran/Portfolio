import heroDeskImage from "../assets/images/hero_editorial_desk_1798446654891.jpg";
import talentVerifyImage from "../assets/images/project_talent_verify_1798446654947.jpg";
import smartClassroomImage from "../assets/images/project_smart_classroom_1798446655086.jpg";
import webDevImage from "../assets/images/project_web_dev_1798446656256.jpg";

export const PROFILE = {
  brand: "Tharmika",
  fullName: "Tharmika Baskaran",
  role: "Computer Science Undergraduate",
  subtitle: "Aspiring Software Developer",
  institution: "University of Jaffna",
  faculty: "Faculty of Science",
  year: "2nd Year · BSc in Computer Science",
  location: "Jaffna, Sri Lanka",
  canonicalUrl: "https://portfolio-ten-mu-je1th8mms7.vercel.app/",
  heroImage: heroDeskImage,
  heroImageAlt:
    "Minimalist software engineering study desk with laptop, open grid notebook, fountain pen, and cobalt ceramic mug beside a sunlit architectural window",
  summary:
    "Building practical web platforms and exploring applied AI from the Faculty of Science at the University of Jaffna. Focused on clear engineering fundamentals, collaborative problem-solving, and steady technical growth.",
  availabilityNote: "Open to connecting on software development internships, academic collaborations, and student engineering initiatives.",
};

export const HERO_HIGHLIGHTS = [
  { index: "01", label: "Degree", value: "BSc Computer Science", detail: "2nd Year · In Progress" },
  { index: "02", label: "Selected Work", value: "3 Featured Projects", detail: "Web · FastAPI · Edge AI" },
  { index: "03", label: "Leadership", value: "6 Community Roles", detail: "CompSoc & University Events" },
  { index: "04", label: "Location", value: "Jaffna, Sri Lanka", detail: "Faculty of Science" },
];

export const NAV_LINKS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Work", href: "#work", id: "work" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Education", href: "#education", id: "education" },
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All Work" },
  { id: "ai", label: "AI & Vision" },
  { id: "web", label: "Web Development" },
];

export const PROJECTS = [
  {
    id: "talent-verify-ai",
    index: "01",
    title: "TalentVerifyAI",
    categories: ["ai", "web"],
    categoryLabel: "AI & Web Platform",
    scope: "Applied AI · Backend API",
    featured: true,
    image: talentVerifyImage,
    imageAlt:
      "Layered cotton rag paper sheets on slate stone with a glass prism casting a thin cobalt blue light line, representing structured CV evaluation",
    shortDescription:
      "A candidate-focused job matching platform that evaluates CVs against job requirements to help applicants understand role alignment.",
    overview:
      "TalentVerifyAI was built to support candidates navigating technical job descriptions by structuring CV-to-role evaluation in a clear, accessible web workflow.",
    problemAndGoal:
      "Job seekers often struggle to identify how their skills and experience map to published job criteria. The goal was to create a straightforward platform combining a responsive front-end with a FastAPI backend and AI integration.",
    highlights: [
      "Designed a clean HTML, CSS, and JavaScript interface centered on candidate usability.",
      "Integrated a FastAPI backend layer to process matching requests reliably.",
      "Structured AI-assisted evaluation workflows to compare CV details against role requirements.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "FastAPI", "AI Integration"],
    repositoryUrl: null,
    liveDemoUrl: null,
  },
  {
    id: "smart-classroom-edge-ai",
    index: "02",
    title: "Smart Classroom Edge AI",
    categories: ["ai"],
    categoryLabel: "Computer Vision & Edge AI",
    scope: "Research & Applied Concept",
    featured: false,
    image: smartClassroomImage,
    imageAlt:
      "Minimalist modern university lecture hall interior with crisp diagonal daylight and overhead geometric grid frame",
    shortDescription:
      "An academic exploration into how computer vision and edge AI models can meaningfully support modern classroom environments.",
    overview:
      "A smart classroom initiative investigating practical edge-compute computer vision workflows suited to educational spaces.",
    problemAndGoal:
      "Bringing AI capabilities into physical classrooms requires balancing capability with responsiveness and hardware practicality. This project explored how vision-based systems can operate at the edge to support learning environments.",
    highlights: [
      "Researched computer vision approaches tailored to classroom environments.",
      "Evaluated edge AI constraints and deployment considerations.",
      "Documented practical use cases that assist instructors and learners.",
    ],
    technologies: ["Computer Vision", "Edge AI"],
    repositoryUrl: null,
    liveDemoUrl: null,
  },
  {
    id: "web-development-projects",
    index: "03",
    title: "Web Development Projects",
    categories: ["web"],
    categoryLabel: "Academic Web Engineering",
    scope: "Coursework & Practice",
    featured: false,
    image: webDevImage,
    imageAlt:
      "Overhead view of a minimalist laptop displaying structured wireframe layouts next to grid index cards and a cobalt blue notebook",
    shortDescription:
      "A curated set of academic and self-directed web projects built while deepening skills in React.js, JavaScript, and relational/document databases.",
    overview:
      "Ongoing hands-on web applications focused on semantic markup, modular React components, and structured data persistence.",
    problemAndGoal:
      "Consistent building bridges coursework theory and production engineering. These exercises emphasize clean UI architecture, accessibility fundamentals, and connecting front-end views to real database schemas.",
    highlights: [
      "Practiced component-driven architecture using React.js and modern JavaScript.",
      "Explored schema design and querying patterns with MySQL and MongoDB.",
      "Prioritized semantic HTML structure, responsive layouts, and keyboard accessibility.",
    ],
    technologies: ["React.js", "JavaScript", "MySQL", "MongoDB"],
    repositoryUrl: null,
    liveDemoUrl: null,
  },
];

export const ABOUT_FACTS = [
  { label: "Location", value: "Jaffna, Sri Lanka" },
  { label: "Academic Standing", value: "2nd-Year BSc Computer Science" },
  { label: "Institution", value: "Faculty of Science, University of Jaffna" },
  { label: "Primary Focus", value: "Software & Web Development" },
];

export const SKILL_GROUPS = [
  {
    index: "01",
    title: "Programming Languages",
    items: [
      { name: "Java", note: "Core" },
      { name: "JavaScript", note: "Learning" },
      { name: "Python", note: "Basic" },
    ],
  },
  {
    index: "02",
    title: "Web Development",
    items: [
      { name: "HTML", note: "Semantic" },
      { name: "CSS", note: "Responsive" },
      { name: "React.js", note: "Building" },
      { name: "JavaScript", note: "Learning" },
    ],
  },
  {
    index: "03",
    title: "Databases",
    items: [
      { name: "MySQL", note: "Relational" },
      { name: "MongoDB", note: "Basic" },
    ],
  },
  {
    index: "04",
    title: "Tools & Productivity",
    items: [
      { name: "FastAPI", note: "Backend API" },
      { name: "Git & GitHub", note: "Version Control" },
      { name: "Microsoft Word", note: "Docs" },
      { name: "Microsoft Excel", note: "Spreadsheets" },
      { name: "Microsoft PowerPoint", note: "Decks" },
    ],
  },
];

export const EXPERIENCES = [
  {
    index: "01",
    role: "2nd-Year Representative",
    organization: "Computer Society (CompSoc), University of Jaffna",
    category: "Executive Committee",
    group: "Committee",
  },
  {
    index: "02",
    role: "Operational Team Member",
    organization: "UOJ Coders v5.0",
    category: "Event Operations",
    group: "Operations",
  },
  {
    index: "03",
    role: "Volunteer",
    organization: "CompSoc AI Capacity Building Program",
    category: "Learning Program",
    group: "Volunteer",
  },
  {
    index: "04",
    role: "Volunteer",
    organization: "CompSoc Sessions and Workshops",
    category: "Community",
    group: "Volunteer",
  },
  {
    index: "05",
    role: "Volunteer",
    organization: "A/L Python Programming Examination Guide Session",
    category: "Peer Support",
    group: "Volunteer",
  },
  {
    index: "06",
    role: "Committee Member",
    organization: "University of Jaffna Winter Induction",
    category: "Student Community",
    group: "Former",
  },
];

export const EDUCATION = [
  {
    id: "uoj",
    period: "Currently Pursuing",
    status: "In Progress",
    institution: "University of Jaffna",
    credential: "BSc in Computer Science",
    detail: "Faculty of Science · 2nd Year Undergraduate",
    notes: "Focused on core computer science foundations, software development, web engineering, and community leadership through CompSoc.",
    grades: null,
  },
  {
    id: "al",
    period: "2022 (2023)",
    status: "Completed",
    institution: "G.C.E. Advanced Level",
    credential: "Physical Science Stream",
    detail: "National Examination · Sri Lanka",
    notes: null,
    grades: [
      { subject: "Combined Mathematics", grade: "A" },
      { subject: "Chemistry", grade: "B" },
      { subject: "Physics", grade: "C" },
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "Java Programming Course Certificate",
    status: "Completed",
  },
  {
    title: "Additional academic certificates",
    status: "To be added",
  },
  {
    title: "Upcoming engineering achievements",
    status: "In progress",
  },
];

export const SOFT_SKILLS = [
  "Problem Solving",
  "Communication",
  "Teamwork",
  "Adaptability",
  "Willingness to Learn",
  "Event Coordination",
];

export const MARQUEE_ITEMS = [
  "Selected Work",
  "Software Engineering",
  "Web Platforms",
  "FastAPI & React.js",
  "Applied AI & Computer Vision",
  "University of Jaffna",
  "CompSoc Leadership",
];
