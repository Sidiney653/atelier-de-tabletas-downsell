import fs from 'node:fs';
fs.rmSync('dist',{recursive:true,force:true});
fs.mkdirSync('dist/assets',{recursive:true});
for(const f of ['index.html','styles.css','hotmart.js']) fs.copyFileSync(f,'dist/'+f);
const b64=fs.readFileSync('assets-b64/tabletas.webp.b64','utf8').replace(/\s/g,'');
fs.writeFileSync('dist/assets/tabletas.webp',Buffer.from(b64,'base64'));
console.log('built dist');
