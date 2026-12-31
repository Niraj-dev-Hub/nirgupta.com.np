export interface Project {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  skills: string[];
  icon: string; // lucide icon name or emoji representation
}

export interface Achievement {
  title: string;
  organization: string;
  date: string;
  description: string;
}

export const PERSONAL_DETAILS = {
  fullName: "Niraj Kumar Gupta",
  shortName: "NirGupta",
  domain: "nirajkgupta.com.np",
  role: "Computer Engineering Student | MERN Stack Developer | Aspiring Software Engineer",
  location: "Nepal",
  quote: "Consistency beats talent when talent doesn’t stay consistent.",
  github: "https://github.com/Niraj-dev-Hub",
  linkedin: "https://www.linkedin.com/in/niraj-gupta-670095292/",
  facebook: "https://www.facebook.com/Nirgupta123",
  currentlyBuildingUrl: "https://zerodha-frontd.vercel.app",
  currentlyBuildingName: "ZERODHA Clone",
};

export const TYPING_WORDS = [
  "DSA with Java",
  "Full Stack Web",
  "MERN Stack Developer",
  "React Developer",
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Java", "C","C++", "Python", "JavaScript", "HTML", "CSS"],
    icon: "code",
  },
  {
    category: "Frontend",
    skills: ["React", "Tailwind CSS", "Bootstrap"],
    icon: "layout",
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "MongoDB", "SQL", ""],
    icon: "database",
  },
  {
    category: "Tools",
    skills: ["VS Code", "IntelliJ", "Docker", "CI/CD Pipeline", "Kubernets", "Git", "GitHub", "WordPress", "AI Tools"],
    icon: "wrench",
  },
  {
    category: "Operating Systems",
    skills: ["Windows", "Linux (Ubuntu, Kali, Zorin)"],
    icon: "terminal",
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Orvix-AI",
    description: "An AI chat application built with a focus on a clean, responsive user experience.",
    tags: ["React", "MERN Stack", "API"],
    githubUrl: "https://github.com/Niraj-dev-Hub/Orvix",
    liveUrl: "https://orvix-sigma.vercel.app",
    imageUrl: "/images/orvix.png",
    featured: true,
  },
  {
    title: "Zerodha Clone",
    description: "A structural clone of the Zerodha trading platform, showcasing responsive listings, custom dashboards, and advanced filters.",
    tags: ["React", "MERN Stack", "Bootstrap"],
    githubUrl: "https://github.com/Niraj-dev-Hub/ZERODHA",
    liveUrl: "https://zerodha-frontd.vercel.app/",
    imageUrl: "/images/zerodha.png",
  },
  {
    title: "Airbnb Clone",
    description: "A structural clone of the Airbnb rental marketplace representing detailed card layouts, reservation portals, and advanced filters.",
    tags: ["React", "Tailwind CSS", "Mock Backend"],
    githubUrl: "https://github.com/Niraj-dev-Hub/Airbnb",
    liveUrl: "https://airbnb-full.vercel.app/",
    imageUrl: "/images/airbnb.png",
  },
  {
    title: "EcoTrack-Nepal",
    description: "An environmental tracking initiative for Nepal, assisting users in tracking carbon footprints, eco-friendly pathways, or local environment stats.",
    tags: ["React", "Tailwind CSS", "Climate Tech"],
    githubUrl: "https://github.com/Niraj-dev-Hub/EcoTrack-Nepal",
    imageUrl: "/images/eco.png",
    featured: false,
  },
  {
    title: "Nir-game-Hub",
    description: "An interactive hub compiling lightweight browser-based arcade, puzzle, and custom interactive games developed in JavaScript.",
    tags: ["HTML5", "Vanilla JS", "Tailwind CSS", "Canvas"],
    githubUrl: "https://github.com/Niraj-dev-Hub/Nir-game-Hub",
    liveUrl: "https://niraj-dev-hub.github.io/Nir-game-Hub/",
    imageUrl: "/images/game.png",
  },
  {
    title: "Ausadhi",
    description: "A hyper-local platform that enables citizens to discover medicine availability in nearby pharmacies while helping pharmacy owners manage their inventory digitally.",
    tags: ["MERN Stack", "JWT, Bcrypt", "Axios", "Vite"],
    githubUrl: "https://github.com/anandksri/Ausadhi",
    imageUrl: "/images/ausadhi.png",
  },
  {
    title: "Spotify Clone",
    description: "A visually styled clone of Spotify's Web Player showcasing responsive listings, custom audio dashboard controls, and sidebars.",
    tags: ["React", "Tailwind CSS", "Lucide Icons", "Audio API"],
    githubUrl: "https://github.com/Niraj-dev-Hub/Spotify",
    imageUrl: "/images/spotify.png",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Hack4Impact Participant",
    organization: "Hack4Impact Nepal Initiative",
    date: "2025 - Present",
    description: "Collaborated on designing and engineering community-centered web prototypes for local non-profits, applying Agile sprints.",
  },
  {
    title: "Cybersecurity Exploration",
    organization: "Ethical Hacking & Self-Learning",
    date: "Ongoing",
    description: "Diving deep into Linux administration (Kali, Ubuntu), security patches, web application vulnerabilities, and safe system configuration.",
  },
  {
    title: "Daily Coding Streak & Self Learning",
    organization: "GitHub / SoloLearn Certification",
    date: "Continuous",
    description: "Committing code daily, completing intensive data structures exploration using Java, and earning basic algorithmic credentials.",
  },
];

export const GALLERY_IMAGES = [
  {
    url: "/images/10grade.jpeg",
    title: "Grade 10 Grade Sheets",
    description: "Passed SEE on 2080 with 3.53 GPA",
  },
  {
    url: "/images/12Res.jpeg",
    title: "Grade 12 Result",
    description: "Passed +2 with Science on 2083 with 3.4 GPA",
  },
  {
    url: "/images/JavaIntermidate.jpeg",
    title: "JAVA Intermediate",
    description: "Java Intermediate certificate from sololearn.",
  },
  {
    url: "/images/python.jpeg",
    title: "Python Basics",
    description: "Python basics certificate from sololearn.",
  },
  {
    url: "/images/IntroductionSql.jpeg",
    title: "SQL Introduction",
    description: "Introduction to SQL certificate from sololearn.",
  },
  {
    url: "/images/sigma.jpeg",
    title: "FullStack Devlopment",
    description: "FullStack Development certificate from Apna collge.",
  },
];
