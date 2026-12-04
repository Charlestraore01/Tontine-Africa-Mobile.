import fs from "node:fs";

const file = "android/twa-manifest.json";
if (!fs.existsSync(file)) {
  throw new Error("Bubblewrap n'a pas généré android/twa-manifest.json");
}
const twa = JSON.parse(fs.readFileSync(file, "utf8"));
Object.assign(twa, {
  packageId: "bf.tontineafrica.mobile",
  name: "Tontine Africa Mobile",
  launcherName: "Tontine",
  host: "tontine-africa-staging.charlestraore581.workers.dev",
  startUrl: "/app",
  display: "standalone",
  themeColor: "#126b43",
  themeColorDark: "#126b43",
  navigationColor: "#126b43",
  navigationColorDark: "#126b43",
  backgroundColor: "#f7f8f4",
  orientation: "portrait",
  appVersion: "0.1.0",
  appVersionCode: 1,
  enableNotifications: false,
  enableSiteSettingsShortcut: true,
  isChromeOSOnly: false,
  isMetaQuest: false,
  webManifestUrl: "https://tontine-africa-staging.charlestraore581.workers.dev/manifest.webmanifest",
});
fs.writeFileSync(file, JSON.stringify(twa, null, 2) + "\n");
console.log("Configuration TWA préparée :", twa.packageId, twa.name, twa.startUrl);
