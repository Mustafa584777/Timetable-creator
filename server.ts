import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import multer from "multer";
import { GoogleGenAI, Type } from "@google/genai";
import postsHandler from "./api/admin/posts";

let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const anonymityApp = express();
  const PORT = Number(process.env.PORT) || 3000;

  anonymityApp.use(express.json());
  const upload = multer();

  // Enable CORS for all domains
  anonymityApp.use((req, res, next) => {
    // 301 Redirect www to non-www
    const host = req.headers.host || "";
    if (host.startsWith("www.")) {
      const nonWwwHost = host.slice(4);
      return res.redirect(301, `https://${nonWwwHost}${req.originalUrl}`);
    }

    // 301 Permanent Redirect for old query-parameter multilingual URLs (?lang=xx, &lang=xx, etc.) across all pages
    const reqUrl = req.url || '';
    if (reqUrl.includes('lang=') || (req.query && typeof req.query.lang !== 'undefined')) {
      const rawLang = req.query && req.query.lang ? String(req.query.lang).trim() : (reqUrl.match(/[?&]lang=([^&]+)/)?.[1] || '');
      const supportedLangs = ['es', 'ja', 'fr', 'de', 'pt', 'ko', 'it', 'hi', 'ms', 'en-GB', 'en'];
      const cleanPath = req.path.replace(/\/+$/, '');

      let dest = '/';
      const transCode = rawLang === 'en-GB' || rawLang === 'en' ? '' : rawLang;
      if (supportedLangs.includes(rawLang) && transCode) {
        dest = cleanPath ? `${cleanPath}/${transCode}` : `/${transCode}`;
      } else {
        dest = cleanPath || '/';
      }

      const otherParams = new URLSearchParams();
      if (req.query) {
        for (const [key, value] of Object.entries(req.query)) {
          if (key !== 'lang' && typeof value === 'string') {
            otherParams.append(key, value);
          }
        }
      }
      const otherQs = otherParams.toString();
      const fullDest = otherQs ? `${dest}?${otherQs}` : dest;

      return res.redirect(301, fullDest);
    }

    // Ensure ALL non-default multilingual URLs across the entire site return X-Robots-Tag: noindex, follow (except indexed editions)
    const cleanReqPath = (req.path || '').replace(/\/+$/, '');
    const indexedLangPaths = ['/ja', '/study-timetable-creator/es'];
    if (!indexedLangPaths.includes(cleanReqPath) && (/(?:^|\/)(?:en|en-GB|es|ja|fr|de|pt|ko|it|hi|ms|ru|ar|zh)$/.test(cleanReqPath) || /\/(?:en|en-GB|es|ja|fr|de|pt|ko|it|hi|ms|ru|ar|zh)(?:\/|$)/.test(cleanReqPath))) {
      res.setHeader("X-Robots-Tag", "noindex, follow");
    }

    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS, PATCH");
    res.header(
      "Access-Control-Allow-Headers",
      "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization"
    );
    if (req.method === "OPTIONS") {
      return res.sendStatus(200);
    }
    next();
  });

  // Simple JSON-based database for shared timetables
  const dbFile = path.join(process.cwd(), 'timetables_db.json');
  function readDb() {
    if (fs.existsSync(dbFile)) {
      return JSON.parse(fs.readFileSync(dbFile, 'utf8'));
    }
    return {};
  }
  function writeDb(data: any) {
    fs.writeFileSync(dbFile, JSON.stringify(data, null, 2));
  }

  anonymityApp.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  anonymityApp.all("/api/admin/posts", (req, res) => {
    return postsHandler(req, res);
  });

  // Explicitly serve sitemap.xml and robots.txt at the root level
  anonymityApp.get("/sitemap.xml", (req, res) => {
    const filePath = process.env.NODE_ENV === "production" 
      ? path.join(process.cwd(), "dist", "sitemap.xml")
      : path.join(process.cwd(), "public", "sitemap.xml");
    res.sendFile(filePath);
  });

  anonymityApp.get("/robots.txt", (req, res) => {
    const filePath = process.env.NODE_ENV === "production" 
      ? path.join(process.cwd(), "dist", "robots.txt")
      : path.join(process.cwd(), "public", "robots.txt");
    res.sendFile(filePath);
  });

  anonymityApp.get("/ads.txt", (req, res) => {
    const filePath = process.env.NODE_ENV === "production" 
      ? path.join(process.cwd(), "dist", "ads.txt")
      : path.join(process.cwd(), "public", "ads.txt");
    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
    } else {
      res.sendFile(path.join(process.cwd(), "ads.txt"));
    }
  });

  // Explicitly serve sitemap.html and robots.txt at the root level
  anonymityApp.get(["/sitemap.html", "/sitemap.html/"], (req, res) => {
    const filePath = process.env.NODE_ENV === "production" 
      ? path.join(process.cwd(), "dist", "sitemap.html")
      : path.join(process.cwd(), "public", "sitemap.html");
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    res.redirect("/");
  });

  // Explicit static routes for logos, favicons, and manifest
  anonymityApp.get("/logo.png", (req, res) => {
    const file = process.env.NODE_ENV === "production" && fs.existsSync(path.join(process.cwd(), "dist", "logo.png"))
      ? path.join(process.cwd(), "dist", "logo.png")
      : path.join(process.cwd(), "public", "logo.png");
    res.type("image/png");
    res.sendFile(file);
  });

  anonymityApp.get("/author.png", (req, res) => {
    const file = process.env.NODE_ENV === "production" && fs.existsSync(path.join(process.cwd(), "dist", "author.png"))
      ? path.join(process.cwd(), "dist", "author.png")
      : path.join(process.cwd(), "public", "author.png");
    res.type("image/png");
    res.sendFile(file);
  });

  anonymityApp.get(["/favicon.ico", "/favicon"], (req, res) => {
    const file = process.env.NODE_ENV === "production" && fs.existsSync(path.join(process.cwd(), "dist", "favicon.ico"))
      ? path.join(process.cwd(), "dist", "favicon.ico")
      : path.join(process.cwd(), "public", "favicon.ico");
    res.type("image/x-icon");
    res.sendFile(file);
  });

  anonymityApp.get("/apple-touch-icon.png", (req, res) => {
    const file = process.env.NODE_ENV === "production" && fs.existsSync(path.join(process.cwd(), "dist", "apple-touch-icon.png"))
      ? path.join(process.cwd(), "dist", "apple-touch-icon.png")
      : path.join(process.cwd(), "public", "apple-touch-icon.png");
    res.type("image/png");
    res.sendFile(file);
  });

  anonymityApp.get("/favicon-32x32.png", (req, res) => {
    const file = process.env.NODE_ENV === "production" && fs.existsSync(path.join(process.cwd(), "dist", "favicon-32x32.png"))
      ? path.join(process.cwd(), "dist", "favicon-32x32.png")
      : path.join(process.cwd(), "public", "favicon-32x32.png");
    res.type("image/png");
    res.sendFile(file);
  });

  anonymityApp.get("/favicon-16x16.png", (req, res) => {
    const file = process.env.NODE_ENV === "production" && fs.existsSync(path.join(process.cwd(), "dist", "favicon-16x16.png"))
      ? path.join(process.cwd(), "dist", "favicon-16x16.png")
      : path.join(process.cwd(), "public", "favicon-16x16.png");
    res.type("image/png");
    res.sendFile(file);
  });

  anonymityApp.get(["/site.webmanifest", "/manifest.json"], (req, res) => {
    const file = process.env.NODE_ENV === "production" && fs.existsSync(path.join(process.cwd(), "dist", "site.webmanifest"))
      ? path.join(process.cwd(), "dist", "site.webmanifest")
      : path.join(process.cwd(), "public", "site.webmanifest");
    res.type("application/manifest+json; charset=utf-8");
    res.sendFile(file);
  });

  anonymityApp.get(["/android-chrome-192x192.png", "/android-chrome-512x512.png"], (req, res) => {
    const filename = path.basename(req.path);
    const file = process.env.NODE_ENV === "production" && fs.existsSync(path.join(process.cwd(), "dist", filename))
      ? path.join(process.cwd(), "dist", filename)
      : path.join(process.cwd(), "public", filename);
    res.type("image/png");
    res.sendFile(file);
  });

  // Explicit routes for dynamic shared header, footer, CSS, and JS
  anonymityApp.get(["/header.html", "/footer.html", "/shared-layout.css", "/shared-layout.js"], (req, res) => {
    const filename = path.basename(req.path);
    const prodFile = path.join(process.cwd(), "dist", filename);
    const pubFile = path.join(process.cwd(), "public", filename);
    const file = process.env.NODE_ENV === "production" && fs.existsSync(prodFile) ? prodFile : pubFile;
    res.setHeader("Cache-Control", "no-cache, must-revalidate");
    if (filename.endsWith(".html")) {
      res.type("text/html; charset=utf-8");
    } else if (filename.endsWith(".css")) {
      res.type("text/css; charset=utf-8");
    } else if (filename.endsWith(".js")) {
      res.type("application/javascript; charset=utf-8");
    }
    res.sendFile(file);
  });

  // Universal Blog route handler for all blog posts, blog index, and language editions
  anonymityApp.get([
    "/blog",
    "/blog/",
    "/blog/:param1",
    "/blog/:param1/",
    "/blog/:param1/:param2",
    "/blog/:param1/:param2/"
  ], (req, res, next) => {
    const { param1, param2 } = req.params;
    let relPath = "index.html";
    if (param1 && param2) {
      relPath = path.join(param1, param2, "index.html");
    } else if (param1) {
      relPath = path.join(param1, "index.html");
    }

    const devBlogPath = path.join(process.cwd(), "public", "blog", relPath);
    const prodBlogPath = path.join(process.cwd(), "dist", "blog", relPath);

    if (process.env.NODE_ENV === "production" && fs.existsSync(prodBlogPath)) {
      return res.sendFile(prodBlogPath);
    }
    if (fs.existsSync(devBlogPath)) {
      return res.sendFile(devBlogPath);
    }
    next();
  });

  // Student Timetable Generator (base and language editions)
  anonymityApp.get([
    "/timetable-generator-online-for-students",
    "/timetable-generator-online-for-students/",
    "/timetable-generator-online-for-students/:lang",
    "/timetable-generator-online-for-students/:lang/"
  ], (req, res) => {
    const lang = req.params.lang;
    const subFile = lang ? path.join(lang, "index.html") : "index.html";
    const filePath = process.env.NODE_ENV === "production" 
      ? path.join(process.cwd(), "dist", "timetable-generator-online-for-students", subFile)
      : path.join(process.cwd(), "public", "timetable-generator-online-for-students", subFile);
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    const defaultStudentPath = path.join(process.cwd(), "public", "timetable-generator-online-for-students", "index.html");
    if (fs.existsSync(defaultStudentPath)) {
      return res.sendFile(defaultStudentPath);
    }
    res.sendFile(path.join(process.cwd(), "index.html"));
  });

  // Study Timetable Creator & Automatic Study Timetable Generator (base and language editions)
  anonymityApp.get([
    "/study-timetable-creator",
    "/study-timetable-creator/",
    "/study-timetable-creator/:lang",
    "/study-timetable-creator/:lang/"
  ], (req, res) => {
    const lang = req.params.lang;
    const subFile = lang ? path.join(lang, "index.html") : "index.html";
    const filePath = process.env.NODE_ENV === "production" 
      ? path.join(process.cwd(), "dist", "study-timetable-creator", subFile)
      : path.join(process.cwd(), "public", "study-timetable-creator", subFile);
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    const defaultStudyPath = path.join(process.cwd(), "public", "study-timetable-creator", "index.html");
    if (fs.existsSync(defaultStudyPath)) {
      return res.sendFile(defaultStudyPath);
    }
    res.sendFile(path.join(process.cwd(), "index.html"));
  });

  // Workout Timetable Creator & Home Workout Schedule Planner (base and language editions)
  anonymityApp.get([
    "/workout-timetable-creator",
    "/workout-timetable-creator/",
    "/workout-timetable-creator/:lang",
    "/workout-timetable-creator/:lang/"
  ], (req, res) => {
    const lang = req.params.lang;
    const subFile = lang ? path.join(lang, "index.html") : "index.html";
    const filePath = process.env.NODE_ENV === "production" 
      ? path.join(process.cwd(), "dist", "workout-timetable-creator", subFile)
      : path.join(process.cwd(), "public", "workout-timetable-creator", subFile);
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    const defaultWorkoutPath = path.join(process.cwd(), "public", "workout-timetable-creator", "index.html");
    if (fs.existsSync(defaultWorkoutPath)) {
      return res.sendFile(defaultWorkoutPath);
    }
    res.sendFile(path.join(process.cwd(), "index.html"));
  });

  // School Timetable Maker for Teachers (base and language editions)
  anonymityApp.get([
    "/school-timetable-maker",
    "/school-timetable-maker/",
    "/school-timetable-maker-for-teachers",
    "/school-timetable-maker-for-teachers/",
    "/school-timetable-maker-for-teachers/:lang",
    "/school-timetable-maker-for-teachers/:lang/"
  ], (req, res) => {
    const lang = req.params.lang;
    const subFile = lang ? path.join(lang, "index.html") : "index.html";
    const filePath = process.env.NODE_ENV === "production" 
      ? path.join(process.cwd(), "dist", "school-timetable-maker-for-teachers", subFile)
      : path.join(process.cwd(), "public", "school-timetable-maker-for-teachers", subFile);
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    const defaultSchoolPath = path.join(process.cwd(), "public", "school-timetable-maker-for-teachers", "index.html");
    if (fs.existsSync(defaultSchoolPath)) {
      return res.sendFile(defaultSchoolPath);
    }
    res.sendFile(path.join(process.cwd(), "index.html"));
  });

  // Revision Timetable Creator & Exam Revision Timetable Maker (base and language editions)
  anonymityApp.get([
    "/revision-timetable-creator",
    "/revision-timetable-creator/",
    "/revision-timetable-creator/:lang",
    "/revision-timetable-creator/:lang/"
  ], (req, res) => {
    const lang = req.params.lang;
    const subFile = lang ? path.join(lang, "index.html") : "index.html";
    const filePath = process.env.NODE_ENV === "production" 
      ? path.join(process.cwd(), "dist", "revision-timetable-creator", subFile)
      : path.join(process.cwd(), "public", "revision-timetable-creator", subFile);
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    const defaultRevisionPath = path.join(process.cwd(), "public", "revision-timetable-creator", "index.html");
    if (fs.existsSync(defaultRevisionPath)) {
      return res.sendFile(defaultRevisionPath);
    }
    res.sendFile(path.join(process.cwd(), "index.html"));
  });

  // Online Timetable Generator (base and language editions)
  anonymityApp.get([
    "/timetable-generator",
    "/timetable-generator/",
    "/timetable-generator/:lang",
    "/timetable-generator/:lang/"
  ], (req, res) => {
    const lang = req.params.lang;
    const subFile = lang ? path.join(lang, "index.html") : "index.html";
    const filePath = process.env.NODE_ENV === "production" 
      ? path.join(process.cwd(), "dist", "timetable-generator", subFile)
      : path.join(process.cwd(), "public", "timetable-generator", subFile);
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    const defaultPath = path.join(process.cwd(), "public", "timetable-generator", "index.html");
    if (fs.existsSync(defaultPath)) {
      return res.sendFile(defaultPath);
    }
    res.sendFile(path.join(process.cwd(), "index.html"));
  });

  // Sitemap Language editions
  anonymityApp.get(["/sitemap/:lang", "/sitemap/:lang/"], (req, res) => {
    const lang = req.params.lang;
    const filePath = path.join(process.cwd(), "public", "sitemap", lang, "index.html");
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    res.sendFile(path.join(process.cwd(), "public", "sitemap.html"));
  });

  // HTML Sitemap (base and language editions)
  anonymityApp.get([
    "/html-sitemap",
    "/html-sitemap/",
    "/html-sitemap/:lang",
    "/html-sitemap/:lang/"
  ], (req, res) => {
    const lang = req.params.lang;
    const subFile = lang ? path.join(lang, "index.html") : "index.html";
    const filePath = process.env.NODE_ENV === "production"
      ? path.join(process.cwd(), "dist", "html-sitemap", subFile)
      : path.join(process.cwd(), "public", "html-sitemap", subFile);
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    const defaultSitemapPath = path.join(process.cwd(), "public", "html-sitemap", "index.html");
    if (fs.existsSync(defaultSitemapPath)) {
      return res.sendFile(defaultSitemapPath);
    }
    res.sendFile(path.join(process.cwd(), "index.html"));
  });

  // Keyboard Shortcuts Page (noindex, disallowed in robots.txt)
  anonymityApp.get([
    "/keyboard-shortcuts",
    "/keyboard-shortcuts/"
  ], (req, res, next) => {
    const filePath = process.env.NODE_ENV === "production"
      ? path.join(process.cwd(), "dist", "keyboard-shortcuts", "index.html")
      : path.join(process.cwd(), "public", "keyboard-shortcuts", "index.html");
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    const publicPath = path.join(process.cwd(), "public", "keyboard-shortcuts", "index.html");
    if (fs.existsSync(publicPath)) {
      return res.sendFile(publicPath);
    }
    next();
  });

  // Explicit sitemap.xml with correct XML mime type
  anonymityApp.get("/sitemap.xml", (req, res) => {
    const sitemapPath = process.env.NODE_ENV === "production"
      ? (fs.existsSync(path.join(process.cwd(), "dist", "sitemap.xml")) ? path.join(process.cwd(), "dist", "sitemap.xml") : path.join(process.cwd(), "public", "sitemap.xml"))
      : path.join(process.cwd(), "public", "sitemap.xml");
    res.type("application/xml; charset=utf-8");
    res.sendFile(sitemapPath);
  });

  // How to Use (base and language editions)
  anonymityApp.get([
    "/how-to-use",
    "/how-to-use/",
    "/how-to-use/:lang",
    "/how-to-use/:lang/"
  ], (req, res, next) => {
    const lang = req.params.lang;
    const subFile = lang ? path.join(lang, "index.html") : "index.html";
    const filePath = process.env.NODE_ENV === "production"
      ? path.join(process.cwd(), "dist", "how-to-use", subFile)
      : path.join(process.cwd(), "public", "how-to-use", subFile);
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    const defaultPath = path.join(process.cwd(), "public", "how-to-use", "index.html");
    if (fs.existsSync(defaultPath)) {
      return res.sendFile(defaultPath);
    }
    next();
  });

  // FAQs (base and language editions)
  anonymityApp.get([
    "/faqs",
    "/faqs/",
    "/faqs/:lang",
    "/faqs/:lang/"
  ], (req, res, next) => {
    const lang = req.params.lang;
    const subFile = lang ? path.join(lang, "index.html") : "index.html";
    const filePath = process.env.NODE_ENV === "production"
      ? path.join(process.cwd(), "dist", "faqs", subFile)
      : path.join(process.cwd(), "public", "faqs", subFile);
    if (fs.existsSync(filePath)) {
      return res.sendFile(filePath);
    }
    const defaultPath = path.join(process.cwd(), "public", "faqs", "index.html");
    if (fs.existsSync(defaultPath)) {
      return res.sendFile(defaultPath);
    }
    next();
  });

  // FAQ redirect alias (/faq -> /faqs/)
  anonymityApp.get(["/faq", "/faq/"], (req, res) => {
    res.redirect(301, "/faqs/");
  });

  // Root language editions (e.g. /en-GB, /es, /fr, /de, /ja, /ko, /it, /pt, /hi, /ms, /en)
  const supportedLangCodes = ['en-GB', 'en', 'es', 'ja', 'fr', 'de', 'pt', 'ko', 'it', 'hi', 'ms'];
  anonymityApp.get(["/:lang", "/:lang/"], (req, res, next) => {
    const lang = req.params.lang;
    if (supportedLangCodes.includes(lang)) {
      const prodPath = path.join(process.cwd(), "dist", lang, "index.html");
      const pubPath = path.join(process.cwd(), "public", lang, "index.html");
      if (process.env.NODE_ENV === "production" && fs.existsSync(prodPath)) {
        return res.sendFile(prodPath);
      }
      if (fs.existsSync(pubPath)) {
        return res.sendFile(pubPath);
      }
      // Never 404 on supported language paths
      const rootFallback = process.env.NODE_ENV === "production"
        ? path.join(process.cwd(), "dist", "index.html")
        : path.join(process.cwd(), "index.html");
      return res.sendFile(rootFallback);
    }
    next();
  });

  // Serve all static files in public folder
  anonymityApp.use(express.static(path.join(process.cwd(), "public")));

  // Dynamic route for any custom timetable creator tool without timetable-creator/ folder in URL
  anonymityApp.get(["/:toolSlug", "/:toolSlug/"], (req, res, next) => {
    const toolSlug = req.params.toolSlug;
    if (toolSlug.startsWith("api") || toolSlug.startsWith("blog") || toolSlug.startsWith("@") || toolSlug.includes(".")) {
      return next();
    }
    const publicToolPath = path.join(process.cwd(), "public", toolSlug, "index.html");
    const publicSubToolPath = path.join(process.cwd(), "public", "timetable-creator", toolSlug, "index.html");
    const distToolPath = path.join(process.cwd(), "dist", "timetable-creator", toolSlug, "index.html");
    const rootToolPath = path.join(process.cwd(), "timetable-creator", toolSlug, "index.html");

    if (fs.existsSync(distToolPath) && process.env.NODE_ENV === "production") {
      return res.sendFile(distToolPath);
    }
    if (fs.existsSync(publicToolPath)) {
      return res.sendFile(publicToolPath);
    }
    if (fs.existsSync(publicSubToolPath)) {
      return res.sendFile(publicSubToolPath);
    }
    if (fs.existsSync(rootToolPath)) {
      return res.sendFile(rootToolPath);
    }
    // Fall back to main SPA index.html so it never 404s
    const rootIndex = process.env.NODE_ENV === "production"
      ? path.join(process.cwd(), "dist", "index.html")
      : path.join(process.cwd(), "index.html");
    return res.sendFile(rootIndex);
  });

  // Handle api.php for saving/loading shared timetables
  anonymityApp.all("/api.php", (req, res) => {
    if (req.method === 'POST') {
      const body = req.body;
      if (body && body.action === 'save') {
        const id = Math.random().toString(36).substring(2, 10);
        const db = readDb();
        db[id] = body.data;
        writeDb(db);
        return res.json({ success: true, id });
      }
    } else if (req.method === 'GET') {
      const action = req.query.action;
      const id = req.query.id as string;
      if (action === 'load' && id) {
        const db = readDb();
        if (db[id]) {
          return res.json({ success: true, data: db[id] });
        } else {
          return res.json({ success: false, error: 'Not found' });
        }
      }
    }
    res.status(400).json({ success: false });
  });

  // Handle feature-request.php
  anonymityApp.post("/feature-request.php", upload.none() as any, (req, res) => {
    // Just mock success
    console.log('Feature request received:', req.body);
    res.json({ success: true });
  });

  // Handle AI Schedule Generation
  anonymityApp.post('/api/schedule/generate', async (req, res) => {
    try {
      const { prompt, config, currentEvents } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const daysCount = config?.daysCount || 7;
      const gridStartTime = config?.startTime || 480;
      const gridEndTime = config?.endTime || 1140;

      const response = await getAi().models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are an expert academic schedule generator. Generate a list of weekly schedule events based on the user request.
User Prompt: "${prompt}"

Context rules:
- Day integers represent: 0 = Monday, 1 = Tuesday, 2 = Wednesday, 3 = Thursday, 4 = Friday, 5 = Saturday, 6 = Sunday. The max day integer allowed is ${daysCount - 1} based on daysCount limit.
- Start and end times are represented as minutes from midnight. E.g. 8:00 AM is 480, 9:00 AM is 540, 10:30 AM is 630.
- All times must fit inside the active grid boundary: ${gridStartTime} to ${gridEndTime} (minutes from midnight).
- Make sure end times are strictly greater than start times.
- Ensure events do not overlap with each other, nor with the existing schedule events unless necessary or requested.
- If currentEvents are provided, you can optionally integrate with them:
Current Schedule Events: ${JSON.stringify(currentEvents || [])}

Pick a color for each event from this standard list:
- #0d9488 (Teal/Mint)
- #10b981 (Emerald Green)
- #8b5cf6 (Violet)
- #f59e0b (Amber Orange)
- #ec4899 (Pink)
- #14b8a6 (Menthol Mint)
- #f87171 (Soft Coral Red)
- #64748b (Slate)`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "Short title of the event" },
                subject: { type: Type.STRING, description: "Name of the subject" },
                teacher: { type: Type.STRING, description: "Teacher or instructor" },
                room: { type: Type.STRING, description: "Room number or name" },
                location: { type: Type.STRING, description: "Location details" },
                category: { type: Type.STRING, description: "e.g. Lecture, Meeting, Lab" },
                notes: { type: Type.STRING, description: "Brief notes" },
                day: { type: Type.INTEGER, description: "Day index (0 to " + (daysCount - 1) + ")" },
                startTime: { type: Type.INTEGER, description: "Start time in minutes from midnight" },
                endTime: { type: Type.INTEGER, description: "End time in minutes from midnight" },
                color: { type: Type.STRING, description: "One hex color string from the allowed list" },
              },
              required: ["title", "subject", "teacher", "room", "location", "category", "notes", "day", "startTime", "endTime", "color"],
            },
          },
        },
      });

      const result = JSON.parse(response.text?.trim() || "[]");
      res.json(result);
    } catch (error: any) {
      console.error("Generation error:", error);
      res.status(500).json({ error: error.message || "Failed to generate schedule events." });
    }
  });

  // Handle AI Event Autocomplete
  anonymityApp.post('/api/schedule/autocomplete', async (req, res) => {
    try {
      const { title, subject, teacher, room, category, notes } = req.body;
      if (!title) {
        return res.status(400).json({ error: "Title is required" });
      }

      const response = await getAi().models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Provide realistic school or work schedule details based on the event title: "${title}".
If any details are already partially filled, preserve them or enhance them:
- subject: ${subject || ''}
- teacher: ${teacher || ''}
- room: ${room || ''}
- category: ${category || ''}
- notes: ${notes || ''}

Assign a professional color from these options:
- #0d9488 (Teal/Mint)
- #10b981 (Emerald Green)
- #8b5cf6 (Violet)
- #f59e0b (Amber Orange)
- #ec4899 (Pink)
- #14b8a6 (Menthol Mint)
- #f87171 (Soft Coral Red)
- #64748b (Slate)`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              subject: { type: Type.STRING, description: "Name of the academic subject or department" },
              teacher: { type: Type.STRING, description: "Teacher, instructor, or leader name" },
              room: { type: Type.STRING, description: "Room number or name, e.g. Lab 401" },
              category: { type: Type.STRING, description: "Type of event, e.g. Lecture, Lab, Seminar, Meeting" },
              notes: { type: Type.STRING, description: "Brief notes/description of what is covered" },
              color: { type: Type.STRING, description: "One hex color string from the allowed list" },
            },
            required: ["subject", "teacher", "room", "category", "notes", "color"],
          },
        },
      });

      const result = JSON.parse(response.text?.trim() || "{}");
      res.json(result);
    } catch (error: any) {
      console.error("Autocomplete error:", error);
      res.status(500).json({ error: error.message || "Failed to autocomplete schedule event." });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: "spa",
    });
    anonymityApp.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    anonymityApp.use(express.static(distPath));
    anonymityApp.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  anonymityApp.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
