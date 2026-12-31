document.addEventListener('DOMContentLoaded',()=>{
 const posts=[...document.querySelectorAll('.post')],input=document.querySelector('#searchInput'),filters=document.querySelector('#tagFilters'),pagination=document.querySelector('#pagination'),panel=document.querySelector('#searchPanel'),searchBtn=document.querySelector('#searchBtn'),listing=document.querySelector('#blog'),title=document.querySelector('#listingTitle'),intro=document.querySelector('.listing-intro');
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const selected=new Set();let page=1,view='home',searchOpen=false;const size=5;
 const allTags=[...new Set(posts.flatMap(p=>[...p.querySelectorAll('.tags span')].map(t=>normalize(t.textContent))))].sort();
 function available(){return posts.filter(p=>view!=='writeups'&&view!=='projects'||p.dataset.category===view)}
 function buildTags(){filters.replaceChildren();const tags=[...new Set(available().flatMap(p=>[...p.querySelectorAll('.tags span')].map(t=>normalize(t.textContent))))].sort();tags.forEach(t=>{const b=document.createElement('button');b.textContent=t;b.classList.toggle('active',selected.has(t));b.setAttribute('aria-pressed',String(selected.has(t)));b.onclick=()=>{selected.has(t)?selected.delete(t):selected.add(t);page=1;buildTags();render()};filters.append(b)})}
 function render(){const q=normalize(input.value.trim());const matched=available().filter(p=>normalize(p.textContent).includes(q)&&[...selected].every(t=>[...p.querySelectorAll('.tags span')].some(x=>normalize(x.textContent)===t)));const limit=view==='home'?4:size;posts.forEach(p=>p.hidden=true);matched.slice((page-1)*limit,page*limit).forEach(p=>{p.hidden=false;p.querySelectorAll('.tags span').forEach(t=>t.classList.toggle('highlight',selected.has(normalize(t.textContent))))});document.querySelector('#resultCount').textContent=`${matched.length} ${matched.length===1?'entry':'entries'} found`;document.querySelector('#emptyResults').hidden=matched.length!==0;pagination.replaceChildren();if(view!=='home')for(let i=1;i<=Math.ceil(matched.length/limit);i++){const b=document.createElement('button');b.textContent=i;if(i===page)b.setAttribute('aria-current','page');b.onclick=()=>{page=i;render()};pagination.append(b)}}
 function navigate(){view=location.hash.slice(1)||'home';if(!['home','blog','writeups','projects','about','certifications','cv'].includes(view))view='home';document.querySelector('#home').hidden=view!=='home';document.querySelector('#about').hidden=view!=='about';document.querySelector('#cv').hidden=view!=='cv';listing.hidden=['about','certifications','cv'].includes(view);document.querySelector('#certifications').hidden=view!=='certifications';listing.dataset.view=view;title.textContent=({home:'Latest entries',blog:'All entries',writeups:'Security writeups',projects:'Projects'})[view]||'';intro.textContent=({home:'A quick look at what I have been learning lately.',blog:'Browse all articles, writeups and projects.',writeups:'Notes from security labs, CTF challenges and machines.',projects:'Experiments, comparisons and things I have built.'})[view]||'';searchOpen=false;panel.hidden=true;searchBtn.setAttribute('aria-expanded','false');document.querySelectorAll('.menu [data-view]').forEach(a=>{if(a.dataset.view===view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});page=1;input.value='';selected.clear();buildTags();render()}
 input.oninput=()=>{page=1;render()};document.querySelector('#clearSearch').onclick=()=>{input.value='';selected.clear();page=1;buildTags();render()};
 function openSearch(){
  if(['home','about','certifications','cv'].includes(view)){
   if(location.hash==='#blog'){navigate();showSearch()}else{
    window.addEventListener('hashchange',showSearch,{once:true});
    location.hash='blog';
   }
  }else showSearch();
 }
 function showSearch(){searchOpen=true;panel.hidden=false;searchBtn.setAttribute('aria-expanded','true');input.focus()}
 function toggleSearch(){if(panel.hidden)openSearch();else{searchOpen=false;panel.hidden=true;searchBtn.setAttribute('aria-expanded','false')}}
 searchBtn.setAttribute('aria-expanded','false');searchBtn.onclick=toggleSearch;
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();openSearch()}});window.addEventListener('hashchange',navigate);navigate();
});
