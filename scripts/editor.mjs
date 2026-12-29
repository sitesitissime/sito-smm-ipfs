import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {extname} from 'node:path';
import {makeSite, readAsset, csp} from './public-site.mjs';

const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript',
  '.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
export function preview(files, editor=false) {
  const routes=new Map();
  for (const [file,body] of files) {
    let bytes=body;
    if(editor && file.endsWith('.html') && file!=='go/index.html') {
      bytes=Buffer.from(body.toString().replace('</head>','<link rel="stylesheet" href="/assets/site-editor.css"></head>')
        .replace('</body>','<script defer src="/assets/site-editor.js"></script></body>'));
    }
    routes.set('/'+file,bytes);
    if(file.endsWith('index.html')) routes.set('/'+file.slice(0,-10),bytes);
  }
  if(editor) for(const ext of ['css','js']) {
    const name='assets/site-editor.'+ext;
    routes.set('/'+name,readAsset(name));
  }
  const token=randomBytes(32).toString('hex');
  let expiry=0, tick=0, count=0;
  const server=createServer({maxHeaderSize:8192,requestTimeout:10000},(req,res)=>{
    const host='127.0.0.1:'+server.address().port;
    const headers=req.headers;
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('X-Frame-Options','DENY');
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Content-Security-Policy',csp+"; frame-ancestors 'none'");
    res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Resource-Policy','same-origin');
    function reject(code){res.writeHead(code);res.end();}
    const now=Date.now();
    if (now-tick>=10000) { tick=now; count=0; }
    if (++count>600) return reject(429);
    if (headers.host!==host || (headers.origin && headers.origin!=='http://'+host)
        || (headers['sec-fetch-site'] && !['none','same-origin'].includes(headers['sec-fetch-site']))) return reject(403);
    if (!['GET','HEAD'].includes(req.method) || headers['transfer-encoding'] || Number(headers['content-length']||0)) return reject(405);
    const route=req.url.split('?')[0];
    const data=routes.get(route);
    if (!data) return reject(404);
    if(editor) {
      const session='mbo_'+server.address().port+'='+token;
      const direct=headers['sec-fetch-site']==='none' && headers['sec-fetch-mode']==='navigate' && headers['sec-fetch-dest']==='document';
      if(direct && route.endsWith('/')) {
        expiry=now+3600000;
        res.setHeader('Set-Cookie',session+'; HttpOnly; SameSite=Strict; Path=/; Max-Age=3600');
      } else if(now>=expiry || !(headers.cookie||'').split(/;\s*/).includes(session)) return reject(403);
    }
    res.setHeader('Content-Type',types[extname(route)]||types['.html']);
    res.end(req.method==='HEAD'?undefined:data);
  });
  return server;
}
if(process.argv[1]===fileURLToPath(import.meta.url)) {
  const app=preview(await makeSite(),true);
  app.listen(4173,'127.0.0.1',()=>console.log('Editor locale: http://127.0.0.1:4173/'));
}
