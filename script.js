const m=document.getElementById('menu'),n=document.querySelector('nav');
const set=o=>{n.classList.toggle('open',o);m.setAttribute('aria-expanded',o)};
m.addEventListener('click',()=>set(!n.classList.contains('open')));
n.addEventListener('click',()=>set(false));
function oldCopy(text){const t=document.createElement('textarea');t.value=text;t.readOnly=true;t.style.cssText='position:fixed;top:0;opacity:0;font-size:16px';document.body.appendChild(t);t.focus({preventScroll:true});t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok}
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>{
const done=()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',2000)};
const fail=()=>{getSelection().selectAllChildren(b.previousElementSibling);document.getElementById('said').textContent='Copy is blocked here. Press and hold the selected text to copy it.'};
if(oldCopy(b.dataset.copy))return done();
try{navigator.clipboard.writeText(b.dataset.copy).then(done,fail)}catch(e){fail()}
}));
