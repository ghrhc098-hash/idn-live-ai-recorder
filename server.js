
require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.JKT48_API_KEY;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/live", async (req, res) => {
  if (!API_KEY) {
    return res.status(503).json({
      error: "API Key belum dipasang"
    });
  }

  try {
    const apiUrl =
      "https://v2.jkt48connect.com/api/jkt48/live/idn?apikey=" +
      encodeURIComponent(API_KEY);

    const response = await fetch(apiUrl);

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Gagal mengambil data JKT48Connect"
      });
    }

    const result = await response.json();

    const streams = Array.isArray(result)
      ? result
      : Array.isArray(result.data)
        ? result.data
        : [];

    res.json(streams);

  } catch (error) {
    console.error("API Error:", error.message);

    res.status(500).json({
      error: "Terjadi kesalahan pada server"
    });
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`IDN LIVE AI RECORDER berjalan di port ${PORT}`);
});
