const $=id=>document.getElementById(id);
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};

/* ---------- DATA ---------- */
const BTECH=[
 {n:"CSE / IT",d:"Computing, software and information systems.",t:["Data Structures","Algorithms","Operating Systems","DBMS","Computer Networks","Machine Learning"]},
 {n:"ECE",d:"Electronics and communication systems.",t:["Analog Circuits","Digital Electronics","Signals and Systems","Microprocessors","Communication Systems","VLSI"]},
 {n:"EEE",d:"Electrical power and machines.",t:["Circuit Theory","Electrical Machines","Power Systems","Control Systems","Power Electronics","Renewable Energy"]},
 {n:"Mechanical Engineering",d:"Design and manufacturing of mechanical systems.",t:["Thermodynamics","Fluid Mechanics","Strength of Materials","Machine Design","Heat Transfer","Manufacturing"]},
 {n:"Civil Engineering",d:"Infrastructure design and construction.",t:["Structural Analysis","Surveying","Concrete Technology","Geotechnical Engineering","Transportation Engineering","Environmental Engineering"]}
];
const MBBS=[
 {n:"Anatomy",d:"Structure of the human body.",t:["Gross anatomy","Histology","Embryology","Neuroanatomy"]},
 {n:"Physiology",d:"Functioning of body systems.",t:["Cardiovascular","Respiratory","Renal","Nervous system","Endocrine"]},
 {n:"Biochemistry",d:"Chemical processes in living organisms.",t:["Enzymes","Metabolism","Vitamins","Molecular biology"]},
 {n:"Pathology",d:"Causes and effects of disease.",t:["Cell injury","Inflammation","Neoplasia","Hematology"]},
 {n:"Pharmacology",d:"How drugs act in the body.",t:["Pharmacokinetics","Pharmacodynamics","Autonomic drugs","Antimicrobials"]},
 {n:"Microbiology",d:"Bacteria, viruses, fungi and parasites.",t:["Bacteriology","Virology","Mycology","Parasitology","Immunology"]},
 {n:"General Medicine",d:"Diagnosis and treatment of adult diseases.",t:["Cardiology","Respiratory medicine","Gastroenterology","Endocrinology","Neurology"]},
 {n:"General Surgery",d:"Operative treatment and surgical care.",t:["Wound healing","Trauma","Hernia","Abdominal surgery","Surgical infections"]}
];
const PROG=[["HTML","Website structure"],["CSS","Website design"],["JavaScript","Interactive features"],["Python","Programming and AI"],["Java","Application development"],["C and C++","Programming fundamentals"],["SQL","Database management"],["React","Modern frontend"],["Node.js","Backend development"]];

const QUIZ={
 "Programming":[
  {q:"Which language gives a website its structure?",o:["HTML","CSS","SQL"],a:0,e:"HTML defines the structure of a page."},
  {q:"Which language styles a website?",o:["Python","CSS","C"],a:1,e:"CSS controls design and layout."},
  {q:"Which adds interactivity in browsers?",o:["JavaScript","SQL","HTML"],a:0,e:"JavaScript runs in the browser."},
  {q:"Which language is used to query databases?",o:["CSS","React","SQL"],a:2,e:"SQL manages relational data."},
  {q:"Which runs JavaScript on the server?",o:["Node.js","Java","CSS"],a:0,e:"Node.js is a JavaScript runtime for backend work."}],
 "BTech":[
  {q:"Which data structure works on LIFO?",o:["Queue","Stack","Tree"],a:1,e:"A stack is Last In, First Out."},
  {q:"Which law relates voltage, current and resistance?",o:["Ohm's law","Newton's law","Hooke's law"],a:0,e:"V = I × R."},
  {q:"Which subject deals with heat and work?",o:["Surveying","Thermodynamics","VLSI"],a:1,e:"Thermodynamics studies energy, heat and work."},
  {q:"Which material is made from cement, sand and aggregate?",o:["Steel","Concrete","Brick"],a:1,e:"Concrete is the mix of cement, sand, aggregate and water."},
  {q:"Which device amplifies an electronic signal?",o:["Transistor","Resistor","Fuse"],a:0,e:"Transistors can amplify and switch signals."}],
 "MBBS":[
  {q:"Which subject studies the structure of the body?",o:["Anatomy","Physiology","Pharmacology"],a:0,e:"Anatomy covers body structure."},
  {q:"Which subject studies drug action?",o:["Pathology","Pharmacology","Surgery"],a:1,e:"Pharmacology deals with drugs and their effects."},
  {q:"Which subject covers bacteria and viruses?",o:["Microbiology","Biochemistry","Anatomy"],a:0,e:"Microbiology studies microorganisms."},
  {q:"Which organ pumps blood?",o:["Liver","Heart","Kidney"],a:1,e:"The heart pumps blood around the body."},
  {q:"Which subject studies disease processes?",o:["Pathology","Physiology","Anatomy"],a:0,e:"Pathology studies causes and effects of disease."}]
};

/* ---------- NAV / THEME ---------- */
function go(p){
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.dataset.p===p));
  document.querySelectorAll('section').forEach(s=>s.classList.toggle('active',s.id===p));
  if(p==='home')stats();
}
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{$('search').value='';go(a.dataset.p)});
function setTheme(t){document.documentElement.dataset.theme=t;$('themeBtn').textContent=t==='dark'?'☀️ Light':'🌙 Dark';store.set('theme',t)}
$('themeBtn').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
setTheme(store.get('theme','dark'));

/* ---------- SUBJECT CARDS + MODAL ---------- */
function openSub(s,tag){
  $('mTag').textContent=tag;$('mTitle').textContent=s.n;$('mDesc').textContent=s.d;
  $('mTopics').innerHTML='';
  s.t.forEach(x=>{const li=document.createElement('li');li.textContent=x;$('mTopics').appendChild(li)});
  $('modal').style.display='flex';
}
function card(s,tag){
  const c=document.createElement('div');c.className='card clickable';
  const h=document.createElement('h3');h.textContent=s.n;
  const p=document.createElement('p');p.textContent=s.d;
  c.append(h,p);c.onclick=()=>openSub(s,tag);return c;
}
BTECH.forEach(s=>$('btGrid').appendChild(card(s,'BTech')));
MBBS.forEach(s=>$('mbGrid').appendChild(card(s,'MBBS')));
PROG.forEach(r=>{const tr=document.createElement('tr');r.forEach(x=>{const td=document.createElement('td');td.textContent=x;tr.appendChild(td)});$('progTable').appendChild(tr)});

/* ---------- SEARCH ---------- */
$('search').addEventListener('input',e=>{
  const v=e.target.value.trim().toLowerCase();
  if(!v){go('home');return}
  document.querySelectorAll('section').forEach(s=>s.classList.toggle('active',s.id==='results'));
  const g=$('resGrid');g.innerHTML='';let n=0;
  const hit=(s,tag)=>{
    if((s.n+' '+s.d+' '+s.t.join(' ')).toLowerCase().includes(v)){g.appendChild(card(s,tag));n++}
  };
  BTECH.forEach(s=>hit(s,'BTech'));MBBS.forEach(s=>hit(s,'MBBS'));
  PROG.forEach(r=>hit({n:r[0],d:r[1],t:[r[1]]},'Programming'));
  if(!n){const p=document.createElement('p');p.textContent='No matches found.';g.appendChild(p)}
});

/* ---------- QUIZ ---------- */
let score=store.get('score',0),total=store.get('total',0),list=[],qi=0,answered=false;
Object.keys(QUIZ).forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent=k;$('cat').appendChild(o)});
function showScore(){$('score').textContent=score;$('total').textContent=total}
function startQuiz(){list=[...QUIZ[$('cat').value]].sort(()=>Math.random()-.5);qi=-1;nextQ()}
function nextQ(){
  qi++;
  if(qi>=list.length){startQuiz();return}
  answered=false;$('explain').textContent='';
  const x=list[qi];
  $('q').textContent=x.q;
  $('qcount').textContent='Question '+(qi+1)+' of '+list.length;
  $('qbar').style.width=((qi+1)/list.length*100)+'%';
  const box=$('opts');box.innerHTML='';
  x.o.forEach((t,i)=>{
    const b=document.createElement('button');b.className='opt';b.textContent=t;
    b.onclick=()=>{
      if(answered)return;answered=true;total++;
      if(i===x.a){score++;b.classList.add('right');$('explain').textContent='✅ Correct! '+x.e}
      else{b.classList.add('wrong');box.children[x.a].classList.add('right');$('explain').textContent='❌ Not quite. '+x.e}
      store.set('score',score);store.set('total',total);showScore();
    };
    box.appendChild(b);
  });
}
function resetScore(){score=0;total=0;store.set('score',0);store.set('total',0);showScore()}
showScore();startQuiz();

/* ---------- SLIDING PUZZLE ---------- */
let tiles=[1,2,3,4,5,6,7,8,0],moves=0,bestP=store.get('bestP',null);
function drawP(){
  const el=$('puzzle');el.innerHTML='';
  tiles.forEach((n,i)=>{
    const d=document.createElement('div');d.className='tile'+(n?'':' empty');d.textContent=n||'';
    d.onclick=()=>move(i);el.appendChild(d);
  });
  $('moves').textContent=moves;$('best').textContent=bestP??'-';
  const solved=tiles.slice(0,8).every((v,i)=>v===i+1);
  $('win').textContent=solved&&moves>0?'🎉 Solved!':'';
  if(solved&&moves>0&&(bestP===null||moves<bestP)){bestP=moves;store.set('bestP',bestP);$('best').textContent=bestP}
}
function move(i){
  const z=tiles.indexOf(0);
  if(Math.abs(Math.floor(i/3)-Math.floor(z/3))+Math.abs(i%3-z%3)===1){
    [tiles[i],tiles[z]]=[tiles[z],tiles[i]];moves++;drawP();
  }
}
function shuffle(){
  tiles=[1,2,3,4,5,6,7,8,0];
  for(let k=0;k<200;k++){
    const z=tiles.indexOf(0),r=Math.floor(z/3),c=z%3,n=[];
    if(r>0)n.push(z-3);if(r<2)n.push(z+3);if(c>0)n.push(z-1);if(c<2)n.push(z+1);
    const j=n[Math.floor(Math.random()*n.length)];
    [tiles[j],tiles[z]]=[tiles[z],tiles[j]];
  }
  moves=0;drawP();
}
shuffle();

/* ---------- MEMORY MATCH ---------- */
let deck=[],open=[],lock=false,mm=0,bestM=store.get('bestM',null);
function initMem(){
  const s=['🧠','💊','🧬','💻','⚡','🔬','🦴','🧪'];
  deck=[...s,...s].sort(()=>Math.random()-.5).map(v=>({v,s:0}));
  open=[];lock=false;mm=0;$('mwin').textContent='';drawM();
}
function drawM(){
  const el=$('mem');el.innerHTML='';
  deck.forEach((c,i)=>{
    const d=document.createElement('div');
    d.className='mc'+(c.s===1?' open':c.s===2?' done':'');
    d.textContent=c.s?c.v:'?';
    d.onclick=()=>flip(i);el.appendChild(d);
  });
  $('mmoves').textContent=mm;$('mbest').textContent=bestM??'-';
}
function flip(i){
  if(lock||deck[i].s)return;
  deck[i].s=1;open.push(i);drawM();
  if(open.length===2){
    mm++;lock=true;
    const [a,b]=open;
    setTimeout(()=>{
      if(deck[a].v===deck[b].v){deck[a].s=deck[b].s=2}
      else{deck[a].s=deck[b].s=0}
      open=[];lock=false;drawM();
      if(deck.every(c=>c.s===2)){
        $('mwin').textContent='🎉 You won!';
        if(bestM===null||mm<bestM){bestM=mm;store.set('bestM',bestM);$('mbest').textContent=bestM}
      }
    },700);
  }
}
initMem();

/* ---------- HOME STATS ---------- */
function stats(){
  $('hScore').textContent=score;$('hAns').textContent=total;
  $('hPuz').textContent=bestP??'-';$('hMem').textContent=bestM??'-';
}
stats();

/* ---------- BLOG ---------- */
let posts=store.get('posts',[]);
function render(){
  const box=$('posts');box.innerHTML='';
  posts.forEach((p,i)=>{
    const c=document.createElement('div');c.className='card';c.style.marginBottom='14px';
    const h=document.createElement('h3');h.textContent=p.title;
    const t=document.createElement('p');t.textContent=p.body;
    const d=document.createElement('small');d.textContent=p.date;
    const b=document.createElement('button');b.textContent='Delete';b.onclick=()=>{posts.splice(i,1);store.set('posts',posts);render()};
    c.append(h,t,d,document.createElement('br'),b);box.appendChild(c);
  });
}
function addPost(){
  const t=$('title'),b=$('body');
  if(!t.value.trim()||!b.value.trim())return;
  posts.unshift({title:t.value.trim(),body:b.value.trim(),date:new Date().toLocaleString()});
  store.set('posts',posts);t.value='';b.value='';render();
}
render();
