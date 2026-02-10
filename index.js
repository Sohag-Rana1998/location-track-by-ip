const express = require("express");
const cors = require("cors");

const app = express();

// Use modern CORS middleware
app.use(cors());
app.use(express.json());

// Handle OPTIONS requests globally
app.options("*", (req, res) => {
  res.sendStatus(200);
});

// Endpoint to get location using Client's IP
app.get("/api/get-location", async (req, res) => {
  try {
    // Get Client IP behind Vercel proxy
    const clientIP =
      req.headers["x-forwarded-for"]?.split(",")[0] || req.socket.remoteAddress;

    console.log("Client IP:", clientIP);

    // Use built-in fetch (Node 18+)
    const response = await fetch(
      `https://ipinfo.io/${clientIP}?token=6c5999d5867a1a`,
    );

    if (!response.ok) {
      throw new Error(`IPinfo API responded with status ${response.status}`);
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error("IPinfo Error:", error.message);
    res
      .status(500)
      .json({ error: "Failed to get location", details: error.message });
  }
});

// Home route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// Export app for Vercel serverless
module.exports = app;
