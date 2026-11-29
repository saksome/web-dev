const express = require("express");
const app = express();
const PORT = process.env.PORT || 8080;

let visitCount = 0;

app.get("/", (req, res) => {
  visitCount++;
  const serverTime = new Date().toISOString();
  res.send(`
    <!DOCTYPE html>
    <html>
    <head><title>Experiment 10 - Dynamic Site</title></head>
    <body style="font-family: sans-serif; text-align: center; margin-top: 50px;">
      <h1>Experiment 10: Dynamic Deployment</h1>
      <p>Server-rendered response working!</p>
      <p><strong>Page Visits (In-Memory State):</strong> ${visitCount}</p>
      <p><strong>Server UTC Time:</strong> ${serverTime}</p>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
