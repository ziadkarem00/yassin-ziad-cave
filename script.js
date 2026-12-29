'use strict';
const $=id=>document.getElementById(id);
const db=new Map(memories.map(m=>[m.id,m]));
const storageKey='tree-fort-memory-machine-v2', rare=m=>/hidden\s+(?:sad\s+)?gem/i.test(m.caption);
let state={seen:[],favorites:[],notes:{},capsules:[],score:{correct:0,total:0},night:false,classic:false};
try {
 const raw=JSON.parse(localStorage.getItem(storageKey)||'null');
 if(raw&&typeof raw==='object'){
  for(const k of ['seen','favorites'])if(Array.isArray(raw[k]))state[k]=[...new Set(raw[k].filter(id=>db.has(id)))];
  if(raw.notes&&typeof raw.notes==='object')for(const [id,v] of Object.entries(raw.notes))if(db.has(id)&&typeof v==='string')state.notes[id]=v.slice(0,1000);
  if(Array.isArray(raw.capsules))state.capsules=raw.capsules.filter(c=>c&&typeof c.id==='string'&&typeof c.text==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(c.date)).map(c=>({id:c.id,text:c.text.slice(0,2000),date:c.date}));
  if(raw.score&&Number.isSafeInteger(raw.score.correct)&&Number.isSafeInteger(raw.score.total)&&raw.score.correct>=0&&raw.score.correct<=raw.score.total)state.score=raw.score;
  state.night=raw.night===true;state.classic=raw.classic===true;
 }
}catch{}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(state));return true;}catch{return false;}}
let unlocked=false,busy=false,generation=0,current=null,history=[],quizToken=0,lastQuiz=null;
const decks=new Map(),failed=new Set(),journal=$('journal'),music=$('bg-music'),vinyl=$('vinyl');
const shuffle=arr=>{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pool=type=>memories.filter(m=>!failed.has(m.id)&&(type==='hidden'?rare(m):type==='favorites'?state.favorites.includes(m.id):m.type===type));
function getDeck(type){
 const allowed=pool(type).map(m=>m.id);
 let deck=(decks.get(type)||[]).filter(id=>allowed.includes(id));
 if(!deck.length){
  const unseen=allowed.filter(id=>!state.seen.includes(id));deck=shuffle(unseen.length?unseen:allowed);
  if(deck.length>1&&deck.at(-1)===current?.id)[deck[0],deck[deck.length-1]]=[deck.at(-1),deck[0]];
 }
 decks.set(type,deck);return deck;
}
function loadImage(src){return new Promise((resolve,reject)=>{const image=new Image();let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);image.onload=image.onerror=null;ok?resolve(image):reject(new Error('Unavailable'));};const timer=setTimeout(()=>finish(false),12000);image.onload=()=>finish(true);image.onerror=()=>finish(false);image.src=src;});}
function controls(){for(const id of ['btnNormal','btnGoofy'])$(id).disabled=busy;}
function report(message){$('journalStatus').textContent=message;}
function visibleMemory(m,previous=false){
 if(current&&current.id!==m.id&&!previous)history.push(current.id);
 current=m;if(!state.seen.includes(m.id)){state.seen.push(m.id);save();}
 const image=$('memoryImage');image.alt=(m.type==='goofy'?'Goofy memory ':'Memory ')+m.num;
 $('placeholder').style.display='none';image.classList.remove('hidden','fade-in');image.src=m.src;void image.offsetWidth;image.classList.add('fade-in');
 $('storyText').textContent=m.caption;$('storyContainer').classList.add('visible');
 $('imageContainer').classList.remove('shake');if(m.type==='goofy'){void $('imageContainer').offsetWidth;$('imageContainer').classList.add('shake');}
 refreshJournal();
}
async function unlockMemory(type){
 if(!unlocked||busy)return;
 const deck=getDeck(type);if(!deck.length){report('No memories available in this collection.');return;}
 busy=true;controls();const token=++generation;
 $('imageContainer').classList.add('loading');
 while(deck.length&&token===generation){
   const m=db.get(deck.pop());
   try{await loadImage(m.src);if(token!==generation||!unlocked)return;visibleMemory(m);break;}
   catch{failed.add(m.id);}
 }
 if(token!==generation)return;
 $('imageContainer').classList.remove('loading');busy=false;controls();
 if(!current){$('placeholder').querySelector('.placeholder-text').textContent='Try another button!';}
}
async function showSpecific(id,previous=false){
 if(!unlocked||busy||!db.has(id))return;
 const token=++generation;busy=true;controls();$('imageContainer').classList.add('loading');
 const m=db.get(id);try{await loadImage(m.src);if(token===generation){visibleMemory(m,previous);for(const [key,deck] of decks)decks.set(key,deck.filter(x=>x!==id));}}
 catch{failed.add(id);report('That photo is temporarily unavailable.');}
 if(token===generation){busy=false;controls();$('imageContainer').classList.remove('loading');}
}
function syncMusic(){vinyl.classList.toggle('spinning',!music.paused);vinyl.setAttribute('aria-pressed',String(!music.paused));vinyl.setAttribute('aria-label',music.paused?'Play music':'Pause music');}
music.addEventListener('play',syncMusic);music.addEventListener('pause',syncMusic);
function toggleMusic(){if(!unlocked)return;if(music.paused)music.play().catch(()=>{});else music.pause();}
vinyl.addEventListener('click',toggleMusic);vinyl.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleMusic();}});
function attemptUnlock(){
 if(!CORRECT_DATES.includes($('passcodeInput').value.trim())){
  $('passcodeInput').classList.add('shake');$('lockError').textContent='❌ Wrong Date! Try again!';setTimeout(()=>$('passcodeInput').classList.remove('shake'),500);return;
 }
 unlocked=true;$('lockScreen').classList.add('unlocked');$('mainSite').classList.add('visible');$('lockError').textContent='';$('passcodeInput').value='';
 music.play().catch(()=>{});$('btnNormal').focus({preventScroll:true});
}
$('passcodeBtn').addEventListener('click',attemptUnlock);
$('passcodeInput').addEventListener('keydown',e=>{if(e.key==='Enter')attemptUnlock()});
$('btnNormal').addEventListener('click',()=>unlockMemory('normal'));$('btnGoofy').addEventListener('click',()=>unlockMemory('goofy'));
const heartEmojis=['❤️','💖','💕','💗','💝','☕','🦉','🌹','👑'];
$('basmalaZone').addEventListener('click',e=>{const r=$('basmalaZone').getBoundingClientRect();for(let i=0;i<8;i++){
 const heart=document.createElement('span');heart.className='floating-heart';heart.textContent=heartEmojis[Math.floor(Math.random()*heartEmojis.length)];
 heart.style.left=((e.clientX||r.left+r.width/2)+(Math.random()-.5)*100)+'px';heart.style.top=(e.clientY||r.top+r.height/2)+'px';
 heart.style.fontSize=(1.2+Math.random()*1.5)+'rem';heart.style.animationDelay=Math.random()*.4+'s';$('heartContainer').append(heart);setTimeout(()=>heart.remove(),2500);
}});
function theme(){document.body.classList.toggle('night',state.night);$('nightToggle').setAttribute('aria-pressed',String(state.night));}
theme();$('nightToggle').addEventListener('click',()=>{state.night=!state.night;theme();save();});
function openJournal(){if(!unlocked||journal.open)return;refreshJournal();journal.showModal();}
function closeJournal(){if(journal.open)journal.close();}
$('journalOpen').addEventListener('click',openJournal);$('journalClose').addEventListener('click',closeJournal);
journal.addEventListener('click',e=>{if(e.target===journal){const r=journal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeJournal();}});
function page(name){for(const button of journal.querySelectorAll('[data-page]')){const active=button.dataset.page===name;button.setAttribute('aria-pressed',String(active));$(button.dataset.page+'Page').hidden=!active;}if(name==='collection')renderArchive();if(name==='capsule')renderCapsules();}
for(const btn of journal.querySelectorAll('[data-page]'))btn.addEventListener('click',()=>page(btn.dataset.page));
function refreshJournal(){
 $('journalCount').textContent=state.seen.length+' / '+memories.length+' memories discovered · '+state.favorites.length+' favorites';
 $('drawFavorite').disabled=!pool('favorites').length;$('previousMemory').disabled=!history.length;
 $('currentStory').textContent=current?current.caption:'Draw a memory before writing a note.';$('currentStory').dir='auto';
 $('favoriteToggle').disabled=$('memoryNote').disabled=$('saveNote').disabled=!current;
 const loved=!!current&&state.favorites.includes(current.id);$('favoriteToggle').textContent=loved?'♥ Favorite saved':'♡ Save favorite';$('favoriteToggle').setAttribute('aria-pressed',String(loved));$('memoryNote').value=current?state.notes[current.id]||'':'';
 $('quizScore').textContent=state.score.correct+' correct / '+state.score.total;
 renderArchive();renderCapsules();
}
function renderArchive(){
 const list=$('archiveList');list.replaceChildren();const q=$('archiveSearch').value.trim().toLocaleLowerCase(),filter=$('archiveFilter').value;
 const shown=memories.filter(m=>state.seen.includes(m.id)&&(filter==='all'||(filter==='favorites'?state.favorites.includes(m.id):filter==='hidden'?rare(m):m.type===filter))&&(!q||(m.caption+' '+(state.notes[m.id]||'')).toLocaleLowerCase().includes(q)));
 if(!shown.length){const li=document.createElement('li');li.textContent=state.seen.length?'No matching memories.':'Your discovered memories will appear here.';list.append(li);return;}
 for(const m of shown){const li=document.createElement('li'),btn=document.createElement('button');btn.type='button';btn.className='ink-button';btn.dir='auto';btn.textContent=(state.favorites.includes(m.id)?'♥ ':'')+m.caption+' · '+m.type+' #'+m.num;btn.addEventListener('click',()=>{closeJournal();showSpecific(m.id);});li.append(btn);list.append(li);}
}
$('archiveSearch').addEventListener('input',renderArchive);$('archiveFilter').addEventListener('change',renderArchive);
$('favoriteToggle').addEventListener('click',()=>{if(!current)return;if(state.favorites.includes(current.id))state.favorites=state.favorites.filter(id=>id!==current.id);else state.favorites.push(current.id);report(save()?'Favorite updated.':'Saved for this session.');refreshJournal();});
$('saveNote').addEventListener('click',()=>{if(!current)return;const note=$('memoryNote').value.trim();if(note)state.notes[current.id]=note;else delete state.notes[current.id];report(save()?'Note saved.':'Saved for this session.');renderArchive();});
$('drawGem').addEventListener('click',()=>{closeJournal();unlockMemory('hidden')});$('drawFavorite').addEventListener('click',()=>{closeJournal();unlockMemory('favorites')});
$('previousMemory').addEventListener('click',()=>{if(history.length){const id=history.pop();closeJournal();showSpecific(id,true);}});
$('quizNext').addEventListener('click',async()=>{
 const token=++quizToken;const btn=$('quizNext');btn.disabled=true;$('quizAnswers').replaceChildren();$('quizPicture').hidden=true;$('quizResult').textContent='Finding a crashout…';let m=null;
 for(const item of shuffle(pool('goofy').filter(x=>x.id!==lastQuiz))){try{await loadImage(item.src);if(token!==quizToken||!unlocked)return;m=item;break;}catch{failed.add(item.id);}}
 if(token!==quizToken)return;if(!m){$('quizResult').textContent='No photos available.';btn.disabled=false;return;}
 lastQuiz=m.id;$('quizPicture').src=m.src;$('quizPicture').hidden=false;$('quizResult').textContent='What happened here?';
 let answered=false;const choices=shuffle([m.caption,...shuffle([...new Set(pool('goofy').map(x=>x.caption).filter(x=>x!==m.caption))]).slice(0,3)]);
 for(const answer of choices){const b=document.createElement('button');b.type='button';b.className='ink-button quiz-answer';b.dir='auto';b.textContent=answer;b.addEventListener('click',()=>{if(answered)return;answered=true;const correct=answer===m.caption;state.score.total++;if(correct)state.score.correct++;if(!state.seen.includes(m.id))state.seen.push(m.id);save();
 for(const option of $('quizAnswers').children){option.disabled=true;if(option.textContent===m.caption)option.classList.add('correct');}if(!correct)b.classList.add('wrong');$('quizResult').textContent=correct?'Certified legend!':'Not quite. Correct context highlighted.';btn.textContent='Next round';btn.disabled=false;refreshJournal();});$('quizAnswers').append(b);}
});
function today(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
$('capsuleDate').min=today();
function renderCapsules(){const list=$('capsuleList');list.replaceChildren();for(const c of state.capsules){const li=document.createElement('li'),date=document.createElement('strong'),note=document.createElement('p');date.textContent=(c.date<=today()?'Opened ':'Sealed until ')+c.date;note.textContent=c.date<=today()?c.text:'A note waiting for its moment.';note.dir='auto';li.append(date,note);list.append(li);}}
$('capsuleForm').addEventListener('submit',e=>{e.preventDefault();const date=$('capsuleDate').value,text=$('capsuleText').value.trim();if(!text||!date||date<today())return;state.capsules.unshift({id:crypto.randomUUID?.()||String(Date.now()),date,text});report(save()?'Capsule sealed.':'Saved for this session.');e.target.reset();renderCapsules();});
$('exportJournal').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({version:2,exportedAt:new Date().toISOString(),...state},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='tree-fort-journal.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$('relock').addEventListener('click',()=>{closeJournal();unlocked=false;generation++;quizToken++;busy=false;controls();music.pause();$('mainSite').classList.remove('visible');$('lockScreen').classList.remove('unlocked');$('quizNext').disabled=false;$('quizAnswers').replaceChildren();$('quizPicture').hidden=true;$('quizResult').textContent='';$('passcodeInput').focus();});
document.addEventListener('keydown',e=>{if(!unlocked||journal.open||e.repeat||e.ctrlKey||e.altKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(k==='n'||k==='g'){e.preventDefault();unlockMemory(k==='n'?'normal':'goofy');}if(k==='j'){e.preventDefault();openJournal();}});
