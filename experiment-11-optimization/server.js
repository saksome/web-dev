const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

// 1. Long-term browser caching for minified CSS/JS assets (1 year)
app.use(
  "/dist",
  express.static(path.join(__dirname, "dist"), {
    maxAge: "1y",
    immutable: true,
    etag: true
  })
);

// 2. Serve HTML with revalidation so layout updates appear immediately
app.get("/", (req, res) => {
  res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
  res.sendFile(path.join(__dirname, "src", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Optimized server running at http://localhost:${PORT}`);
});
