import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const envFiles = [".env.local", ".env"].map((file) => path.join(projectRoot, file));
const values = { ...process.env };

for (const file of envFiles) {
  if (!existsSync(file)) {
    continue;
  }

  const lines = readFileSync(file, "utf8").split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const separator = trimmed.indexOf("=");

    if (separator === -1) {
      continue;
    }

    const key = trimmed.slice(0, separator).trim();
    const rawValue = trimmed.slice(separator + 1).trim();
    const value = rawValue.replace(/^["']|["']$/g, "");

    values[key] ??= value;
  }
}

const required = ["MONGODB_URI", "MONGODB_DB", "AUTH_SECRET", "NEXTAUTH_SECRET", "AUTH_URL", "NEXTAUTH_URL"];
const errors = [];

for (const key of required) {
  if (!values[key]) {
    errors.push(`${key} is required.`);
  }
}

if (values.MONGODB_URI && !/^mongodb(\+srv)?:\/\//.test(values.MONGODB_URI)) {
  errors.push("MONGODB_URI must start with mongodb:// or mongodb+srv://.");
}

for (const key of ["AUTH_URL", "NEXTAUTH_URL"]) {
  if (values[key] && !/^https?:\/\//.test(values[key])) {
    errors.push(`${key} must start with http:// or https://.`);
  }
}

for (const key of ["AUTH_SECRET", "NEXTAUTH_SECRET"]) {
  const value = values[key] ?? "";

  if (value.length < 32 || /replace|secret|changeme/i.test(value)) {
    errors.push(`${key} must be a strong random value with at least 32 characters.`);
  }
}

const aiProvider = values.AI_PROVIDER ?? "local";
const allowedProviders = new Set(["local", "ollama", "xai"]);

if (!allowedProviders.has(aiProvider)) {
  errors.push("AI_PROVIDER must be one of: local, ollama, xai.");
}

if (aiProvider === "xai" && !values.XAI_API_KEY) {
  errors.push("XAI_API_KEY is required when AI_PROVIDER=xai.");
}

if (errors.length > 0) {
  console.error("Deployment environment validation failed:");

  for (const error of errors) {
    console.error(`- ${error}`);
  }

  process.exit(1);
}

console.log("Deployment environment validation passed.");
