const {JSDOM} = require('jsdom');
const fs=require('fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),source=fs.readFileSync('memories.js','utf8')+'\n'+fs.readFileSync('script.js','utf8');
const gate=source.match(/CORRECT_DATES = \[([^\]]+)\]/)[1].match(/'([^']+)'/)[1];
const tick=()=>new Promise(r=>setTimeout(r,10));
let rejectNext=false;
function make(saved){
 const dom=new JSDOM(html,{url:'https://example.test/',runScripts:'outside-only'});
 const w=dom.window;
 w.structuredClone=structuredClone;
 w.Image=class {set src(path){this._src=path;setTimeout(()=>{if(rejectNext){rejectNext=false;this.onerror?.()}else this.onload?.()},1)}};
 w.HTMLMediaElement.prototype.pause=function(){};
 if(saved)w.localStorage.setItem('tree-fort-memory-machine-v2',saved);
 w.eval(source+'\nwindow.__qaMemories=memories;');
 return {w,d:w.document,dom};
}
(async()=>{
 let {w,d,dom}=make();let $=id=>d.getElementById(id);
 const click=id=>$(id).click();
 const submit=id=>$(id).dispatchEvent(new w.Event('submit',{cancelable:true,bubbles:true}));
 $('date').value='incorrect';submit('lockForm');assert(!$('lock').hidden);assert($('lockError').textContent);
 $('date').value=gate;submit('lockForm');assert($('lock').hidden);assert(!$('fort').hidden);
 assert.equal($('normalTotal').textContent,'59');assert.equal($('goofyTotal').textContent,'95');
 let ids=new Set;
 for(let i=0;i<59;i++){click('draw');await tick();ids.add($('photoIndex').textContent);}
 assert.equal(ids.size,59);assert.equal($('globalProgress').textContent,'59 / 154');
 click('favorite');assert.equal($('favorite').getAttribute('aria-pressed'),'true');
 $('note').value='Local note QA';click('saveNote');
 d.querySelector('[data-room=archive]').click();$('archiveFilter').value='favorites';$('archiveFilter').dispatchEvent(new w.Event('change'));assert.equal($('cards').children.length,1);
 $('search').value='local note qa';$('search').dispatchEvent(new w.Event('input'));assert.equal($('cards').children.length,1);$('cards').firstElementChild.click();await tick();assert.equal($('note').value,'Local note QA');
 d.querySelector('[data-mode=hidden]').click();click('draw');await tick();assert.equal($('rareBadge').hidden,false);
 d.querySelector('[data-mode=goofy]').click();rejectNext=true;click('draw');await tick();assert(!$('memoryPhoto').hidden);assert(!$('draw').disabled);
 d.querySelector('[data-room=arcade]').click();click('nextQuestion');await tick();assert.equal($('answers').children.length,4);
 const correct=w.__qaMemories.find(m=>m.src===$('quizPhoto').getAttribute('src')).caption;
 [...$('answers').children].find(x=>x.textContent===correct).click();assert.equal($('score').textContent,'1 correct / 1');
 d.querySelector('[data-room=capsule]').click();const future=new Date(Date.now()+86400000*7).toISOString().slice(0,10);$('capsuleDate').value=future;$('capsuleText').value='Future local note';submit('capsuleForm');assert($('capsules').textContent.includes('SEALED UNTIL'));assert(!$('capsules').textContent.includes('Future local note'));
 click('theme');assert(d.body.classList.contains('night'));
 const saved=w.localStorage.getItem('tree-fort-memory-machine-v2');click('lockAgain');assert(!$('lock').hidden);assert($('fort').hidden);dom.window.close();
 ({w,d,dom}=make(saved));$('date').value=gate;submit('lockForm');assert(d.body.classList.contains('night'));assert(Number($('globalProgress').textContent.split('/')[0])>=60);assert.equal($('favoriteTotal').textContent,'1');
 dom.window.close();
 console.log('PASS: actual manifest totals, lock, all 59 unique normal draws, favorite, note, archive filter and search, hidden gem, failed-image recovery, quiz, capsule, theme, persisted state and re-lock.');
})().catch(e=>{console.error(e);process.exitCode=1;});
