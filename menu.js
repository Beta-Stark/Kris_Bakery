for (const header of document.querySelectorAll('.sitebar')) {
  const toggle=header.querySelector('.trigger');
  const nav=header.querySelector('nav');
  const close=()=>toggle.setAttribute('aria-expanded','false');
  toggle.onclick=()=>toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'));
  nav.addEventListener('click',close);
  document.addEventListener('click',event=>{if(!header.contains(event.target))close();});
  header.addEventListener('keydown',event=>{
    if(event.key==='Escape'){close();toggle.focus();}
  });
  header.addEventListener('focusout',event=>{if(!header.contains(event.relatedTarget))close();});
}
