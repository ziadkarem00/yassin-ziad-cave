const {JSDOM}=require('jsdom'),fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),source=fs.readFileSync('memories.js','utf8')+'\n'+fs.readFileSync('script.js','utf8');
const gate=source.match(/CORRECT_DATES = \[([^\]]+)\]/)[1].match(/'([^']+)'/)[1],key='tree-fort-memory-machine-v2';
const tick=()=>new Promise(r=>setTimeout(r,10));
let rejectNext=false;
function make(saved){
 const dom=new JSDOM(html,{url:'https://example.test/',runScripts:'outside-only'}),w=dom.window;
 w.Image=class{set src(path){this._src=path;setTimeout(()=>{if(rejectNext){rejectNext=false;this.onerror?.()}else this.onload?.()},1)}};
 w.HTMLMediaElement.prototype.play=function(){return Promise.resolve()};w.HTMLMediaElement.prototype.pause=function(){};
 w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','');};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');};
 if(saved)w.localStorage.setItem(key,saved);
 w.eval(source+'\nwindow.__qaMemories=memories;');
 return {w,d:w.document,dom};
}
(async()=>{
 let {w,d,dom}=make(),$=id=>d.getElementById(id),click=id=>$(id).click(),open=()=>click('journalOpen'),page=name=>d.querySelector('[data-page='+name+']').click();
 $('passcodeInput').value='wrong';click('passcodeBtn');assert(!$('lockScreen').classList.contains('unlocked'));assert($('lockError').textContent);
 $('passcodeInput').value=gate;click('passcodeBtn');assert($('mainSite').classList.contains('visible'));
 assert.equal(w.__qaMemories.filter(m=>m.type==='normal').length,59);assert.equal(w.__qaMemories.filter(m=>m.type==='goofy').length,95);
 const seen=new Set;for(let i=0;i<59;i++){click('btnNormal');await tick();seen.add($('memoryImage').getAttribute('src'))}assert.equal(seen.size,59);
 open();assert($('journal').open);assert($('journalCount').textContent.startsWith('59 / 154'));
 page('notes');click('favoriteToggle');$('memoryNote').value='Local QA note';click('saveNote');assert.equal($('favoriteToggle').getAttribute('aria-pressed'),'true');
 page('collection');$('archiveFilter').value='favorites';$('archiveFilter').dispatchEvent(new w.Event('change'));$('archiveSearch').value='Local QA note';$('archiveSearch').dispatchEvent(new w.Event('input'));assert.equal($('archiveList').querySelectorAll('button').length,1);
 click('journalClose');rejectNext=true;click('btnGoofy');await tick();assert($('memoryImage').getAttribute('src').includes('/goofy/'));assert(!$('btnGoofy').disabled);
 open();page('quiz');click('quizNext');await tick();assert.equal($('quizAnswers').children.length,4);const right=w.__qaMemories.find(m=>m.src===$('quizPicture').getAttribute('src')).caption;[...$('quizAnswers').children].find(b=>b.textContent===right).click();assert.equal($('quizScore').textContent,'1 correct / 1');
 page('capsule');const future=new Date(Date.now()+7*86400000).toISOString().slice(0,10);$('capsuleDate').value=future;$('capsuleText').value='Future local note';$('capsuleForm').dispatchEvent(new w.Event('submit',{cancelable:true,bubbles:true}));assert($('capsuleList').textContent.includes('Sealed until'));assert(!$('capsuleList').textContent.includes('Future local note'));
 click('nightToggle');assert(d.body.classList.contains('night'));const saved=w.localStorage.getItem(key);click('relock');assert(!$('lockScreen').classList.contains('unlocked'));dom.window.close();
 ({w,d,dom}=make(saved));$('passcodeInput').value=gate;click('passcodeBtn');open();assert(d.body.classList.contains('night'));assert($('journalCount').textContent.includes('1 favorites'));assert(JSON.parse(saved).notes);dom.window.close();
 console.log('PASS: original entrance, verified gallery counts, 59 unique memories, note, favorite, archive, missing-image recovery, quiz, sealed capsule, night, re-lock and storage continuity.');
})().catch(e=>{console.error(e);process.exitCode=1;});
