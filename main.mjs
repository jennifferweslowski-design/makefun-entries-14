import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'fs'
mkdirSync('/output',{recursive:1})
for(const f of readdirSync('/input').filter(f=>f.endsWith('.in'))){
const L=readFileSync('/input/'+f,'utf8').trim().split('\n')
const out=L.slice(1,1+ +L[0]).map(s=>s.trim().replace(/(.)\1*/g,(m,c)=>m.length+c))
writeFileSync('/output/'+f.replace(/\.in$/,'.out'),out.join('\n')+'\n')}
