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
  if(['#free','#education','#products','#corporate'].includes(hash))e.textContent=({'#free':p[7],'#education':p[10],'#products':p[5],'#corporate':p[6]})[hash];
  else if(e.classList.contains('burger__cta'))e.textContent=p[8];
 });
 set('.top__cta',p[8]);const badge=document.querySelector('.gl-hero__badge');badge.replaceChildren(node('i'),document.createTextNode(p[0]));
 const disp=document.querySelector('.gl-hero .disp');disp.replaceChildren(document.createTextNode(p[1]+' '),node('em',p[2]));set('.gl-for',p[3]);set('.gl-hero__copy .lead',p[4]);
 set('.gl-hero .ctas a[href="#education"]',t.browse);set('.gl-hero .ctas a[href="#free"]',t.free);set('.gl-hero .gl-more',p[5]);
 document.querySelector('.gl-video').setAttribute('aria-label',p[19]);set('#iu-close', '×');document.querySelector('#iu-close').ariaLabel=p[20];
 document.querySelectorAll('.gl-video__title').forEach(e=>{const h=origText(e);if(l==='ru')e.innerHTML=h;else e.textContent=p[19]});
 document.querySelectorAll('.gl-video__note').forEach(e=>{const h=origText(e);if(l==='ru')e.innerHTML=h;else e.textContent=p[18]});
 set('#education .eyebrow',p[10]);const title=document.querySelector('#education .h2');title.replaceChildren(document.createTextNode(p[1]+' '),node('em',p[2]));
 const lead=document.querySelector('#education .lead');const hlead=origText(lead);if(l==='ru')lead.innerHTML=hlead;else lead.textContent=t.catalogIntro;
 document.querySelectorAll('.iu-track').forEach(e=>{
   const i=+e.dataset.track;const [label,title,desc,result,...program]=lessons[l][i];
   const parent=e.closest('article'), cardTitle=parent.querySelector('h3'), initial=origText(cardTitle);
   if(l==='ru')cardTitle.innerHTML=initial;else cardTitle.textContent=title;
   parent.querySelector('.ccard__eye').textContent=l==='ru'?p[i<2?12:13]:label;
   parent.querySelector('.ccard__more').textContent=p[11];parent.querySelector('img').alt='';
   parent.querySelectorAll('.ccard__facts li').forEach((el,n)=>el.textContent=n===0?p[i<2?21:i===2?22:23]:p[i<2?24:i===2?25:26]);
   parent.querySelectorAll('.ccard__foot small').forEach(el=>el.textContent=p[27]);
   const price=parent.querySelector('.ccard__price');const op=origText(price);price.innerHTML=op;if(l!=='ru')price.textContent=price.textContent.replace(/^от\s*/,p[28]+' ');
   e.querySelector('strong').textContent=t.result;e.querySelector('p').textContent=result;
   e.querySelector('summary').textContent=t.program;e.querySelector('ul').replaceChildren(...program.map(x=>node('li',x)));
 });
 const eduAsk=document.querySelector('#education .gl-ask');eduAsk.hidden=l!=='ru';
 for(const id of ['free','corporate','products','faq','choose']){
   const sec=document.getElementById(id), dest=sec.querySelector('.iu-alt');
   [...sec.children].forEach(ch=>ch.hidden=ch===dest?l==='ru':l!=='ru');
   if(l==='ru')continue;
   const heading={free:t.free,corporate:p[14],products:p[15],faq:t.faqTitle,choose:p[15]}[id];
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
