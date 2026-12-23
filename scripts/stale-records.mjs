#!/usr/bin/env node
import { fileURLToPath } from 'node:url';
import { load, validate } from './catalog.mjs';

const DAY_MS = 24 * 60 * 60 * 1000;
const date = value => typeof value === 'string'
  && /^\d{4}-\d{2}-\d{2}$/.test(value)
  && Number.isFinite(Date.parse(value))
  && new Date(value).toISOString().slice(0, 10) === value;

export function staleRecords(data, thresholdDays, asOf) {
  if (!Number.isSafeInteger(thresholdDays) || thresholdDays < 0) {
    throw new Error('Threshold days must be a non-negative integer');
  }
  if (!date(asOf)) throw new Error('As-of date must be a valid YYYY-MM-DD date');

  const asOfTime = Date.parse(asOf);
  const cutoffTime = asOfTime - thresholdDays * DAY_MS;
  const cutoff = new Date(cutoffTime);
  if (!Number.isFinite(cutoffTime) || !Number.isFinite(cutoff.getTime())) {
    throw new Error('Threshold is too large');
  }

  return Object.entries(data).flatMap(([group, records]) => records
    .filter(record => Date.parse(record.updated) < cutoffTime)
    .map(record => ({
      group,
      id: record.id,
      title: record.title,
      updated: record.updated,
      ageDays: Math.floor((asOfTime - Date.parse(record.updated)) / DAY_MS)
    })));
}

function options(args) {
  const result = { thresholdDays: 180, asOf: new Date().toISOString().slice(0, 10) };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--days' && args[i + 1] !== undefined) {
      if (!/^\d+$/.test(args[i + 1])) {
        throw new Error('Threshold days must be a non-negative integer');
      }
      result.thresholdDays = Number(args[++i]);
    } else if (args[i] === '--as-of' && args[i + 1] !== undefined) {
      result.asOf = args[++i];
    } else {
      throw new Error('Usage: stale-records.mjs [--days <integer>] [--as-of YYYY-MM-DD]');
    }
  }
  return result;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    const { thresholdDays, asOf } = options(process.argv.slice(2));
    const data = load();
    const errors = validate(data);
    if (errors.length) throw new Error(errors.join('\n'));
    const records = staleRecords(data, thresholdDays, asOf);
    const cutoffDate = new Date(Date.parse(asOf) - thresholdDays * DAY_MS).toISOString().slice(0, 10);
    console.log(JSON.stringify({
      thresholdDays,
      asOf,
      cutoffDate,
      records
    }, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
