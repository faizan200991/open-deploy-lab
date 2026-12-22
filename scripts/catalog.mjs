import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
export const root=fileURLToPath(new URL('..',import.meta.url));
export const groups=['recipes','troubleshooting','platforms','compatibility'];
export const slug=s=>typeof s==='string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
export function safeFile(base,name){
 if(typeof name!=='string'||!name||name.split('/').some(s=>!s||s==='.'||s==='..'||!/^[A-Za-z0-9._-]+$/.test(s))||/\\/.test(name))throw Error('Unsafe file path');
 if(fs.lstatSync(base).isSymbolicLink())throw Error('Recipe directory is a symlink');
 const p=path.resolve(base,name); const b=fs.realpathSync(base); const real=fs.realpathSync(p);
 if(!real.startsWith(b+path.sep)||!fs.statSync(real).isFile()||fs.lstatSync(p).isSymbolicLink())throw Error('File escapes recipe or is not regular');
 return real;
}
export const load=()=>Object.fromEntries(groups.map(g=>[g,fs.readdirSync(path.join(root,'content',g)).filter(f=>f.endsWith('.json')).sort().map(f=>JSON.parse(fs.readFileSync(path.join(root,'content',g,f),'utf8')))]));
const date=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
const url=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&!!u.hostname}catch{return false}};
const nonempty=s=>typeof s==='string'&&s.trim().length>0;
export function validate(data){const errors=[],ids=new Set();const t=new Set((data.troubleshooting||[]).map(r=>r.id));const p=new Set((data.platforms||[]).map(r=>r.title));
 for(const g of groups){if(!Array.isArray(data[g])){errors.push('Missing group '+g);continue}for(const r of data[g]){const bad=m=>errors.push(`${g}/${r.id}: ${m}`);
 if(!slug(r.id))bad('invalid slug'); if(ids.has(r.id))bad('duplicate id'); ids.add(r.id);if(!nonempty(r.title))bad('title required');if(!date(r.updated))bad('invalid updated date');if(!Array.isArray(r.officialDocumentation)||!r.officialDocumentation.length||!r.officialDocumentation.every(url))bad('valid HTTPS references required');
 const fields={recipes:['framework','language','platform','description','install','run','deploy','checks'],troubleshooting:['message','cause','fix','reproduction','expected'],platforms:['description','pricing'],compatibility:['component','related','description']}[g];for(const k of fields)if(!nonempty(r[k]))bad(k+' required');
 if(g==='recipes'){if(!p.has(r.platform))bad('unknown platform');if(!['static','server','container','data-app'].includes(r.kind))bad('invalid kind');if(!['beginner','intermediate','advanced'].includes(r.difficulty))bad('invalid difficulty');if(!Array.isArray(r.files)||!r.files.length||new Set(r.files).size!==r.files.length)bad('files required and unique');else if(slug(r.id))for(const f of r.files){try{if(f.toLowerCase()==='license')throw Error('Reserved archive path');safeFile(path.join(root,'recipes',r.id),f)}catch{bad('missing or unsafe file '+f)}}if(!Array.isArray(r.relatedTroubleshooting)||r.relatedTroubleshooting.some(x=>!t.has(x)))bad('unknown troubleshooting reference');
 const v=r.verification; if(!['unverified','documentation-checked','local-verified','ci-verified','live-verified'].includes(v?.status)||!Array.isArray(v?.evidence))bad('invalid verification');else if(v.status!=='unverified'){const match=v.evidence.some(e=>e.type===v.status&&date(e.date)&&nonempty(e.command)&&nonempty(e.runtime)&&e.result==='passed'&&(!['ci-verified','live-verified'].includes(v.status)||url(e.reference)));if(!match)bad('requires passing evidence matching status');}}
 if(g==='compatibility'&&!['compatible','conditional','incompatible','unknown'].includes(r.status))bad('invalid compatibility status');
 if(g==='platforms'&&(!Array.isArray(r.types)||!r.types.length||r.types.some(x=>!['static','server','container','data-app'].includes(x))))bad('invalid platform types');
 }}return errors;}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const e=validate(load());console.log(e.join('\n')||'Content is valid');process.exitCode=e.length?1:0;}
