import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from './catalog.mjs';

const date = value => typeof value === 'string'
  && /^\d{4}-\d{2}-\d{2}$/.test(value)
  && Number.isFinite(Date.parse(value))
  && new Date(value).toISOString().slice(0, 10) === value;
const nonempty = value => typeof value === 'string' && value.trim().length > 0;

export function verificationReport(input, recipes = load().recipes) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Report must be a JSON object');
  }

  const recipe = recipes.find(record => record.id === input.recipe);
  if (!recipe) throw new Error('Unknown recipe');
  if (input.status !== 'local-verified') {
    throw new Error('Status must be local-verified');
  }
  if (!Array.isArray(input.evidence) || input.evidence.length === 0) {
    throw new Error('Evidence must be a non-empty array');
  }

  for (const [index, evidence] of input.evidence.entries()) {
    if (!evidence || typeof evidence !== 'object' || Array.isArray(evidence)) {
      throw new Error(`Evidence ${index + 1} must be an object`);
    }
    if (evidence.type !== input.status) {
      throw new Error(`Evidence ${index + 1} type must match status`);
    }
    if (!date(evidence.date)) {
      throw new Error(`Evidence ${index + 1} date must be a valid YYYY-MM-DD date`);
    }
    if (!nonempty(evidence.runtime) || !nonempty(evidence.command)) {
      throw new Error(`Evidence ${index + 1} must include runtime and command`);
    }
    if (evidence.result !== 'passed') {
      throw new Error(`Evidence ${index + 1} result must be passed`);
    }
  }

  return {
    recipe: { id: recipe.id, title: recipe.title },
    verification: { status: input.status, evidence: input.evidence },
    valid: true
  };
}

function main(args) {
  if (args.length !== 1) {
    throw new Error('Usage: npm run verify -- <report.json>');
  }
  const input = JSON.parse(fs.readFileSync(path.resolve(args[0]), 'utf8'));
  console.log(JSON.stringify(verificationReport(input), null, 2));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
