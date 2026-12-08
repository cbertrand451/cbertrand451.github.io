import { cp, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=path.join(root,'dist');
await mkdir(output,{recursive:true});
// Explicit public allowlist: no working notes, references or repository metadata.
for(const entry of ['index.html','assets','education','experience','projects','skills','extracurriculars']){
  await cp(path.join(root,entry),path.join(output,entry),{recursive:true});
}
console.log('Public static site exported to dist/; nothing deployed.');
