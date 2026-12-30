import type { StaticImageData } from "next/image";

//  EDUCATION PICTURES
import mecEvents1 from "../assets/screenshots/mec-events-1.jpg";
import mecComp1 from "../assets/screenshots/mec-comp-1.jpg";
import mecComp2 from "../assets/screenshots/mec-comp-5.jpg";
import mecComp3 from "../assets/screenshots/mec-comp-2.jpg";
import gradCeremony from "../assets/screenshots/graduation-ceremony-3.jpg";

// PROJECT
// EASE-R FOOD RECSYS
import signIn from "../assets/screenshots/projects/Food RecSys/Sign In.png";
import homeRecSys from "../assets/screenshots/projects/Food RecSys/Halaman Home Belum Interaksi.webp";
import homeRecommended from "../assets/screenshots/projects/Food RecSys/Halaman Home Interacted.webp";
import result1 from "../assets/screenshots/projects/Food RecSys/Result1.png";
import result2 from "../assets/screenshots/projects/Food RecSys/Result2.png";

// LearnTic
import dasborGuru from "../assets/screenshots/projects/LearnTic/DasborGuru.webp";
import dasborGuru2 from "../assets/screenshots/projects/LearnTic/DasborGuru2.webp";
import dasborOrangTua from "../assets/screenshots/projects/LearnTic/DasborOrangTua.png";
import dasborSiswa from "../assets/screenshots/projects/LearnTic/DasborSiswa.png";

// Bimbel GMS
import berandaAdmin from "../assets/screenshots/projects/GMS Mobile/Beranda Admin.png";
import berandaGuru from "../assets/screenshots/projects/GMS Mobile/Beranda Guru.png";
import berandaMurid from "../assets/screenshots/projects/GMS Mobile/beranda murid.png";
import login from "../assets/screenshots/projects/GMS Mobile/Login.png";

// Sistem Administrasi Kantor Notaris
import dasborKlien from "../assets/screenshots/projects/System Information Administration Notary Office/Dasbor Klien.png";
import dasborNotaris from "../assets/screenshots/projects/System Information Administration Notary Office/Dasbor Notaris.png";
import dasborStaff from "../assets/screenshots/projects/System Information Administration Notary Office/DasborStaff.png";
import klienFitur1 from "../assets/screenshots/projects/System Information Administration Notary Office/Klien-AjukanLayanan.png";
import loginNotaris from "../assets/screenshots/projects/System Information Administration Notary Office/LogIn.png";

// Smoking Activity Detector
import home from "../assets/screenshots/projects/Smoking Activity Detector/home.webp";
import smoking from "../assets/screenshots/projects/Smoking Activity Detector/smoking.webp";
import notSmoking from "../assets/screenshots/projects/Smoking Activity Detector/notsmoking.webp";

//Facility Tracker
import dashboardft from "../assets/screenshots/projects/Facility Tracker/dashboard-ft.png"
import equipmentft from "../assets/screenshots/projects/Facility Tracker/equipment-ft.png"
import addEquipmentft from "../assets/screenshots/projects/Facility Tracker/addequipment-ft.png"

export interface SectionImage {
  src: string | StaticImageData;
  alt: string;
  ratio?: number;
}

export interface ContentBlock {
  id?: string;
  title?: string; // block-level header (simpler)
  details?: string[];
  images?: SectionImage[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle?: string;
  category: "ML / AI" | "Full-Stack" | "Mobile" | "Utility";
  role: string;
  pitch: string;
  metric?: string;
  date: string;
  prodi: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  blocks?: ContentBlock[];
}

export const QUICK_HIGHLIGHTS = [
  { value: "3.56", label: "CS GPA · 3 yrs 8 mos" },
  { value: "150+", label: "Students Assisted in Learning Computer Science" },
  { value: "7", label: "Shipped Projects" },
  {
    value: "Finalist",
    label: "on Multiple English Debate Competition including Nationals",
  },
];

export const RECRUITER_BRIEF = [
  { label: "Frontend", value: "React, Next.js, Vue.js, TypeScript, Tailwind CSS" },
  { label: "Backend", value: "Node.js, Express, Laravel (PHP), Java Spring Boot, Flask" },
  { label: "ML & Data", value: "Python, EASE-R, Neural Networks (FNN/CNN), SQL, Pandas" },
  { label: "Databases & Mobile", value: "PostgreSQL, MySQL, MongoDB, Prisma, Flutter, Firebase" },
  { label: "Logistics", value: "Medan, Indonesia (UTC+7) · Remote or Onsite · Fluent English (NUDC)" },
];

export interface PortfolioSection {
  id: "education" | "experience" | "project" | "hobbies";
  tabLabel: string;
  color: string;

  // Tab-Level Header
  title: string;
  date?: string;
  prodi?: string;
  tags?: string[];

  // details?: string[];
  blocks?: ContentBlock[];
  // images?: SectionImage[];
  projects?: ProjectItem[];
}

export const PORTFOLIO_DATA: Record<string, PortfolioSection> = {
  // EDUCATION-------------------------------------------------------------------------------
  education: {
    id: "education",
    title: "EDUCATION OVERVIEW",
    tabLabel: "Education",
    color: "#6045C3",
    blocks: [
      {
        id: "academic-summary",
        title: "ACADEMIC SUMMARY",
        details: [
          "I graduated from Universitas Mikroskil with a Bachelor's degree in Computer Science, completing my studies in 3 years and 8 months with the grade (IPK) of 3.56. Throughout my university years, I actively participated in various extra activities alongside my academic journey. more details below!",
        ],
      },
      {
        id: "student-organization-img",
        title: "STUDENT ORGANIZATION",
        images: [{ src: mecEvents1, alt: "MEC-EVENT-1", ratio: 4 / 3 }],
      },
      {
        id: "student-organization",
        details: [
          "I joined Mikroskil English Club (MEC) in my first semester. MEC is one of the student organizations at my university that focuses on helping students build confidence in speaking English through public speaking and competitive debating. The club is divided into two divisions: Public Speaking and Debate. I joined the Public Speaking Division during my first year before switching to the Debate Division, where I remained until I graduated.",
        ],
      },
      {
        id: "student-organization-img-2",
        images: [
          { src: mecComp3, alt: "MEC-COMP-1", ratio: 4 / 3 },
          { src: mecComp1, alt: "MEC-COMP-2", ratio: 4 / 3 },
        ],
      },
      {
        id: "student-organization-2",
        details: [
          "During my time in the Debate Division, I participated in numerous debate competitions while also serving as the club's Event Organizer for one year. In this role, I contributed ideas for club events, managed event administration, coordinated committees, and moderated several events organized by the club.",
        ],
      },
      {
        id: "student-organization-img-3",
        images: [{ src: mecComp2, alt: "MEC-COMP-3", ratio: 4 / 3 }],
      },
      {
        id: "student-organization-3",
        details: [
          "Among all the competitions I participated in, my highest achievement was becoming a Regional Finalist at the National University Debating Championship (NUDC) 2024 in North Sumatra. Advancing to the regional finals qualified my team to represent the region at the National NUDC 2024. Besides NUDC, I also reached the semifinal stage in several other university debate competitions.",
        ],
      },
      {
        id: "extra-activites-campus-related",
        title: "EXTRA ACTIVITIES",
        images: [{ src: gradCeremony, alt: "GRAD-CEREMONY-1", ratio: 4 / 3 }],
      },
      {
        id: "extra-activites-campus-related-2",
        details: [
          "Outside Student Organization, I was selected twice in a row as a committee member for my university's graduation ceremony. My responsibility was to serve as the official name announcer, announcing the names of graduates during the ceremony.",
          "In my 7th semester, I was hired as a Lecturer's Computer Lab Assistant. My responsibilities included preparing laboratory devices before each class, maintaining a conducive learning environment, assisting lecturers in delivering course materials and assignments, and helping students understand the practical materials during lab sessions.",
        ],
      },
    ],
  },
  // EXPERIENCE-------------------------------------------------------------------------------
  experience: {
    id: "experience",
    title: "EXPERIENCE OVERVIEW",
    tabLabel: "Experience",
    color: "#CF3B3B",
    blocks: [
      {
        id: "lecturer-assistant",
        title: "Lecturer Assistant",
        details: [
          "Place of Work: Universitas Mikroskil, Sumatra Utara, Medan (Onsite)",
          "Years Active: September 2025 - Present",
          "- Guided 150+ students across 60+ Mobile Back End and Web Back End laboratory sessions, troubleshooting technical issues and clarifying concepts to support completion of practical assignments.",
          "- Troubleshot network and hardware issues during 60+ laboratory sessions, minimizing disruptions to practical activities.",
          "- Managed assignment submissions across two semesters, ensuring materials were systematically prepared for lecturer assessment.",
        ],
      },
      {
        id: "machine-learning-engineer",
        title: "Machine Learning Engineer Co-Hort",
        details: [
          "Place of Work: Coding Camp Powered By DBS Foundation (Remote)",
          "Years Active: February 2025 - July 2025",
          "- Completed 10+ technical coursework and ILT assignments covering Programming Logic, SQL, Applied Machine Learning, and Generative AI during a 5-month apprenticeship, completing all program requirements ahead of schedule.",
          "- Earned 4,100 Milestone Points, maintained 100% attendance across 17 weekly consultations, and received High-Performing Student recognition in the English ILT Activity Class.",
          "- Led a cross-functional team in the final week of the capstone after the original leader became unavailable, coordinating 10+ action items to deliver LearnTic: Student Performance Prediction on time.",
        ],
        images: [
          // { src: "/images/thesis-1.jpg", alt: "EASE-R diagram", ratio: 4 / 3 },
          // { src: "/images/thesis-2.jpg", alt: "Evaluation results", ratio: 1 },
        ],
      },
    ],
  },
  // PROJECT-------------------------------------------------------------------------------

  project: {
    id: "project",
    title: "PROJECT LIST",
    tabLabel: "Project",
    color: "#27AA5E",
    projects: [
      {
        id: "food-recsys",
        title:
          "Food Recipe System Recommendation Using Collaborative Filtering with EASE-R Model",
        shortTitle: "Food Recipe Recommendation (EASE-R)",
        category: "ML / AI",
        role: "ML & Full-Stack Developer",
        pitch:
          "Real-time collaborative filtering engine that adapts recipe suggestions after every user rating.",
        metric: "Outperformed popularity baseline on Recall@10 & NDCG@10",
        date: "2026",
        prodi: "Teknik Informatika",
        tags: ["EASE-R", "Collaborative Filtering", "Python", "ReactJS"],
        blocks: [
          {
            id: "overview",
            title: "OVERVIEW",
            details: [
              "A web-based food recipe recommendation system using collaborative filtering with the EASE-R model (Embarrassingly Shallow Auto Encoder for Sparse Data). Built for home cooks who want recommendations tailored to their taste rather than generic popularity rankings, updating in real time as their interaction patterns evolve.",
            ],
          },
          {
            id: "problem-&-approach",
            title: "PROBLEM & APPROACH",
            details: [
              "Food recipe platforms typically rank recommendations by popularity, which drowns out niche preferences. A user who loves spicy Korean food sees the same trending pasta as everyone else. Prior research has built recommenders using content-based or query-based approaches, but because they depend solely on recipe content, the results lack serendipity. New discoveries feel rare, and the list turns homogeneous.",
              "I built a recommendation engine that learns each user's taste from their rating history and generates ranked suggestions specific to them. Recommendations update after every rating, so the system improves as the user engages. This real-time synchronization surfaces far more varied recipe suggestions. Performance was measured using Recall@10 and NDCG@10, where the trained EASE-R model outperformed the popularity baseline by a significant margin.",
            ],
          },
          {
            id: "my-role",
            title: "MY ROLE",
            details: [
              "Developed the end-to-end data pipeline, from preprocessing to model integration into the web app. Owned database design, API design, backend implementation, and half of the frontend. Made all architectural decisions and deployed a working implementation in 4 months.",
            ],
          },
          {
            id: "tech-stack-&-architecture",
            title: "TECH STACK & ARCHITECTURE",
            details: [
              "Python · EASE-R · React.js · REST API · Relational Database",
              "The React.js web frontend communicates with a custom backend API that persists user ratings and serves real-time ranked predictions from the trained EASE-R collaborative filtering model.",
            ],
          },
          {
            id: "demo-&-screenshots",
            title: "DEMO & SCREENSHOTS",
            images: [
              { src: signIn, alt: "Sign in page", ratio: 4 / 3 },
              {
                src: homeRecommended,
                alt: "Home Interacted Page",
                ratio: 4 / 3,
              },
              {
                src: homeRecSys,
                alt: "Home Interacted Page",
                ratio: 4 / 3,
              },
            ],
          },
          {
            id: "ease-r-model-performance",
            images: [
              { src: result1, alt: "Model Performance Result", ratio: 4 / 3 },
              { src: result2, alt: "Model Performance Result2", ratio: 4 / 3 },
            ],
          },
        ],
      },
      {
        id: "facility-tracker",
        title: "Admin Access Only Facility Tracker",
        shortTitle: "Admin Facility & Equipment Tracker",
        category: "Full-Stack",
        role: "Solo Full-Stack Developer",
        pitch:
          "Centralized inventory and location tracker replacing error-prone spreadsheets with role-protected CRUD.",
        metric: "End-to-end Laravel, Vue.js & MySQL system",
        date: "2026",
        prodi: "Teknik Informatika",
        tags: ["PHP", "Laravel", "TypeScript", "Vue.js", "shadcn", "Tailwind", "Inertia", "MySQL"],
        blocks: [
          {
            id: "overview",
            title: "OVERVIEW",
            details: [
              "A web-based facility tracker built only with admin access. Built for an endeavour that needs to manage and track mass equipments or facility segregated by different locations.",
            ],
          },
          {
            id: "problem-&-approach",
            title: "PROBLEM & APPROACH",
            details: [
              "Tracking equipment and its locations in spreadsheets or paper logs makes it hard to know what exists, where it is, and who is allowed to change the records, so data ends up duplicated, outdated, or edited by the wrong people. I built Facility Tracker to replace that with one centralized web app. It stores equipment and locations in a relational database, gives users full CRUD operations on both, and uses authentication and authorization so only the right people can access and manage the data. I also built a clean, responsive interface so non-technical staff can use it without training.",
            ],
          },
          {
            id: "my-role",
            title: "MY ROLE",
            details: [
              "I was the sole developer, so I owned the project end to end. I defined the requirements and designed the database schema, then built the Laravel backend, including models, controllers, validation, and the authentication and authorization system. I also built the Vue frontend with reusable components styled in Tailwind and shadcn/ui. I handled testing and debugging myself, which gave me hands-on experience across the whole stack, from database design to the user interface.",
            ],
          },
          {
            id: "tech-stack-&-architecture",
            title: "TECH STACK & ARCHITECTURE",
            details: [
              "PHP · Laravel · TypeScript · Vue.js · Tailwind CSS · shadcn · MySQL",
              "The app uses a layered, MVC-style architecture. Laravel (PHP) handles the backend: routing, controllers, validation, authentication, and authorization, with Eloquent models and migrations managing the MySQL database. The frontend is built with Vue.js and styled with Tailwind CSS and shadcn/ui, which gives a consistent, responsive, component-based interface. MySQL stores the equipment and location tables as related data, and Laravel’s authentication and authorization protect the routes and features.",
            ],
          },
          {
            id: "demo-&-screenshots",
            title: "DEMO & SCREENSHOTS",
            images: [
              { src: dashboardft, alt: "Dashboard Page", ratio: 4 / 3 },
              {
                src: equipmentft,
                alt: "Equipment Page",
                ratio: 4 / 3,
              },
              {
                src: addEquipmentft,
                alt: "Add Equipment Page",
                ratio: 4 / 3,
              },
            ],
          },
        ],
      },
      {
        id: "learntic",
        title: "LearnTic",
        shortTitle: "LearnTic — Student Risk Prediction LMS",
        category: "ML / AI",
        role: "Project Lead & ML Engineer",
        pitch:
          "Multi-role school LMS with a neural network that flags students at risk of academic decline early.",
        metric: "Led cross-functional capstone team to on-time delivery",
        date: "2025",
        prodi: "Teknik Informatika",
        tags: ["React", "Java SpringBoot", "LMS", "Deep Learning", "Flask", "MongoDB"],
        blocks: [
          {
            id: "overview",
            title: "OVERVIEW",
            details: [
              "A web-based learning management system built for schools that prioritizes early intervention, helping teachers and parents identify students at risk of academic decline through deep learning based risk prediction. The app features multi-role login (teacher, parent, student), grade input via manual entry and CSV upload, and a performance risk prediction engine as its core feature.",
            ],
          },
          {
            id: "problem-&-approach",
            title: "PROBLEM & APPROACH",
            details: [
              "Most learning management systems focus only on class and student administration. Few include any form of performance detection that could serve as an early-warning mechanism for parents and teachers. We saw the gap and trained a Feedforward Neural Network (FNN) on historical student data, combining grades, attendance records, and improvement outcomes to engineer a target label predicting whether a student is at risk. The result is a system that proactively notifies parents, teachers, and students before performance decline becomes visible.",
            ],
          },
          {
            id: "my-role",
            title: "MY ROLE",
            details: [
              "Led the project for half of its timeline. Built the end-to-end data pipeline, from preprocessing through deployment, and handled web integration.",
            ],
          },
          {
            id: "tech-stack-&-architecture",
            title: "TECH STACK & ARCHITECTURE",
            details: [
              "React.js · JavaScript · Tailwind CSS · Java Spring Boot · MongoDB · Python · Flask",
              "The React frontend communicates with a Java Spring Boot backend that connects to MongoDB for storing student, teacher, and parent data. A separate Flask service hosts the model API, which the frontend calls for risk predictions.",
            ],
          },
          {
            id: "demo-&-screenshots-learntic",
            title: "DEMO & SCREENSHOTS",
            images: [
              { src: dasborGuru, alt: "Dasbor Guru", ratio: 4 / 3 },
              {
                src: dasborGuru2,
                alt: "Dasbor Guru 2",
                ratio: 4 / 3,
              },
            ],
          },
          {
            id: "demo-&-screenshots-learntic-2",
            images: [
              { src: dasborOrangTua, alt: "Dasbor Orang Tua", ratio: 4 / 3 },
              { src: dasborSiswa, alt: "Dasbor Siswa", ratio: 4 / 3 },
            ],
          },
        ],
      },
      {
        id: "tutoring-gms-sunggal-lms",
        title: "Tutoring GMS Sunggal LMS",
        shortTitle: "Tutoring GMS Sunggal Mobile LMS",
        category: "Mobile",
        role: "Solo Mobile Developer",
        pitch:
          "Role-aware Flutter app digitizing attendance, class schedules, and student rosters in real time.",
        metric: "Replaced manual paper attendance workflows across 3 roles",
        date: "2024",
        prodi: "Teknik Informatika",
        tags: ["Flutter", "Dart", "Firebase", "Mobile", "LMS"],
        blocks: [
          {
            id: "overview",
            title: "OVERVIEW",
            details: [
              "A mobile application built for a tutoring company in Medan that teaches enrolled students across a range of subjects. The app features multi-role access, class and student management, teacher administration, user profiles, and an attendance system, all unified under a single role-aware interface.",
            ],
          },
          {
            id: "problem-&-approach",
            title: "PROBLEM & APPROACH",
            details: [
              "The client's existing workflow handled attendance and class management entirely on paper, which made tracking student progress, teacher schedules, and class rosters difficult and error-prone. I designed a clean, simple UI/UX that lets each role complete its tasks efficiently, with data interconnected across all roles to enable fast, real-time synchronization.",
            ],
          },
          {
            id: "my-role",
            title: "MY ROLE",
            details: [
              "Solo developer across the entire mobile app, from frontend implementation to Firebase integration.",
            ],
          },
          {
            id: "tech-stack-&-architecture",
            title: "TECH STACK & ARCHITECTURE",
            details: [
              "Dart · Flutter · Firebase (Cloud Firestore)",
              "The entire frontend was built with Flutter (Dart), with Firebase handling authentication and database operations through Cloud Firestore.",
            ],
          },
          {
            id: "demo-&-screenshots",
            title: "DEMO & SCREENSHOTS",
            images: [
              { src: berandaAdmin, alt: "Beranda Admin", ratio: 4 / 3 },
              {
                src: berandaGuru,
                alt: "Beranda Guru",
                ratio: 4 / 3,
              },
            ],
          },
          {
            id: "ease-r-model-performance",
            images: [
              { src: berandaMurid, alt: "Beranda Murid", ratio: 4 / 3 },
              { src: login, alt: "Login GMS", ratio: 4 / 3 },
            ],
          },
        ],
      },
      {
        id: "system-information-notary",
        title: "Information System/Administration for Notary Office",
        shortTitle: "Notary Office Administration System",
        category: "Full-Stack",
        role: "Solo Full-Stack Developer",
        pitch:
          "Multi-role portal bringing clients, staff, and notaries into one digital deed-tracking workflow.",
        metric: "Built end-to-end from ERD to hosted deployment",
        date: "2026",
        prodi: "Web Development",
        tags: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "Tailwind"],
        blocks: [
          {
            id: "overview",
            title: "OVERVIEW",
            details: [
              "A web-based administration and information system built for a notary office transitioning to a digitalized workflow for both internal operations and client communication. The app features multi-role access (client, staff, notary), service request management, notarial deed document handling, deed status tracking for clients, and an activity log that tracks staff tasks, visible to the notary role only.",
            ],
          },
          {
            id: "problem-&-approach",
            title: "PROBLEM & APPROACH",
            details: [
              "The notary office handled its operations manually, from recording client information to drafting notarial deeds. This workflow was slow and prone to human error. Notary administration systems have been built before, but we identified a recurring gap: none of them integrated the client directly into the workflow. We addressed this by bringing clients into the system as first-class users, giving them the ability to submit service requests, track deed status, and interact with the office, while staff and notaries manage the internal pipeline through a unified dashboard.",
            ],
          },
          {
            id: "my-role",
            title: "MY ROLE",
            details: [
              "Singlehandedly designed the database ERD, data flow, and UI/UX, then built the web app end to end from full-stack implementation to hosting, all under a tight timeline.",
            ],
          },
          {
            id: "tech-stack-&-architecture",
            title: "TECH STACK & ARCHITECTURE",
            details: [
              "React.js · JavaScript · Tailwind CSS · Node.js · Express · PostgreSQL · Prisma",
              "Built the frontend with React.js and Tailwind CSS. The backend runs on Node.js with Express, communicating with PostgreSQL through Prisma as the ORM.",
            ],
          },
          {
            id: "demo-&-screenshots-notary",
            title: "DEMO & SCREENSHOTS",
            images: [
              { src: loginNotaris, alt: "Notary System Login", ratio: 4 / 3 },
              { src: dasborNotaris, alt: "Notary Dashboard", ratio: 4 / 3 },
              { src: dasborStaff, alt: "Staff Dashboard", ratio: 4 / 3 },
            ],
          },
          {
            id: "demo-&-screenshots-notary-2",
            images: [
              { src: dasborKlien, alt: "Client Dashboard", ratio: 4 / 3 },
              { src: klienFitur1, alt: "Client Service Request", ratio: 4 / 3 },
            ],
          },
        ],
      },
      {
        id: "smoking-activity-detector",
        title: "Smoking Activity Detector",
        category: "ML / AI",
        role: "ML Developer",
        pitch:
          "CNN image classifier deployed on Hugging Face Spaces to detect smoking activity from uploaded photos.",
        metric: "Live Gradio web demo with inference history & accuracy display",
        date: "2025",
        prodi: "Teknik Informatika",
        tags: ["CNN", "Image Classification", "Python", "Gradio", "Hugging Face"],
        blocks: [
          {
            id: "overview",
            title: "OVERVIEW",
            details: [
              "A web-based demonstration app showcasing CNN (Convolutional Neural Network) performance on detecting smoking activity from uploaded images. Built for research purposes as part of a machine learning course final assignment. The app features image upload, a backend API for inference, model accuracy display, and a history of past uploads and results.",
            ],
          },
          {
            id: "problem-&-approach",
            title: "PROBLEM & APPROACH",
            details: [
              "In countries like Indonesia, smoking activity is rampant, particularly in public areas where it's officially prohibited. Despite clear signage, compliance is low, and monitoring these areas manually is difficult and inconsistent. This project demonstrates how a simple CNN-based classifier can detect smoking activity from images, showing one possible path toward automated monitoring at scale.",
            ],
          },
          {
            id: "my-role",
            title: "MY ROLE",
            details: [
              "Handled dataset preparation, CNN model training and evaluation in Python/Jupyter, and deployed the inference pipeline as an interactive Gradio web app on Hugging Face Spaces.",
            ],
          },
          {
            id: "tech-stacks-&-architecture",
            title: "TECH STACKS & ARCHITECTURE",
            details: [
              "Python · NumPy · Pandas · Jupyter · Hugging Face · Gradio",
              "The trained CNN is deployed as a Hugging Face Space using Gradio for the web interface, allowing users to upload images and receive classification results directly in the browser.",
            ],
          },
          {
            id: "demo-&-screenshots",
            title: "DEMO & SCREENSHOTS",
            images: [{ src: home, alt: "Home Page", ratio: 4 / 3 }],
          },
          {
            id: "ease-r-model-performance",
            images: [
              { src: smoking, alt: "Smoking Image", ratio: 4 / 3 },
              { src: notSmoking, alt: "Not Smoking Image", ratio: 4 / 3 },
            ],
          },
        ],
      },
      {
        id: "jamentime-(timezone converter)",
        title: "Jamentime (Timezone Converter)",
        category: "Utility",
        role: "Solo Frontend Developer",
        pitch:
          "Zero-bloat client-side utility for instant timezone conversion with live side-by-side comparison.",
        metric: "Zero dependencies — pure vanilla JS, HTML & CSS",
        date: "2023",
        prodi: "Teknik Informatika",
        tags: ["Vanilla JS", "HTML", "CSS", "Utility", "Web App"],
        blocks: [
          {
            id: "overview",
            title: "OVERVIEW",
            details: [
              "A lightweight web-based utility that converts time between time zones. Users select a source zone and a target zone and instantly see the converted time, along with a live comparison of the current time in both zones.",
            ],
          },
          {
            id: "problem-&-approach",
            title: "PROBLEM & APPROACH",
            details: [
              "Converting time across zones manually is surprisingly error-prone, especially when daylight savings transitions are involved. Most existing tools are either bloated with ads and features, or over-engineered for a task that should take seconds. I built a focused single-purpose tool: pick two zones, see the converted time, done. No accounts, no tracking, no bloat.",
            ],
          },
          {
            id: "my-role",
            title: "MY ROLE",
            details: [
              "Solo developer. Built the frontend and time zone conversion logic from scratch using vanilla JavaScript, with no framework or library dependency.",
            ],
          },
          {
            id: "tech-stack-&-architecture",
            title: "Tech Stack & Architecture",
            details: [
              "JavaScript · HTML · CSS",
              "A static client-side application. No framework, no build step, no backend. Time zone logic is implemented directly in JavaScript, with all computation happening in the browser.",
            ],
          },
        ],
      },
    ],
  },
  // HOBBIES-------------------------------------------------------------------------------
  hobbies: {
    id: "hobbies",
    title: "HOBBIES & INTERESTS",
    tabLabel: "Hobbies",
    color: "#D0B753",
    blocks: [
      {
        id: "hobbies-summary",
        title: "HOBBIES SUMMARY",
        details: [
          "This tab holds every fun, and somewhat not-fun side of me that hopefully paints a picture of what I love and why.",
          "I love a lot of things in life, but most of all, I love diving deep into the array of art that life has to offer, despite being a Computer Science graduate.",
          "Because...",
          "What is this earth without art? Nothing but a rock.",
          "I’m my parents’ last child out of three. I stand on the edge of a cliff, and my siblings like to push me around with their influence.",
          "Sometimes, all it takes is a slight nudge for me to fall deep into whatever agenda they’re trying to swallow me alive with.",
          "My sister introduced me to films and series. I remember one of the first films she showed me when I was still very smoll, probably around first grade: Inception and Source Code.",
          "She introduced me to a lot more, of course, but those two left deeper scars, in a good way.",
          "Interestingly, to this day, Inception is still in my top five favorite movies of all time, and sci-fi remains one of my favorite movie genres.",
          "On the other side, my brother introduced me to gaming, computers, and the wonderful world of the internet in general.",
          "We mostly played online PC games together, such as Lost Saga, DOTA 2, and AdventureQuest Worlds, while sometimes diving into single-player games like Assassin’s Creed, Call of Duty, Prince of Persia, GTA, and so on.",
          "Gaming was a big part of my life at one point, but I eventually fell out of love with it and haven’t really gamed since I started college.",
          "The only original love of art that I grew entirely by myself was hip-hop music, which later evolved into an appreciation for all kinds of genres.",
          "When I was in 4th grade, I was watching Breakout on NET TV when I saw this almost-bald dude facing the city from the top of some kind of balcony on a very tall building, farming aura.",
          "It was Eminem’s Not Afraid music video.",
          "The music video was cool. I already had a love for music before that eye-opening experience, of course, mostly pop, but I had never heard anything quite like this.",
          "The flashy flow and motivating lyrics made me immediately look up the lyrics on the internet and memorize the whole thing.",
          "Next thing you know, I was diving deeper into the genre and listening to the likes of J. Cole, Logic, Hopsin, Joey Bada$$, and others.",
          "After that, I got even nerdier about hip-hop discussions on the internet, including the timeless debate of how Hopsin sucks and whatnot. I chose not to care and kept banging that music anyway.",
          "Later, during high school, I decided to drop my tendency to idolize artists and started listening to more notable artists across the genre and its siblings, especially R&B.",
          "That led me to discover the likes of Kendrick Lamar, Frank Ocean, SZA, Kanye West (or YE), Tyler, The Creator, NIKI, Earl Sweatshirt, and many more.",
          "The more I listened, the more I realized that I loved music that took risks and was willing to experiment.",
          "High school was also when I first picked up a guitar and decided to teach myself how to play.",
          "Then, at some point, I had to experience that one silly little breakup after high school, and naturally, my playlist turned into alternative indie rock and bedroom pop.",
          "I discovered artists such as Radiohead, The Strokes, Clairo, Faye Webster, and beabadoobee, which only made me want to strum that guitar even more.",
          "Throughout college, the music I played was mostly a mix of things I had already loved for years and whatever new stuff the social media algorithm decided to throw at me.",
          "Quite different from back then, when I would just play an entire album from an artist I was deeply obsessed with at the time.",
          "There is one ultimate dream of mine that I hold dearly for whenever I finally get my shit together:",
          "To release a personal EP.",
          "Fully produced. Fully directed by me. With visualizers to go along with it.",
          "The vibe would be indie-ish, while the music itself would be a blend of whatever genres I feel like throwing into the blender.",
          "But until that day arrives, you can check out the things I’ve been involved with in music down below.",
          "For all the things I love, you can watch them bleed into the rest of my life through this link:",
          "https://linktr.ee/thobiaszp"
        ],
      },
    ],
  },
};
