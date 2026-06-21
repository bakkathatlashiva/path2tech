require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");
const https = require("https");
const {
  getOrCreateDevUser,
  updateDevUser,
  filterEntities,
  createEntity,
  updateEntity,
  deleteEntity,
} = require("./db");
const valkeyCache = require("./valkey");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: true, credentials: true }));
app.use(bodyParser.json({ limit: "5mb" }));

// SQL-backed helpers are in ./db

// Basic auth endpoints (placeholder)
app.get("/api/auth/me", async (req, res) => {
  try {
    const user = await getOrCreateDevUser();
    res.json({
      id: user._id || user.id,
      email: user.email,
      name: user.name,
      full_name: user.name, // alias so frontend full_name refs work
      branch: user.branch,
      career_goal: user.career_goal,
      current_year: user.current_year,
      onboarded: user.onboarded,
      role: "admin",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/auth/update-me", async (req, res) => {
  const updates = req.body || {};
  try {
    const updatedUser = await updateDevUser(updates);
    res.json({
      id: updatedUser._id || updatedUser.id,
      email: updatedUser.email,
      name: updatedUser.name,
      branch: updatedUser.branch,
      career_goal: updatedUser.career_goal,
      current_year: updatedUser.current_year,
      onboarded: updatedUser.onboarded,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/auth/logout", (req, res) => {
  // Implement session clearing if using real auth
  res.json({ ok: true });
});

// Entities CRUD via a generic collection
app.post("/api/entities/:entityName/filter", async (req, res) => {
  const { entityName } = req.params;
  const filter = req.body || {};
  try {
    const results = await filterEntities(entityName, filter);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/entities/:entityName/create", async (req, res) => {
  const { entityName } = req.params;
  const data = req.body || {};
  try {
    const doc = await createEntity(entityName, data);
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/entities/:entityName/update", async (req, res) => {
  const { entityName } = req.params;
  const { id, set } = req.body || {};
  if (!id) return res.status(400).json({ error: "id required" });
  try {
    const updated = await updateEntity(entityName, id, set);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/entities/:entityName/delete", async (req, res) => {
  const { entityName } = req.params;
  const { id } = req.body || {};
  if (!id) return res.status(400).json({ error: "id required" });
  try {
    await deleteEntity(entityName, id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Integration endpoint — calls Google Gemini API
app.post("/api/integrations/core/invokellm", async (req, res) => {
  const payload = req.body || {};
  const prompt = payload.prompt || payload.input || "";

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res
      .status(500)
      .json({ error: "GEMINI_API_KEY not set in server .env" });
  }

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  // Check Valkey Cache
  const cacheKey = `llm:${model}:${prompt}`;
  try {
    const cachedResponse = await valkeyCache.get(cacheKey);
    if (cachedResponse) {
      console.log(`[Valkey Cache HIT] Served prompt from cache: "${prompt.substring(0, 50)}..."`);
      return res.json(cachedResponse);
    }
  } catch (err) {
    console.warn("Valkey cache read error:", err.message);
  }

  const body = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
  });

  const options = {
    hostname: "generativelanguage.googleapis.com",
    path: `/v1beta/models/${model}:generateContent?key=${apiKey}`,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(body),
    },
  };

  const request = https.request(options, (geminiRes) => {
    let data = "";
    geminiRes.on("data", (chunk) => (data += chunk));
    geminiRes.on("end", () => {
      try {
        const parsed = JSON.parse(data);
        if (parsed.error) {
          return res
            .status(500)
            .json({ error: parsed.error.message || "Gemini API error" });
        }
        let text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        // Strip internal <think>...</think> blocks that Gemini 2.5 reasoning models emit
        text = text.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();

        // Write to Valkey Cache (expire in 1 hour)
        valkeyCache.set(cacheKey, text, 3600).catch(err => {
          console.warn("Valkey cache write error:", err.message);
        });

        // Return plain string so frontend ReactMarkdown renders correctly
        return res.json(text);
      } catch (e) {
        return res
          .status(500)
          .json({ error: "Failed to parse Gemini response" });
      }
    });
  });

  request.on("error", (err) => {
    res.status(500).json({ error: err.message });
  });

  request.write(body);
  request.end();
});

// Basic health
app.get("/api/health", (req, res) => res.json({ ok: true }));

// Start server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
