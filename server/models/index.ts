import mongoose, { Schema, Document } from "mongoose";

// ── Admin User ──────────────────────────────────────────────────────────────
export interface IAdmin extends Document {
  username: string;
  password: string;
}
const AdminSchema = new Schema<IAdmin>({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});
export const Admin = mongoose.model<IAdmin>("Admin", AdminSchema);

// ── Profile ─────────────────────────────────────────────────────────────────
export interface IProfile extends Document {
  name: string;
  title: string;
  tagline: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  photoUrl: string;
  resumeUrl: string;
  social: { linkedin: string; github: string };
}
const ProfileSchema = new Schema<IProfile>({
  name: String,
  title: String,
  tagline: String,
  about: String,
  email: String,
  phone: String,
  location: String,
  photoUrl: { type: String, default: "" },
  resumeUrl: { type: String, default: "" },
  social: { linkedin: String, github: String },
});
export const Profile = mongoose.model<IProfile>("Profile", ProfileSchema);

// ── Project ──────────────────────────────────────────────────────────────────
export interface IProject extends Document {
  title: string;
  category: string;
  description: string;
  tech: string[];
  imageUrl: string;
  githubUrl: string;
  demoUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}
const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true },
    category: String,
    description: String,
    tech: [String],
    imageUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    demoUrl: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);
export const Project = mongoose.model<IProject>("Project", ProjectSchema);

// ── Skill ────────────────────────────────────────────────────────────────────
export interface ISkill extends Document {
  category: string;
  icon: string;
  items: string[];
  order: number;
}
const SkillSchema = new Schema<ISkill>({
  category: { type: String, required: true },
  icon: { type: String, default: "Code" },
  items: [String],
  order: { type: Number, default: 0 },
});
export const Skill = mongoose.model<ISkill>("Skill", SkillSchema);

// ── Certificate ──────────────────────────────────────────────────────────────
export interface ICertificate extends Document {
  name: string;
  organization: string;
  date: string;
  issueDate?: Date;
  imageUrl: string;
  documentUrl: string;
  verifyUrl: string;
}
const CertificateSchema = new Schema<ICertificate>(
  {
    name: { type: String, required: true },
    organization: String,
    date: String,
    issueDate: Date,
    imageUrl: { type: String, default: "" },
    documentUrl: { type: String, default: "" },
    verifyUrl: { type: String, default: "" },
  },
  { timestamps: true }
);
export const Certificate = mongoose.model<ICertificate>("Certificate", CertificateSchema);

// ── Education ────────────────────────────────────────────────────────────────
export interface IEducation extends Document {
  degree: string;
  institution: string;
  department: string;
  year: string;
  startDate?: Date;
  endDate?: Date;
  cgpa: string;
  description: string;
  order: number;
}
const EducationSchema = new Schema<IEducation>({
  degree: { type: String, required: true },
  institution: String,
  department: String,
  year: String,
  startDate: Date,
  endDate: Date,
  cgpa: String,
  description: String,
  order: { type: Number, default: 0 },
});
export const Education = mongoose.model<IEducation>("Education", EducationSchema);

// ── Experience ───────────────────────────────────────────────────────────────
export interface IExperience extends Document {
  role: string;
  company: string;
  period: string;
  startDate?: Date;
  endDate?: Date;
  description: string;
  order: number;
}
const ExperienceSchema = new Schema<IExperience>({
  role: { type: String, required: true },
  company: String,
  period: String,
  startDate: Date,
  endDate: Date,
  description: String,
  order: { type: Number, default: 0 },
});
export const Experience = mongoose.model<IExperience>("Experience", ExperienceSchema);

// ── Contact Message ──────────────────────────────────────────────────────────
export interface IContactMessage extends Document {
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}
const ContactMessageSchema = new Schema<IContactMessage>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);
export const ContactMessage = mongoose.model<IContactMessage>("ContactMessage", ContactMessageSchema);
