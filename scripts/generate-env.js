const fs = require('fs');
const path = require('path');

function readApiBaseUrl(envFilePath) {
  if (!fs.existsSync(envFilePath)) {
    return null;
  }

  const contents = fs.readFileSync(envFilePath, 'utf8');
  const lines = contents.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const equalIndex = trimmed.indexOf('=');
    if (equalIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, equalIndex).trim();
    let value = trimmed.slice(equalIndex + 1).trim();

    if (key !== 'API_BASE_URL') {
      continue;
    }

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    return value;
  }

  return null;
}

const envName = process.argv[2] || process.env.NODE_ENV || 'development';
const envFilePath = path.resolve(__dirname, '..', `.env.${envName}`);
const apiBaseUrl = process.env.API_BASE_URL || readApiBaseUrl(envFilePath);

if (!apiBaseUrl) {
  throw new Error(
    `API_BASE_URL not found in ${envFilePath} and not provided via environment.`,
  );
}

const safeValue = apiBaseUrl.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
const output = `window.__ENV__ = window.__ENV__ || {};
window.__ENV__.API_BASE_URL = window.__ENV__.API_BASE_URL || '${safeValue}';
`;

const outputPath = path.resolve(__dirname, '..', 'static', 'env.js');
fs.writeFileSync(outputPath, output, 'utf8');
