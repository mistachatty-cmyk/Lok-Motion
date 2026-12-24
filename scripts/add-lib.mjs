// Add libraries in one command, no AI needed:  node scripts/add-lib.mjs <npm-name> <kind> "<what it is for>"
// or a whole list: node scripts/add-lib.mjs --list file.tsv   (name<TAB>kind<TAB>use per line)
// A library that fails the licence gate is removed again and written to HOLD.local.md (never committed; add it to the owner list).
import fs from 'fs'; import os from 'os'; import path from 'path'; import {execFileSync} from 'child_process';
const R=path.resolve(import.meta.dirname,'..'), a=process.argv.slice(2);
const list=a[0]==='--list'?fs.readFileSync(a[1],'utf8').trim().split('\n').map(l=>l.split('\t')):a.length===3?[a]:null;
if(!list){console.log('usage: node scripts/add-lib.mjs <npm-name> <kind> "<use>"  |  --list file.tsv');process.exit(2)}
const W=path.join(os.tmpdir(),'lok-add-lib'); fs.mkdirSync(W,{recursive:true});
const run=(c,args)=>execFileSync(c,args,{cwd:W,stdio:'pipe'}).toString();
if(!fs.existsSync(W+'/package.json')) fs.writeFileSync(W+'/package.json','{"private":true,"type":"module"}');
if(!fs.existsSync(W+'/node_modules/esbuild')) run('npm',['i','--ignore-scripts','--legacy-peer-deps','esbuild']);
const esbuild=await import(W+'/node_modules/esbuild/lib/main.js').then(m=>m.default??m);
const OK=/^\(?(MIT|ISC|BSD|Apache|0BSD|Zlib|Unlicense|CC0)/i;
const licFile=d=>fs.readdirSync(d).find(f=>/^(licen[sc]e|copying|unlicense)/i.test(f)&&fs.statSync(path.join(d,f)).isFile());
const regFile=R+'/shelf/registry.json';
for(const [name,kind,use] of list){
  const id=name.replace(/^@/,'').replace('/','-'), out=`${R}/vendor/${id}`;
  const reg=JSON.parse(fs.readFileSync(regFile));
  if(reg.items.some(i=>i.id===id)){console.log(id,'already there');continue}
  try{
    run('npm',['i','--ignore-scripts','--legacy-peer-deps',name]);
    const dir=`${W}/node_modules/${name}`, pj=JSON.parse(fs.readFileSync(dir+'/package.json'));
    if(!OK.test(String(pj.license))) throw Object.assign(new Error(`licence is ${pj.license??'not stated'}`),{hold:true});
    fs.writeFileSync(W+'/entry.js',`import * as ns from '${name}'; export * from '${name}'; export default (ns.default ?? ns);`);
    const r=await esbuild.build({absWorkingDir:W,entryPoints:['entry.js'],bundle:true,format:'esm',minify:true,outfile:`${out}/index.js`,legalComments:'eof',metafile:true,logLevel:'silent',loader:{'.css':'empty','.wasm':'file'},define:{'process.env.NODE_ENV':'"production"',global:'globalThis'}});
    const lf=licFile(dir);
    fs.writeFileSync(out+'/LICENSE',lf?fs.readFileSync(path.join(dir,lf)):`The npm package ships no licence file. Its package.json declares ${pj.license}. See the source repository for the full text.\n`);
    const deps=[...new Set(Object.keys(r.metafile.inputs).map(p=>p.match(/.*node_modules\/((@[^/]+\/)?[^/]+)/)?.[1]).filter(d=>d&&d!==name))].sort();
    if(deps.length) fs.writeFileSync(out+'/THIRD_PARTY.txt','Code from these packages is bundled inside index.js.\n'+deps.map(d=>{const dd=`${W}/node_modules/${d}`,p=JSON.parse(fs.readFileSync(dd+'/package.json')),f=licFile(dd);if(!OK.test(String(p.license)))throw Object.assign(new Error(`bundles ${d}: ${p.license}`),{hold:true});return `\n==== ${d} ${p.version} (${p.license}) ====\n`+(f?fs.readFileSync(path.join(dd,f),'utf8'):'No licence file in the package.\n')}).join(''));
    let au=pj.author||pj.contributors?.[0]||pj.maintainers?.[0]; au=String(au?.name??au??`the ${name} authors`).replace(/\s*[<(].*/,'').trim();
    let repo=String(pj.repository?.url??pj.repository??'').replace(/^git\+|\.git$/g,'').replace(/^(git:\/\/|ssh:\/\/git@)/,'https://').replace('git@github.com:','https://github.com/').replace(/^github:/,'');
    if(repo&&!repo.startsWith('http')) repo='https://github.com/'+repo;
    reg.items.push({id,name,kind,use,license:pj.license,version:pj.version,kb:Math.round(fs.statSync(out+'/index.js').size/1024),host:'vendored',file:`vendor/${id}/index.js`,home:pj.homepage||repo,needs:'',author:au,source:repo||pj.homepage,basis:lf?'licence file':'declared'});
    fs.writeFileSync(regFile,JSON.stringify(reg,null,1)); console.log('added',id,reg.items.at(-1).kb+'kb',pj.license);
  }catch(e){
    fs.rmSync(out,{recursive:true,force:true});
    const why=String(e.errors?.[0]?.text||e.message).split('\n')[0].slice(0,160);
    if(e.hold) fs.appendFileSync(R+'/HOLD.local.md',`\n- ${name}: held by add-lib, ${why}. Clears with a written permissive licence.\n`);
    console.log(e.hold?'HELD':'FAIL',id,why);
  }
}
for(const s of ['license-gate.py','credits.py']) console.log(execFileSync('python3',[`${R}/scripts/${s}`]).toString().trim().split('\n').slice(0,2).join(' | '));
