/**
 * Blitz Current Date/Time (region -> console)
 *
 * Usage:
 *   PowerShell:
 *     $env:BLITZ_API_KEY="YOUR_KEY"
 *     node blitz-current-date.js --region "America/New_York"
 *
 *   Or:
 *     node blitz-current-date.js --apiKey "YOUR_KEY" --region "Asia/Karachi"
 *
 * Node v18+
 */

const API_URL = "https://api.blitz-api.ai/v2/utilities/current-date";

/* ========= Pretty Console ========= */
const C = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  gray: "\x1b[90m",
};

const hr = () =>
  console.log(C.gray + "────────────────────────────────────────────────────────────" + C.reset);

function badge(text, color = C.green) {
  return `${color}${C.bold}[ ${text} ]${C.reset}`;
}

function getArg(flag, fallback = null) {
  const idx = process.argv.indexOf(flag);
  if (idx === -1) return fallback;
  return process.argv[idx + 1] ?? fallback;
}

function maskKey(key) {
  if (!key) return "";
  const k = String(key);
  if (k.length <= 10) return "***";
  return k.slice(0, 8) + "…" + k.slice(-6);
}

async function callCurrentDate({ apiKey, region }) {
  const t0 = Date.now();

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ region }),
  });

  const ms = Date.now() - t0;

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = { _raw: text };
  }

  return { ok: res.ok, status: res.status, ms, data };
}

async function main() {
  console.clear?.();
  console.log(C.cyan + C.bold + "Blitz Current Date & Time" + C.reset);
  console.log(C.gray + "utilities/current-date" + C.reset);
  hr();

  const apiKey = process.env.BLITZ_API_KEY || getArg("--apiKey");
  const region = getArg("--region", "America/New_York");

  if (!apiKey) {
    console.log(badge("MISSING API KEY", C.red) + " " + C.yellow + "Set BLITZ_API_KEY or pass --apiKey" + C.reset);
    console.log(C.gray + "PowerShell:" + C.reset + " " + C.cyan + '$env:BLITZ_API_KEY="YOUR_KEY"' + C.reset);
    console.log(C.gray + "Run:" + C.reset + " " + C.cyan + 'node blitz-current-date.js --region "America/New_York"' + C.reset);
    process.exit(1);
  }

  console.log(C.gray + "API Key:" + C.reset, C.cyan + maskKey(apiKey) + C.reset);
  console.log(C.gray + "Region:" + C.reset, C.bold + region + C.reset);
  hr();

  const r = await callCurrentDate({ apiKey, region });

  if (!r.ok) {
    const msg =
      r.data?.message ||
      r.data?.error ||
      (r.data?._raw ? String(r.data._raw).slice(0, 400) : "Request failed");
    console.log(badge(`FAIL (${r.status})`, C.red));
    console.log(C.yellow + String(msg) + C.reset);
    hr();
    process.exit(1);
  }

  const d = r.data || {};
  console.log(badge("OK", C.green) + C.gray + ` fetched in ${r.ms}ms` + C.reset);
  hr();

  console.log(C.bold + "Datetime:" + C.reset, d.datetime ?? "-");
  console.log(C.bold + "Timestamp:" + C.reset, d.timestamp ?? "-");
  console.log(C.bold + "Timezone:" + C.reset, d.timezone ?? "-");
  console.log(C.bold + "Timezone name:" + C.reset, d.timezone_name ?? "-");

  hr();
  console.log(C.gray + "Tip: Try --region \"Asia/Karachi\" or \"Europe/London\"." + C.reset);
}

main().catch((e) => {
  console.error(C.red + "Fatal:" + C.reset, e);
  process.exit(1);
});
