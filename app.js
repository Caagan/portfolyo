const groups={oyunlar:{title:'Oyunlar',sub:'Oynanış, bölüm tasarımı ve oyun sistemleri.',items:games},projelerim:{title:'Projelerim',sub:'Yazılım, veri ve yapay zekâ.',items:others},tezler:{title:'Tezler',sub:'Bitirme çalışmaları ve akademik araştırma.',items:theses},seslendirme:{title:'Seslendirme',sub:'Seçili Türkçe dublaj çalışmaları.',items:voice}};
const grid=document.querySelector('#project-grid'), dlg=document.querySelector('#project-dialog');
const dialogContent=document.querySelector('#dialog-inner');
const indexPage=document.querySelector('#portfolio-index');
const casePage=document.querySelector('#game-case');
const filters=document.querySelector('#game-filters');
let active='', trigger=null, videoFetch=null, localVideoUrl=null;
let activeFilter='Tümü';
function releaseVideo(){
 videoFetch?.abort();
 videoFetch=null;
 if(localVideoUrl)URL.revokeObjectURL(localVideoUrl);
 localVideoUrl=null;
}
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
featureList.innerHTML=front.map((p,i)=>`<button type="button" data-feature="${i}"><img src="media/${esc(p.image)}" alt=""><span>${esc(p.title)}</span></button>`).join('');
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
 document.querySelector('#project-count').textContent=shown.length+(active==='tezler'?' çalışma':' proje');
 grid.innerHTML=shown.map(card).join('');
}
function section(key) {
 const g=groups[key];
 if(active===key)return;
 active=key;
 document.querySelector('#section-title').textContent=g.title;
 document.querySelector('#section-copy').textContent=g.sub;
 document.querySelectorAll('[data-section]').forEach(a=>{if(a.dataset.section===key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 grid.classList.toggle('compact',key!=='oyunlar');
 renderCards();
}
function show(p,isGame=false){
 releaseVideo();
 const media=isGame?casePage:dialogContent;
 if(!isGame)trigger=document.activeElement;
 const player=p.video?`<video controls playsinline preload="metadata" poster="media/${esc(p.image)}"></video><div class="seek"><button type="button" data-skip="-10">−10 sn</button><input type="range" min="0" max="1" step=".1" value="0" aria-label="Oynatma konumu" disabled><button type="button" data-skip="10">+10 sn</button><a href="media/${esc(p.video)}" target="_blank" rel="noopener">Videoyu aç</a><span class="video-status" role="status">Video yükleniyor…</span></div>`:'';
 const source=player||projectImg(p,'dialog-image');
 const list=[...(p.links||[]),...(p.docs||[])];
 const actions=list.length?'<div class="actions">'+list.map(([label,url])=>'<a class="button" href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+'</a>').join('')+'</div>':'';
 const heading=isGame?'h2':'h3';
 const process=p.process?.length?`<section class="process case-section" id="case-design"><${heading}>${p.id==='timerift'?'Konsept ve araştırma':'Tasarım ve üretim'}</${heading}><dl>${p.process.map(([label,body])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(body)+'</dd></div>').join('')}</dl></section>`:'';
 const gallery=p.gallery?.length?`<section class="project-gallery"><${heading}>Proje galerisi</${heading}><figure><a class="gallery-main" target="_blank" rel="noopener"><img alt="${esc(p.title)} proje galerisi"></a><figcaption></figcaption></figure><div class="gallery-strip">${p.gallery.map((name,i)=>`<button type="button" data-image="${i}" aria-label="${esc(p.captions?.[i]||'Görsel '+(i+1))}"><img src="media/${esc(name)}" alt="" loading="lazy"></button>`).join('')}</div></section>`:'';
 const audio=p.audio?`<div class="audio-sample"><${heading}>Seslendirme örneği</${heading}><audio controls preload="metadata" src="media/${esc(p.audio)}"></audio></div>`:'';
 if(isGame){
   const stats=[['Teknoloji',p.tag],['Ekip ve rol',p.role||p.credit],['Yıl',p.year]].filter(([,value])=>value);
   const jumps=[
     ...(player?[[p.mediaKind==='Fragman'?'Fragmanı izle':'Oynanışı izle','case-video']]:[]),
     ...(process?[['Tasarım ve üretim','case-design']]:[]),
     ...(actions?[['Belgeler ve bağlantılar','case-files']]:[]),
   ];
   const shortcuts=jumps.length?`<div class="case-shortcuts">${jumps.map(([label,id],i)=>`<button type="button" class="button ${i===0?'primary':''}" data-jump="${id}">${label}</button>`).join('')}</div>`:'';
   media.dataset.project=p.id;
   media.innerHTML=`
     <div class="frame case-top">
       <a class="back" href="#projeler">Tüm oyunlar</a>
       <div class="case-hero">
         <div class="case-intro">
           <p class="tag">${esc(p.type)}</p><h1 tabindex="-1">${esc(p.title)}</h1>
           <p class="case-hook">${esc(p.headline||p.summary)}</p>
           ${p.headline?`<p>${esc(p.summary)}</p>`:''}
           ${shortcuts}
         </div>
         ${p.image?`<figure>${projectImg(p,'')}${p.imageLabel?`<figcaption>${esc(p.imageLabel)}</figcaption>`:''}</figure>`:''}
       </div>
       <dl class="case-meta">${stats.map(([label,value])=>`<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
     </div>
     <div class="frame case-body">
       ${p.detail?`<section class="case-about case-section"><h2>${esc(p.storyLabel||'Oyun fikri')}</h2><p>${esc(p.detail)}</p></section>`:''}
       ${p.contribution?`<section class="case-contribution case-section"><h2>Katkım</h2><p>${esc(p.contribution)}</p></section>`:''}
       ${player?`<section class="case-player case-section" id="case-video"><h2>${esc(p.videoTitle||'Oynanış videosu')}</h2>${p.mediaDetail?`<p class="media-detail">${esc(p.mediaDetail)}</p>`:''}${player}</section>`:''}
       ${process}${gallery}${audio}
       ${actions?`<section class="case-files case-section" id="case-files"><h2>Belgeler ve bağlantılar</h2>${actions}</section>`:''}
     </div>`;
   casePage.hidden=false;
   indexPage.hidden=true;
   window.scrollTo(0,0);
   media.querySelector('h1').focus({preventScroll:true});
 }else{
   media.innerHTML=source+'<div class="dialog-body"><p class="tag">'+esc(p.tag)+'</p><h2 id="dialog-title">'+esc(p.title)+'</h2><p class="dialog-lead">'+esc(p.summary)+'</p>'+(p.detail?'<p>'+esc(p.detail)+'</p>':'')+(p.credit?'<p class="credit">'+esc(p.credit)+'</p>':'')+process+gallery+audio+actions+'</div>';
 }
 if(p.gallery?.length){
   const panel=media.querySelector('.project-gallery');
   const main=panel.querySelector('.gallery-main');
   const pick=i=>{
     main.href='media/'+p.gallery[i];
     main.querySelector('img').src=main.href;
     const caption=p.captions?.[i]||'';
     main.querySelector('img').alt=caption||p.title+' galeri görseli';
     panel.querySelector('figcaption').textContent=caption;
     panel.querySelectorAll('[data-image]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
   };
   panel.addEventListener('click',e=>{const b=e.target.closest('[data-image]');if(b)pick(Number(b.dataset.image));});
   pick(0);
 }
 const video=media.querySelector('video'), slider=media.querySelector('input[type=range]');
 if(video){
   const status=media.querySelector('.video-status');
   const seek=t=>{if(Number.isFinite(video.duration))video.currentTime=Math.max(0,Math.min(t,video.duration));};
   const sync=()=>{if(Number.isFinite(video.duration)){slider.max=video.duration;slider.disabled=false;slider.value=video.currentTime;status.hidden=true;}};
   video.addEventListener('loadedmetadata',sync);
   video.addEventListener('timeupdate',sync);
   slider.addEventListener('input',()=>seek(Number(slider.value)));
   media.querySelectorAll('[data-skip]').forEach(b=>b.addEventListener('click',()=>seek(video.currentTime+Number(b.dataset.skip))));
   const address='media/'+p.video;
   if(typeof fetch==='function'&&typeof URL.createObjectURL==='function'){
     const request=new AbortController();
     videoFetch=request;
     fetch(address,{signal:request.signal}).then(response=>{
       if(!response.ok)throw new Error('Video yüklenemedi');
       return response.blob();
     }).then(blob=>{
       if(request.signal.aborted)return;
       localVideoUrl=URL.createObjectURL(blob);
       video.src=localVideoUrl;
     }).catch(()=>{
       if(request.signal.aborted)return;
       video.src=address;
     });
   }else video.src=address;
   video.addEventListener('error',()=>{status.hidden=false;status.textContent='Oynatıcı yüklenemedi. Videoyu ayrı açabilirsin.';});
 }
 if(!isGame){
   if(!dlg.open)dlg.showModal();
   document.body.classList.add('modal-open');
 }
}
function jumpTo(sectionId){
 const target=document.getElementById(sectionId);
 if(!target)return;
 target.setAttribute('tabindex','-1');
 target.focus({preventScroll:true});
 target.scrollIntoView();
}
casePage.addEventListener('click',event=>{
 const button=event.target.closest('[data-jump]');
 if(button)jumpTo(button.dataset.jump);
});
function route(initial=false){
 const raw=location.hash.slice(1);
 const [slug,anchor]=raw.split('/');
 const hash=slug==='diger'?'projelerim':slug;
 const hit=Object.entries(groups).find(([,g])=>g.items.some(p=>p.id===hash));
 const key=hit?hit[0]:groups[hash]?hash:hash==='projeler'?'oyunlar':active||'oyunlar';
 section(key);
 const isGame=hit?.[0]==='oyunlar';
 if(!isGame&&!casePage.hidden){
   releaseVideo();
   casePage.hidden=true;
   casePage.replaceChildren();
   indexPage.hidden=false;
 }
 if(hit){
   if(isGame&&dlg.open)dlg.close();
   show(hit[1].items.find(p=>p.id===hash),isGame);
   if(isGame&&anchor==='video')jumpTo('case-video');
 }else{
   if(dlg.open)dlg.close();
   if((hash==='projeler'||groups[hash])&&(!initial||key!=='oyunlar'))document.querySelector('#projeler').scrollIntoView();
 }
}
window.addEventListener('hashchange',()=>route());
document.querySelector('.close').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',event=>{if(event.target===dlg)dlg.close()});
dlg.addEventListener('close',()=>{
 if(casePage.hidden)releaseVideo();
 document.body.classList.remove('modal-open');
 dialogContent.replaceChildren();
 if(casePage.hidden&&groups[active].items.some(p=>p.id===location.hash.slice(1)))history.replaceState(null,'','#'+active);
 if(casePage.hidden&&trigger instanceof HTMLElement&&trigger.isConnected)trigger.focus();
});
route(true);
