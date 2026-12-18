import assert from 'node:assert/strict';
import { writeFile, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve, extname } from 'node:path';
const root = process.cwd();
const mime = { '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.html':'text/html' };
const server = createServer(async (req,res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (!pathname.startsWith('/human-plus/')) { res.writeHead(404).end(); return; }
  const path = resolve(root, '.' + pathname.slice('/human-plus'.length) + (pathname.endsWith('/') ? 'index.html' : ''));
  try { const file = await readFile(path); res.writeHead(200, { 'Content-Type': mime[extname(path)] ?? 'application/octet-stream' }).end(file); }
  catch { res.writeHead(404).end(); }
});
await new Promise(r=>server.listen(8001, '127.0.0.1',r));
const target = await (await fetch('http://127.0.0.1:9223/json/new?about:blank', {method:'PUT'})).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r=>ws.addEventListener('open',r,{once:true}));
let id=0; const pending=new Map(); const errors=[]; const network=[];
ws.addEventListener('message', e=> {
  const m=JSON.parse(e.data);
  if(m.id) { const p=pending.get(m.id); pending.delete(m.id); m.error ? p.reject(m.error) : p.resolve(m.result); }
  if(m.method==='Runtime.exceptionThrown') errors.push(m.params.exceptionDetails);
  if(m.method==='Network.responseReceived') network.push({url:m.params.response.url,status:m.params.response.status});
});
const call=(method,params={})=>new Promise((resolve,reject)=>{const n=++id; pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}));});
const evaluate=async expression=>{
  const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  if(r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
  return r.result.value;
};
const waitFor=async expression=>{
  for(let tries=0;tries<100;tries++) { if(await evaluate(expression)) return; await new Promise(r=>setTimeout(r,50)); }
  throw new Error('Timeout: '+expression);
};
await call('Page.enable'); await call('Page.bringToFront'); await call('Runtime.enable'); await call('Network.enable');

const base='http://127.0.0.1:8001/human-plus/';
await call('Emulation.setDeviceMetricsOverride',{width:1920,height:1080,deviceScaleFactor:1,mobile:false});
await call('Page.navigate',{url:base});await waitFor("document.querySelector('#propose')");
async function screenshot(name,selector=null){
 if(selector)await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'start'})`);
 await evaluate('document.activeElement?.blur()');
 const shot=await call('Page.captureScreenshot');await writeFile(root+'/docs/screenshots/final/'+name+'.png',Buffer.from(shot.data,'base64'));
}
for(let run=0;run<3;run++){
 assert.equal(await evaluate("document.querySelector('#progress').textContent"),'0 / 90');
 assert.equal(await evaluate("document.querySelector('#event-count').textContent"),'1 evento');
 if(!run)await screenshot('01-initial-dashboard');
 await evaluate("document.querySelector('#propose').click()");
 assert.deepEqual(await evaluate("['allow','pending','block'].map(k=>document.querySelector('#count-'+k).textContent)"),['2','3','2']);
 assert.equal(await evaluate("document.querySelector('[data-activity-id=standup]').style.height"),'30px');
 assert.equal(await evaluate("document.querySelector('[data-activity-id=planning]').style.height"),'60px');
 assert.equal(await evaluate("document.querySelector('[data-action-id=A5]').textContent.includes('Approva ed esegui')"),false);
 assert.match(await evaluate("document.querySelector('[data-action-id=A4] .review-facts').textContent"),/Prima dell’approvazione.*oggi, 12:00–12:30.*Domani, 12:00–12:30/s);
 assert.match(await evaluate("document.querySelector('[data-action-id=A4] .action-controls button:last-child').textContent"),/Sposta a domani: Incontro con cliente/);
 if(!run){await screenshot('02-firewall-decisions','[data-action-id=A3]');await screenshot('03-human-authorization','[data-action-id=A2]');}
 await evaluate("document.querySelector('[data-action-id=A4] .action-controls button').click();document.querySelector('#replan').click()");
 assert.equal(await evaluate("document.querySelector('#progress').textContent"),'45 / 90');
 assert.match(await evaluate("document.querySelector('[data-action-id=R1]').textContent"),/REVIEW/);
 if(!run)await screenshot('04-adaptive-replanning','[data-action-id=R1]');
 await evaluate("document.querySelector('[data-action-id=A2] .action-controls button:last-child').click();document.querySelector('[data-action-id=R1] .action-controls button:last-child').click()");
 assert.equal(await evaluate("document.querySelector('#progress').textContent"),'90 / 90');
 assert.equal(await evaluate("Boolean(document.querySelector('[data-activity-id=client]'))"),true);
 if(!run)await screenshot('06-updated-calendar','.calendar-panel');
 assert.equal(await evaluate("document.querySelector('[data-activity-id=standup]').style.height"),'30px');
 assert.equal(await evaluate("Boolean(document.querySelector('.agenda-day[data-day=tomorrow] [data-activity-id=standup]'))"),true);
 const count=await evaluate("document.querySelector('#event-count').textContent");await evaluate("document.querySelector('#compare').click()");
 assert.equal(await evaluate("document.querySelector('#event-count').textContent"),count);
 assert.equal(await evaluate("document.querySelectorAll('.original-breakdown li').length"),7);
 assert.equal(await evaluate("document.querySelectorAll('.combination-list > li').length"),10);
 assert.match(await evaluate("document.querySelector('.combination-analysis').textContent"),/10 combinazioni.*1 preservano/s);
 assert.match(await evaluate("document.querySelector('.actual-combination').textContent"),/90 min recuperati/);
 assert.equal(await evaluate("document.querySelector('#event-count').textContent"),count);
 assert.match(await evaluate("document.querySelector('.original-breakdown').textContent"),/15 \+ 30 \+ 15 \+ 30 \+ 30 \+ 30 \+ 0 = 150/);
 assert.deepEqual(await evaluate("Array.from(document.querySelectorAll('.comparison-table tbody tr')).map(r=>Array.from(r.querySelectorAll('td')).map(t=>t.textContent))"),[['150','90'],['7','3'],['0','2'],['0 / 2','2 / 2'],['0','0']]);
 if(!run)await screenshot('05-final-outcome-comparison','#comparison');
 await evaluate("document.querySelector('#policy-editor').open=true;{const x=document.querySelector('#automatic-limit');x.value=30;x.dispatchEvent(new Event('input',{bubbles:true}));}");
 assert.equal(await evaluate("document.querySelector('#actions').inert"),true);
 await evaluate("document.querySelector('#reset').click()");
 assert.equal(await evaluate("document.querySelector('#policy-editor').open"),false);
 assert.equal(await evaluate("document.querySelector('[data-activity-id=standup]').style.height"),'60px');
 assert.equal(await evaluate("document.querySelector('#comparison-result').childElementCount"),0);
 assert.equal(await evaluate("document.querySelector('#automatic-limit').value"),'15');
 assert.equal(await evaluate("document.querySelector('#propose').disabled"),false);
 assert.equal(await evaluate("document.querySelector('#replan').disabled"),true);
 assert.equal(await evaluate("document.querySelector('#policy-diff').childElementCount"),0);
 assert.equal(await evaluate('document.activeElement.id'),'propose');
 assert.equal(await evaluate("document.querySelector('#schedule').textContent.includes('Spostata a domani')"),false);
}
for(const [width,height] of [[1280,720],[1366,768],[1920,1080],[390,844]]){
 await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
 if(width===1366||width===390){const shot=await call('Page.captureScreenshot');await writeFile('/tmp/ux-final-'+width+'.png',Buffer.from(shot.data,'base64'));}
 await evaluate("document.querySelector('#propose').click();document.querySelector('#compare').click()");
 assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false,'overflow '+width);
 await evaluate("document.querySelector('#policy-editor').open=true");assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false,'policy overflow '+width);
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});assert.notEqual(await evaluate('document.activeElement.tagName'),'BODY');
 await evaluate("document.querySelector('#reset').click()");
}
assert.deepEqual(errors,[]);assert.equal(network.filter(n=>n.status>=400 || !n.url.startsWith(base)).length,0);
console.log('PASS academic release: 3 complete demos, fresh approvals/reset, isolated exact comparison, four viewport checks, keyboard focus, 6 real screenshots including visual calendar; no JS errors or remote requests.');
await call('Page.close');ws.close();server.close();
