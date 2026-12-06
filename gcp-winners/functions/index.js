const crypto = require("crypto");
const express = require("express");
const admin = require("firebase-admin");
const { onRequest } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");

admin.initializeApp();
const db = admin.firestore();

const adminApiKey = defineSecret("ADMIN_API_KEY");
const linkSigningSecret = defineSecret("LINK_SIGNING_SECRET");
const app = express();
app.use(express.json({ limit: "16kb" }));

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "").split(",").map((item) => item.trim()).filter(Boolean);
const gameUrl = process.env.GAME_URL;

function cors(req, res) {
  const origin = req.get("origin");
  if (origin && allowedOrigins.includes(origin)) res.set("Access-Control-Allow-Origin", origin);
  res.set("Vary", "Origin");
  res.set("Access-Control-Allow-Headers", "Content-Type, X-Admin-Key");
  res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  return req.method === "OPTIONS";
}

function sign(value, secret) {
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

function safeText(value, maxLength) {
  return typeof value === "string" ? value.trim().replace(/[<>]/g, "").slice(0, maxLength) : "";
}

function verifiedSession(body, secret) {
  const eventId = safeText(body.eventId, 80);
  const playerId = safeText(body.playerId, 80);
  const token = safeText(body.token, 128);
  const expiresAt = Number(body.expiresAt);
  if (!eventId || !playerId || !token || !Number.isFinite(expiresAt) || Date.now() > expiresAt) return null;
  const expected = sign(`${eventId}.${playerId}.${expiresAt}`, secret);
  const valid = crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  return valid ? { eventId, playerId, expiresAt } : null;
}

app.get("/health", (_req, res) => res.json({ ok: true }));

app.post("/v1/game-links", (req, res) => {
  if (req.get("x-admin-key") !== adminApiKey.value()) return res.status(401).json({ error: "Unauthorized" });
  if (!gameUrl) return res.status(500).json({ error: "GAME_URL is not configured" });

  const eventId = safeText(req.body.eventId, 80);
  const playerId = safeText(req.body.playerId, 80) || crypto.randomUUID();
  const hours = Math.min(Math.max(Number(req.body.validForHours) || 24, 1), 24 * 30);
  if (!eventId) return res.status(400).json({ error: "eventId is required" });

  const expiresAt = Date.now() + hours * 60 * 60 * 1000;
  const token = sign(`${eventId}.${playerId}.${expiresAt}`, linkSigningSecret.value());
  const apiUrl = `${req.protocol}://${req.get("host")}`;
  const link = new URL(gameUrl);
  link.searchParams.set("event", eventId);
  link.searchParams.set("player", playerId);
  link.searchParams.set("expires", String(expiresAt));
  link.searchParams.set("token", token);
  link.searchParams.set("api", apiUrl);
  return res.status(201).json({ eventId, playerId, expiresAt, link: link.toString() });
});

app.post("/v1/results", async (req, res) => {
  const session = verifiedSession(req.body, linkSigningSecret.value());
  if (!session) return res.status(401).json({ error: "Invalid or expired game link" });

  const nickname = safeText(req.body.nickname, 24);
  const mission = safeText(req.body.mission, 48);
  const ageGroup = safeText(req.body.ageGroup, 24);
  const score = Number(req.body.score);
  const total = Number(req.body.total);
  if (!nickname || !mission || !ageGroup || !Number.isInteger(score) || !Number.isInteger(total) || score < 0 || total < 1 || score > total) {
    return res.status(400).json({ error: "Invalid result" });
  }

  const resultId = crypto.createHash("sha256").update(`${session.playerId}:${ageGroup}:${mission}`).digest("hex").slice(0, 32);
  const resultRef = db.collection("events").doc(session.eventId).collection("results").doc(resultId);
  const now = admin.firestore.FieldValue.serverTimestamp();
  await db.runTransaction(async (tx) => {
    const previous = await tx.get(resultRef);
    const oldScore = previous.exists ? previous.data().score : -1;
    tx.set(resultRef, {
      eventId: session.eventId,
      playerId: session.playerId,
      nickname,
      mission,
      ageGroup,
      score: Math.max(oldScore, score),
      total,
      percentage: Math.round((Math.max(oldScore, score) / total) * 100),
      attempts: (previous.exists ? previous.data().attempts || 0 : 0) + 1,
      firstPlayedAt: previous.exists ? previous.data().firstPlayedAt : now,
      lastPlayedAt: now
    }, { merge: true });
  });
  return res.status(201).json({ saved: true });
});

app.get("/v1/leaderboard", async (req, res) => {
  const eventId = safeText(req.query.eventId, 80);
  if (!eventId) return res.status(400).json({ error: "eventId is required" });
  const snapshot = await db.collection("events").doc(eventId).collection("results").orderBy("score", "desc").limit(100).get();
  return res.json({ results: snapshot.docs.map((doc, index) => ({ rank: index + 1, ...doc.data() })) });
});

exports.winnersApi = onRequest({ region: "asia-southeast1", secrets: [adminApiKey, linkSigningSecret] }, (req, res) => {
  if (cors(req, res)) return res.status(204).send("");
  return app(req, res);
});
