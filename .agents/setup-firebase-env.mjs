import { execFileSync } from "node:child_process";
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

if (existsSync(".env")) {
  process.exit(0);
}

const raw = (process.env.FIREBASE_SA_KEY_JSON ?? "").trim();
if (!raw) {
  process.exit(0);
}

let serviceAccount;
try {
  serviceAccount = JSON.parse(raw);
} catch {
  try {
    serviceAccount = JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
  } catch {
    console.error("FIREBASE_SA_KEY_JSON is not valid JSON or base64-encoded JSON.");
    process.exit(1);
  }
}

let projectId = serviceAccount.project_id;
if (!projectId && existsSync(".firebaserc")) {
  const rc = JSON.parse(readFileSync(".firebaserc", "utf8"));
  projectId = rc?.projects?.default;
}

if (!projectId) {
  console.error("Unable to determine Firebase project ID from service account or .firebaserc.");
  process.exit(1);
}

const tempDir = mkdtempSync(path.join(tmpdir(), "firebase-sa-"));
const saPath = path.join(tempDir, "service-account.json");

try {
  writeFileSync(saPath, JSON.stringify(serviceAccount), { mode: 0o600 });
  chmodSync(saPath, 0o600);

  const env = { ...process.env, GOOGLE_APPLICATION_CREDENTIALS: saPath };
  const listOutput = execFileSync(
    "firebase",
    ["apps:list", "WEB", "--project", projectId, "--json"],
    { env, encoding: "utf8" },
  );
  const apps = JSON.parse(listOutput)?.result ?? [];
  const webApp = apps.find((app) => app.state === "ACTIVE") ?? apps[0];

  if (!webApp?.appId) {
    console.error(`No Firebase WEB app found for project ${projectId}.`);
    process.exit(1);
  }

  const sdkOutput = execFileSync(
    "firebase",
    ["apps:sdkconfig", "WEB", webApp.appId, "--project", projectId, "--json"],
    { env, encoding: "utf8" },
  );
  const cfg = JSON.parse(sdkOutput)?.result?.sdkConfig ?? {};

  const envContent = [
    `VITE_FIREBASE_API_KEY=${cfg.apiKey ?? ""}`,
    `VITE_FIREBASE_AUTH_DOMAIN=${cfg.authDomain ?? ""}`,
    `VITE_FIREBASE_PROJECT_ID=${cfg.projectId ?? ""}`,
    `VITE_FIREBASE_STORAGE_BUCKET=${cfg.storageBucket ?? ""}`,
    `VITE_FIREBASE_MESSAGING_SENDER_ID=${cfg.messagingSenderId ?? ""}`,
    `VITE_FIREBASE_APP_ID=${cfg.appId ?? ""}`,
    "VITE_USE_FIREBASE_EMULATORS=false",
    "",
  ].join("\n");

  writeFileSync(".env", envContent, { mode: 0o600 });
  chmodSync(".env", 0o600);
  console.log(`Generated .env for Firebase project ${projectId} (${webApp.displayName || webApp.appId}).`);
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
