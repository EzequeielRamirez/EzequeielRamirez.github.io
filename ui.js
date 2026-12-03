document.documentElement.classList.add('js');
(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const b=$('#burger');if(b)b.onclick=()=>$('#menu').classList.toggle('open');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
if($('#inv'))$('#inv').oninput=$('#rev').oninput=()=>{const a=+$('#inv').value,r=$('#rev').value;$('#roas').textContent=a>0&&r!==''&&+r>=0?(+r/a).toFixed(1)+'x':'—'};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));$$('.r').forEach(x=>io.observe(x))})();
