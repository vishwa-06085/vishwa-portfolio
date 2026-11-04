/**
 * Run once: npx tsx server/seed.ts
 * Seeds the database with your existing portfolio data and creates the admin user.
 * Set MONGODB_URI and ADMIN_PASSWORD in .env before running.
 */
import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDB } from "./db.js";
import {
  Admin,
  Profile,
  Project,
  Skill,
  Certificate,
  Education,
  Experience,
} from "./models/index.js";

async function main() {
await connectDB();

// ── Admin ────────────────────────────────────────────────────────────────────
const existing = await Admin.findOne({ username: "admin" });
if (!existing) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    throw new Error("ADMIN_PASSWORD must be set before creating the admin account.");
  }
  const hash = await bcrypt.hash(password, 12);
  await Admin.create({ username: "admin", password: hash });
  console.log("✅ Admin created (username: admin)");
} else {
  console.log("ℹ️  Admin already exists");
}

// ── Profile ──────────────────────────────────────────────────────────────────
const profileCount = await Profile.countDocuments();
if (profileCount === 0) {
  await Profile.create({
    name: "Vishwa R P",
    title: "Electrical & Electronics Engineer",
    tagline: "Engineering sustainable solutions for a brighter future",
    about:
      "I am a dedicated Electrical and Electronics Engineering student with a strong interest in technology and problem-solving. I aspire to build my career in the IT sector by securing a position in a reputed organization where I can continuously enhance my technical skills and gain real-world industry experience.",
    email: "vishwa.r.p06085@gmail.com",
    phone: "+91 9629491056",
    location: "Tamil Nadu, India",
    photoUrl: "",
    resumeUrl: "",
    social: {
      linkedin: "https://www.linkedin.com/in/vishwa-r-p-932330215/",
      github: "https://github.com/vishwa-06085",
    },
  });
  console.log("✅ Profile seeded");
}

// ── Projects ─────────────────────────────────────────────────────────────────
const projectCount = await Project.countDocuments();
if (projectCount === 0) {
  await Project.insertMany([
    {
      title: "Industrial Safety Alert Mobile App",
      category: "IoT / Mobile Application",
      description:
        "Developed a real-time industrial safety alert system to monitor hazardous parameters such as gas levels, temperature, pressure, and radiation.",
      tech: ["IoT Sensors", "Cloud Computing", "Embedded Systems", "Mobile Application", "Real-Time Monitoring"],
      imageUrl:
        "https://www.crises-control.com/wp-content/uploads/elementor/thumbs/Blog-Banner-5-quv5ldbimlriorp7zgmdup21n6mlwxq8fd40ysk30m.png",
      githubUrl: "",
      demoUrl: "",
      featured: true,
      published: true,
      order: 1,
    },
    {
      title: "SkillForge – Learning Module Tracker",
      category: "Web Development",
      description:
        "Built a full-stack MERN application to track learning progress, manage courses, and monitor skill development.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript"],
      imageUrl:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1000",
      githubUrl: "",
      demoUrl: "",
      featured: true,
      published: true,
      order: 2,
    },
    {
      title: "Improved Onion Storage Technology",
      category: "Smart India Hackathon 2025 (Hardware)",
      description:
        "Proposed an improved onion storage solution to enhance shelf life by monitoring environmental conditions such as temperature and humidity.",
      tech: ["Sensors", "Embedded Systems", "IoT", "Agricultural Technology", "Hardware Design"],
      imageUrl: "https://s.alicdn.com/@sc02/kf/H737fd0ba65e448e2bf6aea465da1138as.jpg",
      githubUrl: "",
      demoUrl: "",
      featured: false,
      published: true,
      order: 3,
    },
  ]);
  console.log("✅ Projects seeded");
}

// ── Skills ───────────────────────────────────────────────────────────────────
const skillCount = await Skill.countDocuments();
if (skillCount === 0) {
  await Skill.insertMany([
    { category: "Core EEE", icon: "Zap", items: ["Electrical Machines", "Power Systems", "Power Electronics", "Control Systems", "Analog Electronics", "Signals and Systems", "Digital Electronics", "Embedded Systems"], order: 1 },
    { category: "Embedded Systems", icon: "Cpu", items: ["Arduino", "Embedded C", "Microcontrollers", "ARM Architecture (Basics)", "Embedded System Design", "Keil uVision", "Proteus Simulation", "Interfacing Sensors & Actuators", "IoT Protocols (Basics)"], order: 2 },
    { category: "Programming", icon: "Terminal", items: ["C", "C++", "Embedded C++", "Java", "DBMS", "SQL", "Data Structures & Algorithms (Java)"], order: 3 },
    { category: "Web", icon: "Globe", items: ["HTML", "CSS", "JavaScript", "MERN Stack (MongoDB, Express.js, React.js, Node.js)"], order: 4 },
    { category: "Engineering Tools", icon: "Settings", items: ["MATLAB", "SolidWorks"], order: 5 },
    { category: "Soft Skills", icon: "BookOpen", items: ["Problem Solving", "Analytical Thinking", "Communication Skills", "Adaptability", "Team Collaboration", "Technical Writing", "Project Management"], order: 6 },
  ]);
  console.log("✅ Skills seeded");
}

// ── Education ────────────────────────────────────────────────────────────────
const eduCount = await Education.countDocuments();
if (eduCount === 0) {
  await Education.insertMany([
    { degree: "B.E in Electrical and Electronics Engineering", institution: "Sri Krishna College of Engineering and Technology (SKCET)", department: "EEE", year: "2023 - 2027 (Expected)", cgpa: "", description: "Focused on core electronics, power systems, and embedded technologies.", order: 1 },
    { degree: "Higher Secondary Education (Bio-Maths)", institution: "Tagore Matric Higher Secondary School", department: "", year: "2021 – 2023", cgpa: "", description: "Completed higher secondary education in the Bio-Maths group.", order: 2 },
  ]);
  console.log("✅ Education seeded");
}

// ── Experience ───────────────────────────────────────────────────────────────
const expCount = await Experience.countDocuments();
if (expCount === 0) {
  await Experience.insertMany([
    { role: "Participant – Bharat Solar Vehicle Challenge (Season 1)", company: "Fraternity of Mechanical & Automotive Engineers (FMAE)", period: "Oct 2024", description: "Participated in the Bharat Solar Vehicle Challenge at Kari Motor Speedways, Coimbatore.", order: 1 },
    { role: "Participant – AI Powered Embedded Systems Workshop", company: "PSG College of Technology (IEEE Students Chapter)", period: "Oct 2024", description: "Attended a national-level workshop on AI-powered embedded systems during SRISHTI 2K24.", order: 2 },
    { role: "Participant – Paper Presentation (TECHPULSE)", company: "PSG College of Technology", period: "Oct 2024", description: "Presented a technical paper at TECHPULSE during SRISHTI 2K24.", order: 3 },
    { role: "Participant – TECHXPO (Flagship Event)", company: "PSG College of Technology", period: "Oct 2024", description: "Participated in TECHXPO, the flagship technical exhibition event of SRISHTI 2K24.", order: 4 },
  ]);
  console.log("✅ Experience seeded");
}

console.log("🎉 Seed complete");
process.exit(0);
}

main().catch(e => { console.error(e); process.exit(1); });
