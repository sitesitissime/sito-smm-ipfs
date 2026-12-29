import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {request} from 'node:http';
import {runInNewContext} from 'node:vm';
import {checkPath,checkText} from './check-index.mjs';
import {makeSite,services,readAsset,validatePublic} from './public-site.mjs';
import {preview} from './editor.mjs';

const files=await makeSite();
test('Confini del pacchetto e dei file versionati',()=>{
  for(const name of ['.env','scripts/key.pem','assets/demo.js.map','tmp/a.log','backups/test.7z','data.sqlite','conversazioni-progetto/chat.md','assets/unlisted.js']) {
    assert.throws(()=>checkPath(name,'100644'));
    assert(!files.has(name));
  }
  assert.throws(()=>checkPath('index.html','120000'));
  assert.throws(()=>readAsset('../package.json'));
  assert.throws(()=>checkText('sample','sk-'+'X'.repeat(30)));
  assert.throws(()=>validatePublic('sample.js',Buffer.from('/api/content')));
  assert.equal([...files.keys()].filter(k=>k.endsWith('.html')).length,11);
  for(const route of services) assert(files.has('servizi/'+route+'/index.html'));
  for(const name of files.keys()) assert(!/editor|scripts\/|\.map$|package|^src\/|^\.|\.ps1$|main--cJKyih3/.test(name));
});
test('QR configurabile, HTTPS e destinazione di riserva',()=>{
  const home='https://meridianblueorca.com/';
  for(const [input,expected] of [['http://example.test/',home],['invalid',home],['https://example.test/path','https://example.test/path'],[null,home]]) {
    let output;
    const context={window:{QR_DESTINATION:input},URL,document:{querySelector:()=>({href:home})},
      location:{origin:home.slice(0,-1),pathname:'/go/',replace:url=>{output=url}}};
    runInNewContext(readAsset('go/redirect.js').toString(),context);
    assert.equal(output,expected);
  }
});
test('Editor su loopback, sessione richiesta, origine e host verificati, nessuna scrittura',async t=>{
  const server=preview(files,true);
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(()=>server.close());
  function visit(path,headers={},method='GET'){
    return new Promise((resolve,reject)=>{
      const req=request({host:'127.0.0.1',port:server.address().port,path,headers,method},res=>{
        res.resume();
        res.on('end',()=>resolve(res));
      });
      req.on('error',reject);req.end();
    });
  }
  const route='/assets/site-editor.js';
  assert.equal((await visit(route)).statusCode,403);
  const entry=await visit('/',{'sec-fetch-site':'none','sec-fetch-mode':'navigate','sec-fetch-dest':'document'});
  assert.equal(entry.statusCode,200);
  const cookie=entry.headers['set-cookie'][0].split(';')[0];
  assert.equal((await visit(route,{cookie})).statusCode,200);
  assert.equal((await visit(route,{cookie,origin:'https://example.test'})).statusCode,403);
  assert.equal((await visit(route,{cookie,host:'example.test'})).statusCode,403);
  assert.equal((await visit('/',{cookie},'PUT')).statusCode,405);
  for(const p of ['/.local/','/.git/config','/scripts/deploy-pinata.ps1','/api/content','/package.json']) assert.equal((await visit(p,{cookie})).statusCode,404);
});
