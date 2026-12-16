(()=>{
const s=[...document.querySelectorAll('.slide')];
if(s.length){
 const dots=document.querySelector('.dots');let i=0,t;
 s.forEach((_,k)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Slide '+(k+1));b.onclick=()=>{go(k);rs()};dots.appendChild(b)});
 const db=[...dots.children];
 const go=k=>{s[i].classList.remove('on');i=(k+s.length)%s.length;s[i].classList.add('on');db.forEach((b,n)=>b.setAttribute('aria-current',n===i))};
 const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const rs=()=>{clearInterval(t);if(!rm)t=setInterval(()=>go(i+1),5000)};
 document.querySelectorAll('.sctl button').forEach(b=>b.onclick=()=>{go(i+ +b.dataset.d);rs()});
 const sl=document.querySelector('.slider');sl.addEventListener('mouseenter',()=>clearInterval(t));sl.addEventListener('mouseleave',rs);
 go(0);rs();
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
