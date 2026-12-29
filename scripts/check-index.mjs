import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:8*1024*1024});
const secret=/(?:-----BEGIN (?:\w+ )?PRIVATE KEY-----|(?:gh[pousr]_|github_pat_|glpat-|sk-(?:proj-)?|AKIA|AIza)[A-Za-z0-9_-]{16,}|eyJ[\w-]{10,}\.[\w-]{8,}\.[\w-]{8,}|(?:password|passwd|secret|token|api[_-]?key|pinata[_-]?jwt|authorization)["']?\s*[:=]\s*["'][^"'$\s]{8,}["']|https?:\/\/[^/\s:]+:[^/\s@]+@)/i;
export function checkText(name,text) {
  if(secret.test(text) || text.includes('\0')) throw Error('Verificare contenuto riservato in '+name);
}
export function checkPath(name,mode) {
  if(!/^100(?:644|755)$/.test(mode) || !/^(?:\.gitignore|\.gitlab-ci\.yml|\.github\/workflows\/pages\.yml|package(?:-lock)?\.json|index\.html|[a-z]+\.svg|SECURITY\.md|src\/site\.js|scripts\/[\w.-]+\.(?:ps1|py|mjs)|scripts\/pre-commit|go\/(?:index\.html|config\.js|redirect\.js)|servizi\/[\w-]+\/index\.html|assets\/(?:site-editor|work-fixes|main-[\w-]+)\.(?:css|js)|(?:assets|bubbles|generated|social-portfolio(?:-uniform)?)\/(?:[\w-]+\/)*[\w-]+\.(?:webp|png|svg))$/.test(name)) {
    throw Error('Percorso o tipo non ammesso nell’indice: '+name);
  }
}
export function checkIndex() {
  const entries = git('ls-files','--stage','-z').split('\0').filter(Boolean);
  for (const entry of entries) {
    const [meta,name]=entry.split('\t');
    const [mode,hash,stage]=meta.split(' ');
    if (stage!=='0'||!name||entry.split('\t').length!==2) throw Error('Indice inatteso');
    checkPath(name,mode);
    if (!/\.(?:png|webp)$/.test(name)) checkText(name,git('cat-file','blob',hash));
  }
}
if(process.argv[1]===fileURLToPath(import.meta.url)) checkIndex();
