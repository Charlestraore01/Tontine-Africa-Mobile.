import https from "node:https";

const base = "https://tontine-africa-staging.charlestraore581.workers.dev";
const checks = [
  ["PWA manifest", "/manifest.webmanifest"],
  ["PWA entry point", "/app"]
];

function get(path) {
  return new Promise((resolve, reject) => {
    https.get(base + path, (res) => {
      res.resume();
      resolve({ status: res.statusCode, type: res.headers["content-type"] || "" });
    }).on("error", reject);
  });
}

let failed = false;
for (const [label, path] of checks) {
  try {
    const result = await get(path);
    const ok = result.status >= 200 && result.status < 300;
    console.log(`${ok ? "PASS" : "FAIL"} ${label}: HTTP ${result.status} (${result.type})`);
    if (!ok) failed = true;
  } catch (error) {
    console.error(`FAIL ${label}: ${error.message}`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log("Vérification HTTP terminée. Ceci ne remplace pas un test sur téléphone.");
