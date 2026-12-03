const WHATSAPP='59897931391';
// [nombre, inversión mínima USD, anuncios mínimos USD, emoji]
const SERV={redes:['Redes sociales',590,0,'📱'],publicidad:['Publicidad digital',590,300,'🎯'],video:['Reels y video',590,0,'🎬'],seo:['SEO y Google',590,0,'🔎'],web:['Página web',690,0,'💻'],tienda:['Tienda online',2500,0,'🛒'],bots:['Bot de WhatsApp con IA',900,0,'🤖'],marca:['Identidad de marca',600,0,'✨'],crm:['Automatización y CRM',900,0,'⚙️']};
// [rubro, cómo llamamos a quien compra, acción que buscamos]
const RUB=[['🛍️ Tienda de ropa','compradores','una compra'],['🍽️ Restaurante o bar','comensales','una reserva'],['🥖 Panadería','clientes','un pedido'],['🥦 Verdulería','vecinos','un pedido'],['🛒 Supermercado o almacén','compradores','una compra'],['🏍️ Motos o autos','interesados','una consulta por un modelo'],['🦷 Dentista','pacientes','una hora agendada'],['🩺 Clínica o consultorio','pacientes','una hora agendada'],['💈 Barbería o peluquería','clientes','un turno'],['💅 Estética o spa','clientas y clientes','un turno'],['🏋️ Gimnasio o entrenador','alumnos','una clase de prueba'],['🏠 Inmobiliaria','interesados','una visita'],['🔨 Construcción u oficios','clientes','un presupuesto'],['⚖️ Estudio profesional','clientes','una reunión'],['🎓 Cursos o academia','alumnos','una inscripción'],['🏨 Hotel o turismo','huéspedes','una reserva'],['🐾 Veterinaria o mascotas','dueños de mascotas','una consulta'],['🙋 Marca personal','seguidores y clientes','una propuesta'],['📸 Influencer o creador','seguidores y marcas','una colaboración'],['🚀 Otro negocio','clientes','una consulta']];
const INV=[['Menos de USD 500',499],['USD 500 a 999',999],['USD 1.000 a 4.999',4999],['USD 5.000 a 9.999',9999],['USD 10.000 o más',1e9]];
const ADS=[['Por ahora nada',0],['Menos de USD 500',499],['USD 500 a 999',999],['USD 1.000 a 4.999',4999],['USD 5.000 o más',1e9]];
const WHY={'🐌 Vendo poco':['La oferta puede no estar clara en los primeros segundos','Falta un camino simple hasta la compra','No se está retomando a quien preguntó'],'📭 No me llegan consultas':['Poca gente nueva te está viendo','Tus publicaciones no piden una acción concreta','Contactarte cuesta más de lo que debería'],'🙈 No me encuentran':['Tu ficha de Google puede estar incompleta','No hay contenido con las palabras que usa tu público','Dependés de que ya te conozcan'],'⏳ Pierdo tiempo respondiendo':['Las preguntas repetidas se contestan a mano','No hay información clara antes del chat','No se filtra quién está listo para avanzar'],'🎭 Mi marca se ve poco profesional':['Cada pieza tiene un estilo distinto','No se explica qué te diferencia','Las fotos y videos no muestran la calidad real']};
(()=>{const box=document.querySelector('#quiz');if(!box)return;
const pre=SERV[new URLSearchParams(location.search).get('s')];
let i=-1,a={};
const rub=()=>RUB.find(r=>r[0]===a.Rubro)||RUB[RUB.length-1];
const Q=[
{k:'Nombre',q:()=>'👋 ¿Cómo te llamás?',t:1},
{k:'Rubro',q:()=>`Un gusto, ${a.Nombre}. ¿Cuál de estos sos vos?`,o:()=>RUB.map(r=>r[0]),c:'many'},
{k:'Negocio',q:()=>'¿Cómo se llama tu negocio o proyecto?',t:1},
{k:'Web o Instagram',q:()=>'¿Dónde te podemos ver? (web o Instagram; si no tenés, poné "no tengo")',t:1},
{k:'Servicio',q:()=>'¿Qué te gustaría activar primero?',o:()=>Object.values(SERV).map(v=>v[3]+' '+v[0]),skip:()=>pre},
{k:'Problema',q:()=>`¿Qué te frena para conseguir más ${rub()[1]}?`,o:()=>Object.keys(WHY)},
{k:'Inversión en el servicio',q:()=>'¿En qué rango te sentís cómodo para el servicio? (en planes, por mes)',o:()=>INV.map(x=>x[0])},
{k:'Anuncios por mes',q:()=>'¿Y para anuncios, por mes?',o:()=>ADS.map(x=>x[0])},
{k:'Cuándo empezar',q:()=>'📅 ¿Cuándo te gustaría empezar?',o:()=>['🔥 Ahora','👍 Dentro de 30 días','👀 Solo estoy averiguando']},
{k:'Decisión',q:()=>'Última: ¿quién decide?',o:()=>['Yo','Yo con un socio','Otra persona']}];
const CHEER=['','¡Arrancamos! 🚀','Excelente elección 👌','Ya te vamos conociendo 😎','Buenísimo 🙌','Vas por la mitad 💪','Dato clave detectado 🔍','Ya casi 🎯','Quedan dos 🔥','¡Última pregunta! 🏁'];
const el=(t,p={},...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c);return e};
const step=d=>{do i+=d;while(i>=0&&i<Q.length&&Q[i].skip&&Q[i].skip());draw()};
function draw(){box.innerHTML='';const w=el('div',{className:'step on'});box.append(w);
if(i<0){w.classList.add('intro');w.append(el('p',{className:'tag',textContent:'⏱️ Diagnóstico gratis · alrededor de 1 minuto'}),el('h2',{textContent:'Descubrí 3 posibles razones por las que tu negocio recibe pocas consultas'}),el('p',{className:'count',textContent:'Respondé unas preguntas, mirá tu resultado al instante y sabé cuál es el próximo paso.'}),el('button',{type:'button',className:'btn big',textContent:'Empezar mi diagnóstico →',onclick:()=>step(1)}));return}
const pct=Math.round(Math.min(i,Q.length)/Q.length*100),bar=el('i');bar.style.width=pct+'%';
w.append(el('div',{className:'meta'},el('span',{textContent:i<Q.length?CHEER[i]||'Paso 1':'¡Completado! 🎉'}),el('b',{textContent:pct+'%'})),el('div',{className:'prog'},bar));
if(i>=Q.length)return end(w);const q=Q[i];w.append(el('p',{className:'q',textContent:q.q()}));
if(q.o){const g=el('div',{className:'opts '+(q.c||'')});q.o().forEach(o=>g.append(el('button',{type:'button',className:'opt'+(a[q.k]===o?' sel':''),textContent:o,onclick:e=>{a[q.k]=o;g.style.pointerEvents='none';e.target.classList.add('sel');setTimeout(()=>step(1),260)}})));w.append(g)}
else{const n=el('input',{value:a[q.k]||''}),er=el('p',{className:'err'}),f=el('form',{noValidate:true},n,er,el('button',{className:'btn',textContent:'Continuar →'}));n.setAttribute('aria-label',q.q());f.onsubmit=e=>{e.preventDefault();if(!n.value.trim()){er.textContent='Completá este dato para seguir 🙂';return}a[q.k]=n.value.trim();step(1)};w.append(f)}
w.append(el('button',{type:'button',className:'back',textContent:'← Volver',onclick:()=>step(-1)}))}
function end(w){const sv=pre||Object.values(SERV).find(v=>a.Servicio.endsWith(v[0]));a.Servicio=sv[3]+' '+sv[0];
const inv=INV.find(x=>x[0]===a['Inversión en el servicio'])[1],ads=ADS.find(x=>x[0]===a['Anuncios por mes'])[1],no=[];
if(inv<sv[1])no.push(`${sv[0]} arranca en USD ${sv[1]}.`);if(ads<sv[2])no.push(`Las campañas necesitan al menos USD ${sv[2]} por mes en anuncios.`);if(a['Cuándo empezar'].includes('averiguando'))no.push('Tomamos proyectos que empiecen en los próximos 30 días.');
const ul=el('ol',{className:'why'});WHY[a.Problema].forEach(t=>ul.append(el('li',{textContent:t})));
w.append(el('p',{className:'q',textContent:`${a.Nombre}, estas son 3 posibles razones en ${a.Negocio}:`}),ul,el('p',{className:'count',textContent:`Es una orientación según tus respuestas. El objetivo: que más ${rub()[1]} terminen en ${rub()[2]}.`}));
if(no.length){w.append(el('p',{className:'q',textContent:'Por ahora no podemos tomar tu proyecto'}));no.forEach(t=>w.append(el('p',{className:'count',textContent:'• '+t})));w.append(el('p',{className:'count',textContent:'Guardá estas 3 razones y volvé cuando estés listo. 💙'}))}
else{w.append(el('p',{className:'count',textContent:`${sv[0]} arranca en USD ${sv[1]}. Lo confirmamos en la primera charla.`}));
const msg='Hola Elevate, hice el diagnóstico y quiero empezar.\n'+Q.map(q=>q.k+': '+a[q.k]).join('\n');
w.append(el('p',{className:'ok',textContent:'✅ Tu proyecto cumple los requisitos para avanzar'}),el('a',{className:'btn big',textContent:'Enviar mi diagnóstico por WhatsApp →',href:'https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg),target:'_blank',rel:'noopener'}));confetti()}
w.append(el('button',{type:'button',className:'back',textContent:'Empezar de nuevo',onclick:()=>{i=-1;a={};draw()}}))}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let n=0;n<40;n++){const c=el('i',{className:'conf'});c.style.cssText=`left:${Math.random()*100}%;background:hsl(${200+Math.random()*60},100%,${55+Math.random()*30}%);animation-delay:${Math.random()*.5}s`;box.append(c);setTimeout(()=>c.remove(),2600)}}
draw()})();
