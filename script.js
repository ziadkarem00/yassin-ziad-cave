'use strict';
const $ = id => document.getElementById(id);
const db = new Map(memories.map(m => [m.id,m]));
const storageKey = 'tree-fort-memory-machine-v2';
const rare = m => /hidden\s+(?:sad\s+)?gem/i.test(m.caption);
const defaults = {seen:[],favorites:[],notes:{},capsules:[],score:{correct:0,total:0},night:false,classic:false};
let state = structuredClone(defaults);
let storageOk = true;
try {
  const raw = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if(raw && typeof raw === 'object'){
    for(const k of ['seen','favorites']) if(Array.isArray(raw[k])) state[k]=[...new Set(raw[k].filter(x=>db.has(x)))];
    if(raw.notes && typeof raw.notes==='object') for(const [id,v] of Object.entries(raw.notes)) if(db.has(id)&&typeof v==='string') state.notes[id]=v.slice(0,1000);
    if(Array.isArray(raw.capsules)) state.capsules=raw.capsules.filter(c=>c&&typeof c.id==='string'&&typeof c.text==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(c.date)).map(c=>({id:c.id,text:c.text.slice(0,2000),date:c.date}));
    if(raw.score && Number.isSafeInteger(raw.score.total) && Number.isSafeInteger(raw.score.correct) && raw.score.correct>=0 && raw.score.correct<=raw.score.total && raw.score.total>=0) state.score=raw.score;
    state.night=raw.night===true;state.classic=raw.classic===true;
  }
}catch{storageOk=false;}
function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(state));storageOk=true;return true;}
  catch{storageOk=false;return false;}
}
const initialCounts = ['normal','goofy','hidden'].map(mode=>[mode,memories.filter(m=>mode==='hidden'?rare(m):m.type===mode).length]);
for(const [mode,count] of initialCounts) $(mode+'Total').textContent=count;
let unlocked=false, current=null, mode='normal', history=[], rooms='machine', generation=0, busy=false;
const decks=new Map(), failed=new Set();
const audio=$('bgMusic');
function setTheme(){
  document.body.classList.toggle('night',state.night);document.body.classList.toggle('classic',state.classic);
  $('theme').textContent=state.night?'☾':'☀';$('theme').setAttribute('aria-pressed',String(state.night));$('classic').setAttribute('aria-pressed',String(state.classic));
}
setTheme();
$('theme').addEventListener('click',()=>{state.night=!state.night;setTheme();save();});
$('classic').addEventListener('click',()=>{state.classic=!state.classic;setTheme();save();});
function updateMusic(){
  $('music').setAttribute('aria-pressed',String(!audio.paused));$('music').setAttribute('aria-label',audio.paused?'Play music':'Pause music');
}
audio.addEventListener('play',updateMusic);audio.addEventListener('pause',updateMusic);audio.addEventListener('error',()=>{$('music').setAttribute('title','Music unavailable');updateMusic();});
$('music').addEventListener('click',async()=>{if(!unlocked)return;if(!audio.paused) audio.pause();else try{await audio.play();}catch{$('machineStatus').textContent='Music is unavailable right now.';}updateMusic();});
$('lockForm').addEventListener('submit',e=>{
  e.preventDefault();const val=$('date').value.trim();
  if(!CORRECT_DATES.includes(val)){$('lockError').textContent='Not quite! Think back to the secret date.';$('date').focus();return;}
  unlocked=true;$('lockError').textContent='';$('date').value='';$('lock').hidden=true;$('fort').hidden=false;
  updateProgress();showRoom('machine');$('draw').focus();
});
$('lockAgain').addEventListener('click',()=>{unlocked=false;generation++;quizGeneration++;busy=false;quizAnswered=true;$('nextQuestion').disabled=false;$('nextQuestion').textContent='Start round ⚡';$('quizPhoto').hidden=true;$('quizPrompt').hidden=false;$('quizPrompt').textContent='Ready for a certified crashout?';$('quizResult').textContent='';$('answers').replaceChildren();audio.pause();$('fort').hidden=true;$('lock').hidden=false;$('date').focus();});
function showRoom(room){
  if(!unlocked)return;rooms=room;
  for(const btn of document.querySelectorAll('.room')){
    const selected=btn.dataset.room===room;btn.classList.toggle('active',selected);
    if(selected)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current');
    $(btn.dataset.room+'Page').hidden=!selected;
  }
  if(room==='archive')renderArchive();
  if(room==='capsule')renderCapsules();
  if(room==='arcade') updateScore();
}
for(const btn of document.querySelectorAll('.room'))btn.addEventListener('click',()=>showRoom(btn.dataset.room));
function pool(which=mode){
  return memories.filter(m=>!failed.has(m.id)&&(which==='favorites'?state.favorites.includes(m.id):which==='hidden'?rare(m):m.type===which));
}
function shuffle(array){const a=[...array];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function getDeck(){
  const allowed=pool().map(m=>m.id);
  let deck=decks.get(mode);
  if(deck)deck=deck.filter(id=>allowed.includes(id));
  if(!deck||!deck.length){
    const unseen=allowed.filter(id=>!state.seen.includes(id));
    deck=shuffle(unseen.length?unseen:allowed);
    if(deck.length>1&&deck[deck.length-1]===current?.id)[deck[0],deck[deck.length-1]]=[deck[deck.length-1],deck[0]];
  }
  decks.set(mode,deck);return deck;
}
function showDeckCount(){const allowed=pool();const d=decks.get(mode);$('deckCount').textContent=(d?d.filter(id=>allowed.some(m=>m.id===id)).length:allowed.length)+' in deck';}
function setMode(next,clear=true){
  mode=next;generation++;busy=false;
  for(const btn of document.querySelectorAll('.chip')){
    const chosen=btn.dataset.mode===next;btn.classList.toggle('selected',chosen);btn.setAttribute('aria-pressed',String(chosen));
  }
  $('draw').textContent=mode==='goofy'?'⚡ Unlock crashout':mode==='hidden'?'◆ Discover a gem':mode==='favorites'?'♥ Open a favorite':'✦ Unlock memory';
  if(clear){history=[];current=null;renderEmpty();}
  $('draw').disabled=!pool().length;showDeckCount();$('machineStatus').textContent=pool().length?'No repeats until the current deck is finished.':mode==='favorites'?'Save a memory first with the heart.':'No memories available in this room.';
}
for(const btn of document.querySelectorAll('.chip'))btn.addEventListener('click',()=>setMode(btn.dataset.mode));
function renderEmpty(){
  $('memoryPhoto').hidden=true;$('memoryPhoto').removeAttribute('src');$('emptyScreen').hidden=false;$('rareBadge').hidden=true;
  $('displayLabel').textContent='STANDBY';$('photoIndex').textContent='SINCE 2024';$('caption').textContent='When you find a memory, its original story appears right here.';
  $('memoryNum').textContent='—';$('memoryTag').textContent='Awaiting discovery';$('note').value='';$('note').disabled=true;$('saveNote').disabled=true;
  $('favorite').disabled=true;$('favorite').textContent='♡';$('favorite').setAttribute('aria-pressed','false');$('previous').disabled=true;
}
function updateProgress(){
  $('globalProgress').textContent=state.seen.length+' / '+memories.length;
  $('progressBar').style.width=(100*state.seen.length/memories.length)+'%';
  $('rank').textContent=state.seen.length===memories.length?'Fort legend':state.seen.length>=50?'Chief archivist':state.seen.length>=10?'Memory hunter':'New adventurer';
  $('favoriteTotal').textContent=state.favorites.length;$('archiveCount').textContent=state.seen.length+' found';
  if(mode==='favorites'&&!busy)$('draw').disabled=!pool().length;
}
function loadImage(src){
  return new Promise((resolve,reject)=>{
    const im=new Image();let done=false;
    const finish=ok=>{if(done)return;done=true;clearTimeout(timer);im.onload=null;im.onerror=null;ok?resolve(im):reject(new Error('Image unavailable'));};
    const timer=setTimeout(()=>finish(false),12000);
    im.onload=()=>finish(true);im.onerror=()=>finish(false);im.src=src;
  });
}
function record(m){
  if(!state.seen.includes(m.id)){state.seen.push(m.id);save();}
  updateProgress();
}
function renderMemory(m){
  current=m;record(m);
  const img=$('memoryPhoto');img.src=m.src;img.alt=(m.type==='goofy'?'Crashout':'Memory')+' card '+m.num;img.hidden=false;$('emptyScreen').hidden=true;
  img.classList.remove('reveal','crash');void img.offsetWidth;img.classList.add(m.type==='goofy'?'crash':'reveal');
  $('rareBadge').hidden=!rare(m);$('displayLabel').textContent=m.type==='goofy'?'CRASHOUT / PLAY':'MEMORY / PLAY';$('photoIndex').textContent='#'+String(m.num).padStart(3,'0');
  $('memoryNum').textContent=String(m.num).padStart(3,'0');$('caption').textContent=m.caption;$('memoryTag').textContent=rare(m)?'◆ Hidden gem':m.type==='goofy'?'⚡ Certified crashout':'✦ Memory unlocked';
  $('note').value=state.notes[m.id]||'';$('note').disabled=false;$('saveNote').disabled=false;
  $('favorite').disabled=false;updateFavorite();$('previous').disabled=!history.length;
  $('machineStatus').textContent=rare(m)?'Rare memory discovered!':storageOk?'Memory discovered!':'Memory discovered (local storage unavailable).';
}
function updateFavorite(){
  const loved=!!current&&state.favorites.includes(current.id);
  $('favorite').textContent=loved?'♥':'♡';$('favorite').setAttribute('aria-pressed',String(loved));$('favorite').setAttribute('aria-label',loved?'Remove from favorites':'Add to favorites');
}
async function drawMemory(){
  if(!unlocked||busy)return;
  const deck=getDeck();
  if(!deck.length){$('machineStatus').textContent='No memories available here yet.';return;}
  const token=++generation;busy=true;$('draw').disabled=true;$('previous').disabled=true;
  $('machineStatus').textContent='Tuning the memory machine…';
  // A bounded attempt loop avoids endless retries if multiple assets are missing.
  while(deck.length&&token===generation){
    const id=deck.pop();const m=db.get(id);
    try{
      await loadImage(m.src);
      if(token!==generation||!unlocked)return;
      if(current&&current.id!==m.id)history.push(current.id);
      renderMemory(m);break;
    }catch{
      if(token!==generation)return;
      failed.add(id);
      $('machineStatus').textContent='Skipped an unavailable photo.';
    }
  }
  if(token!==generation)return;
  busy=false;$('draw').disabled=!pool().length;$('previous').disabled=!history.length;
  if(!current||!pool().length)$('machineStatus').textContent='No more available photos. Try another room.';
  showDeckCount();
}
$('draw').addEventListener('click',drawMemory);
$('previous').addEventListener('click',async()=>{
  if(!unlocked||busy||!history.length)return;
  const token=++generation;busy=true;$('draw').disabled=true;$('previous').disabled=true;
  while(history.length&&token===generation){
    const m=db.get(history.pop());
    try{await loadImage(m.src);if(token!==generation||!unlocked)return;renderMemory(m);break;}
    catch{if(token!==generation)return;failed.add(m.id);}
  }
  if(token!==generation)return;busy=false;$('draw').disabled=!pool().length;$('previous').disabled=!history.length;showDeckCount();
});
$('favorite').addEventListener('click',()=>{
  if(!current)return;
  if(state.favorites.includes(current.id))state.favorites=state.favorites.filter(id=>id!==current.id);else state.favorites.push(current.id);
  const ok=save();updateFavorite();updateProgress();showDeckCount();
  $('machineStatus').textContent=ok?'Favorites updated.':'Updated for this session only.';
});
$('saveNote').addEventListener('click',()=>{if(!current)return;const text=$('note').value.trim();if(text)state.notes[current.id]=text;else delete state.notes[current.id];$('machineStatus').textContent=save()?'Saved to your local journal.':'Saved for this session only; storage unavailable.';});
$('heartButton').addEventListener('click',e=>{
  const rect=e.currentTarget.getBoundingClientRect();
  for(let i=0;i<9;i++){const h=document.createElement('span');h.className='floating-heart';h.textContent=i%3?'♡':'♥';h.style.color=i%2?'#ef9b9c':'#ffdb78';h.style.left=rect.left+rect.width/2+(Math.random()-.5)*80+'px';h.style.top=rect.top+'px';h.style.animationDelay=i*35+'ms';$('hearts').append(h);setTimeout(()=>h.remove(),1900);}
});
function renderArchive(){
  const value=$('archiveFilter').value,q=$('search').value.trim().toLocaleLowerCase();
  const filtered=memories.filter(m=>state.seen.includes(m.id)&&(value==='all'||(value==='favorites'?state.favorites.includes(m.id):value==='hidden'?rare(m):m.type===value))&&(!q||(m.caption+' '+(state.notes[m.id]||'')).toLocaleLowerCase().includes(q)));
  const cards=$('cards');cards.replaceChildren();
  if(!filtered.length){const p=document.createElement('p');p.className='notice';p.textContent=state.seen.length?'Nothing matches this filter.':'Unlock a memory in the machine to begin collecting cards.';cards.append(p);return;}
  for(const m of filtered){
    const card=document.createElement('button');card.className='memory-card';card.type='button';
    const img=document.createElement('img');img.className='card-photo';img.alt='Memory '+m.num;img.loading='lazy';img.src=m.src;
    img.addEventListener('error',()=>{img.removeAttribute('src');img.alt='Photo unavailable';},{once:true});
    const txt=document.createElement('span');txt.className='card-caption';txt.dir='auto';txt.textContent=m.caption;
    const meta=document.createElement('span');meta.className='card-meta';meta.textContent=(rare(m)?'◆ GEM':m.type==='goofy'?'⚡ CRASHOUT':'✦ MEMORY')+' #'+m.num+(state.favorites.includes(m.id)?' ♥':'');
    card.append(img,txt,meta);card.addEventListener('click',async()=>{
      showRoom('machine');setMode(m.type);
      const token=++generation;busy=true;$('draw').disabled=true;
      try{await loadImage(m.src);if(token===generation&&unlocked){renderMemory(m);const deck=decks.get(mode);if(deck)decks.set(mode,deck.filter(id=>id!==m.id));}}
      catch{if(token===generation)$('machineStatus').textContent='This photo is currently unavailable.';}
      if(token===generation){busy=false;$('draw').disabled=!pool().length;showDeckCount();}
    });cards.append(card);
  }
}
$('search').addEventListener('input',renderArchive);$('archiveFilter').addEventListener('change',renderArchive);
let quizGeneration=0,lastQuiz=null,quizAnswered=true;
function updateScore(){$('score').textContent=state.score.correct+' correct / '+state.score.total;}
$('nextQuestion').addEventListener('click',async()=>{
  const token=++quizGeneration;const next=$('nextQuestion');next.disabled=true;$('answers').replaceChildren();$('quizPhoto').hidden=true;$('quizPrompt').hidden=false;$('quizPrompt').textContent='Finding a legendary moment…';$('quizResult').textContent='';quizAnswered=false;
  const playable=shuffle(memories.filter(m=>m.type==='goofy'&&!failed.has(m.id)&&m.id!==lastQuiz));let found=null;
  for(const m of playable){try{await loadImage(m.src);if(token!==quizGeneration||!unlocked)return;found=m;break;}catch{if(token!==quizGeneration)return;failed.add(m.id);}}
  if(token!==quizGeneration||!unlocked)return;
  if(!found){$('quizPrompt').textContent='No photos are available for this round.';next.disabled=false;quizAnswered=true;return;}
  lastQuiz=found.id;const choices=[found.caption,...shuffle([...new Set(memories.filter(m=>m.type==='goofy'&&m.caption!==found.caption).map(m=>m.caption))]).slice(0,3)];
  $('quizPhoto').src=found.src;$('quizPhoto').hidden=false;$('quizPrompt').hidden=true;
  for(const caption of shuffle(choices)){
    const b=document.createElement('button');b.type='button';b.className='answer';b.dir='auto';b.textContent=caption;
    b.addEventListener('click',()=>{
      if(quizAnswered)return;quizAnswered=true;const correct=caption===found.caption;state.score.total++;if(correct)state.score.correct++;record(found);save();
      for(const option of $('answers').children){option.disabled=true;if(option.textContent===found.caption)option.classList.add('correct');}
      if(!correct)b.classList.add('wrong');
      $('quizResult').textContent=correct?'Certified legend! +1 point.':'Not quite. The right context is highlighted.';
      updateScore();next.disabled=false;next.textContent='Next round ⚡';
    });$('answers').append(b);
  }
});
function today(){
  const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
$('capsuleDate').min=today();
function renderCapsules(){
  const list=$('capsules');list.replaceChildren();
  if(!state.capsules.length){const p=document.createElement('p');p.className='notice';p.textContent='No sealed notes yet.';list.append(p);return;}
  for(const c of state.capsules){
    const el=document.createElement('article');el.className='capsule';const heading=document.createElement('p');heading.className='eyebrow';heading.textContent=(c.date<=today()?'OPENED / ':'SEALED UNTIL / ')+c.date;
    const p=document.createElement('p');p.dir='auto';p.textContent=c.date<=today()?c.text:'A memory waiting for its moment.';
    el.append(heading,p);list.append(el);
  }
}
$('capsuleForm').addEventListener('submit',e=>{
  e.preventDefault();const date=$('capsuleDate').value,text=$('capsuleText').value.trim();
  if(!text||!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<today()){$('capsuleStatus').textContent='Choose today or a future date and write a note.';return;}
  state.capsules.unshift({id:crypto.randomUUID?.()||String(Date.now()),date,text});const ok=save();$('capsuleForm').reset();$('capsuleStatus').textContent=ok?'Your note is sealed on this browser.':'Note only saved for this session; local storage unavailable.';renderCapsules();
});
$('export').addEventListener('click',()=>{
  // Explicit export includes local notes, including sealed capsules; no data is transmitted.
  const blob=new Blob([JSON.stringify({version:2,exportedAt:new Date().toISOString(),...state},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='tree-fort-journal.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
document.addEventListener('keydown',e=>{
  if(!unlocked||e.repeat||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target.tagName))return;
  const key=e.key.toLowerCase();
  if(key==='n'||key==='g'){e.preventDefault();showRoom('machine');setMode(key==='n'?'normal':'goofy');drawMemory();}
  if(key==='escape'&&rooms!=='machine')showRoom('machine');
});
updateProgress();setMode('normal');
