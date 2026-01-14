import { Cpu, Code, BookOpen, GraduationCap, Github, Linkedin, Mail, Smartphone, Globe, Terminal, Zap, CircuitBoard, Settings } from "lucide-react";

export const personalInfo = {
  name: "Vishwa R P",
  title: "Electrical & Electronics Engineer",
  tagline: "Engineering sustainable solutions for a brighter future",
  email: "vishwa.r.p06085@gmail.com",
  phone: "+91 9629491056",
  location: "Tamil Nadu, India",
  about: "I am a dedicated Electrical and Electronics Engineering student with a strong interest in technology and problem-solving. I aspire to build my career in the IT sector by securing a position in a reputed organization where I can continuously enhance my technical skills and gain real-world industry experience. I am passionate about learning, adapting to new technologies, and delivering efficient software-driven solutions.",
  social: {
    linkedin: "https://www.linkedin.com/in/vishwa-r-p-932330215/",
    github: "https://github.com/vishwa-06085",
    email: "mailto:vishwa.r.p06085@gmail.com"
  }
};

export const skills = [
  {
    category: "Core EEE",
    icon: Zap,
    items: [
      "Electrical Machines",
      "Power Systems",
      "Power Electronics",
      "Control Systems",
      "Analog Electronics",
      "Signals and Systems",
      "Digital Electronics",
      "Embedded Systems"
    ]
  },
  {
    category: "Embedded Systems",
    icon: Cpu,
    items: [
      "Arduino",
      "Embedded C",
      "Microcontrollers",
      "ARM Architecture (Basics)",
      "Embedded System Design",
      "Keil uVision",
      "Proteus Simulation",
      "Interfacing Sensors & Actuators",
      "IoT Protocols (Basics)"
    ]
  },
  {
    category: "Programming",
    icon: Terminal,
    items: [
      "C",
      "C++",
      "Embedded C++",
      "Java",
      "DBMS",
       "SQL",
      "Data Structures & Algorithms (Java)"
    ]
  },
  {
    category: "Web",
    icon: Globe,
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "MERN Stack (MongoDB, Express.js, React.js, Node.js)"
    ]
  },
  {
    category: "Engineering Tools",
    icon: Settings,
    items: [
      "MATLAB",
      "SolidWorks"
    ]
  },
  {
    category: "Soft Skills",
    icon: BookOpen,
    items: [
      "Problem Solving",
      "Analytical Thinking",
      "Communication Skills",
      "Adaptability",
      "Team Collaboration",
      "Technical Writing",
      "Project Management"
    ]
  }
];


export const projects = [
  {
    title: "Industrial Safety Alert Mobile App",
    category: "IoT / Mobile Application",
    description:
      "Developed a real-time industrial safety alert system to monitor hazardous parameters such as gas levels, temperature, pressure, and radiation. The system triggers instant alerts to workers, authorities, and emergency services to prevent industrial accidents.",
    tech: [
      "IoT Sensors",
      "Cloud Computing",
      "Embedded Systems",
      "Mobile Application",
      "Real-Time Monitoring",
    ],
    image:
      "https://www.crises-control.com/wp-content/uploads/elementor/thumbs/Blog-Banner-5-quv5ldbimlriorp7zgmdup21n6mlwxq8fd40ysk30m.png"
  },
  {
    title: "SkillForge – Learning Module Tracker",
    category: "Web Development",
    description:
      "Built a full-stack MERN application to track learning progress, manage courses, and monitor skill development. The platform provides user authentication, progress analytics, and an intuitive dashboard for learners.",
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript"
    ],
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Improved Onion Storage Technology",
    category: "Smart India Hackathon 2025 (Hardware)",
    description:
      "Proposed an improved onion storage solution to enhance shelf life by monitoring environmental conditions such as temperature and humidity. The system aims to reduce post-harvest losses using sensor-based monitoring and control techniques.",
    tech: [
      "Sensors",
      "Embedded Systems",
      "IoT",
      "Agricultural Technology",
      "Hardware Design"
    ],
    image:
      "https://s.alicdn.com/@sc02/kf/H737fd0ba65e448e2bf6aea465da1138as.jpg"
  }
];

export const education = [
  {
    degree: "B.E in Electrical and Electronics Engineering",
    institution: "Sri Krishna College of Engineering and Technology(SKCET)",
    year: "2023 - 2027 (Expected)",
    description: "Focused on core electronics, power systems, and embedded technologies, with a growing interest in embedded systems and software-driven solutions."
  },
  {
    degree: "Higher Secondary Education (Bio-Maths)",
    institution: "Tagore Matric Higher Secondary School",
    year: "2021 – 2023",
    description:
      "Completed higher secondary education in the Bio-Maths group, with a strong foundation in Mathematics, Physics, Chemistry, and Biology."
  }

];

export const experiences = [
  {
    role: "Participant – Bharat Solar Vehicle Challenge (Season 1)",
    company: "Fraternity of Mechanical & Automotive Engineers (FMAE)",
    period: "Oct 2024",
    description:
      "Participated in the Bharat Solar Vehicle Challenge conducted at Kari Motor Speedways, Coimbatore. Gained exposure to electric vehicle systems, solar-powered mobility concepts, and real-world engineering challenges."
  },
  {
    role: "Participant – AI Powered Embedded Systems Workshop",
    company: "PSG College of Technology (IEEE Students Chapter)",
    period: "Oct 2024",
    description:
      "Attended a national-level workshop on AI-powered embedded systems during SRISHTI 2K24, gaining insights into embedded intelligence, IoT integration, and modern embedded applications."
  },
  {
    role: "Participant – Paper Presentation (TECHPULSE)",
    company: "PSG College of Technology",
    period: "Oct 2024",
    description:
      "Presented a technical paper at TECHPULSE during SRISHTI 2K24, a national-level technical symposium, enhancing research presentation and technical communication skills."
  },
  {
    role: "Participant – TECHXPO (Flagship Event)",
    company: "PSG College of Technology",
    period: "Oct 2024",
    description:
      "Participated in TECHXPO, the flagship technical exhibition event of SRISHTI 2K24, gaining exposure to innovative engineering projects and emerging technologies."
  }
];

