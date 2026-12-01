/* Travel360 visual gallery upgrade. Local photos first; extra Commons photos on request. */
(function () {
  'use strict';
  const titles = {
    munnar:['Mattupetty Dam','Eravikulam National Park','Munnar'],
    wayanad:['Pookode Lake','Banasura Sagar Dam','Edakkal Caves','Lakkidi, Wayanad'],
    varkala:['Varkala Beach','Varkala Cliff','Janardanaswamy Temple','Kappil, Thiruvananthapuram'],
    alappuzha:['Kerala backwaters','Alappuzha Beach','Marari Beach','Alappuzha'],
    coorg:['Madikeri','Raja’s Seat','Abbey Falls','Dubare'],
    gokarna:['Gokarna, Karnataka','Om Beach','Mahabaleshwar Temple, Gokarna'],
    delhi:['Red Fort','India Gate','Qutb Minar','Humayun’s Tomb'],
    dubai:['Burj Khalifa','Dubai Marina','Al Fahidi Historical Neighbourhood','Dubai Creek'],
    singapore:['Marina Bay, Singapore','Gardens by the Bay','Chinatown, Singapore','Singapore Botanic Gardens'],
    tokyo:['Sensō-ji','Shibuya Crossing','Tokyo Tower','Meiji Shrine'],
    paris:['Eiffel Tower','Louvre','Montmartre','Jardin du Luxembourg'],
    london:['Palace of Westminster','British Museum','Tower Bridge','Hyde Park, London'],
    rome:['Colosseum','Roman Forum','Trevi Fountain','Pantheon, Rome'],
    newyork:['Statue of Liberty','Central Park','Times Square','Brooklyn Bridge'],
    rio:['Christ the Redeemer (statue)','Sugarloaf Mountain','Copacabana, Rio de Janeiro','Escadaria Selarón'],
    cairo:['Giza pyramid complex','Egyptian Museum','Khan el-Khalili','Cairo Citadel'],
    capetown:['Table Mountain','Victoria & Alfred Waterfront','Bo-Kaap','Kirstenbosch National Botanical Garden'],
    sydney:['Sydney Opera House','Sydney Harbour Bridge','Royal Botanic Garden, Sydney','Bondi Beach'],
    lucerne:['Kapellbrücke','Lake Lucerne','Lion Monument','Pilatus (mountain)'],
    zermatt:['Matterhorn','Gornergrat','Zermatt'],
    interlaken:['Harder Kulm','Lake Brienz','Lake Thun','Interlaken'],
    marrakesh:['Jemaa el-Fnaa','Bahia Palace','Majorelle Garden','Kutubiyya Mosque'],
    chefchaouen:['Chefchaouen'],
    fes:['Fes el Bali','Bou Inania Madrasa','Chouara Tannery','Bab Bou Jeloud']
  };
  const foodTitles = {
    munnar:['Appam','Puttu'],wayanad:['Pathiri','Thalassery biryani'],varkala:['Appam','Fish curry'],alappuzha:['Sadya','Karimeen pollichathu'],coorg:['Akki rotti','Kadambuttu'],gokarna:['Neer dosa'],delhi:['Chole bhature','Paratha'],dubai:['Kabsa','Luqaimat'],singapore:['Hainanese chicken rice','Laksa'],tokyo:['Sushi','Ramen','Tempura'],paris:['Croissant','French onion soup'],london:['Fish and chips','Afternoon tea'],rome:['Cacio e pepe','Carbonara'],newyork:['New York-style pizza','Bagel'],rio:['Feijoada','Pão de queijo'],cairo:['Koshary','Ful medames'],capetown:['Bobotie'],sydney:['Lamington'],lucerne:['Rösti','Fondue'],zermatt:['Raclette','Fondue'],interlaken:['Rösti','Raclette'],marrakesh:['Tajine','Couscous'],chefchaouen:['Tajine','Couscous'],fes:['Pastilla','Tajine']
  };
  const cached = new Map();
  const safeURL = (s, host) => {try {const u=new URL(s);return u.protocol==='https:'&&u.hostname===host?u.href:'';}catch{return '';}};
  const plain = s => new DOMParser().parseFromString(String(s||''),'text/html').body.textContent.trim();
  const local = d => [
    ...(d.file?[{name:d.name+' — destination view',src:imgURL(d),file:d.file,credit:d.author||'',license:d.lic||'',food:false}]:[]),
    ...guidePhotos.filter(p=>p.id.startsWith(d.id+'-')).map(p=>({...p,src:'assets/images/'+p.id+'.webp'}))
  ];
  const norm = f => String(f||'').replaceAll('_',' ').toLowerCase();
  function unique(items){const seen=new Set();return items.filter(p=>{const key=norm(p.file);if(!key||seen.has(key))return false;seen.add(key);return true;});}
  function slide(p){return `<figure class="t360-slide"><div class="t360-picture"><img src="${esc(p.src)}" loading="lazy" decoding="async" alt="${esc(p.name)}"><span class="t360-missing" hidden>Photo unavailable</span></div><figcaption><strong>${esc(p.name)}</strong><small>${p.food?'Food example · ':''}${p.credit&&p.credit!=='See Commons file'&&p.credit!=='See Commons file for author'?esc(p.credit)+' · ':''}${p.license?esc(p.license)+' · ':''}<a href="${commons({file:p.file})}" target="_blank" rel="noopener noreferrer">Source / license</a></small></figcaption></figure>`;}
  function carousel(items){return items.length?`<div class="t360-carousel" aria-label="Photo gallery"><div class="t360-track" tabindex="0" aria-label="Swipe or scroll through photographs">${items.map(slide).join('')}</div>${items.length>1?`<div class="t360-controls"><button type="button" data-gallery-step="-1" aria-label="Previous photo">‹</button><span class="t360-count" aria-live="polite">1 / ${items.length}</span><button type="button" data-gallery-step="1" aria-label="Next photo">›</button></div>`:''}</div>`:'<p class="t360-empty">No photos available yet.</p>';}
  const basePhoto=photo;
  photo=function(d){const photos=local(d).filter(p=>!p.food);return `<div class="t360-preview">${photos.length?carousel(photos):basePhoto(d)}<button type="button" class="secondary t360-more" data-gallery-open="${esc(d.id)}">▧ View all photos</button></div>`;};
  function updateCount(track){const c=track.parentElement.querySelector('.t360-count');if(!c)return;const w=track.clientWidth||1;let i=Math.round(track.scrollLeft/w);i=Math.max(0,Math.min(track.children.length-1,i));c.textContent=`${i+1} / ${track.children.length}`;}
  document.addEventListener('scroll',e=>{if(e.target.classList?.contains('t360-track'))updateCount(e.target);},true);
  document.addEventListener('error',e=>{if(e.target.matches?.('.t360-picture img')){e.target.hidden=true;e.target.nextElementSibling.hidden=false;}},true);
  document.addEventListener('click',e=>{
    const step=e.target.closest('[data-gallery-step]');if(step){const track=step.closest('.t360-carousel').querySelector('.t360-track');const current=Math.round(track.scrollLeft/(track.clientWidth||1));const target=(current+Number(step.dataset.galleryStep)+track.children.length)%track.children.length;track.scrollTo({left:target*track.clientWidth,behavior:'smooth'});return;}
    const open=e.target.closest('[data-gallery-open]');if(open){openGallery(open.dataset.galleryOpen);return;}
    const more=e.target.closest('[data-gallery-load]');if(more){loadExtra(more.dataset.galleryLoad,more);}
  });
  function openGallery(id){const d=D.find(x=>x.id===id);if(!d)return;const photos=local(d);modal(`<div class="t360-full" data-gallery-id="${esc(id)}"><h2>${esc(d.name)} · Photo gallery</h2><p class="muted">Swipe to explore real destination views and local food examples.</p><h3>Places & views</h3>${carousel(photos.filter(p=>!p.food))}${photos.some(p=>p.food)?`<h3>Food to try</h3>${carousel(photos.filter(p=>p.food))}`:''}<div class="t360-extra"></div><button type="button" class="secondary" data-gallery-load="${esc(id)}">Load more photos online</button><p class="muted t360-status" role="status">Internet is needed for extra Wikimedia photos. Images are illustrative, not live travel conditions.</p></div>`);if(cached.has(id))renderExtra(id,cached.get(id));}
  async function api(host,params){const url='https://'+host+'/w/api.php?'+new URLSearchParams({action:'query',format:'json',formatversion:'2',origin:'*',...params});const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);try{const res=await fetch(url,{signal:controller.signal});if(!res.ok)throw Error('Image service unavailable');const json=await res.json();if(json.error)throw Error('Image service unavailable');return json.query?.pages||[];}finally{clearTimeout(timer);}}
  async function fetchExtra(id){const place=titles[id]||[],food=foodTitles[id]||[],all=[...new Set([...place,...food])];if(!all.length)return [];
    const getPages = async (list,food) => list.length?(await api('en.wikipedia.org',{prop:'pageimages',titles:list.join('|'),redirects:'1',piprop:'name|thumbnail',pithumbsize:'800',pilicense:'free',pilimit:'max'})).map(p=>({...p,food})):[];
    const pages=(await Promise.all([getPages(place,false),getPages(food,true)])).flat();
    const picked=pages.filter(p=>p.pageimage&&safeURL(p.thumbnail?.source,'upload.wikimedia.org')&&/\.(jpe?g|png|webp)$/i.test(p.pageimage));
    if(!picked.length)return [];
    const metadata=await api('commons.wikimedia.org',{prop:'imageinfo',titles:[...new Set(picked.map(p=>'File:'+p.pageimage))].join('|'),iiprop:'url|extmetadata',iiurlwidth:'800',iiextmetadatafilter:'Artist|LicenseShortName|LicenseUrl'});
    const byFile=new Map(metadata.filter(p=>p.imageinfo?.[0]).map(p=>[norm(p.title.replace(/^File:/,'')),p.imageinfo[0]]));
    return unique(picked.flatMap(p=>{const info=byFile.get(norm(p.pageimage)),m=info?.extmetadata||{};const src=safeURL(info?.thumburl||info?.url,'upload.wikimedia.org');const license=plain(m.LicenseShortName?.value);if(!src||!license)return [];return [{name:p.title,src,file:p.pageimage,food:p.food,credit:plain(m.Artist?.value),license}];}));
  }
  function current(id){const root=document.querySelector('.t360-full');return $('modal').open&&root?.dataset.galleryId===id?root:null;}
  function renderExtra(id,items){const root=current(id);if(!root)return;const localFiles=new Set(local(dest(id)).map(p=>norm(p.file)));const extra=items.filter(p=>!localFiles.has(norm(p.file)));const views=extra.filter(p=>!p.food),food=extra.filter(p=>p.food);root.querySelector('.t360-extra').innerHTML=`${views.length?`<h3>More places & views</h3>${carousel(views)}`:''}${food.length?`<h3>More food examples</h3>${carousel(food)}`:''}`;root.querySelector('.t360-status').textContent=extra.length?`${extra.length} additional photos returned by Wikimedia. Check captions and source links before travel.`:'No additional matching photos found. Existing photos are still available.';root.querySelector('[data-gallery-load]').hidden=true;}
  async function loadExtra(id,button){button.disabled=true;const root=current(id);if(!root)return;root.querySelector('.t360-status').textContent='Finding additional photos…';try{const items=cached.get(id)||await fetchExtra(id);cached.set(id,items);renderExtra(id,items);}catch(e){const active=current(id);if(active){active.querySelector('.t360-status').textContent='Online photos could not be loaded. Check internet connection and try again.';active.querySelector('[data-gallery-load]').disabled=false;}}}
  // The original app renders Explore before this enhancement loads. Refresh it once.
  search();
})();
