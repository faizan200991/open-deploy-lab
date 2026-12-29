import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {groups,load,root} from '../scripts/catalog.mjs';

test('build writes deterministic SHA-256 checksums for public JSON and archives',()=>{
  const out=path.join(root,'dist');
  const env={...process.env,SITE_URL:''};
  const build=()=>execFileSync(process.execPath,[path.join(root,'scripts','build.mjs')],{cwd:root,env});
  build();
  const manifest=fs.readFileSync(path.join(out,'SHA256SUMS.txt'),'utf8');
  const entries=manifest.trimEnd().split('\n').map(line=>{
    const match=/^([a-f0-9]{64})  (.+)$/.exec(line);
    assert.ok(match,`invalid checksum line: ${line}`);
    return {hash:match[1],file:match[2]};
  });
  const expected=['api/v1/index.json',...groups.map(group=>`api/v1/${group}.json`),...load().recipes.filter(recipe=>!recipe.downloadDisabled).map(recipe=>`downloads/${recipe.id}.zip`)].sort();
  assert.deepEqual(entries.map(entry=>entry.file),expected);
  const firstArtifacts=new Map(entries.map(({file})=>[file,fs.readFileSync(path.join(out,file))]));
  for(const {hash,file} of entries){
    assert.equal(createHash('sha256').update(firstArtifacts.get(file)).digest('hex'),hash);
  }

  build();
  assert.equal(fs.readFileSync(path.join(out,'SHA256SUMS.txt'),'utf8'),manifest);
  for(const [file,bytes] of firstArtifacts)assert.deepEqual(fs.readFileSync(path.join(out,file)),bytes);
});
