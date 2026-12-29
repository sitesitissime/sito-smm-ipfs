import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
import {checkText, checkIndex} from './check-index.mjs';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const services = ['biglietti-da-visita','ecommerce','locandine-pubblicitarie-e-loghi',
  'portfolio','poster-pubblicitari','report-essenziale','siti-web','social-media','vetrine-digitali'];
const pages = ['index.html', 'go/index.html', ...services.map(k => 'servizi/'+k+'/index.html')];
const images = [];
for (const n of ['03','10','11','17','19','20']) {
  for (const suffix of ['', '-thumb']) images.push('assets/scenes/scene-'+n+suffix+'.webp');
}
for (const n of ['01','02','03','05']) images.push('bubbles/edge-fit/bubble-edge-4k-'+n+'.png');
for (const n of ['01','02','03','04','05','06','08','09','10']) {
  for (const size of ['desktop','mobile']) {
    images.push('assets/portfolio-v2/'+size+'/'+size+'-'+n+'.png',
      'assets/portfolio-v2/thumbs/'+size+'-'+n+'.webp');
  }
}

const profiles = ['scarlet','archivum','lunare','yellow-dot','verde-dreams','aqua-studio','nova-objects',
  'still-works','chrome','geometrik','lumen-interiors','coral-table','pulse-motel','blue-hour-run','lumen-bread',
  'cinder-bloom','after-rain','night-index','prism-forge','civic-clay','ruby-room','nocturne-ink','wild-petal','soft-signal'];
profiles.forEach((slug,i) => images.push('social-portfolio-uniform/'+String(i+2).padStart(2,'0')+'-'+slug+'.webp'));

export function readAsset(name) {
  let current = root;
  if (!/^[\w.-]+(?:\/[\w.-]+)*$/.test(name)) throw Error('Percorso non valido');
  for (const part of name.split('/')) {
    if (part.startsWith('.')) throw Error('Percorso riservato');
    current = path.join(current,part);
    if (fs.lstatSync(current).isSymbolicLink()) throw Error('Link vietato: '+name);
  }
  if (!fs.statSync(current).isFile()) throw Error('File atteso: '+name);
  return fs.readFileSync(current);
}
export const csp = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'self'; form-action 'none'; object-src 'none'; connect-src 'none'; frame-src 'none'; worker-src 'none'";
export function validatePublic(name, data) {
  if (name.endsWith('.png')) {
    if (data.subarray(0,8).toString('hex') !== '89504e470d0a1a0a') throw Error(name);
    return;
  }
  if (name.endsWith('.webp')) {
    if (data.toString('ascii',0,4)!=='RIFF'||data.toString('ascii',8,12)!=='WEBP') throw Error(name);
    return;
  }
  const text = data.toString();
  checkText(name,text);
  if (/site-editor|content-editor|data-edit-field|\/api\/content|sourceMappingURL|Modifica testi|Modifica sezioni|Modifica questo testo|nomad-site-layout/i.test(text)) throw Error('Contenuto privato: '+name);
  if (name.endsWith('.html') && (!text.includes(csp) || /<script\b(?![^>]*\bsrc="(?:\.\/|\.\.\/\.\.\/)[a-zA-Z0-9./_-]+")|<base\b|\son\w+\s*=|javascript:/i.test(text))) throw Error('HTML non ammesso: '+name);
  if (name.endsWith('.svg') && /<(?!\/?(?:path|svg|title|desc|clipPath|rect|g)\b)|\bon\w+\s*=|href|url\((?!#clip\))|@import/i.test(text)) throw Error('SVG non statico');
}
export async function makeSite() {
  const files = new Map();
  function put(name,data) {
    const bytes=Buffer.from(data);
    validatePublic(name,bytes);
    files.set(name,bytes);
  }
  for(const name of images) put(name,readAsset(name));
  put('favicon.svg', readAsset('favicon.svg'));
  // Use only the approved QR artwork in the Git index, never untracked local copies.
  for (const [ext,expected] of Object.entries({png:'450a814429d73a3a484d56390b075cb05289f8e3',svg:'fa29cfb18896349d4bbbe1778cc3bfc661725032'})) {
    const name='assets/qr/meridianblueorca-dynamic-qr.'+ext;
    const entry=execFileSync('git',['ls-files','--stage','--',name],{cwd:root,encoding:'utf8'}).trim();
    if (!entry) continue;
    if (!entry.startsWith('100644 '+expected+' 0\t')) throw Error('Verificare il nuovo QR');
    let data=execFileSync('git',['cat-file','blob',expected],{cwd:root});
    if(ext==='svg') data=data.toString().slice(data.indexOf('<svg'));
    put(name,data);
  }
  const app = readAsset('src/site.js').toString();
  if (/\.innerHTML|dangerouslySetInnerHTML|contentEditable|eval\(|\bfetch\(/.test(app)) throw Error('Verificare il codice client');
  const compiled=await build({stdin:{contents:app,resolveDir:root,sourcefile:'site.js'},bundle:true,
    platform:'browser',format:'esm',target:'es2020',minify:true,write:false,legalComments:'inline',
    define:{'process.env.NODE_ENV':'"production"'}});
  const names=new Map();
  for(const name of ['assets/site.js','assets/main-DX1eoaKF.css','assets/work-fixes.js','assets/work-fixes.css','go/config.js','go/redirect.js']) {
    const bytes=name==='assets/site.js'?Buffer.from(compiled.outputFiles[0].contents):readAsset(name);
    const digest=createHash('sha256').update(bytes).digest('hex').slice(0,16);
    const dest=name.replace(/\.(js|css)$/, '-'+digest+'.$1');
    names.set(name,dest);
    put(dest,bytes);
  }
  for(const name of pages) {
    let html=readAsset(name).toString().replace('<head>', '<head>\n    <meta http-equiv="Content-Security-Policy" content="'+csp+'">\n    <meta name="referrer" content="no-referrer">');
    html=html.replace(/(src|href)="([^"]+)"/g,(_,attr,url)=>{
      const source=path.posix.join(path.posix.dirname(name),url);
      const dest=names.get(source)??source;
      if(name==='go/index.html' && url==='https://meridianblueorca.com/' && attr==='href') return _;
      if(!files.has(dest)) throw Error('Risorsa non prevista: '+name);
      return attr+'="'+url.slice(0,url.lastIndexOf('/')+1)+path.posix.basename(dest)+'"';
    });
    put(name,html);
  }
  return files;
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
  checkIndex();
  const files=await makeSite();
  const out=path.join(root,'dist');
  // Never reuse a directory containing files from a previous deployment.
  fs.mkdirSync(out);
  for (const [name,bytes] of files) {
    const target=path.join(out,name);
    fs.mkdirSync(path.dirname(target),{recursive:true});
    fs.writeFileSync(target,bytes,{flag:'wx'});
    if (!fs.readFileSync(target).equals(bytes)) throw Error(name);
  }
  console.log('Build verificata: '+files.size+' file.');
}
