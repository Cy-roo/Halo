
const fs = require("fs");
const path = require("path");

const required = [
  "FIREBASE_API_KEY",
  "FIREBASE_AUTH_DOMAIN",
  "FIREBASE_PROJECT_ID",
  "FIREBASE_STORAGE_BUCKET",
  "FIREBASE_MESSAGING_SENDER_ID",
  "FIREBASE_APP_ID"
];

const config = {};

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing environment variable: ${key}`);
  }
}

config.apiKey = process.env.FIREBASE_API_KEY;
config.authDomain = process.env.FIREBASE_AUTH_DOMAIN;
config.projectId = process.env.FIREBASE_PROJECT_ID;
config.storageBucket = process.env.FIREBASE_STORAGE_BUCKET;
config.messagingSenderId = process.env.FIREBASE_MESSAGING_SENDER_ID;
config.appId = process.env.FIREBASE_APP_ID;

const source = path.join(__dirname, "index.html");
const outputDir = path.join(__dirname, "dist");
const output = path.join(outputDir, "index.html");

if (!fs.existsSync(source)) {
  throw new Error("index.html haijapatikana.");
}

fs.mkdirSync(outputDir, { recursive: true });

let html = fs.readFileSync(source, "utf8");

const firebaseScript = `
<script>
window.__FIREBASE_CONFIG__ = ${JSON.stringify(config)};
</script>
`;

html = html.replace("</head>", firebaseScript + "\n</head>");

fs.writeFileSync(output, html, "utf8");

console.log("Gift Direct build completed successfully.");
