const el=x=>document.getElementById(x);
const supported=['ru','en','es','de'],currencies=['RUB','USD','EUR','GBP','SEK','KZT'];
const variants=['claude','codex','analytics','presentations','free'];
const baseURL='https://iiuniversitet.ru';
const data=[
 [links[0],'kurs-claude.Bl2crPzo.webp','#c57a5e',[14990,27990,149990]],
 [links[1],'kurs-codex-yarmarka.c18fqiZZ.jpg','#cbc1f2',[15990,24990,149990]],
 [links[2],'kurs-tables.B2QhzXY_.webp','#032d1e',[9990]],
 [links[3],'kurs-masterskaya.DfyU6Bjp.webp','#85200d',[15990]],
 [baseURL+'/free3/','free-a-ya.C8aI6OkN.webp','#345069',[0]]
];
const detail={
ru:['Все курсы','Язык сайта','Стоимость','Стоимость и форматы','Валюта цен','Как записаться','Запись, уроки и поддержка сейчас на русском. Актуальная цена и условия указаны на официальной странице курса.','На страницу записи на русском','Курс в записи','Бесплатно','Курс «Путь в ИИ»','10 коротких уроков по нейросетям для тех, кто начинает с нуля.','Вы поймёте, какой инструмент выбрать и как поставить ему первую рабочую задачу.','Знакомство с нейросетями и выбор инструмента','Запросы к ИИ и практические сценарии','Задания и материалы для самостоятельной практики','11 уроков и 2 бонусных. Для практики школе требуется подписка Claude Pro, оплачивается отдельно.','11 уроков и 2 бонусных. Для заданий курса нужна подписка ChatGPT Plus или выше с доступом к Codex. Подписка оплачивается отдельно.','10 видеоуроков. Можно использовать учебные данные или свою обезличенную таблицу.','77 уроков в записи. Доступ на 6 месяцев.','Материалы доступны 14 дней после регистрации.','Базовая цена','Стоимость курса','Курс Банка России','Пересчёт для ориентира. Итоговая цена на официальной странице.'],
en:['All courses','Website language','Price','Pricing and study options','Display currency','How to enroll','Enrollment, lessons and support are currently in Russian. Check the official course page for current pricing and terms.','Open enrollment in Russian','On-demand course','Free','Your Path into AI','Ten short lessons for people who are new to AI.','Choose a tool and learn how to give it your first work-related task.','Getting to know AI tools and choosing one','Writing prompts and applying AI to everyday tasks','Exercises and resources for independent practice','11 lessons and 2 bonus lessons. The school requires Claude Pro for practice, billed separately.','11 lessons and 2 bonus lessons. Course exercises require ChatGPT Plus or higher with access to Codex. The subscription is billed separately.','10 video lessons. Use sample data or your own anonymized spreadsheet.','77 recorded lessons. Access lasts six months.','Materials are available for 14 days after enrollment.','Starting price','Course price','Bank of Russia rate','Estimates only. See the official page for the final price.'],
es:['Todos los cursos','Idioma del sitio','Precio','Precios y modalidades','Moneda de referencia','Cómo inscribirte','La inscripción, las lecciones y la asistencia están en ruso. Consulta el precio y las condiciones vigentes en la página oficial del curso.','Abrir la inscripción en ruso','Curso grabado','Gratis','Tu camino hacia la IA','Diez lecciones breves para empezar con la IA desde cero.','Elige la herramienta adecuada y aprende a plantearle tu primera tarea de trabajo.','Introducción a las herramientas de IA y cómo elegirlas','Prompts y aplicaciones a tareas cotidianas','Ejercicios y recursos para practicar por tu cuenta','11 lecciones y 2 adicionales. Para las prácticas, la escuela pide Claude Pro, que se paga aparte.','11 lecciones y 2 adicionales. Para los ejercicios del curso se necesita ChatGPT Plus o superior con acceso a Codex. La suscripción se paga aparte.','10 vídeos. Trabaja con datos de práctica o utiliza una tabla propia anonimizada.','77 lecciones grabadas. Acceso durante seis meses.','Acceso a los materiales durante 14 días desde la inscripción.','Precio inicial','Precio del curso','Tipo del Banco de Rusia','Conversión orientativa. Consulta el precio final en la página oficial.'],
de:['Alle Kurse','Sprache der Website','Preis','Preise und Lernformate','Anzeigewährung','So melden Sie sich an','Anmeldung, Unterricht und Betreuung finden derzeit auf Russisch statt. Aktuelle Preise und Bedingungen stehen auf der offiziellen Kursseite.','Anmeldung auf Russisch öffnen','Kursaufzeichnung','Kostenlos','Ihr Einstieg in die KI','Zehn kurze Lektionen für den Einstieg in die KI.','Wählen Sie ein Werkzeug und formulieren Sie Ihre erste Aufgabe aus dem Arbeitsalltag.','KI-Werkzeuge kennenlernen und auswählen','Prompts schreiben und KI bei Alltagsaufgaben einsetzen','Übungen und Materialien zum selbstständigen Lernen','11 Lektionen und 2 Bonuslektionen. Für die Übungen setzt die Schule Claude Pro voraus. Das Abo kostet extra.','11 Lektionen und 2 Bonuslektionen. Für die Kursübungen ist ChatGPT Plus oder höher mit Zugang zu Codex erforderlich. Das Abo kostet extra.','10 Videolektionen. Üben Sie mit Beispieldaten oder mit einer anonymisierten eigenen Tabelle.','77 aufgezeichnete Lektionen. Sechs Monate Zugriff.','Die Materialien sind nach Anmeldung 14 Tage lang verfügbar.','Einstiegspreis','Kurspreis','Kurs der Bank von Russland','Unverbindliche Umrechnung. Den Endpreis finden Sie auf der offiziellen Seite.']
};
const url=new URL(location.href);
const idx=Math.max(0,variants.indexOf(url.searchParams.get('course')));
let lang=supported.includes(url.searchParams.get('lang'))?url.searchParams.get('lang'):'ru';
const defaults={ru:'RUB',en:'USD',es:'EUR',de:'EUR'}, loc={ru:'ru-RU',en:'en-US',es:'es-ES',de:'de-DE'};
let manual=currencies.includes(url.searchParams.get('currency'));
let code=manual?url.searchParams.get('currency'):defaults[lang];
let rates={USD:83.4458,EUR:89.3788,GBP:106.3851,SEK:7.88485,KZT:0.179778},date='2026-12-19';
function set(id,text){el(id).textContent=text}
function textTag(tag,value){const e=document.createElement(tag);e.textContent=value;return e}
function updateURL(){
 url.searchParams.set('course',variants[idx]);url.searchParams.set('lang',lang);url.searchParams.set('currency',code);url.hash=location.hash;history.replaceState(null,'',url);
}
function price(n){
 if(!n)return detail[lang][9];
 return (code==='RUB'?'':'≈ ')+new Intl.NumberFormat(loc[lang],{style:'currency',currency:code,currencyDisplay:code==='RUB'&&lang==='ru'?'symbol':'code',maximumFractionDigits:0}).format(code==='RUB'?n:n/rates[code]);
}
function paint(){
 const d=detail[lang],t=Object.fromEntries(copy[lang].split('|').map((v,i)=>[keys[i],v]));const [official,image,color,prices]=data[idx];
 const [category,title,desc,result,...modules]=idx===4?[d[9],d[10],d[11],d[12],...d.slice(13,16)]:lessons[lang][idx];
 document.documentElement.lang=lang;document.title=title+' · iiuniversitet';
 const home='./?lang='+lang+'&currency='+code;
 el('home').href=home+'#education';el('foot-back').href=el('home').href;
 el('langs').setAttribute('aria-label',d[1]);
 document.querySelectorAll('[data-lang]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.lang===lang)));
 for(const [id,value] of Object.entries({back:d[0],'foot-back':d[0],label:category,title,desc,'program-btn':t.program,'price-btn':d[2],'outcome-title':t.result,outcome:result,'program-title':t.program,requirements:d[16+idx],'price-title':d[3],'currency-label':d[4],'enroll-title':d[5],'enroll-explain':d[6],official:d[7]}))set(id,value);
 el('image').src=baseURL+'/_astro/'+image;el('image').parentElement.style.setProperty('--artbg',color);
 el('official').href=official+(idx<2?'#tariffs':'');
 el('modules').replaceChildren(...modules.map(m=>textTag('li',m)));
 el('currency').value=code;el('currency').parentElement.hidden=idx===4;
 const names=idx<2?[t.tier1,t.tier2,t.tier3]:[idx===2?d[21]:d[22]];
 el('prices-list').replaceChildren(...prices.map((n,i)=>{const a=textTag('li',names[i]);a.className='price';a.append(textTag('strong',price(n)));return a}));
 const rn=el('rate-note');rn.replaceChildren();
 if(code!=='RUB'&&idx!==4){const a=textTag('a',d[23]);a.href='https://www.cbr.ru/currency_base/daily/';rn.append(a,document.createTextNode(' · '+date+' · '+d[24]))}
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;if(!manual)code=defaults[lang];updateURL();paint()}));
el('currency').addEventListener('change',()=>{code=el('currency').value;manual=true;updateURL();paint()});
paint();
fetch('https://www.cbr-xml-daily.ru/daily_json.js',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6000)})
 .then(r=>{if(!r.ok)throw Error();return r.json()}).then(j=>{const day=String(j.Date).slice(0,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||day<date)throw Error();const next={};for(const c of currencies.slice(1)){const v=j.Valute[c],n=v.Value/v.Nominal;if(!Number.isFinite(n)||n<=0)throw Error();next[c]=n}rates=next;date=day;paint()}).catch(()=>{});
