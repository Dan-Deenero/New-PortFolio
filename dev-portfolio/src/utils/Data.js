import {
  Code2,
  GraduationCap,
  Briefcase,
  Award,
  Rocket,
  Heart,
  Coffee,
  BookOpen,
  Zap,
  Database,
  Server,
  Cloud,
  Mail,
  MapPin,
  Phone,
  icons,
  Code,
} from "lucide-react";

import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

import PROJECT_IMG_1 from "../assets/images/banking.jpg";
import PROJECT_IMG_2 from "../assets/images/bookmark.jpg";
import PROJECT_IMG_3 from "../assets/images/calculator.png";
import PROJECT_IMG_4 from "../assets/images/cloudFiles.png";
import PROJECT_IMG_5 from "../assets/images/FoodUI.jpg";
import PROJECT_IMG_6 from "../assets/images/news.jpg";
import PROJECT_IMG_7 from "../assets/images/project4.jpg";
import PROJECT_IMG_8 from "../assets/images/todos.jpg";
import PROJECT_IMG_9 from "../assets/images/world-countries.jpg";

export const SKILLS_CATEGORY = [
  {
    title: "Frontend",
    icon: Code2,
    description: "Crafting beautiful and responsive user interfaces",
    skills: [
      { name: "React", level: 95, color: "bg-blue-500" },
      { name: "TypeScript", level: 90, color: "bg-blue-700" },
      { name: "Next.js", level: 88, color: "bg-black" },
      { name: "Tailwind CSS", level: 92, color: "bg-teal-500" },
      { name: "Flutter", level: 85, color: "bg-pink-500" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    description: "Building robust server-side solutions",
    skills: [
      { name: "Node.js", level: 90, color: "bg-blue-500" },
      { name: "Express.js", level: 88, color: "bg-blue-700" },
      { name: "Python", level: 85, color: "bg-black" },
      { name: "GraphQL", level: 80, color: "bg-teal-500" },
      { name: "REST APIs", level: 92, color: "bg-pink-500" },
    ],
  },
  {
    title: "Database",
    icon: Database,
    description: "Managing and optimizing data storage",
    skills: [
      { name: "MongoDB", level: 88, color: "bg-blue-500" },
      { name: "MongoDb", level: 85, color: "bg-blue-700" },
      { name: "Redis", level: 80, color: "bg-black" },
      { name: "Prisma", level: 82, color: "bg-teal-500" },
      { name: "Firebase", level: 78, color: "bg-pink-500" },
    ],
  },
  {
    title: "DevOps",
    icon: Cloud,
    description: "Deploying and scaling applications",
    skills: [
      { name: "Docker", level: 82, color: "bg-blue-500" },
      { name: "AWS", level: 78, color: "bg-blue-700" },
      { name: "Vercel", level: 90, color: "bg-black" },
      { name: "Git", level: 95, color: "bg-teal-500" },
      { name: "CI/CD", level: 75, color: "bg-pink-500" },
    ],
  },
];

export const TECH_STACK = [
  "javascript",
  "HTML5",
  "CSS3",
  "Sass",
  "Webpack",
  "Vite",
  "Jest",
  "Cypress",
  "Figma",
  "Notion",
  "Slack",
  "Flutter",
];

export const STATS = [
  { number: "50+", label: "Projects Completed" },
  { number: "3+", label: "Years of Experience" },
  { number: "20+", label: "Technologies" },
  { number: "100%", label: "Client Satisfaction" },
];

export const PROJECTS = [
  {
    id: 1,
    title: "Easy Banking",
    description: "A mini banking single page application website",
    image: PROJECT_IMG_1,
    tags: ["React", "Tailwind"],
    LiveUrl: "http://easy-banking-lime.vercel.app/",
    githuburl: "https://github.com/Dan-Deenero/EasyBanking",
    featured: false,
    category: "Web Design",
  },
  {
    id: 2,
    title: "Bookmark Landing Page",
    description:
      "A landing page for a bookmarking service with a focus on simplicity and usability.",
    image: PROJECT_IMG_2,
    tags: ["React", "Tailwind"],
    LiveUrl: "http://bookmark-landing-page-delta-pink.vercel.app/",
    githuburl: "https://github.com/Dan-Deenero/Bookmark-page",
    featured: false,
    category: "Web Design",
  },
  {
    id: 3,
    title: "Calculator App",
    description:
      "A sleek and modern calculator app with basic arithmetic functions and a user-friendly interface.",
    image: PROJECT_IMG_3,
    tags: ["Flutter", "Dart"],
    LiveUrl: "#",
    githuburl: "#",
    featured: false,
    category: "Mobile App",
  },
  {
    id: 4,
    title: "FIle Storage App",
    description:
      "A simple Ui for storing and handling files and folder on your phone",
    image: PROJECT_IMG_4,
    tags: ["Flutter", "Dart"],
    LiveUrl: "#",
    githuburl: "https://github.com/Dan-Deenero/cloud_files-UI",
    featured: false,
    category: "Mobile App",
  },
  {
    id: 5,
    title: "Food App",
    description:
      "A simple app ui that displays food and you can view more on the food",
    image: PROJECT_IMG_5,
    tags: ["Flutter", "Dart"],
    LiveUrl: "#",
    githuburl: "#",
    featured: false,
    category: "Mobile App",
  },
  {
    id: 6,
    title: "News App",
    description:
      "An app that gets your current location and gives you the latest news happening in your society",
    image: PROJECT_IMG_6,
    tags: ["Flutter", "Dart", "API"],
    LiveUrl: "#",
    githuburl: "https://github.com/Dan-Deenero/news_app_flutter_class",
    featured: false,
    category: "Mobile App",
  },
  {
    id: 7,
    title: "Login UI",
    description:
      "Login UI, that's is connected with firebase, user can either signin with Email and password or with google",
    image: PROJECT_IMG_7,
    tags: ["Flutter", "Dart", "Firebase"],
    LiveUrl: "#",
    githuburl: "https://github.com/Dan-Deenero/Login_Auth",
    featured: false,
    category: "Full Stack",
  },
  {
    id: 8,
    title: "Todo App",
    description:
      "A simple todo app that allows you add, delete and edit your todo",
    image: PROJECT_IMG_8,
    tags: ["React", "Tailwind", "Framer motion"],
    LiveUrl: "https://todo-app-sigma-wheat.vercel.app/",
    githuburl: "https://github.com/Dan-Deenero/Todo-app",
    featured: false,
    category: "Web Design",
  },
  {
    id: 9,
    title: "World Countries",
    description:
      "An app that displays all the countries in the world, you can search for a country and view more details about the country",
    image: PROJECT_IMG_9,
    tags: ["React", "Tailwind", "API"],
    LiveUrl: "http://world-countries-omega.vercel.app/",
    githuburl: "https://github.com/Dan-Deenero/World-Countries",
    featured: false,
    category: "Full Stack",
  },
];

export const JOURNEY_STEPS = [
  {
    year: "2022",
    title: "Junior Web Development Instructor",
    company: "Aptech Computer Education",
    description:
      "Started my career as a Junior Web Development Instructor, teaching HTML, CSS, and JavaScript to beginners.",
    icon: Code2,
    color: "bg-blue-500",
  },
  {
    year: "2023",
    title: "Advanced Diploma in Software Engineering",
    company: "Aptech Computer Education",
    description:
      "Completed an Advanced Diploma in Software Engineering, gaining comprehensive knowledge in software development.",
    icon: Briefcase,
    color: "bg-green-500",
  },
  {
    year: "2023",
    title: "Mobile Developer",
    company: "Olutu Square",
    description:
      "Worked as a Mobile Developer, creating cross-platform mobile applications using Flutter.",
    icon: Rocket,
    color: "bg-orange-500",
  },
  {
    year: "2025",
    title: "Information Technology and Business Information Systems Degree",
    company: "Middlesex University",
    description:
      "Graduated with honors in Information Technology and Business Information Systems, combining technical skills with business acumen.",
    icon: GraduationCap,
    color: "bg-purple-500",
  },

];

export const PASSIONS = [
  {
    icon: Heart,
    title: "User Experience",
    description:
      "Designing intuitive and engaging interfaces that delight users.",
  },
  {
    icon: Rocket,
    title: "Innovation",
    description:
      "Constantly exploring new technologies and methodologies to stay ahead.",
  },
  {
    icon: Coffee,
    title: "Problem Solving",
    description: "Turning complex challenges into elegant solutions.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description: "Always exploring new Technologies and best practices.",
  },
];

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    icon: FiGithub,
    url: "https://github.com/Dan-Deenero",
    color: "hover:text-gray-400",
    bgColor: "hover:bg-gray-800",
  },
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    url: "https://www.linkedin.com/in/eniola-elemide-16897b242",
    color: "hover:text-blue-400",
    bgColor: "hover:bg-blue-500/10",
  },
  {
    name: "Twitter",
    icon: FiTwitter,
    url: "https://x.com/code_nero",
    color: "hover:text-sky-400",
    bgColor: "hover:bg-sky-500/10",
  },
  {
    name: "Email",
    icon: Mail,
    url: "mailto:eniolagboyin@gmail.com",
    color: "hover:text-green-400",
    bgColor: "hover:bg-green-500/10",
  },
];

export const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Location",
    value: "United Kingdom",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+44 7508 745 313",
  },
  {
    icon: Mail,
    label: "Email",
    value: "eniolagboyin@gmil.com",
  },
];
