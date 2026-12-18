import { cp, mkdir, readFile, stat, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=path.join(root,'dist');
// Follow only public HTML/CSS references, so archived image generations and private
// design references are preserved in the checkout but never copied into the site.
const files = new Set();
async function collect(relative) {
  const absolute=path.resolve(root,relative);
  if(absolute!==root && !absolute.startsWith(root+path.sep)) throw new Error(`Outside project: ${relative}`);
  const info=await stat(absolute);
  if(info.isDirectory()) return collect(path.join(relative,'index.html'));
  const normalized=path.relative(root,absolute);
  if(files.has(normalized)) return;
  if(!/\.(html|css|js|png|jpg|jpeg|webp|svg|ttf|woff2?|txt|csv)$/i.test(normalized)) throw new Error(`Non-public type: ${relative}`);
  files.add(normalized);
  if(!/\.(html|css)$/i.test(normalized)) return;
  const source=await readFile(absolute,'utf8');
  const refs=[...source.matchAll(/(?:src|href|srcset)=["']([^"']+)["']|url\(["']?([^\s)"']+)/g)];
  for(const match of refs) {
    for(const item of (match[1]||match[2]).split(',')) {
      const ref=item.trim().split(/\s+/)[0].split('#')[0].split('?')[0];
      if(!ref || /^(?:[a-z]+:|\/\/)/i.test(ref)) continue;
      const resolved=ref.startsWith('/') ? ref.slice(1) : path.join(path.dirname(normalized),decodeURIComponent(ref));
      await collect(resolved);
    }
  }
}
for(const entry of ['index.html','education/index.html','experience/index.html','projects/index.html','skills/index.html','extracurriculars/index.html','assets/fonts/OFL.txt']) await collect(entry);
// This is only the reproducible ignored build folder, checked before cleanup.
if(output!==path.join(root,'dist') || path.dirname(output)!==root) throw new Error('Unsafe build target');
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
let bytes=0;
for(const file of files){
  const destination=path.join(output,file);
  await mkdir(path.dirname(destination),{recursive:true});
  await cp(path.join(root,file),destination);
  bytes+=(await stat(destination)).size;
}
console.log(`Public static site exported: ${files.size} files, ${(bytes/1024/1024).toFixed(1)} MB. Archived art and notes excluded; nothing deployed.`);
