import test from 'node:test';
import assert from 'node:assert/strict';
import {load} from '../scripts/catalog.mjs';
import {recipeZip} from '../scripts/zip.mjs';
import {recommend} from '../assets/logic.mjs';
const astro=load().recipes.find(r=>r.id==='astro-cloudflare');
test('paused recipes cannot be downloaded',()=>assert.throws(()=>recipeZip(astro),/Download temporarily unavailable/));
test('paused recipes are excluded from wizard',()=>assert.equal(recommend([astro],{}).matches.length,0));

const streamlit=load().recipes.find(r=>r.id==='streamlit-community-cloud');
test('paused Streamlit cannot be downloaded',()=>assert.throws(()=>recipeZip(streamlit),/Download temporarily unavailable/));
test('paused Streamlit excluded from wizard',()=>assert.equal(recommend([streamlit],{}).matches.length,0));
