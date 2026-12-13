#!/usr/bin/env node
/**
 * env-check — this app's own env gate.
 *
 * Self-contained on purpose: a gate that ships with the app cannot depend on
 * anything outside it.
 *
 * The requirement is declared by `.env.example`, which sits beside this app and
 * ships with it: every uncommented `KEY=` line there is a key this app needs.
 * Commented-out keys are optional and are not checked — that is how you mark one.
 *
 * Behaviour:
 *   - every required key present (in .env or the real environment) → silent, exit 0
 *   - any missing or empty → names them, exit 1 (the boot aborts)
 *
 * Wired as the `env-check` script; run it directly or let the boot call it.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP = dirname(dirname(fileURLToPath(import.meta.url))); // scripts/ → app root
const EXAMPLE = join(APP, '.env.example');
const DOTENV = join(APP, '.env');

if (!existsSync(EXAMPLE)) {
  console.error('env-check: .env.example is missing — it IS the list of keys this app needs. Restore it from the bundle.');
  process.exit(1);
}

/** `KEY=value` lines → a map. Comments and blanks are skipped; quotes are stripped. */
function parse(text) {
  const out = {};
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (value.length > 1 && ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'")))) {
      value = value.slice(1, -1);
    }
    if (key) out[key] = value;
  }
  return out;
}

const required = Object.keys(parse(readFileSync(EXAMPLE, 'utf8')));
const fromFile = existsSync(DOTENV) ? parse(readFileSync(DOTENV, 'utf8')) : {};
const isSet = (key) => Boolean(process.env[key] || fromFile[key]);

const missing = required.filter((key) => !isSet(key));
if (missing.length === 0) process.exit(0);

console.error(`env-check: ${missing.length} required env var${missing.length === 1 ? ' is' : 's are'} missing — this app will not boot without ${missing.length === 1 ? 'it' : 'them'}:`);
for (const key of missing) console.error(`  ${key}`);
console.error(`\nSet ${missing.length === 1 ? 'it' : 'them'} in .env — copy .env.example and fill it in:\n  cp .env.example .env`);
process.exit(1);
