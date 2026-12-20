const locale=document.querySelector('#lang');
const phrases={
ru:['Центр обучения нейросетям','Курсы','по нейросетям','для специалистов, руководителей и предпринимателей','От сводки для команды до работающего сайта. Выберите задачу и соберите свой результат на курсе.','IT-продукты','Корпоративным','Бесплатно','Подобрать курс','Обучение','Страница курса','Новый курс','Курс в записи','Консультация и обучение команды','Приложения и сервисы школы','Нужна помощь с выбором?','На основном сайте','Смотреть оригинал на русском','Уроки и запись на русском','Смотреть видео','Закрыть','Форматы','11 уроков','10 уроков','77 уроков','3 формата','В записи','Доступ 6 мес','цена зависит от формата','от'],
en:['AI training center','Practical','AI courses','for professionals, managers and entrepreneurs','From a team briefing to a working website. Choose a task and build a result you can use.','Tools','For teams','Free resources','Find a course','Courses','Course page in Russian','Course','Recorded course','Consulting and team training','Our apps and tools','Need help choosing a course?','Visit the main site','See the original in Russian','Courses and enrollment are in Russian','Watch the video in Russian','Close','Study options','11 lessons','10 lessons','77 lessons','3 study options','On demand','6 months’ access','price depends on study option','from'],
es:['Centro de formación en IA','Cursos','prácticos de IA','para profesionales, directivos y emprendedores','Desde un informe para el equipo hasta un sitio web. Elige una tarea y crea algo que puedas utilizar.','Herramientas','Para equipos','Recursos gratuitos','Elegir un curso','Cursos','Página del curso en ruso','Curso','Curso grabado','Asesoría y formación para equipos','Aplicaciones y herramientas','¿Necesitas ayuda para elegir?','Ir al sitio principal','Ver el original en ruso','Cursos e inscripción en ruso','Ver el vídeo en ruso','Cerrar','Modalidades','11 lecciones','10 lecciones','77 lecciones','3 modalidades','Grabado','6 meses de acceso','el precio depende de la modalidad','desde'],
de:['Ausbildungszentrum für KI','Praxisnahe','KI-Kurse','für Fachkräfte, Führungskräfte und Selbstständige','Vom Teambriefing bis zur fertigen Website. Wählen Sie eine Aufgabe und erarbeiten Sie ein nutzbares Ergebnis.','Tools','Für Teams','Kostenlose Angebote','Kurs finden','Kurse','Kursseite auf Russisch','Kurs','Kursaufzeichnung','Beratung und Schulungen für Teams','Unsere Apps und Tools','Hilfe bei der Kurswahl?','Zur Hauptwebsite','Original auf Russisch ansehen','Kurse und Anmeldung auf Russisch','Video auf Russisch ansehen','Schließen','Lernformate','11 Lektionen','10 Lektionen','77 Lektionen','3 Lernformate','Auf Abruf','6 Monate Zugriff','Preis je nach Lernformat','ab']
};
const orig=new Map();
const set=(q,v)=>document.querySelectorAll(q).forEach(e=>e.textContent=v);
const node=(tag,value,cls)=>{const e=document.createElement(tag);if(value)e.textContent=value;if(cls)e.className=cls;return e};
function origText(e){if(!orig.has(e))orig.set(e,e.innerHTML);return orig.get(e)}
function mainLang(l){
 const p=phrases[l], t=Object.fromEntries(copy[l].split('|').map((v,i)=>[keys[i],v]));
 document.documentElement.lang=l;document.title=l==='ru'?'ИИ Университет · курсы по нейросетям':p[1]+' '+p[2]+' · iiuniversitet';locale.value=l;
 document.querySelectorAll('[data-t]').forEach(x=>x.textContent=t[x.dataset.t]);set('#lang-label',t.language);
 set('.top .logo span',p[0]);document.querySelectorAll('.top nav a').forEach(e=>{
  const hash=e.getAttribute('href');
  if(['#free','#education','#products','#corporate'].includes(hash))e.textContent=({'#free':p[7],'#education':p[9],'#products':p[5],'#corporate':p[6]})[hash];
  else if(e.classList.contains('burger__cta'))e.textContent=p[8];
 });
 set('.top__cta',p[8]);const badge=document.querySelector('.gl-hero__badge');badge.replaceChildren(node('i'),document.createTextNode(p[0]));
 const disp=document.querySelector('.gl-hero .disp');disp.replaceChildren(document.createTextNode(p[1]+' '),node('em',p[2]));set('.gl-for',p[3]);set('.gl-hero__copy .lead',p[4]);
 set('.gl-hero .ctas a[href="#education"]',t.browse);set('.gl-hero .ctas a[href="#free"]',t.free);set('.gl-hero .gl-more',p[5]);
 document.querySelector('.gl-video').setAttribute('aria-label',p[19]);set('#iu-close', '×');document.querySelector('#iu-close').ariaLabel=p[20];
 document.querySelectorAll('.gl-video__title').forEach(e=>{const h=origText(e);if(l==='ru')e.innerHTML=h;else e.textContent=p[19]});
 document.querySelectorAll('.gl-video__note').forEach(e=>{const h=origText(e);if(l==='ru')e.innerHTML=h;else e.textContent=p[18]});
 set('#education .eyebrow',p[9]);const title=document.querySelector('#education .h2');title.replaceChildren(document.createTextNode(p[1]+' '),node('em',p[2]));
 const lead=document.querySelector('#education .lead');const hlead=origText(lead);if(l==='ru')lead.innerHTML=hlead;else lead.textContent=t.catalogIntro;
 document.querySelectorAll('.iu-track').forEach(e=>{
   const i=+e.dataset.track;const [label,title,desc,result,...program]=lessons[l][i];
   const parent=e.closest('article'), cardTitle=parent.querySelector('h3'), initial=origText(cardTitle);
   if(l==='ru')cardTitle.innerHTML=initial;else cardTitle.textContent=title;
   parent.querySelector('.ccard__eye').textContent=l==='ru'?p[i<2?11:12]:label;
   parent.querySelector('.ccard__more').textContent=p[10];parent.querySelector('img').alt='';
   parent.querySelectorAll('.ccard__facts li').forEach((el,n)=>el.textContent=n===0?p[i<2?22:i===2?23:24]:p[i<2?25:i===2?26:27]);
   parent.querySelectorAll('.ccard__foot small').forEach(el=>el.textContent=p[28]);
   const price=parent.querySelector('.ccard__price');const op=origText(price);price.innerHTML=op;if(l!=='ru')price.textContent=price.textContent.replace(/^от\s*/,p[29]+' ');
   e.querySelector('strong').textContent=t.result;e.querySelector('p').textContent=result;
   e.querySelector('summary').textContent=t.program;e.querySelector('ul').replaceChildren(...program.map(x=>node('li',x)));
 });
 const eduAsk=document.querySelector('#education .gl-ask');eduAsk.hidden=l!=='ru';
 for(const id of ['free','corporate','products','faq','choose']){
   const sec=document.getElementById(id), dest=sec.querySelector('.iu-alt');
   [...sec.children].forEach(ch=>ch.hidden=ch===dest?l==='ru':l!=='ru');
   if(l==='ru')continue;
   const heading={free:t.free,corporate:p[13],products:p[14],faq:t.faqTitle,choose:p[15]}[id];
   const contents=[node('h2',heading,'h2')],target={free:'https://iiuniversitet.ru/free3/',corporate:'https://t.me/pmlebedev_support',products:'?lang=ru#products',choose:'https://t.me/pmlebedev_support'};
   if(id==='free')contents.push(node('p',t.freeIntro,'lead'));
   if(id==='faq')for(let i=1;i<=3;i++){const detail=node('details');detail.append(node('summary',t['q'+i]),node('p',t['a'+i]));contents.push(detail)}
   else {const link=node('a',id==='free'?t.freeLink:id==='products'?p[17]:p[8],'btn btn-lemon');link.href=target[id];contents.push(link)}
   if(id==='free'||id==='corporate'){const original=node('a',p[17],'btn btn-ghost'); original.href='?lang=ru#'+id;contents.push(original)}
   dest.replaceChildren(...contents)
 }
 document.querySelectorAll('#school,.gl-yt').forEach(e=>e.hidden=l!=='ru');
 const footer=document.querySelector('footer');
 let alt=footer.querySelector('.iu-alt');
 if(!alt){alt=node('div','', 'wrap iu-alt');footer.prepend(alt)}
 [...footer.children].forEach(ch=>ch.hidden=ch===alt?l==='ru':l!=='ru');
 const official=node('a',p[16]);official.href='https://iiuniversitet.ru/';
 if(l!=='ru')alt.replaceChildren(node('strong','iiuniversitet'),node('p',t.footer),official);
 const message=footer.querySelector('.iu-alt p');if(message&&l!=='ru')message.textContent=t.footer;
}
const current=new URL(location.href).searchParams.get('lang');mainLang(Object.hasOwn(copy,current)?current:'ru');
locale.addEventListener('change',()=>{const l=locale.value,url=new URL(location.href);url.searchParams.set('lang',l);history.replaceState(null,'',url);mainLang(l)});
const video=document.querySelector('.gl-video'),dialog=document.querySelector('#iu-video'),player=dialog.querySelector('video');
video.addEventListener('click',()=>{player.src=video.dataset.video;dialog.showModal();player.play().catch(()=>{})});dialog.addEventListener('close',()=>{player.pause();player.removeAttribute('src');player.load();video.focus()});

const projectsCopy={
ru:['Практика без ручного кода','Соберите рабочий','инструмент с ИИ','Сайт или калькулятор в Codex, командная сводка в Claude, дашборд из таблиц. Выберите, что хотите сделать, и посмотрите, на каком курсе этому учат.','Посмотреть проекты','Вводное видео','Попробуйте учебный пример','Примеры на вымышленных данных','Калькулятор услуги','Сводка для команды','Дашборд продаж','Сайт с расчётом стоимости','Бриф по проекту на одной странице','Продажи по каналам','Объём работ','За единицу','Итого','Что сделали','Что дальше','Что требует внимания','Согласовали бриф','Проверить структуру','Подтвердить сроки','Почта','Соцсети','Поиск','Выбрать курс под этот проект','Что вы сделаете на курсе','Пример результата, программа и формат. Начните с того, что хотите сделать.','Сайт с калькулятором','Повторяемая сводка','Дашборд по своим данным','Презентация к выступлению','Как проходит обучение','Выберите реальную задачу','Соберите по шагам','Проверьте на новом примере','Возьмите рабочую задачу или учебные материалы.','Повторите приём из урока и примените его к своим данным.','Проверьте формулу, ссылку или вывод перед тем, как делиться.','Что входит в каждый формат','Самостоятельно, с обратной связью или с личным разбором.','Сравнить форматы Claude','Сравнить форматы Codex'],
en:['Hands-on, no coding required','Build something useful','with AI','A website or calculator with Codex, a team briefing with Claude, or a dashboard from spreadsheets. Pick a project to see which course teaches it.','Explore projects','Intro video','Try a practice example','Examples use fictional data','Price calculator','Team briefing','Sales dashboard','A website with a price calculator','A one-page project briefing','Sales by channel','Quantity','Per item','Total','Done','Next','Needs attention','Brief approved','Review structure','Confirm deadlines','Email','Social','Search','Find the course for this project','What you’ll make in each course','See an example, the curriculum and how you’ll study. Start with what you want to make.','Website with a calculator','Reusable briefing','Dashboard from your data','A deck ready to present','How learning works','Pick a real task','Build it step by step','Check it on a fresh example','Use a real task or start with practice material.','Follow the lesson and apply the method to your own data.','Check the calculation, link or conclusion before you share it.','Compare study options','Study alone, get feedback or discuss your project in a private consultation.','Compare Claude options','Compare Codex options'],
es:['Práctica sin escribir código','Crea una herramienta','útil con IA','Un sitio o una calculadora con Codex, un resumen con Claude o un panel con tus datos. Elige un proyecto y descubre qué curso lo enseña.','Explorar proyectos','Vídeo introductorio','Prueba un ejemplo práctico','Ejemplos con datos ficticios','Calculadora','Resumen de equipo','Panel de ventas','Un sitio con calculadora de precios','Resumen del proyecto en una página','Ventas por canal','Cantidad','Por unidad','Total','Hecho','Siguiente paso','Requiere atención','Brief aprobado','Revisar la estructura','Confirmar los plazos','Correo','Redes','Búsqueda','Ver el curso de este proyecto','Qué crearás en cada curso','Mira un ejemplo, el temario y la modalidad. Empieza por lo que quieres crear.','Sitio con calculadora','Resumen reutilizable','Panel con tus datos','Presentación lista','Cómo se aprende','Elige una tarea real','Créala paso a paso','Comprueba con otro ejemplo','Usa una tarea real o empieza con materiales de práctica.','Sigue la lección y aplica el método a tus datos.','Comprueba el cálculo, el enlace o la conclusión antes de compartir.','Compara modalidades','A tu ritmo, con asesoría o en una consulta individual.','Comparar Claude','Comparar Codex'],
de:['Praxis ohne eigenen Code','Erstellen Sie ein','Werkzeug mit KI','Eine Website oder ein Preisrechner mit Codex, ein Briefing mit Claude oder ein Dashboard aus Tabellen. Wählen Sie ein Projekt und finden Sie den passenden Kurs.','Projekte entdecken','Einführungsvideo','Übungsbeispiel ausprobieren','Beispiele mit fiktiven Daten','Preisrechner','Teambriefing','Vertriebsdashboard','Website mit Preisrechner','Projektbriefing auf einer Seite','Verkäufe nach Kanal','Menge','Pro Einheit','Gesamt','Erledigt','Nächster Schritt','Offen','Briefing bestätigt','Struktur prüfen','Fristen bestätigen','E-Mail','Soziale Medien','Suche','Passenden Kurs ansehen','Das erstellen Sie im Kurs','Beispiel, Inhalte und Lernformat. Beginnen Sie mit dem, was Sie erstellen möchten.','Website mit Preisrechner','Wiederverwendbares Briefing','Dashboard mit eigenen Daten','Fertige Präsentation','So läuft der Kurs ab','Reale Aufgabe auswählen','Schritt für Schritt umsetzen','An einem neuen Beispiel prüfen','Nutzen Sie eine echte Aufgabe oder Übungsmaterial.','Wenden Sie die Methode aus der Lektion auf eigene Daten an.','Prüfen Sie Rechnung, Link oder Ergebnis, bevor Sie es teilen.','Lernformate vergleichen','Selbstständig, mit Feedback oder im Einzelgespräch.','Claude-Formate vergleichen','Codex-Formate vergleichen']
};
let projectIndex=0, projectQty=3;
const studio=document.querySelector('#iu-studio');
const demoRegion=studio.querySelector('.iu-demo-screen');
const prText=()=>projectsCopy[document.documentElement.lang]||projectsCopy.ru;
function updateProjectDemo(){
 const p=prText();studio.querySelectorAll('.iu-demo-choices button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===projectIndex)));
 const type=node('span',['Codex','Claude','AI for data'][projectIndex],'iu-demo-type');
 const h=node('h3',p[11+projectIndex]);const demo=node('div','', 'iu-demo-body');
 if(projectIndex===0){
   const label=node('label',p[14]); const qty=node('input'); qty.type='number';qty.min='1';qty.max='99';qty.value=projectQty;qty.id='iu-count';label.htmlFor=qty.id;label.append(qty);
   const desc=node('span',p[15]+' · 20');const result=node('output',String(projectQty*20));result.htmlFor=qty.id;
   const total=node('div','','iu-total');total.append(node('b',p[16]),result);
   qty.addEventListener('input',()=>{projectQty=qty.valueAsNumber;result.textContent=Number.isFinite(projectQty)&&qty.validity.valid?String(projectQty*20):'…'});
   const f=node('div','','iu-demo-input');f.append(label,desc);demo.append(f,total);
 }else if(projectIndex===1){
   for(let i=0;i<3;i++){const row=node('div','','iu-demo-line');row.append(node('b',p[17+i]),node('span',p[20+i]));demo.append(row)}
 }else{
   [72,45,59].forEach((v,i)=>{const a=node('div','','iu-chart-row'), meter=node('meter');meter.min=0;meter.max=100;meter.value=v;meter.setAttribute('aria-label',p[23+i]);a.append(node('span',p[23+i]),meter,node('b',String(v)));demo.append(a)})
 }
 const go=node('a',p[26],'iu-project-go');go.href='#iu-course-'+[1,0,2][projectIndex];
 demoRegion.replaceChildren(type,h,demo,go);
}
function showProjects(){
 const p=prText(), l=document.documentElement.lang;
 const h=document.querySelector('.gl-hero .disp');h.replaceChildren(document.createTextNode(p[1]+' '),node('em',p[2]));
 const badge=document.querySelector('.gl-hero__badge');badge.replaceChildren(node('i'),document.createTextNode(p[0]));
 document.querySelector('.gl-hero__copy .lead').textContent=p[3];
 document.querySelector('.gl-hero .ctas a[href="#education"]').textContent=p[4];
 document.querySelector('.gl-hero .gl-more').textContent=p[5];
 studio.querySelector('.iu-demo-label').textContent=p[6];
 studio.querySelector('.iu-demo-note').textContent=p[7];
 studio.querySelectorAll('.iu-demo-choices button').forEach((b,i)=>b.textContent=p[8+i]);
 document.querySelector('#education .h2').textContent=p[27];document.querySelector('#education .lead').textContent=p[28];
 document.querySelectorAll('.iu-track').forEach(e=>{
  const i=+e.dataset.track;const card=e.closest('.iu-catalog-card');card.id='iu-course-'+i;
  const title=card.querySelector('.ccard__name');title.textContent=p[[30,29,31,32][i]];
  card.querySelector('.ccard__eye').textContent=lessons[l][i][1];
  card.querySelector('.ccard__more').textContent=l==='ru'?'Открыть курс':phrases[l][10];
 });
 document.querySelector('#iu-method h2').textContent=p[33];document.querySelectorAll('#iu-method article').forEach((a,i)=>{a.querySelector('h3').textContent=p[34+i];a.querySelector('p').textContent=p[37+i]});
 document.querySelector('#formats h2').textContent=p[40];document.querySelector('#formats .lead').textContent=p[41];
 document.querySelectorAll('.iu-price-links a').forEach((e,i)=>e.textContent=p[42+i]);
 updateProjectDemo();
}
studio.querySelectorAll('.iu-demo-choices button').forEach((b,i)=>b.addEventListener('click',()=>{projectIndex=i;updateProjectDemo()}));
document.querySelector('.gl-hero .gl-more').addEventListener('click',e=>{e.preventDefault();document.querySelector('.gl-video').click()});
locale.addEventListener('change',showProjects);showProjects();
