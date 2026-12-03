const WHATSAPP='59897931391';
// [nombre, inversión mínima USD, anuncios mínimos USD, emoji]
const SERV={redes:['Redes sociales',590,0,'📱'],publicidad:['Publicidad digital',590,300,'🎯'],video:['Reels y video',590,0,'🎬'],seo:['SEO y Google',590,0,'🔎'],web:['Página web',690,0,'💻'],tienda:['Tienda online',2500,0,'🛒'],bots:['Bot de WhatsApp con IA',900,0,'🤖'],marca:['Identidad de marca',600,0,'✨'],crm:['Automatización y CRM',900,0,'⚙️']};
// [rubro, cómo llamamos a quien compra, acción que buscamos]
const RUB=[['🛍️ Tienda de ropa','compradores','una compra'],['🍽️ Restaurante o bar','comensales','una reserva'],['🥖 Panadería','clientes','un pedido'],['🥦 Verdulería','vecinos','un pedido'],['🛒 Supermercado o almacén','compradores','una compra'],['🏍️ Motos o autos','interesados','una consulta por un modelo'],['🦷 Dentista','pacientes','una hora agendada'],['🩺 Clínica o consultorio','pacientes','una hora agendada'],['💈 Barbería o peluquería','clientes','un turno'],['💅 Estética o spa','clientas y clientes','un turno'],['🏋️ Gimnasio o entrenador','alumnos','una clase de prueba'],['🏠 Inmobiliaria','interesados','una visita'],['🔨 Construcción u oficios','clientes','un presupuesto'],['⚖️ Estudio profesional','clientes','una reunión'],['🎓 Cursos o academia','alumnos','una inscripción'],['🏨 Hotel o turismo','huéspedes','una reserva'],['🐾 Veterinaria o mascotas','dueños de mascotas','una consulta'],['🙋 Marca personal','seguidores y clientes','una propuesta'],['📸 Influencer o creador','seguidores y marcas','una colaboración'],['🚀 Otro negocio','clientes','una consulta']];
const INV=[['Menos de USD 500',499],['USD 500 a 999',999],['USD 1.000 a 4.999',4999],['USD 5.000 a 9.999',9999],['USD 10.000 o más',1e9]];
const ADS=[['Por ahora nada',0],['Menos de USD 500',499],['USD 500 a 999',999],['USD 1.000 a 4.999',4999],['USD 5.000 o más',1e9]];
// Diagnóstico por servicio. {p}=quienes compran, {a}=acción buscada, {n}=negocio
// titulo, pregunta de problema, [opción, razón, explicación, qué haríamos]
const DX={
redes:['Descubrí por qué tus redes todavía no te traen consultas','¿Qué te pasa hoy con tus redes?',[
['👀 Me ven pero no me escriben','Tu contenido muestra, pero no invita a dar el paso','Quienes podrían ser tus {p} miran y siguen de largo si no se les dice cómo llegar a {a}.','Cada pieza con un motivo claro para escribirte.'],
['📉 Casi nadie ve lo que publico','Los primeros segundos no frenan a nadie','Si el inicio no habla de algo que a tus {p} les importa, el resto no se ve.','Reels con ganchos pensados para tu rubro.'],
['🗓️ Publico cuando puedo','Sin constancia, se olvidan de {n}','Cuando tus {p} necesitan decidir, recuerdan a quien vieron hace poco.','Un calendario mensual armado y producido.']]],
publicidad:['Descubrí por qué tus anuncios podrían no estar trayendo clientes','¿Qué te pasa hoy con la publicidad?',[
['💸 Gasté y no vi resultados','El anuncio puede estar optimizado para mirar, no para comprar','Promocionar una publicación suele traer reacciones más que {p} listos para {a}.','Campañas con objetivo de consulta y seguimiento.'],
['🙃 Me escribe gente que no compra','La segmentación y el mensaje atraen curiosos','Si el anuncio no deja claro para quién es y desde cuánto, escribe cualquiera.','Filtrar desde el anuncio con público, zona y condiciones.'],
['🌱 Nunca hice anuncios','Dependés de que te encuentren por casualidad','Hay {p} cerca de vos que todavía no saben que {n} existe.','Una prueba controlada, midiendo cada consulta.']]],
video:['Descubrí por qué tus videos todavía no venden','¿Qué te pasa hoy con el video?',[
['🙈 Me cuesta mostrarme en cámara','Sin caras ni proceso, cuesta generar confianza','Tus {p} quieren ver quién está detrás antes de {a}.','Guiones simples y dirección en la grabación.'],
['⏭️ Pasan de largo mis videos','Arrancan explicando en vez de enganchar','El inicio tiene que mostrar el problema o el resultado que buscan tus {p}.','Probar distintos ganchos y quedarnos con los que retienen.'],
['⏳ No tengo tiempo de grabar y editar','La falta de tiempo corta la constancia','Cada semana sin videos es una semana sin mostrarte a nuevos {p}.','Una jornada de grabación que rinde para todo el mes.']]],
seo:['Descubrí por qué no aparecés cuando te buscan en Google','¿Qué te pasa hoy en Google?',[
['🕳️ No aparezco','Google no tiene suficiente información clara de {n}','Si tu ficha y tu web no dicen qué ofrecés y dónde, muestra a otros.','Completar ficha y crear páginas por servicio y zona.'],
['⭐ Tengo pocas reseñas','Falta prueba de otros {p}','Antes de {a}, mucha gente compara opiniones.','Un sistema para pedir reseñas reales después de atender.'],
['📞 Aparezco pero no me contactan','La ficha no convence o no facilita el contacto','Fotos viejas, horarios dudosos o falta de botón frenan la decisión.','Ordenar fotos, datos y llamada a la acción.']]],
web:['Descubrí qué clientes podés estar perdiendo por tu web','¿Cómo estás hoy con tu página web?',[
['🚫 No tengo página','Tus {p} no tienen dónde resolver dudas y confiar','Sin un lugar propio, para llegar a {a} tienen que preguntar todo.','Una web que responda y lleve directo al contacto.'],
['🕰️ La que tengo se ve vieja','La primera impresión le resta valor a {n}','Una página desactualizada hace dudar de si seguís activo.','Rediseño pensado primero para celular.'],
['🧊 La tengo pero no genera nada','La página informa, pero no guía','Si no muestra el problema, la solución y el próximo paso, la visita se va.','Reordenarla como un recorrido de venta.']]],
tienda:['Descubrí cuántas ventas puede estar frenando no tener una tienda online','¿Cómo vendés hoy?',[
['💬 Todo por mensaje','Cada precio que hay que preguntar es una espera','Tus {p} pueden irse antes de que respondas.','Catálogo con precios y carrito.'],
['🏪 Solo en el local','Las ventas se frenan cuando cerrás','Quien quiere {a} de noche hoy no puede.','Tienda con pagos y retiro o envío.'],
['🛒 Tengo tienda pero no vende','El camino hasta pagar puede tener demasiada fricción','Costos que aparecen tarde o muchos pasos hacen abandonar.','Revisar y simplificar la compra.']]],
bots:['Descubrí cuántas consultas podés estar perdiendo en WhatsApp','¿Qué te pasa hoy con los mensajes?',[
['🌙 Respondo tarde o al otro día','El interés se enfría mientras esperan','Tus {p} pueden escribirle a otro si no reciben respuesta.','Respuesta inmediata a lo frecuente, también fuera de hora.'],
['🔁 Contesto siempre lo mismo','Tu tiempo se va en preguntas repetidas','Precios y horarios te quitan tiempo para quien está por {a}.','Automatizar lo repetido y derivar lo importante.'],
['🗂️ Se me mezclan y pierdo pedidos','No hay un orden entre quién pregunta y quién compra','Sin registrar datos, alguien listo para avanzar queda tapado.','Que el bot pida los datos y ordene cada caso.']]],
marca:['Descubrí qué está diciendo tu imagen sobre tu negocio','¿Qué sentís hoy sobre tu marca?',[
['🏷️ Me comparan solo por precio','No se entiende qué hace distinto a {n}','Si todo parece igual, tus {p} eligen por lo más barato.','Definir tu diferencia y que se vea en cada pieza.'],
['🧩 Se ve desprolija','La imagen no transmite el nivel de tu trabajo','Antes de probarte, tus {p} juzgan por lo que ven.','Logo, colores y plantillas coherentes.'],
['💭 No me recuerdan','Falta una identidad reconocible','Quien te vio una vez no te identifica cuando quiere {a}.','Un sistema visual y de voz que se repita.']]],
crm:['Descubrí dónde se te están escapando las ventas','¿Qué te pasa hoy con el seguimiento?',[
['🤷 Me olvido de volver a escribir','Se pierden oportunidades que ya estaban interesadas','Muchos {p} no deciden en el primer mensaje.','Recordatorios automáticos de seguimiento.'],
['📝 Anoto todo a mano','La información queda dispersa','Sin historial, cada conversación empieza de cero.','Un registro único por cliente.'],
['📊 No sé qué funciona','Sin datos, se invierte a ciegas','No sabés qué canal trae a quienes terminan en {a}.','Un tablero con origen y etapa de cada consulta.']]]};
// Por rubro: [lo que necesitan saber, la prueba que convence]
const NICHO=[['talles, precio y cambios','prendas puestas en personas reales'],['carta, precios y si hay mesa','platos y ambiente reales'],['qué hay hoy, encargos y horarios','el producto recién hecho'],['frescura, precios y reparto','cajones y pedidos del día'],['ofertas, stock y envío','ofertas vigentes con precio'],['modelos, cuotas y entrega','las unidades, entregas y condiciones'],['tratamientos, dolor, costo y horarios','el equipo, el consultorio y opiniones autorizadas'],['especialidades, coberturas y agenda','profesionales con nombre y trayectoria'],['precio y turnos libres','cortes y trabajos propios'],['resultados esperables, cuidados y precio','trabajos reales con permiso'],['planes, horarios y si sirve para principiantes','clases y progreso de alumnos con permiso'],['precio, zona y requisitos','fotos y recorridos claros de cada propiedad'],['plazos, costo y garantía','obras terminadas, antes y después'],['si manejan su caso y cuánto cuesta','experiencia explicada en lenguaje simple'],['programa, duración y salida','clases de muestra y testimonios reales'],['disponibilidad, tarifa y qué incluye','habitaciones y opiniones de huéspedes'],['urgencias, precios y horarios','el equipo atendiendo mascotas'],['qué hacés y cómo contratarte','tu historia, tu opinión y tu trabajo'],['tu audiencia y formatos disponibles','números reales y colaboraciones anteriores'],['qué ofrecés, cuánto cuesta y cómo empezar','trabajos y opiniones reales']];
(()=>{const box=document.querySelector('#quiz');if(!box)return;
const key=new URLSearchParams(location.search).get('s'),pre=SERV[key];
const kind=()=>pre?key:Object.keys(SERV).find(k=>(a.Servicio||'').endsWith(SERV[k][0]));
const fill=t=>t.replaceAll('{p}',rub()[1]).replaceAll('{a}',rub()[2]).replaceAll('{n}',a.Negocio);
let i=-1,a={};
const rub=()=>RUB.find(r=>r[0]===a.Rubro)||RUB[RUB.length-1];
const Q=[
{k:'Nombre',q:()=>'👋 ¿Cómo te llamás?',t:1},
{k:'Rubro',q:()=>`Un gusto, ${a.Nombre}. ¿Cuál de estos sos vos?`,o:()=>RUB.map(r=>r[0]),c:'many'},
{k:'Negocio',q:()=>'¿Cómo se llama tu negocio o proyecto?',t:1},
{k:'Web o Instagram',q:()=>'¿Dónde te podemos ver? (web o Instagram; si no tenés, poné "no tengo")',t:1},
{k:'Servicio',q:()=>'¿Qué te gustaría activar primero?',o:()=>Object.values(SERV).map(v=>v[3]+' '+v[0]),skip:()=>pre},
{k:'Problema',q:()=>DX[kind()][1],o:()=>DX[kind()][2].map(x=>x[0])},
{k:'Inversión en el servicio',q:()=>['redes','publicidad','video','seo'].includes(kind())?`¿En qué rango te sentís cómodo invirtiendo por mes en ${SERV[kind()][0]}?`:`¿En qué rango te sentís cómodo invirtiendo en este proyecto: ${SERV[kind()][0]}?`,o:()=>INV.map(x=>x[0])},
{k:'Anuncios por mes',skip:()=>kind()!=='publicidad',q:()=>'¿Y cuánto podés destinar a los anuncios, por mes?',o:()=>ADS.map(x=>x[0])},
{k:'Cuándo empezar',q:()=>'📅 ¿Cuándo te gustaría empezar?',o:()=>['🔥 Ahora','👍 Dentro de 30 días','👀 Solo estoy averiguando']},
{k:'Decisión',q:()=>'Última: ¿quién decide?',o:()=>['Yo','Yo con un socio','Otra persona']}];
const CHEER=['','¡Arrancamos! 🚀','Excelente elección 👌','Ya te vamos conociendo 😎','Buenísimo 🙌','Vas por la mitad 💪','Dato clave detectado 🔍','Ya casi 🎯','Quedan dos 🔥','¡Última pregunta! 🏁'];
const el=(t,p={},...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c);return e};
const step=d=>{do i+=d;while(i>=0&&i<Q.length&&Q[i].skip&&Q[i].skip());draw()};
function draw(){box.innerHTML='';const w=el('div',{className:'step on'});box.append(w);
if(i<0){w.classList.add('intro');w.append(el('p',{className:'tag',textContent:'⏱️ Diagnóstico gratis'+(pre?' de '+pre[0]:'')+' · alrededor de 1 minuto'}),el('h2',{textContent:pre?DX[key][0]:'Descubrí 3 posibles razones por las que tu negocio recibe pocas consultas'}),el('p',{className:'count',textContent:'Respondé unas preguntas, mirá tu resultado al instante y sabé cuál es el próximo paso.'}),el('button',{type:'button',className:'btn big',textContent:'Empezar mi diagnóstico →',onclick:()=>step(1)}));return}
const pct=Math.round(Math.min(i,Q.length)/Q.length*100),bar=el('i');bar.style.width=pct+'%';
w.append(el('div',{className:'meta'},el('span',{textContent:i<Q.length?CHEER[i]||'Paso 1':'¡Completado! 🎉'}),el('b',{textContent:pct+'%'})),el('div',{className:'prog'},bar));
if(i>=Q.length)return end(w);const q=Q[i];w.append(el('p',{className:'q',textContent:q.q()}));
if(q.o){const g=el('div',{className:'opts '+(q.c||'')});q.o().forEach(o=>g.append(el('button',{type:'button',className:'opt'+(a[q.k]===o?' sel':''),textContent:o,onclick:e=>{if(q.k==='Servicio'&&a[q.k]!==o){delete a.Problema;delete a['Anuncios por mes']}a[q.k]=o;g.style.pointerEvents='none';e.target.classList.add('sel');setTimeout(()=>step(1),260)}})));w.append(g)}
else{const n=el('input',{value:a[q.k]||''}),er=el('p',{className:'err'}),f=el('form',{noValidate:true},n,er,el('button',{className:'btn',textContent:'Continuar →'}));n.setAttribute('aria-label',q.q());f.onsubmit=e=>{e.preventDefault();if(!n.value.trim()){er.textContent='Completá este dato para seguir 🙂';return}a[q.k]=n.value.trim();step(1)};w.append(f)}
w.append(el('button',{type:'button',className:'back',textContent:'← Volver',onclick:()=>step(-1)}))}
function end(w){const sv=pre||Object.values(SERV).find(v=>a.Servicio.endsWith(v[0]));a.Servicio=sv[3]+' '+sv[0];
const inv=INV.find(x=>x[0]===a['Inversión en el servicio'])[1],ads=sv[2]?ADS.find(x=>x[0]===a['Anuncios por mes'])[1]:0,no=[];
if(inv<sv[1])no.push(`${sv[0]} arranca en USD ${sv[1]}.`);if(ads<sv[2])no.push(`Las campañas necesitan al menos USD ${sv[2]} por mes en anuncios.`);if(a['Cuándo empezar'].includes('averiguando'))no.push('Tomamos proyectos que empiecen en los próximos 30 días.');
const d=DX[kind()],hit=d[2].find(x=>x[0]===a.Problema),r=RUB.indexOf(rub()),[sabe,prueba]=NICHO[r];
const razones=[[hit[1],hit[2],hit[3]],
[`Tus ${rub()[1]} quieren saber: ${sabe}`,`Si eso no se ve rápido en ${a.Negocio}, llegar a ${rub()[2]} cuesta más.`,'Ponerlo a la vista antes de que tengan que preguntarlo.'],
[`Puede faltar la prueba que convence: ${prueba}`,/no tengo/i.test(a['Web o Instagram'])?'Hoy además no tenés web ni Instagram donde puedan comprobarlo.':`Revisaríamos si en ${a['Web o Instagram']} eso se ve en los primeros segundos.`,'Mostrarlo en el lugar donde deciden.']];
const ul=el('ol',{className:'why'});razones.forEach(x=>ul.append(el('li',{},el('b',{textContent:fill(x[0])}),el('span',{textContent:fill(x[1])}),el('em',{textContent:'Qué haríamos: '+fill(x[2])}))));
w.append(el('p',{className:'q',textContent:`${a.Nombre}, esto puede estar frenando a ${a.Negocio}:`}),ul,el('p',{className:'count',textContent:`Es una orientación para ${rub()[0].replace(/^\S+ /,'').toLowerCase()} según tus respuestas; lo confirmamos revisando tu caso.`}));
if(no.length){w.append(el('p',{className:'q',textContent:'Por ahora no podemos tomar tu proyecto'}));no.forEach(t=>w.append(el('p',{className:'count',textContent:'• '+t})));w.append(el('p',{className:'count',textContent:'Guardá este diagnóstico y volvé cuando estés listo. 💙'}))}
else{w.append(el('p',{className:'count',textContent:`${sv[0]} arranca en USD ${sv[1]}. Lo confirmamos en la primera charla.`}));
const msg='Hola Elevate, hice el diagnóstico y quiero empezar.\n'+Q.filter(q=>a[q.k]).map(q=>q.k+': '+a[q.k]).join('\n');
w.append(el('p',{className:'ok',textContent:'✅ Tu proyecto cumple los requisitos para avanzar'}),el('a',{className:'btn big',textContent:'Enviar mi diagnóstico por WhatsApp →',href:'https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg),target:'_blank',rel:'noopener'}));confetti()}
w.append(el('button',{type:'button',className:'back',textContent:'Empezar de nuevo',onclick:()=>{i=-1;a={};draw()}}))}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let n=0;n<40;n++){const c=el('i',{className:'conf'});c.style.cssText=`left:${Math.random()*100}%;background:hsl(${200+Math.random()*60},100%,${55+Math.random()*30}%);animation-delay:${Math.random()*.5}s`;box.append(c);setTimeout(()=>c.remove(),2600)}}
draw()})();
