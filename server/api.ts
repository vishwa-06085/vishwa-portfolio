import { Router, Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { Admin, Profile, Project, Skill, Certificate, Education, Experience, ContactMessage } from "./models/index.js";
import { requireAuth, signToken, AuthRequest } from "./middleware/auth.js";
import { upload, uploadToCloudinary } from "./middleware/upload.js";
import { compareNewest, legacyDateTimestamp } from "./sorting.js";

const router = Router();

router.use((_req, res, next) => {
  if (mongoose.connection.readyState === 1) return next();
  res.set("Retry-After", "5");
  return res.status(503).json({ message: "Database temporarily unavailable. Please try again shortly." });
});

const contactMessageSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(2000).optional(),
});
const projectSchema = z.object({
  title: z.string().trim().min(1).max(200),
  category: z.string().max(200).optional().default(""),
  description: z.string().max(10000).optional().default(""),
  tech: z.array(z.string().max(100)).optional().default([]),
  imageUrl: z.string().max(2048).optional().default(""),
  githubUrl: z.string().max(2048).optional().default(""),
  demoUrl: z.string().max(2048).optional().default(""),
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
  order: z.number().int().optional().default(0),
});
const messageRateLimit = new Map<string, number[]>();
const MESSAGE_RATE_LIMIT = 5;
const MESSAGE_RATE_WINDOW_MS = 15 * 60 * 1000;

function limitMessageSubmissions(req: Request, res: Response, next: NextFunction) {
  const now = Date.now();
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const recentSubmissions = (messageRateLimit.get(ip) || []).filter(
    (timestamp) => now - timestamp < MESSAGE_RATE_WINDOW_MS
  );
  if (recentSubmissions.length >= MESSAGE_RATE_LIMIT) {
    res.set("Retry-After", Math.ceil((MESSAGE_RATE_WINDOW_MS - (now - recentSubmissions[0])) / 1000).toString());
    return res.status(429).json({ message: "Too many messages. Please try again later." });
  }
  recentSubmissions.push(now);
  messageRateLimit.set(ip, recentSubmissions);
  next();
}

function sanitizeContactText(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

function normalizeDateFields(data: Record<string, unknown>, fields: string[]): string | null {
  for (const field of fields) {
    const value = data[field];
    if (value === undefined || value === null || value === "") {
      delete data[field];
      continue;
    }
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return `Invalid ${field}. Use a valid calendar date.`;
    }
    const date = new Date(`${value}T00:00:00.000Z`);
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
      return `Invalid ${field}. Use a valid calendar date.`;
    }
    data[field] = date;
  }
  return null;
}

async function sendResume(req: Request, res: Response, next: NextFunction) {
  try {
    const profile = await Profile.findOne().select("resumeUrl").lean();
    if (!profile?.resumeUrl) return res.status(404).json({ message: "No resume is available." });

    const resumeUrl = new URL(profile.resumeUrl);
    if (
      resumeUrl.protocol !== "https:" ||
      resumeUrl.hostname !== "res.cloudinary.com" ||
      !resumeUrl.pathname.includes("/raw/upload/")
    ) {
      return res.status(502).json({ message: "The stored resume URL is invalid." });
    }

    const upstream = await fetch(resumeUrl, {
      signal: AbortSignal.timeout(15000),
      redirect: "error",
    });
    if (!upstream.ok || !upstream.body) {
      return res.status(502).json({ message: "The resume file is currently unavailable." });
    }
    const contentLength = Number(upstream.headers.get("content-length"));
    if (Number.isFinite(contentLength) && contentLength > 5 * 1024 * 1024) {
      return res.status(502).json({ message: "The stored resume exceeds the supported file size." });
    }

    const bytes = Buffer.from(await upstream.arrayBuffer());
    if (
      bytes.length === 0 ||
      bytes.length > 5 * 1024 * 1024 ||
      bytes.subarray(0, 5).toString("ascii") !== "%PDF-"
    ) {
      return res.status(502).json({ message: "The stored resume is not a valid PDF." });
    }

    const disposition = req.path.endsWith("/download") ? "attachment" : "inline";
    res.set({
      "Content-Type": "application/pdf",
      "Content-Length": bytes.length.toString(),
      "Content-Disposition": `${disposition}; filename="resume.pdf"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=300",
    });
    return res.send(bytes);
  } catch (error) {
    return next(error);
  }
}

// ── Contact messages ─────────────────────────────────────────────────────────
router.post("/messages", limitMessageSubmissions, async (req: Request, res: Response, next: NextFunction) => {
  const parsed = contactMessageSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Please provide a valid name, email, and message (10–5000 characters)." });
  }

  // Quietly accept honeypot submissions without storing them.
  if (parsed.data.website) return res.status(201).json({ message: "Message received" });

  const name = sanitizeContactText(parsed.data.name);
  const email = sanitizeContactText(parsed.data.email).toLowerCase();
  const message = sanitizeContactText(parsed.data.message);
  if (name.length < 2 || message.length < 10) {
    return res.status(400).json({ message: "Please provide a valid name and a message of at least 10 characters." });
  }

  try {
    await ContactMessage.create({ name, email, message });
    res.status(201).json({ message: "Message received" });
  } catch (error) {
    next(error);
  }
});

router.get("/messages", requireAuth, async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();
    res.json(messages);
  } catch (error) {
    next(error);
  }
});

router.patch("/messages/:id/read", requireAuth, async (req: AuthRequest, res: Response, next: NextFunction) => {
  const parsed = z.object({ isRead: z.boolean() }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "isRead must be a boolean." });
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid message ID." });

  try {
    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { isRead: parsed.data.isRead },
      { new: true, runValidators: true }
    ).lean();
    if (!message) return res.status(404).json({ message: "Message not found." });
    res.json(message);
  } catch (error) {
    next(error);
  }
});

router.delete("/messages/:id", requireAuth, async (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid message ID." });
  try {
    const message = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!message) return res.status(404).json({ message: "Message not found." });
    res.json({ message: "Message deleted." });
  } catch (error) {
    next(error);
  }
});

// ── Auth ─────────────────────────────────────────────────────────────────────
router.post("/auth/login", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });
    if (!admin) return res.status(401).json({ message: "Invalid credentials" });
    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });
    const token = signToken(admin._id.toString());
    res.json({ token, username: admin.username });
  } catch (error) {
    next(error);
  }
});

router.get("/auth/me", requireAuth, async (req: AuthRequest, res: Response) => {
  const admin = await Admin.findById(req.adminId).select("-password");
  if (!admin) return res.status(404).json({ message: "Not found" });
  res.json(admin);
});

router.get("/resume/view", sendResume);
router.get("/resume/download", sendResume);

// ── Profile ──────────────────────────────────────────────────────────────────
router.get("/profile", async (_req, res) => {
  const profile = await Profile.findOne();
  res.json(profile || {});
});

router.put("/profile", requireAuth, async (req: AuthRequest, res: Response) => {
  let profile = await Profile.findOne();
  if (!profile) profile = new Profile();
  Object.assign(profile, req.body);
  await profile.save();
  res.json(profile);
});

router.post("/profile/photo", requireAuth, upload.single("photo"), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    const url = await uploadToCloudinary(req.file.buffer, "profile");
    let profile = await Profile.findOne();
    if (!profile) profile = new Profile();
    profile.photoUrl = url;
    await profile.save();
    res.json({ photoUrl: url });
  } catch (error) {
    next(error);
  }
});

router.post("/profile/resume", requireAuth, upload.single("resume"), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    if (req.file.mimetype !== "application/pdf" || req.file.buffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
      return res.status(400).json({ message: "Please upload a valid PDF file." });
    }
    const url = await uploadToCloudinary(
      req.file.buffer,
      "resume",
      "raw",
      `resume-${Date.now()}.pdf`
    );
    let profile = await Profile.findOne();
    if (!profile) profile = new Profile();
    profile.resumeUrl = url;
    await profile.save();
    res.json({ resumeUrl: url });
  } catch (error) {
    next(error);
  }
});

// ── Projects ─────────────────────────────────────────────────────────────────
router.get(
  "/projects",
  (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.query.all === "true") return requireAuth(req, res, next);
    next();
  },
  async (req, res) => {
    const filter = req.query.all === "true" ? {} : { published: true };
    const projects = await Project.find(filter).lean();
    projects.sort((left, right) =>
      Number(right.featured) - Number(left.featured) ||
      compareNewest(left, right, (project) => legacyDateTimestamp(project.createdAt))
    );
    res.json(projects);
  }
);

router.post("/projects", requireAuth, upload.single("image"), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const parsed = projectSchema.safeParse(JSON.parse(req.body.data || "{}"));
    if (!parsed.success) return res.status(400).json({ message: "Please provide a valid project title and details." });
    const data = parsed.data;
    if (req.file) data.imageUrl = await uploadToCloudinary(req.file.buffer, "projects");
    const project = await Project.create(data);
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
});

router.put("/projects/:id", requireAuth, upload.single("image"), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid project ID." });
    const parsed = projectSchema.safeParse(JSON.parse(req.body.data || "{}"));
    if (!parsed.success) return res.status(400).json({ message: "Please provide a valid project title and details." });
    const data = parsed.data;
    if (req.file) data.imageUrl = await uploadToCloudinary(req.file.buffer, "projects");
    const project = await Project.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ message: "Not found" });
    res.json(project);
  } catch (error) {
    next(error);
  }
});

router.delete("/projects/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ── Skills ───────────────────────────────────────────────────────────────────
router.get("/skills", async (_req, res) => {
  const skills = await Skill.find().sort({ order: 1 });
  res.json(skills);
});

router.post("/skills", requireAuth, async (req: AuthRequest, res: Response) => {
  const skill = await Skill.create(req.body);
  res.status(201).json(skill);
});

router.put("/skills/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!skill) return res.status(404).json({ message: "Not found" });
  res.json(skill);
});

router.delete("/skills/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  await Skill.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ── Certificates ─────────────────────────────────────────────────────────────
router.get("/certificates", async (_req, res) => {
  const certs = await Certificate.find().lean();
  certs.sort((left, right) =>
    compareNewest(left, right, (certificate) =>
    legacyDateTimestamp(certificate.issueDate) ?? legacyDateTimestamp(certificate.date)
    )
  );
  res.json(certs);
});

router.post("/certificates", requireAuth, upload.single("image"), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = JSON.parse(req.body.data || "{}");
    const dateError = normalizeDateFields(data, ["issueDate"]);
    if (dateError) return res.status(400).json({ message: dateError });
    if (req.file?.mimetype === "application/pdf") {
      if (req.file.buffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
        return res.status(400).json({ message: "Please upload a valid PDF certificate." });
      }
      data.documentUrl = await uploadToCloudinary(
        req.file.buffer,
        "certificates",
        "raw",
        `certificate-${Date.now()}.pdf`
      );
      data.imageUrl = "";
    } else if (req.file) {
      data.imageUrl = await uploadToCloudinary(req.file.buffer, "certificates");
      data.documentUrl = "";
    }
    const cert = await Certificate.create(data);
    res.status(201).json(cert);
  } catch (error) {
    next(error);
  }
});

router.put("/certificates/:id", requireAuth, upload.single("image"), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = JSON.parse(req.body.data || "{}");
    const dateError = normalizeDateFields(data, ["issueDate"]);
    if (dateError) return res.status(400).json({ message: dateError });
    if (req.file?.mimetype === "application/pdf") {
      if (req.file.buffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
        return res.status(400).json({ message: "Please upload a valid PDF certificate." });
      }
      data.documentUrl = await uploadToCloudinary(
        req.file.buffer,
        "certificates",
        "raw",
        `certificate-${Date.now()}.pdf`
      );
      data.imageUrl = "";
    } else if (req.file) {
      data.imageUrl = await uploadToCloudinary(req.file.buffer, "certificates");
      data.documentUrl = "";
    }
    const cert = await Certificate.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!cert) return res.status(404).json({ message: "Not found" });
    res.json(cert);
  } catch (error) {
    next(error);
  }
});

router.delete("/certificates/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  await Certificate.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ── Education ────────────────────────────────────────────────────────────────
router.get("/education", async (_req, res) => {
  const edu = await Education.find().lean();
  edu.sort((left, right) =>
    compareNewest(left, right, (item) =>
      legacyDateTimestamp(item.startDate) ?? legacyDateTimestamp(item.year)
    )
  );
  res.json(edu);
});

router.post("/education", requireAuth, async (req: AuthRequest, res: Response) => {
  const data = { ...req.body };
  const dateError = normalizeDateFields(data, ["startDate", "endDate"]);
  if (dateError) return res.status(400).json({ message: dateError });
  const edu = await Education.create(data);
  res.status(201).json(edu);
});

router.put("/education/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid education ID." });
  const data = { ...req.body };
  const dateError = normalizeDateFields(data, ["startDate", "endDate"]);
  if (dateError) return res.status(400).json({ message: dateError });
  const edu = await Education.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
  if (!edu) return res.status(404).json({ message: "Not found" });
  res.json(edu);
});

router.delete("/education/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  await Education.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ── Experience ───────────────────────────────────────────────────────────────
router.get("/experience", async (_req, res) => {
  const exp = await Experience.find().lean();
  exp.sort((left, right) =>
    compareNewest(left, right, (item) =>
      legacyDateTimestamp(item.startDate) ?? legacyDateTimestamp(item.period)
    )
  );
  res.json(exp);
});

router.post("/experience", requireAuth, async (req: AuthRequest, res: Response) => {
  const data = { ...req.body };
  const dateError = normalizeDateFields(data, ["startDate", "endDate"]);
  if (dateError) return res.status(400).json({ message: dateError });
  const exp = await Experience.create(data);
  res.status(201).json(exp);
});

router.put("/experience/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid experience ID." });
  const data = { ...req.body };
  const dateError = normalizeDateFields(data, ["startDate", "endDate"]);
  if (dateError) return res.status(400).json({ message: dateError });
  const exp = await Experience.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
  if (!exp) return res.status(404).json({ message: "Not found" });
  res.json(exp);
});

router.delete("/experience/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  await Experience.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

for (const layer of router.stack) {
  if (!layer.route) continue;
  for (const routeLayer of layer.route.stack) {
    const handler = routeLayer.handle;
    routeLayer.handle = (req, res, next) => {
      try {
        const result = handler(req, res, next);
        if (result && typeof result.then === "function") result.catch(next);
      } catch (error) {
        next(error);
      }
    };
  }
}

router.use((error: unknown, req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent) return next(error);
  const failure = error as { name?: string; code?: string; message?: string };
  const databaseUnavailable = mongoose.connection.readyState !== 1 ||
    ["MongoServerSelectionError", "MongooseServerSelectionError", "MongoNetworkError", "MongoNetworkTimeoutError", "MongoTopologyClosedError"].includes(failure.name || "");
  const uploadFailure = failure.name === "MulterError" ||
    failure.code?.startsWith("LIMIT_") ||
    failure.message === "Only images and PDFs are allowed";
  const invalidRequest = ["SyntaxError", "ValidationError", "CastError"].includes(failure.name || "") ||
    uploadFailure;
  const status = databaseUnavailable ? 503 : uploadFailure && failure.code === "LIMIT_FILE_SIZE" ? 413 : invalidRequest ? 400 : 500;
  if (status === 503) {
    res.set("Retry-After", "5");
    console.error(`[api] ${req.method} ${req.path} failed: database unavailable (${failure.name || "DatabaseError"})`);
    return res.status(status).json({ message: "Database temporarily unavailable. Please try again shortly." });
  }
  if (status === 400) return res.status(status).json({
    message: uploadFailure ? "The uploaded file is invalid or exceeds the 5 MB limit." : "Invalid request data.",
  });
  if (status === 413) return res.status(status).json({ message: "The uploaded file exceeds the 5 MB limit." });
  console.error(`[api] ${req.method} ${req.path} failed: ${failure.name || "Error"}`);
  return res.status(status).json({ message: "An unexpected server error occurred." });
});

export default router;
