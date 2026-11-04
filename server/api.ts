import { Router, Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { Admin, Profile, Project, Skill, Certificate, Education, Experience, ContactMessage } from "./models/index.js";
import { requireAuth, signToken, AuthRequest } from "./middleware/auth.js";
import { upload, uploadToCloudinary } from "./middleware/upload.js";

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
    const url = await uploadToCloudinary(req.file.buffer, "resume", "raw");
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
    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    res.json(projects);
  }
);

router.post("/projects", requireAuth, upload.single("image"), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = JSON.parse(req.body.data || "{}");
    if (req.file) data.imageUrl = await uploadToCloudinary(req.file.buffer, "projects");
    const project = await Project.create(data);
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
});

router.put("/projects/:id", requireAuth, upload.single("image"), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = JSON.parse(req.body.data || "{}");
    if (req.file) data.imageUrl = await uploadToCloudinary(req.file.buffer, "projects");
    const project = await Project.findByIdAndUpdate(req.params.id, data, { new: true });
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
  const certs = await Certificate.find().sort({ createdAt: -1 });
  res.json(certs);
});

router.post("/certificates", requireAuth, upload.single("image"), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = JSON.parse(req.body.data || "{}");
    if (req.file) data.imageUrl = await uploadToCloudinary(req.file.buffer, "certificates");
    const cert = await Certificate.create(data);
    res.status(201).json(cert);
  } catch (error) {
    next(error);
  }
});

router.put("/certificates/:id", requireAuth, upload.single("image"), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = JSON.parse(req.body.data || "{}");
    if (req.file) data.imageUrl = await uploadToCloudinary(req.file.buffer, "certificates");
    const cert = await Certificate.findByIdAndUpdate(req.params.id, data, { new: true });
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
  const edu = await Education.find().sort({ order: 1 });
  res.json(edu);
});

router.post("/education", requireAuth, async (req: AuthRequest, res: Response) => {
  const edu = await Education.create(req.body);
  res.status(201).json(edu);
});

router.put("/education/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  const edu = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!edu) return res.status(404).json({ message: "Not found" });
  res.json(edu);
});

router.delete("/education/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  await Education.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ── Experience ───────────────────────────────────────────────────────────────
router.get("/experience", async (_req, res) => {
  const exp = await Experience.find().sort({ order: 1 });
  res.json(exp);
});

router.post("/experience", requireAuth, async (req: AuthRequest, res: Response) => {
  const exp = await Experience.create(req.body);
  res.status(201).json(exp);
});

router.put("/experience/:id", requireAuth, async (req: AuthRequest, res: Response) => {
  const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true });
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
  const failure = error as { name?: string };
  const databaseUnavailable = mongoose.connection.readyState !== 1 ||
    ["MongoServerSelectionError", "MongooseServerSelectionError", "MongoNetworkError", "MongoNetworkTimeoutError", "MongoTopologyClosedError"].includes(failure.name || "");
  const invalidRequest = ["SyntaxError", "ValidationError", "CastError"].includes(failure.name || "");
  const status = databaseUnavailable ? 503 : invalidRequest ? 400 : 500;
  if (status === 503) {
    res.set("Retry-After", "5");
    console.error(`[api] ${req.method} ${req.path} failed: database unavailable (${failure.name || "DatabaseError"})`);
    return res.status(status).json({ message: "Database temporarily unavailable. Please try again shortly." });
  }
  if (status === 400) return res.status(status).json({ message: "Invalid request data." });
  console.error(`[api] ${req.method} ${req.path} failed: ${failure.name || "Error"}`);
  return res.status(status).json({ message: "An unexpected server error occurred." });
});

export default router;
