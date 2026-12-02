const burger=document.querySelector('.burger'),menu=document.getElementById('menu');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
menu.addEventListener('click',e=>{if(e.target.tagName==='A'){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}});
document.querySelectorAll('.toggle button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.toggle button').forEach(x=>x.classList.toggle('on',x===b));
 const y=b.dataset.p==='y';
 document.querySelectorAll('.price b[data-m]').forEach(n=>{n.textContent=(+n.dataset[y?'y':'m']).toLocaleString('en-US');n.parentElement.querySelector('.per').textContent=y?'/ سنة':'/ شهر'});
}));
document.getElementById('lead').addEventListener('submit',e=>{e.preventDefault();
 const v=document.getElementById('em').value.trim(),m=document.getElementById('msg');
 m.textContent=/^\S+@\S+\.\S+$/.test(v)?'شكراً! سنرسل لك رابط البدء قريباً.':'من فضلك اكتب بريداً إلكترونياً صحيحاً.';
});
