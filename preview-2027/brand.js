// The comparison keeps the same copy and first photo in every version.
const blueMode = document.documentElement.dataset.blue;
if (blueMode) {
 const wrap=one('.copy');
 const topBlock=document.createElement('div');
 topBlock.className='titleBlock';
 topBlock.append(one('.eyebrow'),one('h1'));
 wrap.prepend(topBlock);
 if(location.protocol==='file:')root.classList.add('local-file');
 root.style.setProperty('--logo','url("'+picture('logo')+'")');
 if(blueMode==='frame')one('.shot').insertAdjacentHTML('beforeend','<svg aria-hidden="true" class="stamp" viewBox="0 0 24 24"><use href="#star"/></svg>');
 // Provide the comparison toolbar with the nearest visible section.
 if(parent!==window){
 const sections=['top','facials','barber','courses','bio','work','contact'];
 one('.bio').id='bio';
 const go=key=>{
  if(!sections.includes(key))return;
  if(key==='top')window.scrollTo({top:0,behavior:'instant'});
  else document.getElementById(key).scrollIntoView({behavior:'instant'});
 };
 let last;
 const inform=()=>{
   const active=sections.filter(key=>document.getElementById(key).getBoundingClientRect().top<innerHeight*.35).pop()||'top';
   if(active!==last && parent!==window)parent.postMessage({blueMode,active},location.origin);
   last=active;
 };
 let target=new URLSearchParams(location.search).get('section');
 addEventListener('message',e=>{
   if(e.origin!==location.origin||e.source!==parent||e.data?.blueMode!==blueMode||!sections.includes(e.data.section))return;
   target=e.data.section;
   go(target);
 });
 addEventListener('scroll',inform,{passive:true});
 addEventListener('load',()=>{
   if(parent!==window)parent.postMessage({blueMode,ready:true},location.origin);
   go(target);
   inform();
 });
}
}
