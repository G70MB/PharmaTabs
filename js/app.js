/* PharmaTabs – 100% static, free. Data lives in this browser (localStorage); use ⋯ menu to export/import backups. */
const PH='3e974936e184f34e6538f392e12d990a003d76fbf27fe1235478f2db3eac2ced',KEY='pharmatabs_v1',NOTE="Details not preloaded - add them as per the doctor's prescription.";
const $=s=>document.querySelector(s),uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ENZ='Pancreatic enzyme (pancrelipase) that replaces digestive enzymes when the pancreas does not make enough.';
const ENZH='Take with meals or snacks exactly as prescribed. Swallow whole with plenty of fluid; do not crush or chew.';
const SEED=[['Creon 25000',ENZ,ENZH],['Creon 10000',ENZ,ENZH],['Panlipase 25000',ENZ,ENZH],['Panlipase',ENZ,ENZH],['Enzar Forte'],['Finax'],['Antoxipan'],['Antoxid'],
['Dobisil 500 mg','Contains calcium dobesilate, used for certain blood-vessel (vascular) conditions.','Take exactly as prescribed by your doctor.'],
['Me 12','Methylcobalamin (vitamin B12) supplement used to treat or prevent B12 deficiency and support nerve health.','Take exactly as prescribed by your doctor.']];
const mk=()=>SEED.map(([name,why=NOTE,how=NOTE])=>({id:uid(),name,why,how,note:'',img:''}));
const init=()=>{const t={id:uid(),name:'Home',tablets:mk()};return{tabs:[t],act:t.id,sel:t.tablets[0].id}};
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch{}S=S?.tabs?.length?S:init();
let admin=sessionStorage.getItem('adm')==='1';
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const tab=()=>S.tabs.find(t=>t.id===S.act)||S.tabs[0];
const tb=()=>tab().tablets.find(x=>x.id===S.sel);
const pill=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;
return 'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" rx="24" fill="hsl(${h},60%,94%)"/><g transform="rotate(-35 100 100)"><rect x="35" y="72" width="130" height="56" rx="28" fill="hsl(${h},65%,55%)"/><path d="M100 72h37a28 28 0 010 56h-37z" fill="#fff"/></g></svg>`)};
const toast=t=>{const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2200)};
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const img=f=>new Promise(r=>{const i=new Image;i.onload=()=>{const k=Math.min(1,400/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.8))};i.src=URL.createObjectURL(f)});
const close=()=>{$('#modal').hidden=true};
function modal(h){const m=$('#modal');m.innerHTML=`<div class="box">${h}</div>`;m.hidden=false;m.onclick=e=>{if(e.target===m)close()};return m}
function form(title,fs,ok='Save'){return new Promise(r=>{
  const m=modal(`<h3>${title}</h3><form>${fs.map(f=>`<label>${f.l}${f.t==='area'?`<textarea name="${f.k}" rows="4">${esc(f.v)}</textarea>`:`<input name="${f.k}" type="${f.t||'text'}" ${f.t==='file'?'accept="image/*"':`value="${esc(f.v)}"`} ${f.req?'required':''} autocomplete="off">`}</label>`).join('')}<div class="row"><button type="button" class="btn ghost" id="x">Cancel</button><button class="btn">${ok}</button></div></form>`);
  const fm=m.querySelector('form');fm.querySelector('input,textarea').focus();
  m.querySelector('#x').onclick=()=>{close();r(null)};
  fm.onsubmit=async e=>{e.preventDefault();const o={};for(const f of fs){const el=fm.elements[f.k];o[f.k]=f.t==='file'?(el.files[0]?await img(el.files[0]):''):el.value.trim()}close();r(o)}})}
async function auth(){if(admin)return true;
  const o=await form('🔒 Password required',[{k:'p',l:'Enter admin password',t:'password',req:1}],'Unlock');if(!o)return false;
  if(!crypto.subtle){alert('Please open the site over https:// (GitHub Pages) or localhost.');return false}
  if(await sha(o.p)===PH){admin=true;sessionStorage.setItem('adm','1');draw();toast('Admin mode ON');return true}
  alert('Wrong password');return false}
const toggle=async()=>{if(admin){admin=false;sessionStorage.removeItem('adm');draw();toast('Admin mode OFF')}else auth()};

function draw(){const a=$('#admin');a.textContent=admin?'🔓 Admin ON':'🔒 Admin';a.classList.toggle('on',admin);
  $('#tabs').innerHTML=S.tabs.map(t=>`<div class="tab${t.id===S.act?' act':''}" data-id="${t.id}" title="Double-click to rename"><span>${esc(t.name)}</span>${S.tabs.length>1?`<b class="x" data-x="${t.id}">×</b>`:''}</div>`).join('')+'<button class="plus" id="plus" title="New person tab">+</button>';
  list();view()}
function list(){const q=$('#q').value.toLowerCase();
  $('#list').innerHTML=tab().tablets.filter(x=>x.name.toLowerCase().includes(q)).map(x=>`<li data-id="${x.id}" class="${x.id===S.sel?'act':''}"><img src="${x.img||pill(x.name)}" alt=""><span>${esc(x.name)}</span></li>`).join('')||'<li class="empty">No tablets</li>'}
function view(){const x=tb(),v=$('#view');if(!x){v.innerHTML='<div class="empty">Select or add a tablet</div>';return}
  v.innerHTML=`<article class="card"><img class="hero" src="${x.img||pill(x.name)}" alt="${esc(x.name)}"><div><h1>${esc(x.name)}</h1><h2>Why use this tablet</h2><p>${esc(x.why)}</p><h2>How to use</h2><p>${esc(x.how)}</p>${x.note?`<h2>Notes</h2><p>${esc(x.note)}</p>`:''}<p class="warn">⚠ For information only. Always follow your doctor's prescription and the pack label.</p><div class="row"><button class="btn" id="ed">✏️ Edit</button><button class="btn danger" id="del">🗑 Delete</button></div></div></article>`}

const tf=x=>[{k:'name',l:'Tablet name',v:x?.name,req:1},{k:'why',l:'Why use this tablet',t:'area',v:x?.why},{k:'how',l:'How to use',t:'area',v:x?.how},{k:'note',l:'Notes / precautions (optional)',t:'area',v:x?.note},{k:'img',l:'Photo (optional'+(x?', empty = keep current':'')+')',t:'file'}];
async function addTab(){if(!await auth())return;const o=await form('New person',[{k:'name',l:'Person name',req:1}],'Create');if(!o)return;
  const t={id:uid(),name:o.name,tablets:mk()};S.tabs.push(t);S.act=t.id;S.sel=t.tablets[0].id;save();draw()}
async function delTab(id){if(!await auth()||!confirm('Delete this person and all their tablets?'))return;S.tabs=S.tabs.filter(t=>t.id!==id);if(S.act===id){S.act=S.tabs[0].id;S.sel=tab().tablets[0]?.id}save();draw()}
async function addTablet(){if(!await auth())return;const o=await form('Add tablet to '+esc(tab().name),tf(),'Add');if(!o)return;
  const x={id:uid(),...o};tab().tablets.push(x);S.sel=x.id;save();draw()}
async function editTablet(){const x=tb();if(!x||!await auth())return;const o=await form('Edit tablet',tf(x));if(!o)return;
  const i=o.img;delete o.img;Object.assign(x,o);if(i)x.img=i;save();draw()}
async function delTablet(){const x=tb();if(!x||!await auth()||!confirm('Delete '+x.name+'?'))return;const t=tab();t.tablets=t.tablets.filter(y=>y.id!==x.id);S.sel=t.tablets[0]?.id;save();draw()}

function sendUI(){const t=tab();
  const m=modal(`<h3>Send medicines · ${esc(t.name)}</h3><form><div class="chk">${t.tablets.map(x=>`<label><input type="checkbox" value="${x.id}">${esc(x.name)}</label>`).join('')}</div><label>Send via<select name="ch"><option value="mail">Email</option><option value="sms">SMS / Phone message</option><option value="wa">WhatsApp</option></select></label><label>Receiver (email address, or phone number with country code)<input name="to" required></label><div class="row"><button type="button" class="btn ghost" id="x">Cancel</button><button class="btn">Send</button></div></form><p class="hint">This opens your own Email / Messages / WhatsApp app with the message ready – no paid service needed. Press send there.</p>`);
  m.querySelector('#x').onclick=close;
  m.querySelector('form').onsubmit=e=>{e.preventDefault();const f=e.target,ids=[...f.querySelectorAll('.chk input:checked')].map(i=>i.value);
    if(!ids.length)return alert('Select at least one medicine');
    const L=t.tablets.filter(x=>ids.includes(x.id)).map((x,i)=>`${i+1}. ${x.name}`+(x.why!==NOTE?`\n   Why: ${x.why}`:'')+(x.how!==NOTE?`\n   How: ${x.how}`:'')).join('\n\n');
    const body=`Medicines for ${t.name}:\n\n${L}`,e1=encodeURIComponent(body),to=f.to.value.trim(),ch=f.ch.value;
    const url=ch==='mail'?`mailto:${to}?subject=${encodeURIComponent('Medicines for '+t.name)}&body=${e1}`:ch==='sms'?`sms:${to}?body=${e1}`:`https://wa.me/${to.replace(/\D/g,'')}?text=${e1}`;
    close();window.open(url,ch==='wa'?'_blank':'_self')}}
function menu(){const m=modal('<h3>Backup & restore</h3><div class="col"><button class="btn" id="ex">⬇ Export backup (JSON)</button><button class="btn" id="im">⬆ Import backup</button><button class="btn danger" id="rs">♻ Reset to sample data</button><button class="btn ghost" id="x">Close</button></div><p class="hint">Data is stored in this browser. Export a backup to move it to another device.</p>');
  m.querySelector('#x').onclick=close;
  m.querySelector('#ex').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='pharmatabs-backup.json';a.click()};
  m.querySelector('#im').onclick=async()=>{close();if(!await auth())return;const i=document.createElement('input');i.type='file';i.accept='.json';
    i.onchange=async()=>{try{const d=JSON.parse(await i.files[0].text());if(!d.tabs?.length)throw 0;S=d;save();draw();toast('Imported')}catch{alert('Invalid backup file')}};i.click()};
  m.querySelector('#rs').onclick=async()=>{close();if(await auth()&&confirm('Erase everything and restore sample data?')){S=init();save();draw()}}}

document.addEventListener('click',async e=>{const t=e.target,id=s=>t.closest(s)?.dataset.id;
  if(t.closest('#plus'))return addTab();
  if(t.closest('[data-x]'))return delTab(t.closest('[data-x]').dataset.x);
  if(id('.tab')){S.act=id('.tab');S.sel=tab().tablets[0]?.id;save();return draw()}
  if(id('#list li')){S.sel=id('#list li');save();list();return view()}
  const b=t.closest('button');if(b)({admin:toggle,menu,addT:addTablet,send:sendUI,ed:editTablet,del:delTablet})[b.id]?.()});
document.addEventListener('dblclick',async e=>{const el=e.target.closest('.tab');if(!el||!await auth())return;
  const t=S.tabs.find(x=>x.id===el.dataset.id),o=await form('Rename person',[{k:'name',l:'Person name',v:t.name,req:1}]);if(o){t.name=o.name;save();draw()}});
$('#q').oninput=list;draw();
