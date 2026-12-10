{
const b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b){b.addEventListener('click',()=>{const o=n.classList.toggle('ouvert');b.setAttribute('aria-expanded',o)});
n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{n.classList.remove('ouvert');b.setAttribute('aria-expanded',false)}));}
const els=document.querySelectorAll('.apparait');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{threshold:.1});els.forEach(e=>io.observe(e));}else{els.forEach(e=>e.classList.add('vu'));}
const f=document.getElementById('form-contact');
if(f){f.addEventListener('submit',ev=>{ev.preventDefault();const d=new FormData(f);
const lignes=[d.get('message'),'',`Nom : ${d.get('nom')}`];
if(d.get('structure'))lignes.push(`Structure : ${d.get('structure')}`);
if(d.get('participants'))lignes.push(`Nombre de participants : ${d.get('participants')}`);
location.href=`mailto:contact@survicare.fr?subject=${encodeURIComponent('[Survicare] '+d.get('objet'))}&body=${encodeURIComponent(lignes.join('\n'))}`;});}
}
