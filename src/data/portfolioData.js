
// cspell:words Vinay Sollapure Bengaluru Karnataka Supabase MERN Eventify eventify PCMB Chikkodi Aditya Visvesvaraya

export const personalInfo = {
    name: "Vinay Sollapure",
    title: "Full-Stack Developer",
subtitle: "B.Tech Computer Science & Engineering Student",
    location: "Bengaluru, Karnataka",
    email: "vinayssollapure@gmail.com",
    phone: "9686803463",

    skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "Flask",
        "SQL",
        "Git",
        "GitHub"
    ],

    socials: {
        github: "https://github.com/Vinay9686803463",
        linkedin: "https://www.linkedin.com/in/vinay-sollapure-94474b2a4/"
    }
};

export const projects = [
    {
        id: "smart-attendance",
        title: "Smart Attendance System",
        category: "Web Development",
        description:
            "A student attendance management system built with Flask, Python, OpenCV, and SQL. The project focuses on managing attendance records and supporting attendance-related workflows.",
        techStack: [
            "Python",
            "Flask",
            "OpenCV",
            "SQL",
            "SQLAlchemy"
        ],
        highlights: [
            "Attendance management for students and faculty.",
            "Face recognition and QR-code-based attendance features.",
            "Attendance records and percentage tracking."
        ],
        githubUrl:
            "https://github.com/Vinay9686803463/smart-attendance-system"
    },
    {
        id: "student-support-ai",
        title: "Student Support AI",
        category: "Student Support",
        description:
            "An academic support platform for VTU CSE students, built with Flask, JavaScript, and Supabase PostgreSQL to organize study resources and support learning.",
        techStack: [
            "HTML",
            "CSS",
            "JavaScript",
            "Flask",
            "Supabase",
            "PostgreSQL"
        ],
        highlights: [
            "Student dashboard with semester-focused information.",
            "Academic notes, subjects, important questions, and resources.",
            "Database integration for student support features."
        ],
        githubUrl:
            "https://github.com/Vinay9686803463/student-support-ai"
    },
    {
        // cspell:disable-next-line
        id: "queueless",
        title: "QueueLess",
        category: "Web Development",
        description:
            "A smart digital queue and appointment management system that helps businesses manage customer appointments, waiting lists, and queues while allowing customers to book visits and track their position in real time.",
        techStack: [
            "React",
            "JavaScript",
            "Python",
            "Flask",
            "CSS3"
        ],
        highlights: [
            "Separate customer and administrator portals.",
            "Appointment booking and digital queue management.",
            "Real-time customer queue tracking.",
            "Business and customer management.",
            "Customer authentication and appointment history."
        ],
        githubUrl:
            "https://github.com/Vinay9686803463/QueueLess"
   },
   {
    // cspell:disable-next-line
    id: "shopgenius-ai",
    title: "ShopGenius AI",
    category: "AI & Web Development",
    description:
        "An AI-powered e-commerce platform built with the MERN stack that provides a smart online shopping experience with product browsing, cart management, order processing, and an AI-powered shopping assistant.",
    techStack: [
        "React",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "Gemini AI",
        "CSS3"
    ],
    highlights: [
        "Modern and responsive e-commerce storefront.",
        "Customer registration, login, and authentication.",
        "Product browsing, search, and shopping cart management.",
        "Order placement and order history.",
        "Gemini AI-powered shopping assistant.",
        "Separate administrator dashboard for product and order management.",
        "Cloud deployment using Vercel, Render, and MongoDB Atlas."
    ],
    githubUrl:
        "https://github.com/Vinay9686803463/ShopGenius-AI"
   },
   {
    id: "eventify",
    title: "Eventify",
    category: "Full Stack Web Development",
    description:
        "A full-stack event management and ticket booking platform that allows attendees to discover events, book tickets, and download QR passes. Organizers can manage events, scan tickets, and track attendance, while administrators oversee platform activity.",
    techStack: [
        "React",
        "JavaScript",
        "Vite",
        "Python",
        "FastAPI",
        "SQLAlchemy",
        "PostgreSQL",
        "Neon",
        "Upstash Redis",
        "JWT",
        "Resend",
        "CSS3",
        "Vercel"
   ],
   highlights: [
        "Modern and responsive event discovery platform.",
        "Secure user registration, login, and JWT authentication.",
        "Separate attendee, organizer, and admin dashboards.",
        "Event search, filtering, and category management.",
        "Ticket booking, inventory management, and simulated payments.",
        "QR ticket generation, downloads, and camera-based scanning.",
        "Secure attendance verification and duplicate check-in prevention.",
        "Event analytics, notifications, and saved favorites.",
        "Email verification and password reset using Resend.",
        "Distributed rate limiting using Upstash Redis.",
        "Cloud deployment using Vercel and Neon PostgreSQL."
   ],
   githubUrl:
       "https://github.com/Vinay9686803463/Eventify"
},

];

export const experienceTimeline = [];


export const education = [
    {
        degree: "PUC in Science (PCMB)",
        institution: "CLE PU College Chikkodi",
        location: "Chikkodi, Karnataka",
        university: "Karnataka State Board",
        status: "Completed",
        details:
            "I have completed my Pre-University Course (PUC) in Science in 2024, with a focus on Physics, Chemistry, Mathematics, and Biology (PCMB). This laid the foundation for my interest in technology and problem-solving."
    },
    {
        degree: "B.Tech in Computer Science and Engineering",
        institution: "Aditya College of Engineering and Technology, Bengaluru",
        location: "Bengaluru, Karnataka",
        university: "Visvesvaraya Technological University (VTU)",
        status: "Pursuing",
        details:
            "Currently in my third year of B.Tech in Computer Science and Engineering, with an interest in web development, backend systems, and practical software projects."
    }
];


export const chatbotPresets = [
  "Skills",
  "Projects",
  "Education",
  "Contact"
];

export function queryChatbotResponse(query) {
  const text = query.trim().toLowerCase();

  if (text.includes("skill")) {
    return `My skills include ${personalInfo.skills.join(", ")}.`;
  }

  if (text.includes("project")) {
    return projects
      .map(
        (project) =>
          `${project.title}: ${project.description}`
      )
      .join("\n\n");
  }

  if (
    text.includes("education") ||
    text.includes("college") ||
    text.includes("degree")
  ) {
        return education
            .map((item) => `${item.degree} at ${item.institution}.`)
            .join("\n");
  }

  if (
    text.includes("contact") ||
    text.includes("email") ||
    text.includes("github") ||
    text.includes("linkedin")
  ) {
    return `Email: ${personalInfo.email}\nGitHub: ${personalInfo.socials.github}\nLinkedIn: ${personalInfo.socials.linkedin}`;
  }

  return "I can help with skills, projects, education, and contact information. Try asking about one of these topics.";
}

export const skillCategories = [
    {
        id: "frontend",
        title: "Frontend Development",
        description: "Building responsive and interactive web interfaces",
        skills: [
            { name: "HTML" },
            { name: "CSS" },
            { name: "JavaScript" }
        ]
    },
    {
        id: "backend",
        title: "Backend Development",
        description: "Server-side application development",
        skills: [
            { name: "Python" },
            { name: "Flask" }
        ]
    },
    {
        id: "database",
        title: "Database",
        description: "Database technologies and data management",
        skills: [
            { name: "SQL" },
            { name: "PostgreSQL" },
            { name: "Supabase" }
        ]
    },
    {
        id: "tools",
        title: "Development Tools",
        description: "Version control and project collaboration",
        skills: [
            { name: "Git" },
            { name: "GitHub" }
        ]
    }
];
