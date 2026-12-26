(()=>{
const mb=document.querySelector('.mbtn');
if(mb){
 const nv=mb.closest('.nav');
 const set=o=>{nv.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Menu')};
 mb.addEventListener('click',()=>set(!nv.classList.contains('open')));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nv.classList.contains('open')){set(false);mb.focus()}});
}
const f=document.getElementById('enq');
if(f){
 const q=new URLSearchParams(location.search).get('product');const sel=f.elements.product;
 if(q&&[...sel.options].some(o=>o.value===q))sel.value=q;
 f.addEventListener('submit',e=>{
  e.preventDefault();const out=document.getElementById('sent');const v=k=>f.elements[k].value.trim();
  if(!v('name')||!v('email').includes('@')){out.textContent='Please add your name and a valid email so we can reply.';return}
  const pn=sel.options[sel.selectedIndex].text;
  const body=['Name: '+v('name'),'Company: '+v('company'),'Phone: '+v('phone'),'Email: '+v('email'),'Product: '+pn,'Quantity: '+v('qty'),'Size and thickness: '+v('size'),'','Message:',v('message')].join('\n');
  location.href='mailto:info@factorial.co.in?subject='+encodeURIComponent('Enquiry: '+pn)+'&body='+encodeURIComponent(body);
  out.textContent='Your email app should open with the enquiry ready to send. If it does not, write to info@factorial.co.in or call +91 99413 49048.';
 });
}
})();
