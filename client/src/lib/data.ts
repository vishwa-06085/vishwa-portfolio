import { Cpu, Code, BookOpen, GraduationCap, Github, Linkedin, Mail, Smartphone, Globe, Terminal, Zap, CircuitBoard } from "lucide-react";

export const personalInfo = {
  name: "Vishwa R P",
  title: "Electrical & Electronics Engineer",
  tagline: "Bridging the gap between Hardware and Software",
  email: "vishwa.rp@example.com",
  phone: "+91 98765 43210",
  location: "India",
  about: "I am a dedicated Electrical and Electronics Engineering student with a strong passion for embedded systems and core electronics. My career vision is focused on clearing IES/GATE exams to contribute to national engineering projects. I thrive on solving complex problems and have a knack for bridging the gap between hardware and software.",
  social: {
    linkedin: "https://linkedin.com/in/vishwa-rp",
    github: "https://github.com/vishwa-rp",
    email: "mailto:vishwa.rp@example.com"
  }
};

export const skills = [
  {
    category: "Core EEE",
    icon: Zap,
    items: ["Circuit Analysis", "Power Systems", "Control Systems", "Analog Electronics", "Digital Logic Design"]
  },
  {
    category: "Embedded Systems",
    icon: Cpu,
    items: ["Arduino", "Raspberry Pi", "Microcontrollers (AVR, ARM)", "IoT Protocols", "PCB Design"]
  },
  {
    category: "Programming",
    icon: Terminal,
    items: ["C/C++", "Python", "MATLAB", "Verilog/VHDL", "Assembly"]
  },
  {
    category: "Web Basics",
    icon: Globe,
    items: ["HTML5", "CSS3", "JavaScript", "React Basic"]
  },
  {
    category: "Soft Skills",
    icon: BookOpen,
    items: ["Problem Solving", "Team Leadership", "Technical Writing", "Project Management"]
  }
];

export const projects = [
  {
    title: "Smart Grid Energy Monitor",
    category: "Power Systems",
    description: "A comprehensive system to monitor energy consumption in real-time using IoT sensors and cloud analytics. Optimized for efficiency and fault detection.",
    tech: ["Arduino", "IoT", "C++", "Cloud"],
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Autonomous Line Follower Robot",
    category: "Robotics",
    description: "Designed and built a PID-controlled line follower robot capable of navigating complex tracks with high precision and speed.",
    tech: ["Embedded C", "AVR", "PID Control", "Sensors"],
    image: "https://images.unsplash.com/photo-1535376472810-5d229c65da09?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Home Automation System",
    category: "IoT",
    description: "Voice-controlled home automation system integrating lights, fans, and security sensors using ESP8266 and Google Assistant.",
    tech: ["ESP8266", "IoT", "Home Assistant", "C++"],
    image: "https://images.unsplash.com/photo-1558002038-109177381795?auto=format&fit=crop&q=80&w=1000"
  }
];

export const education = [
  {
    degree: "B.Tech in Electrical and Electronics Engineering",
    institution: "Prestigious Engineering Institute",
    year: "2023 - 2027 (Expected)",
    description: "Focusing on core electronics, power systems, and embedded technologies. Active member of the Robotics Club."
  },
  {
    degree: "Higher Secondary Education",
    institution: "City Public School",
    year: "2021 - 2023",
    description: "specialized in Physics, Chemistry, and Mathematics (PCM) with distinction."
  }
];

export const experiences = [
  {
    role: "Embedded Systems Intern",
    company: "TechSolutions Pvt Ltd",
    period: "Summer 2025",
    description: "Worked on firmware development for IoT devices. Assisted in PCB debugging and testing."
  },
  {
    role: "Workshop on PLC & SCADA",
    company: "Industrial Automation Corp",
    period: "Dec 2024",
    description: "Hands-on training in industrial automation, ladder logic programming, and HMI design."
  }
];
