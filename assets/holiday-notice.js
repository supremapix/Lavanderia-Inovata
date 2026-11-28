// One automatic display per browsing session; the notice stays available manually.
const holidayTemplate=document.querySelector('#holiday-notice-template');
if(holidayTemplate&&typeof HTMLDialogElement!=='undefined'&&typeof HTMLDialogElement.prototype.showModal==='function'){
 // Show the advance notice now; the recess itself starts December 24.
 const end=Date.parse('2027-01-05T00:00:00-03:00');
 const active=()=>Date.now()<end;
 if(active()){
  const fragment=holidayTemplate.content.cloneNode(true);
  const dialog=fragment.querySelector('dialog'),trigger=fragment.querySelector('button'),close=dialog.querySelector('[data-holiday-close]'),poster=dialog.querySelector('img');
  const seenKey='inovata.recesso.2026-2027.v2';
  let opened=false;
  const seen=()=>{try{return sessionStorage.getItem(seenKey)==='1'}catch{return opened}};
  function openNotice(){
   if(!active()||dialog.open||document.querySelector('dialog[open]'))return;
   if(!poster.hasAttribute('src'))poster.src=poster.dataset.src;
   dialog.showModal();dialog.scrollTop=0;close.focus({preventScroll:true});
   opened=true;
   try{sessionStorage.setItem(seenKey,'1')}catch{}
  }
  const refresh=()=>{if(!active()){if(dialog.open)dialog.close();trigger.hidden=true}};
  trigger.addEventListener('click',openNotice);
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{if(!trigger.hidden)trigger.focus({preventScroll:true})});
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}});
  document.body.append(fragment);
  window.addEventListener('pageshow',refresh);
  document.addEventListener('visibilitychange',refresh);
  if(!seen())setTimeout(()=>{if(!seen()&&!document.hidden&&(!document.activeElement||document.activeElement===document.body))openNotice()},650);
 }
}
