import { existsSync, readFileSync, rmSync, mkdirSync, cpSync, copyFileSync } from 'node:fs';
const files=['index.html','converso/index.html','gonzalez/index.html','style.css','app.js'];
const assets=['converso-viaje','converso-equipo','converso-familia','converso-monumental','converso-madrid','converso-curry','converso-purdy','gonzalez-retrato','gonzalez-flag','gonzalez-viaje','gonzalez-monumental','gonzalez-jokic','gonzalez-nix'];
for(const name of [...files,...assets.map(n=>'assets/'+n+'.webp')]) if(!existsSync(name)) throw Error('Missing: '+name);
for(const name of files.filter(x=>x.endsWith('.html'))) {
 const content=readFileSync(name,'utf-8');
 if(!content.includes('<html') || !content.includes('</html>')) throw Error('Invalid HTML: '+name);
}
rmSync('dist',{recursive:true,force:true});mkdirSync('dist',{recursive:true});
for(const file of ['index.html','style.css','app.js']) copyFileSync(file,'dist/'+file);
for(const folder of ['assets','converso','gonzalez']) cpSync(folder,'dist/'+folder,{recursive:true});
console.log('Build OK: dist/ generated with 3 pages and 13 real image assets.');
