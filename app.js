const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ');
const byId=id=>CONCEPTS.find(c=>c.id===id);
const off='<span class="tag">Information officielle</span>',arg='<span class="tag alt">Argument commercial</span>',tbc='<span class="tag warn">À confirmer</span>';
const paras=a=>a.map(p=>`<p>${esc(p)}</p>`).join('');
const speeches=o=>`<section class="card">${arg}<h3>En 20 secondes</h3><p>${esc(o.s20)}</p></section><section class="card">${arg}<h3>En 1 minute</h3>${paras(o.s60)}</section>`;
const tile=m=>`<a class="tile" data-c="${m.concept}" href="#modele/${m.id}"><figure><img src="${m.imgs[0]}" alt="${m.name}" loading="lazy"></figure><strong>${m.name}</strong><span>${esc(m.shape||m.size||('Titane, coloris '+(m.colour.match(/\d{4}/)||['à confirmer'])[0]))}</span></a>`;
const title=(t,s)=>`<div class="head"><h1>${t}</h1>${s?`<p class="lead">${s}</p>`:''}</div>`;
const band=(c,i)=>`<a class="band" data-c="${c.id}" href="#concept/${c.id}"><div><h2>${c.name}</h2><p>Ligne ${c.line}<br>${c.materials.join(', ')}</p></div><img src="img/${c.id}-${i}-2.jpg" alt="${c.name}"></a>`;

function home(){
 const items=[['collections','Explorer les collections','LOCK, KINETIC, RETRO, BLOCK, EXACT, MECH, PROFLEX'],['recherche','Rechercher une monture','Nom, référence, forme, matière'],['assistant','Assistant vendeur','Question libre, sans IA'],['arguments','Arguments de vente','20 secondes et 1 minute'],['questions','Questions clients','Réponses prêtes à dire'],['marque','La marque','Histoire et identité'],['formation','Se former','Quiz et à retenir']];
 return `<div class="hero"><h1>L'Assistant<br>Commercial</h1><p class="lead">Designed to make a difference.</p></div><div class="facade">${'<i></i>'.repeat(24)}<figure><img src="img/kinetic-3-1.jpg" alt="KINETIC 3"></figure></div><div class="bands">${band(CONCEPTS[2],2)}${band(CONCEPTS[1],3)}${band(CONCEPTS[0],2)}</div><div class="menu">${items.map(i=>`<a href="#${i[0]}"><strong>${i[1]}</strong><span>${i[2]}</span></a>`).join('')}</div>`;
}
function collections(){
 return title('Les collections','Collections de juillet et d’octobre 2026')+CONCEPTS.map(c=>`<section class="wing">${band(c,MODELS.find(m=>m.concept===c.id&&m.imgs.length>1).id.split('-')[1])}<div class="grid">${MODELS.filter(m=>m.concept===c.id).map(tile).join('')}</div></section>`).join('');
}
const factTable=c=>`<section class="card">${off}<dl>${c.facts.map(f=>`<dt>${f[0]}</dt><dd>${esc(f[1])}</dd>`).join('')}</dl></section>`;
function concept(id){
 const c=byId(id);if(!c)return home();
 return title(c.name,'Ligne '+c.line)+`<div class="grid">${MODELS.filter(m=>m.concept===id).map(tile).join('')}</div>`+factTable(c)+speeches(c);
}
function model(id){
 const m=MODELS.find(x=>x.id===id);if(!m)return home();const c=byId(m.concept);
 return title(m.name,`Ligne ${c.line} · <a href="#concept/${c.id}">concept ${c.name}</a>`)
 +`<figure class="stage" data-c="${c.id}"><img id="main" src="${m.imgs[0]}" alt="${m.name}"></figure><div class="thumbs">${m.imgs.map((u,i)=>`<button data-img="${u}" aria-label="Photo ${i+1}"><img src="${u}" alt=""></button>`).join('')}</div>${m.concept!=='lock'?`<p class="muted">Les photos montrent d’autres couleurs, dont le nom et le code sont ${tbc}</p>`:''}`
 +`<section class="card">${off}<dl><dt>Référence</dt><dd>${m.ref||tbc}</dd><dt>Style</dt><dd>${m.style||tbc}</dd><dt>Coloris nommé</dt><dd>${m.colour}</dd><dt>Matières</dt><dd>${c.materials.join(', ')}</dd><dt>Forme (d’après les photos)</dt><dd>${m.shape||tbc}</dd><dt>Taille</dt><dd>${m.size||tbc}</dd><dt>Prix</dt><dd>${tbc}</dd></dl></section>`+speeches(c);
}
function search(){
 const opt=(id,l,v)=>`<select id="${id}" aria-label="${l}"><option value="">${l}</option>${[...new Set(v.filter(Boolean))].map(x=>`<option>${x}</option>`).join('')}</select>`;
 return title('Rechercher une monture')+`<input id="q" type="search" placeholder="Nom, référence, coloris, forme…" aria-label="Recherche"><div class="filters">${opt('fl','Ligne',CONCEPTS.map(c=>c.line))}${opt('fm','Matière',CONCEPTS.flatMap(c=>c.materials))}${opt('fs','Style',MODELS.map(m=>m.style))}</div><p id="count" class="muted"></p><div id="res" class="grid"></div>`;
}
function filter(){
 const words=norm($('#q').value).split(/\s+/).filter(Boolean),l=$('#fl').value,mat=$('#fm').value,s=$('#fs').value;
 const r=MODELS.filter(m=>{const c=byId(m.concept);const hay=norm([m.name,m.ref,m.colour,m.shape,m.style,c.line,...c.materials,...c.facts.map(f=>f[1])].join(' '));return(!l||c.line===l)&&(!mat||c.materials.includes(mat))&&(!s||m.style===s)&&words.every(w=>hay.includes(w))});
 $('#count').textContent=r.length+(r.length>1?' modèles':' modèle');$('#res').innerHTML=r.map(tile).join('');
}
function args(){return title('Arguments de vente')+CONCEPTS.map(c=>`<h2><a href="#concept/${c.id}">${c.name}</a></h2>`+speeches(c)).join('')}
const answerCard=f=>`<section class="card"><h3>${esc(f.q)}</h3>${f.p?`${off}<p>${esc(f.p)}</p>`:''}${arg}<p>${esc(f.a)}</p><p class="say">« ${esc(f.m)} »</p></section>`;
function reply(text){
 const t=norm(text);
 if(/\bwoow\b/.test(t))return '<section class="card"><p>Cet assistant ne traite que Prodesign.</p></section>';
 if(/garantie|fabriqu|origine|poids|disponib|taille|dimension/.test(t)){
  const m=MODELS.find(x=>t.includes(norm(x.name)));
  return m&&m.size&&/taille|dimension/.test(t)?model_facts(m):`<section class="card">${tbc}<p>Cette information n’est pas confirmée par les sources officielles consultées. Ne l’annoncez pas au client.</p></section>`;
 }
 const scored=FAQ.map(f=>[f,f.k.filter(k=>t.includes(k)).reduce((s,k)=>s+k.length,0)]).sort((a,b)=>b[1]-a[1]);
 const m=MODELS.find(x=>t.includes(norm(x.name)));
 if(m)return model_facts(m);
 const c=CONCEPTS.find(x=>new RegExp('\\b'+norm(x.name)+'\\b').test(t));
 if(c&&/present|secondes|minute|parle|raconte/.test(t))return speeches(c);
 if(scored[0][1])return answerCard(scored[0][0]);
 if(c)return factTable(c)+speeches(c);
 if(/marque|prodesign|histoire|danois/.test(t))return speeches(BRAND);
 return `<section class="card">${tbc}<p>Je n’ai pas d’information validée sur cette question. Essayez avec LOCK, KINETIC, RETRO, BLOCK, EXACT, MECH, PROFLEX, le prix ou la marque.</p></section>`;
}
function model_facts(m){return `<section class="card">${off}<h3><a href="#modele/${m.id}">${m.name}</a></h3><p>Référence : ${m.ref||'à confirmer'}. ${m.style||'Style à confirmer'}. Coloris nommé : ${m.colour}. Taille : ${m.size||'à confirmer'}.</p></section>`}
function questions(){
 return title('Questions clients','Posez votre question ou choisissez-en une.')+`<form id="ask"><input id="qq" placeholder="Ex. : comment présenter KINETIC ?" aria-label="Votre question"><button class="go">Répondre</button></form><div id="ans" aria-live="polite"></div><div class="chips">${FAQ.map((f,i)=>`<button data-faq="${i}">${esc(f.q)}</button>`).join('')}</div>`;
}
function brand(){return title('La marque','As you are')+`<section class="card">${off}<ul>${BRAND.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></section>`+speeches(BRAND)}
function training(){
 return title('Se former')+`<section class="card"><h3>À retenir</h3><ul>${RETENIR.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></section><h2>Quiz</h2><p id="score" class="muted" aria-live="polite">0 / ${QUIZ.length}</p>${QUIZ.map((q,i)=>`<section class="card quiz" data-q="${i}"><h3>${i+1}. ${esc(q[0])}</h3><div class="chips">${q[1].map((a,j)=>`<button data-a="${j}">${esc(a)}</button>`).join('')}</div></section>`).join('')}`;
}
function sources(){return title('Sources')+`<section class="card"><ul>${SOURCES.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul><p class="muted">Photos officielles Prodesign. LOCK 4 : photos presse Design Eyewear Group (Mynewsdesk). LOCK 1 : photo officielle Prodesign. Les formes sont décrites d’après ces photos.</p></section>`}

const EX=['Présenter KINETIC en 30 secondes','Comment expliquer la conception de RETRO ?','Un client trouve la monture trop voyante','Détails techniques d’EXACT 2','Quel est le prix ?'];
const blk=(t,tg,x)=>`<section class="card">${tg}<h3>${t}</h3>${x}</section>`;
const ulf=a=>'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>';
const factsUl=c=>'<ul>'+c.facts.map(f=>`<li>${esc(f[0])} : ${esc(f[1])}</li>`).join('')+'</ul>';
function assistant(){return title('Assistant vendeur')+`<p class="lead">Il répond à partir des informations Prodesign de cette application, sans IA : citez un concept ou un modèle.</p><form id="ask2"><input id="aa" placeholder="Ex. : présenter KINETIC en 30 secondes" aria-label="Votre question" autocomplete="off"><button class="go">Répondre</button></form><div class="chips">${EX.map(x=>`<button type="button" data-ex="${esc(x)}">${esc(x)}</button>`).join('')}</div><div id="out" aria-live="polite"></div>`}
function assist(text){
 const t=norm(text),has=r=>r.test(t),long=has(/minute|longue|raconte|histoire/);
 const say=(o)=>long?`<p class="say">« ${o.s60.slice(1).map(esc).join('<br><br>')} »</p>`:`<p class="say">« ${esc(o.s20)} »</p>`;
 const three=(k,a,d,tg)=>(k?blk('1. Connaissance produit',tg||off,k):'')+blk('2. Argument commercial',arg,a)+blk('3. Discours vendeur',arg,d);
 const faq=f=>three(f.p?`<p>${esc(f.p)}</p>`:'',`<p>${esc(f.a)}</p>`,`<p class="say">« ${esc(f.m)} »</p>`);
 const mod=MODELS.find(x=>new RegExp('\\b'+norm(x.name)+'\\b').test(t));
 if(has(/\bwoow\b/))return blk('Hors périmètre',tbc,'<p>Cet assistant ne répond que sur Prodesign.</p>');
 if(has(/garantie|fabriqu|origine|poids|disponib/)||(has(/taille|dimension/)&&!(mod&&mod.size)))return blk('Donnée manquante',tbc,'<p>Cette information n’est pas confirmée par les sources officielles consultées. Ne l’annoncez pas au client.</p>');
 if(has(/prix|tarif|cout|\bcher\b|budget/))return blk('Donnée manquante',tbc,'<p>Aucun prix public confirmé. Ne pas l’annoncer au client ; vérifier auprès de Design Eyewear Group.</p>')+faq(FAQ[2]);
 const c=[...CONCEPTS].sort((x,y)=>y.name.length-x.name.length).find(x=>new RegExp('\\b'+norm(x.name)+'\\b').test(t));
 if(mod){const k=mod.concept?byId(mod.concept):null;return three(`<p><a href="#modele/${mod.id}">${mod.name}</a></p>`+ulf(['Référence : '+(mod.ref||'à confirmer'),'Style : '+(mod.style||'à confirmer'),'Coloris nommé : '+mod.colour,'Taille : '+(mod.size||'à confirmer')])+factsUl(k),`<p>${esc(k.s60[0])}</p>`,say(k))}
 const sc=FAQ.map(f=>[f,f.k.filter(w=>t.includes(w)).reduce((s,w)=>s+w.length,0)]).sort((a,b)=>b[1]-a[1])[0];
 const cAns=()=>three(`<p><a href="#concept/${c.id}">${c.name}</a></p>`+factsUl(c),`<p>${esc(c.s60[0])}</p>`,say(c));
 if(c&&has(/present|seconde|minute|parle|raconte/))return cAns();
 if(sc[1]&&!(c&&!sc[0].k.includes(norm(c.name))))return faq(sc[0]);
 if(c)return cAns();
 if(has(/marque|prodesign|histoire|danois|1973|aarhus/))return three(ulf(BRAND.facts),`<p>${esc(BRAND.s60[0])}</p>`,say(BRAND));
 return blk('Information à confirmer',tbc,'<p>Je n’ai pas d’information validée sur cette question. Précisez un concept (LOCK, KINETIC, RETRO, BLOCK, EXACT, MECH, PROFLEX A, PROFLEX ACE, PROFLEX T) ou un modèle.</p>')}
let good=0;
function render(){
 const [p,id]=location.hash.slice(1).split('/');
 const views={collections,recherche:search,assistant,arguments:args,questions,marque:brand,formation:training,sources,concept:()=>concept(id),modele:()=>model(id)};
 good=0;$('#app').innerHTML=(views[p]||home)();
 if(p==='recherche'){['q','fl','fm','fs'].forEach(i=>$('#'+i).addEventListener('input',filter));filter()}
 if(p==='assistant'){const run=()=>{const v=$('#aa').value.trim();if(v)$('#out').innerHTML=assist(v)};$('#ask2').addEventListener('submit',e=>{e.preventDefault();run()});document.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{$('#aa').value=b.dataset.ex;run()})}
 if(p==='questions')$('#ask').addEventListener('submit',e=>{e.preventDefault();const v=$('#qq').value.trim();if(v)$('#ans').innerHTML=reply(v)});
 document.querySelectorAll('[data-tab]').forEach(x=>x.toggleAttribute('aria-current',x.dataset.tab===p));
 window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.img)$('#main').src=b.dataset.img;
 if(b.dataset.faq){$('#ans').innerHTML=answerCard(FAQ[b.dataset.faq]);$('#ans').scrollIntoView({behavior:'smooth'})}
 if(b.dataset.a){const box=b.closest('.quiz');if(box.dataset.done)return;box.dataset.done=1;const q=QUIZ[box.dataset.q];box.querySelectorAll('button').forEach((x,j)=>{if(j===q[2])x.classList.add('ok')});if(+b.dataset.a===q[2])good++;else b.classList.add('ko');$('#score').textContent=good+' / '+QUIZ.length}
});
window.addEventListener('hashchange',render);render();
