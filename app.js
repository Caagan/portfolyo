const groups={oyunlar:{title:'Oyunlar',sub:'Oynanış, bölüm tasarımı ve oyun sistemleri.',items:games},projelerim:{title:'Projelerim',sub:'Yazılım, veri ve yapay zekâ.',items:others},tezler:{title:'Tezler',sub:'Bitirme çalışmaları ve akademik araştırma.',items:theses},seslendirme:{title:'Seslendirme',sub:'Türkçe dublajına katıldığım seslendirme örnekleri (Telif sebebiyle içerik eklenmemiştir.)',items:voice}};
const grid=document.querySelector('#project-grid');
const indexPage=document.querySelector('#portfolio-index');
const casePage=document.querySelector('#game-case');
const filters=document.querySelector('#game-filters');
const showcase=document.querySelector('#showcase');
const sectionTitle=document.querySelector('#section-title');
let active='';
let activeFilter='Tümü';
const esc = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function projectImg(p, css) {return p.image?'<img class="'+css+'" src="media/'+p.image+'" alt="'+esc(p.title)+' proje görseli" loading="lazy">':''}
function card(p) {
 const img=p.image?'<a class="card-image" href="#'+p.id+'" tabindex="-1" aria-hidden="true">'+projectImg(p,'')+(p.video?'<span class="play-chip"><span aria-hidden="true">▶</span> '+esc(p.mediaKind||'Oynanış')+'</span>':'')+'</a>':'';
 return '<article class="card '+(!p.image?'text-card':'')+'" data-project="'+esc(p.id)+'">'+img+'<div class="card-body"><p class="tag">'+esc(p.tag)+(p.year?'<span>'+p.year+'</span>':'')+'</p><h3><a href="#'+p.id+'">'+esc(p.title)+(p.subtitle?'<small>'+esc(p.subtitle)+'</small>':'')+'</a></h3><p>'+esc(p.headline||p.summary)+'</p><a class="card-link" href="#'+p.id+'" aria-label="'+esc(p.title)+' proje detayları">Projeyi incele</a></div></article>';
}
const front=['elements','synthetic','paw','tavlaportal'].map(id=>games.find(p=>p.id===id));
const featureStage=document.querySelector('#feature-stage');
const featureList=document.querySelector('#feature-list');
function selectFeature(index){
 const p=front[index];
 featureStage.dataset.project=p.id;
 featureStage.innerHTML=`<div class="feature-art"><img src="media/${esc(p.image)}" alt="" fetchpriority="${index===0?'high':'auto'}"></div><div class="feature-caption"><p class="eyebrow">${esc(p.type)}</p><h2>${esc(p.title)}</h2><p>${esc(p.headline||p.summary)}</p><div class="feature-actions"><a class="button primary" href="#${p.id}">Projeyi incele</a>${p.mediaKind==='Fragman'?`<a class="button" href="#${p.id}/video">Fragmanı izle</a>`:''}</div></div>`;
 featureList.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
}
featureList.innerHTML=front.map((p,i)=>`<button type="button" data-feature="${i}" data-project="${esc(p.id)}"><img src="media/${esc(p.image)}" alt=""><span>${esc(p.title)}</span></button>`).join('');
featureList.addEventListener('click',e=>{const b=e.target.closest('[data-feature]');if(b)selectFeature(Number(b.dataset.feature));});
selectFeature(0);
const gameFilters=['Tümü','Unity','Unreal Engine','Portal 2','Araştırma'];
filters.innerHTML=gameFilters.map(label=>`<button type="button" data-filter="${label}">${label}</button>`).join('');
filters.addEventListener('click',event=>{
 const button=event.target.closest('[data-filter]');
 if(!button)return;
 activeFilter=button.dataset.filter;
 renderCards();
});
function renderCards(){
 const all=groups[active].items;
 const isGames=active==='oyunlar';
 const sorted=isGames?[...front,...all.filter(p=>!front.includes(p))]:all;
 const shown=isGames&&activeFilter!=='Tümü'?sorted.filter(p=>p.tag.includes(activeFilter)||(activeFilter==='Araştırma'&&p.id==='timerift')):sorted;
 filters.hidden=!isGames;
 filters.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed', String(button.dataset.filter===activeFilter)));
 const unit={tezler:'çalışma',seslendirme:'yapım'}[active]||'proje';
 document.querySelector('#project-count').textContent=shown.length+' '+unit;
 grid.innerHTML=shown.map(card).join('');
}
function section(key) {
 const g=groups[key];
 if(active===key)return;
 active=key;
 sectionTitle.textContent=g.title;
 document.querySelector('#section-copy').textContent=g.sub;
 document.querySelectorAll('.nav [data-section]').forEach(a=>{if(a.dataset.section===key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 showcase.hidden=key!=='oyunlar';
 indexPage.dataset.section=key;
 grid.classList.toggle('compact',key!=='oyunlar');
 document.querySelector('#voice-contact').hidden=key!=='seslendirme';
 renderCards();
}
function clearCase(){
 const video=casePage.querySelector('video');
 if(video){
   video.pause();
   video.removeAttribute('src');
   video.load();
 }
 casePage.replaceChildren();
}
function show(p,key){
 clearCase();
 const isGame=key==='oyunlar';
 const media=casePage;
 const address=p.video?'media/'+esc(p.video):'';
 const player=p.video?`<video controls playsinline preload="metadata" poster="media/${esc(p.image)}" aria-labelledby="video-title"></video><div class="player-footer"><p class="video-status" role="status" hidden>Video yüklenemedi.</p><a href="${address}" target="_blank" rel="noopener">Videoyu ayrı aç ↗</a></div>`:'';
 const list=[...(p.links||[]),...(p.docs||[])];
 const actions=list.length?'<div class="actions">'+list.map(([label,url])=>'<a class="button" href="'+esc(url)+'"'+(url.startsWith('#')?'':' target="_blank" rel="noopener"')+'>'+esc(label)+'</a>').join('')+'</div>':'';
 const groupedActions=(p.linkGroups||[]).map(([label,links,intro])=>`
   <section class="case-link-group">
     <h2>${esc(label)}</h2>
     ${intro?'<p>'+esc(intro)+'</p>':''}
     <ul>${links.map(([title,url,description])=>`<li>
       <a class="button result-button" href="${esc(url)}">${esc(title)} <span aria-hidden="true">→</span></a><span>${esc(description)}</span>
     </li>`).join('')}</ul>
   </section>`).join('');
 const demoScreens=p.demoScreens?.length?`
   <section class="case-section demo-screens"><h2>Demoda nasıl çalışıyor?</h2><div class="demo-screen-grid">
     ${p.demoScreens.map(([title,image,description])=>`<figure>
       <a href="media/${esc(image)}" target="_blank" rel="noopener"><img loading="lazy" src="media/${esc(image)}" alt="${esc(title)}"></a>
       <figcaption><strong>${esc(title)}</strong><span>${esc(description)}</span></figcaption>
     </figure>`).join('')}
   </div></section>`:'';
 const examples=p.examples?.length?`
   <section class="case-section example-list"><h2>Çalışmalar ve çıktıları</h2>
     ${p.examples.map(example=>`<article class="example-card">
       <div><p class="tag">${esc(example.tech)}</p><h3>${esc(example.title)}</h3><p>${esc(example.description)}</p>
       <div class="actions">${example.links.map(([label,url])=>`<a class="button" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`).join('')}</div></div>
       <figure><a href="media/${esc(example.image)}" target="_blank" rel="noopener"><img loading="lazy" src="media/${esc(example.image)}" alt="${esc(example.title)} çıktısı"></a><figcaption>${esc(example.caption)}</figcaption></figure>
     </article>`).join('')}
   </section>`:'';
 const heading='h2';
 const process=p.process?.length?`<section class="process case-section" id="case-design"><${heading}>${esc(p.processTitle||(p.id==='elements'?'Formlar ve bölüm tasarımı':p.uiPrototype?'Araştırma ve tasarım kararlarım':isGame?'Mekanikler ve tasarım':'Nasıl çalışıyor?'))}</${heading}><dl>${p.process.map(([label,body])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(body)+'</dd></div>').join('')}</dl></section>`:'';
 const galleryTitle=p.galleryTitle||(p.uiPrototype?'Figma ekranları ve anket sonuçları':key==='seslendirme'?'Yapım ve dublaj kadrosu':'Proje galerisi');
 const galleries=[
   p.gallery?.length&&{id:'case-gallery',title:galleryTitle,images:p.gallery,captions:p.captions},
   p.productionGallery&&{id:'case-production',...p.productionGallery}
 ].filter(Boolean);
 const gallery=galleries.map(g=>`<section class="project-gallery" id="${g.id}"><${heading}>${esc(g.title)}</${heading}><figure><a class="gallery-main" target="_blank" rel="noopener"><img alt="${esc(p.title)} proje galerisi"></a><figcaption></figcaption></figure><div class="gallery-strip">${g.images.map((name,i)=>`<button type="button" data-image="${i}" aria-label="${esc(g.captions?.[i]||'Görsel '+(i+1))}"><img src="media/${esc(name)}" alt="" loading="lazy"></button>`).join('')}</div></section>`).join('');
 const audio=p.audio?`<div class="audio-sample"><${heading}>Seslendirme örneği</${heading}><audio controls preload="metadata" src="media/${esc(p.audio)}"></audio></div>`:'';
   const stats=[
     ...(isGame?[['Rolüm',p.role],['Ekip',p.team||(!p.role?p.credit:'')],['Teknoloji',p.tag]]:[['Alan',p.tag],['Çalışma',p.credit]]),
     ['Yıl',p.year]
   ].filter(([,value])=>value);
   const gdd=p.gdd&&document.getElementById(p.gdd);
   const designNotes=p.designNotes;
   const designTitle='Oyun Tasarım Belgesi';
   const jumps=[
     ...(p.uiPrototype&&gallery?[['Ekranları ve anketi gör','case-gallery']]:[]),
     ...(player?[[p.mediaKind==='Fragman'?'Fragmanı izle':'Oynanışı izle','case-video']]:[]),
     ...(gdd||designNotes?[[designTitle,'case-gdd']]:[]),
     ...(p.productionGallery?[['Çizimler ve animasyonlar','case-production']]:[]),
   ];
   const shortcuts=jumps.length?`<div class="case-shortcuts">${jumps.map(([label,id],i)=>`<button type="button" class="button ${i===0?'primary':''}" data-jump="${id}">${label}</button>`).join('')}</div>`:'';
   media.dataset.project=p.id;
   media.innerHTML=`
     <div class="frame case-top">
       <a class="back" href="#${isGame?'projeler':key}">← ${esc(groups[key].title)}</a>
       <div class="case-hero">
         <div class="case-intro">
           ${p.type?`<p class="tag">${esc(p.type)}</p>`:''}<h1 tabindex="-1">${esc(p.title)}</h1>
           <p class="case-hook">${esc(p.headline||p.summary)}</p>
           ${p.headline?`<p>${esc(p.summary)}</p>`:''}
           ${p.demo?`<div class="case-demo"><div><a class="button primary" href="${esc(p.demo)}" target="_blank" rel="noopener">Canlı demoyu dene ↗</a><p>Telefonunda açmak için QR kodu okut.</p></div><a href="${esc(p.demo)}" target="_blank" rel="noopener"><img src="media/${esc(p.qr)}" alt="SözümSöz canlı demo QR kodu" width="112" height="112"></a></div>`:''}
           ${shortcuts}
           ${actions}
         </div>
         ${p.image?`<figure${p.logoCover?' class="logo-cover"':''}>${projectImg(p,'')}${p.imageLabel?`<figcaption>${esc(p.imageLabel)}</figcaption>`:''}</figure>`:''}
       </div>
       <dl class="case-meta">${stats.map(([label,value])=>`<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
       ${gdd||designNotes?`<details class="case-gdd case-section" id="case-gdd"><summary>${designTitle}</summary><div class="gdd-document">${designNotes?designNotes.map(([title,copy])=>`<section><h3>${esc(title)}</h3><p>${esc(copy)}</p></section>`).join(''):''}</div></details>`:''}
     </div>
     <div class="frame case-body">
       ${p.detail||p.story||p.contribution?`<div class="case-overview">
       ${p.detail?`<section class="case-about case-section"><h2>${esc(p.storyLabel||(isGame?'Oyun fikri':'Çalışma hakkında'))}</h2><p>${esc(p.detail)}</p></section>`:''}
       ${p.story?`<section class="case-story case-section" id="case-story"><h2>Hikâye</h2><p>${esc(p.story)}</p></section>`:''}
       ${p.contribution?`<section class="case-contribution case-section" id="case-contribution"><h2>${esc(p.contributionTitle||'Katkılarım')}</h2>${Array.isArray(p.contribution)?`<ul>${p.contribution.map(([area,description])=>`<li><strong>${esc(area)}</strong><p>${esc(description)}</p></li>`).join('')}</ul>`:`<p>${esc(p.contribution)}</p>`}</section>`:''}
       </div>`:''}
       ${player?`<section class="case-player case-section" id="case-video"><h2 id="video-title">${esc(p.videoTitle||'Oynanış videosu')}</h2>${p.mediaDetail?`<p class="media-detail">${esc(p.mediaDetail)}</p>`:''}${player}</section>`:''}
       ${p.id==='sozumsoz'?demoScreens:''}${groupedActions}${examples}${process}${gallery}${audio}
     </div>`;
   casePage.hidden=false;
   indexPage.hidden=true;
   if(gdd)media.querySelector('.gdd-document').append(gdd.content.cloneNode(true));
 for(const g of galleries){
   const panel=media.querySelector('#'+g.id);
   const main=panel.querySelector('.gallery-main');
   const pick=i=>{
     main.href='media/'+g.images[i];
     main.querySelector('img').src=main.href;
     const caption=g.captions?.[i]||'';
     main.querySelector('img').alt=caption||p.title+' galeri görseli';
     panel.querySelector('figcaption').textContent=caption;
     panel.querySelectorAll('[data-image]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
   };
   panel.addEventListener('click',e=>{const b=e.target.closest('[data-image]');if(b)pick(Number(b.dataset.image));});
   pick(0);
 }
 const video=media.querySelector('video');
 if(video){
   const status=media.querySelector('.video-status');
   video.addEventListener('error',()=>{status.hidden=false;});
   video.src='media/'+p.video;
 }
}
function jumpTo(sectionId){
 const target=document.getElementById(sectionId);
 if(!target)return;
 const summary=target.querySelector(':scope > summary');
 if(summary){
   target.open=true;
   summary.focus({preventScroll:true});
 }else{
   target.setAttribute('tabindex','-1');
   target.focus({preventScroll:true});
 }
 target.scrollIntoView();
}
casePage.addEventListener('click',event=>{
 const button=event.target.closest('[data-jump]');
 if(button)jumpTo(button.dataset.jump);
});
function route(initial=false){
 const [slug,anchor]=location.hash.slice(1).split('/');
 if(slug==='main'&&!initial)return;
 const hash=slug==='diger'?'projelerim':slug==='unitypaket'?'synthetic':slug;
 const hit=Object.entries(groups).find(([,g])=>g.items.some(p=>p.id===hash));
 const key=hit?hit[0]:Object.hasOwn(groups,hash)?hash:'oyunlar';
 section(key);
 if(hit){
   if(casePage.hidden||casePage.dataset.project!==hash)show(hit[1].items.find(p=>p.id===hash),key);
   if(slug==='unitypaket'){
     jumpTo('case-production');
   }else if(['video','gdd','gallery','production'].includes(anchor)){
     jumpTo('case-'+anchor);
   }else{
     window.scrollTo({top:0,behavior:'instant'});
     casePage.querySelector('h1').focus({preventScroll:true});
   }
 }else{
   casePage.hidden=true;
   clearCase();
   indexPage.hidden=false;
   if(hash==='projeler')jumpTo('projeler');
   else if(!initial){
     window.scrollTo({top:0,behavior:'instant'});
     (key==='oyunlar'?document.querySelector('#main'):sectionTitle).focus({preventScroll:true});
   }
 }
 document.title=(hit?casePage.querySelector('h1').textContent+' — ':key==='oyunlar'?'':groups[key].title+' — ')+'Çağan Üstündağ · Portföy';
}
window.addEventListener('hashchange',()=>route());
document.querySelector('.nav').addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]');
 if(link?.hash!==location.hash||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 route();
});
route(true);
