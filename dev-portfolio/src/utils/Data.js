import {
  Code2,
  GraduationCap,
  Briefcase,
  Award,
  Rocket,
  Heart,
  Coffee,
  BookOpen,
  Database,
  Server,
  Cloud,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { FiGithub, FiLinkedin } from "react-icons/fi";

import PROJECT_IMG_1 from "../assets/images/banking.jpg";
import PROJECT_IMG_2 from "../assets/images/bookmark.jpg";
import PROJECT_IMG_3 from "../assets/images/calculator.png";
import PROJECT_IMG_4 from "../assets/images/cloudFiles.png";
import PROJECT_IMG_5 from "../assets/images/FoodUI.jpg";
import PROJECT_IMG_6 from "../assets/images/news.jpg";
import PROJECT_IMG_7 from "../assets/images/project4.jpg";
import PROJECT_IMG_8 from "../assets/images/todos.jpg";
import PROJECT_IMG_9 from "../assets/images/world-countries.jpg";
import PROJECT_IMG_10 from "../assets/images/insta-verse-cover.svg";
import PROJECT_IMG_11 from "../assets/images/mockup.png";

export const SKILLS_CATEGORY = [
  {
    title: "Frontend",
    icon: Code2,
    description: "Building responsive interfaces for web products",
    skills: [
      { name: "React", level: 90, color: "bg-blue-500" },
      { name: "JavaScript", level: 92, color: "bg-blue-700" },
      { name: "HTML", level: 95, color: "bg-black" },
      { name: "CSS", level: 90, color: "bg-teal-500" },
      { name: "Tailwind CSS", level: 84, color: "bg-pink-500" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    description: "Developing application logic and API-driven systems",
    skills: [
      { name: "Python", level: 88, color: "bg-blue-500" },
      { name: "Django", level: 85, color: "bg-blue-700" },
      { name: "REST APIs", level: 90, color: "bg-black" },
      { name: "PostgreSQL", level: 80, color: "bg-teal-500" },
      { name: "Firebase", level: 78, color: "bg-pink-500" },
    ],
  },
  {
    title: "Mobile",
    icon: Database,
    description: "Shipping Android-focused experiences with real product needs",
    skills: [
      { name: "Flutter", level: 86, color: "bg-blue-500" },
      { name: "Dart", level: 82, color: "bg-blue-700" },
      { name: "Firestore", level: 78, color: "bg-black" },
      { name: "API Integration", level: 84, color: "bg-teal-500" },
      { name: "Firebase Push", level: 76, color: "bg-pink-500" },
    ],
  },
  {
    title: "Engineering",
    icon: Cloud,
    description: "Debugging, delivery, maintenance, and collaboration",
    skills: [
      { name: "Testing", level: 76, color: "bg-blue-500" },
      { name: "Debugging", level: 90, color: "bg-blue-700" },
      { name: "Deployment", level: 78, color: "bg-black" },
      { name: "Version Control", level: 86, color: "bg-teal-500" },
      { name: "SDLC", level: 84, color: "bg-pink-500" },
    ],
  },
];

export const TECH_STACK = [
  "React",
  "JavaScript",
  "Python",
  "Django",
  "PostgreSQL",
  "REST APIs",
  "Flutter",
  "Firebase",
  "HTML5",
  "CSS3",
  "Vite",
  "Git",
];

export const STATS = [
  { number: "30%", label: "Performance Improvement" },
  { number: "60%", label: "Fewer Database Queries" },
  { number: "3+", label: "Products Shipped" },
  { number: "7+", label: "Engineers Mentored" },
];

export const PROJECTS = [
  // {
  //   id: 1,
  //   title: "Easy Banking",
  //   description: "A mini banking single page application website",
  //   image: PROJECT_IMG_1,
  //   tags: ["React", "Tailwind"],
  //   liveUrl: "http://easy-banking-lime.vercel.app/",
  //   githubUrl: "https://github.com/Dan-Deenero/EasyBanking",
  //   featured: false,
  //   category: "Web Design",
  // },
  // {
  //   id: 2,
  //   title: "Bookmark Landing Page",
  //   description:
  //     "A landing page for a bookmarking service with a focus on simplicity and usability.",
  //   image: PROJECT_IMG_2,
  //   tags: ["React", "Tailwind"],
  //   liveUrl: "http://bookmark-landing-page-delta-pink.vercel.app/",
  //   githubUrl: "https://github.com/Dan-Deenero/Bookmark-page",
  //   featured: false,
  //   category: "Web Design",
  // },
  // {
  //   id: 3,
  //   title: "Calculator App",
  //   description:
  //     "A sleek and modern calculator app with basic arithmetic functions and a user-friendly interface.",
  //   image: PROJECT_IMG_3,
  //   tags: ["Flutter", "Dart"],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   featured: false,
  //   category: "Mobile App",
  // },
  // {
  //   id: 4,
  //   title: "FIle Storage App",
  //   description:
  //     "A simple Ui for storing and handling files and folder on your phone",
  //   image: PROJECT_IMG_4,
  //   tags: ["Flutter", "Dart"],
  //   liveUrl: "#",
  //   githubUrl: "https://github.com/Dan-Deenero/cloud_files-UI",
  //   featured: false,
  //   category: "Mobile App",
  // },
  // {
  //   id: 5,
  //   title: "Food App",
  //   description:
  //     "A simple app ui that displays food and you can view more on the food",
  //   image: PROJECT_IMG_5,
  //   tags: ["Flutter", "Dart"],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   featured: false,
  //   category: "Mobile App",
  // },
  // {
  //   id: 6,
  //   title: "News App",
  //   description:
  //     "An app that gets your current location and gives you the latest news happening in your society",
  //   image: PROJECT_IMG_6,
  //   tags: ["Flutter", "Dart", "API"],
  //   liveUrl: "#",
  //   githubUrl: "https://github.com/Dan-Deenero/news_app_flutter_class",
  //   featured: false,
  //   category: "Mobile App",
  // },
  // {
  //   id: 7,
  //   title: "Login UI",
  //   description:
  //     "Login UI, that's is connected with firebase, user can either signin with Email and password or with google",
  //   image: PROJECT_IMG_7,
  //   tags: ["Flutter", "Dart", "Firebase"],
  //   liveUrl: "#",
  //   githubUrl: "https://github.com/Dan-Deenero/Login_Auth",
  //   featured: false,
  //   category: "Full Stack",
  // },
  // {
  //   id: 8,
  //   title: "Todo App",
  //   description:
  //     "A simple todo app that allows you add, delete and edit your todo",
  //   image: PROJECT_IMG_8,
  //   tags: ["React", "Tailwind", "Framer Motion"],
  //   liveUrl: "https://todo-app-sigma-wheat.vercel.app/",
  //   githubUrl: "https://github.com/Dan-Deenero/Todo-app",
  //   featured: false,
  //   category: "Web Design",
  // },
  {
    id: 9,
    title: "World Countries",
    description:
      "An app that displays all the countries in the world, you can search for a country and view more details about the country",
    image: PROJECT_IMG_9,
    tags: ["React", "Tailwind", "API"],
    liveUrl: "https://world-countries-gray-chi.vercel.app/",
    githubUrl: "https://github.com/Dan-Deenero/World-Countries",
    featured: false,
    category: "Full Stack",
  },
  {
    id: 10,
    title: "Insta Verse",
    description:
      "A Flutter Instagram clone with Firebase authentication, image and video posting, comments, likes, sharing, search, and Riverpod-based state management.",
    image: PROJECT_IMG_10,
    tags: ["Flutter", "Firebase", "Riverpod", "Cloud Firestore"],
    liveUrl: "#",
    githubUrl: "https://github.com/Dan-Deenero/insta-verse",
    featured: false,
    category: "Mobile App",
    details: {
      summary:
        "Insta Verse is a social media-style mobile application built in Flutter around media posting and user interaction. The codebase uses Firebase for authentication and data services, while Riverpod handles application state and screen flow.",
      highlights: [
        "Supports image and video post creation from the main tabbed experience.",
        "Includes comments, likes, search, sharing, and post-detail flows.",
        "Uses Firebase auth and storage-backed media handling with Riverpod-driven state.",
      ],
      notes:
        "This project is better presented as a product case study than a browser-based live demo, which is why it now opens a details view instead.",
    },
  },
  {
    id: 11,
    title: "TaskPulse",
    description:
      "A MERN task management system with role-based access, admin and member dashboards, task assignment, checklist progress tracking, and Excel report exports.",
    image: PROJECT_IMG_11,
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    liveUrl: "#",
    githubUrl: "https://github.com/Dan-Deenero/TaskManager",
    featured: false,
    category: "Full Stack",
    details: {
      summary:
        "TaskPulse is a full-stack task management application built with React, Node.js, Express, and MongoDB. It includes separate admin and member experiences, protected authentication flows, task dashboards, user management, and reporting tools.",
      highlights: [
        "Includes separate dashboards for admins and team members with charts, task summaries, and recent activity.",
        "Supports task creation, multi-user assignment, status updates, checklist progress tracking, and file uploads.",
        "Uses JWT authentication and exports task and user reports as Excel files.",
      ],
      notes:
        "This project is presented through its product UI and details view because there is no public live deployment linked yet.",
    },
  },
  // {
  //   id: 12,
  //   title: "Thrift Fashion",
  //   description:
  //     "A full-stack competition web app built with Django, PostgreSQL, JavaScript, HTML, and CSS.",
  //   image: PROJECT_IMG_7,
  //   tags: ["Django", "PostgreSQL", "JavaScript"],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   featured: false,
  //   category: "Full Stack",
  // },
  // {
  //   id: 13,
  //   title: "Fast Cars",
  //   description:
  //     "A car rental booking system developed as a final semester project using Django and a practical booking workflow.",
  //   image: PROJECT_IMG_1,
  //   tags: ["Python", "Django", "HTML", "CSS"],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   featured: false,
  //   category: "Full Stack",
  // },
  // {
  //   id: 14,
  //   title: "Mechanic Booking App",
  //   description:
  //     "A product-focused mobile app that lets users schedule mechanic maintenance and repair services.",
  //   image: PROJECT_IMG_4,
  //   tags: ["Flutter", "Firebase", "API"],
  //   liveUrl: "#",
  //   githubUrl: "#",
  //   featured: false,
  //   category: "Mobile App",
  // },
];

export const JOURNEY_STEPS = [
  {
    year: "2021",
    title: "Junior Web Development Instructor",
    company: "Aptech Computer Institute",
    description:
      "Coached aspiring web developers and helped build confidence in HTML, CSS, JavaScript, and practical project work.",
    icon: Code2,
    color: "bg-blue-500",
  },
  {
    year: "2023",
    title: "Advanced Diploma in Software Engineering",
    company: "Aptech Computer Education",
    description:
      "Completed hands-on training across frontend, backend, databases, and application development.",
    icon: Briefcase,
    color: "bg-green-500",
  },
  {
    year: "2024",
    title: "Mobile Developer / Software Engineer",
    company: "Olutu Square",
    description:
      "Built, deployed, debugged, and maintained Android applications with APIs, Firebase services, and cross-functional collaboration.",
    icon: Rocket,
    color: "bg-orange-500",
  },
  {
    year: "2025",
    title: "Information Technology & Business Information Systems",
    company: "Middlesex University",
    description:
      "Graduated with first-class honours, combining technical development skills with product and business context.",
    icon: GraduationCap,
    color: "bg-purple-500",
  },
];

export const PASSIONS = [
  {
    icon: Heart,
    title: "Useful Products",
    description:
      "Building software that solves real user problems in a practical way.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Improving speed, reliability, and overall product experience.",
  },
  {
    icon: Coffee,
    title: "Problem Solving",
    description: "Breaking down complex product and engineering challenges.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description: "Growing through hands-on delivery across web and mobile.",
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
    value: "Maidstone, Kent, UK",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+44 7508 745313",
  },
  {
    icon: Mail,
    label: "Email",
    value: "eniolagboyin@gmail.com",
  },
];
