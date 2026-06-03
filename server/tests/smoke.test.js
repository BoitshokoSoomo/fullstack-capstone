const fs = require("fs");
const path = require("path");

const requiredFiles = [
  "server/config/db.js",
  "server/routes/giftRoutes.js",
  "server/routes/searchRoutes.js",
  "server/routes/authRoutes.js",
  "server/app.js",
  "server/index.js",
  "client/src/pages/RegisterPage.js",
  "client/src/pages/LoginPage.js"
];

for (const file of requiredFiles) {
  const fullPath = path.join(__dirname, "..", "..", file);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required file: ${file}`);
  }
}

console.log("Smoke test passed: required GiftLink files are present.");
