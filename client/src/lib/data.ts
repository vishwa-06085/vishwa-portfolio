import { Cpu, Code, BookOpen, GraduationCap, Github, Linkedin, Mail, Smartphone, Globe, Terminal, Zap, CircuitBoard, Settings } from "lucide-react";

export const personalInfo = {
  name: "Vishwa R P",
  title: "Electrical & Electronics Engineer",
  tagline: "Engineering sustainable solutions for a brighter future",
  email: "vishwarp2005@gmail.com",
  phone: "+91 9489240366",
  location: "Tamil Nadu, India",
  about: "I am a dedicated Electrical and Electronics Engineering student with a strong passion for power systems, embedded systems, and industrial automation. My career vision is focused on clearing IES/GATE exams to contribute to national-level engineering projects and technological advancement. I am committed to continuous learning and applying technical excellence to solve real-world engineering challenges.",
  social: {
    linkedin: "https://www.linkedin.com/in/vishwa-r-p-24376b290/",
    github: "https://github.com/Vishwa-RP",
    email: "mailto:vishwarp2005@gmail.com"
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
      "Signals and Systems",
      "Analog Electronics",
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
      "Data Structures & Algorithms (Java)",
      "DBMS",
      "SQL"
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
      "Team Collaboration",
      "Adaptability",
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
      "Mobile Application",
      "Real-Time Monitoring",
      "Embedded Systems"
    ],
    image:
      "https://images.unsplash.com/photo-1581091215367-59ab6c55d45b?auto=format&fit=crop&q=80&w=1000"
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
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=1000"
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

