'use strict';
(function(){
const W=typeof window!=='undefined'?window:globalThis;
const R=a=>a[Math.floor(Math.random()*a.length)];
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const lcf=s=>s?s[0].toLowerCase()+s.slice(1):s;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=(arr,n,not=[])=>mix(arr.filter(x=>!not.includes(x))).slice(0,n);

/* ---------- содержание ---------- */
const GROUPS=[],ITEMS=[],SETS=[],BY={},BYIMG={};
{let g,s;for(let l of W.CONTENT.split('\n')){l=l.trim();if(!l)continue;
 if(l[0]=='#'){g={t:l.slice(1),sets:[]};GROUPS.push(g);continue}
 if(l[0]=='@'){const [h,mode,sq]=l.slice(1).split('|');s={id:h.slice(0,2),t:h.slice(3),mode,sq,items:[],g,i:SETS.length};g.sets.push(s);SETS.push(s);continue}
 const [w,l1,l2,snd]=l.split('|');const it={w,l1,l2,snd,set:s,img:s.id+'-'+String(s.items.length+1).padStart(2,'0'),i:ITEMS.length};
 s.items.push(it);ITEMS.push(it);BY[w]??=it;BYIMG[it.img]=it}}
for(const [k,w] of Object.entries(W.EXTRA)){const img=k.replace('/','-');BYIMG[img]??={w,img};BY[w]??=BYIMG[img]}
const S=id=>SETS.find(s=>s.id==id);
const nounSets=()=>SETS.filter(s=>s.mode=='n'&&!['16','10','11','27','40'].includes(s.id));
const ANIMALS=['03','04','20','22','23','24','25','21'];

const PRAISE=['Молодец!','Умница!','Вот и нашли!','Правильно!','Ура!','Здорово!'];
const PH={
 name:it=>it.set?.mode=='p'?it.l1:it.w,
 lines:it=>(it.set?.mode=='p'?[it.l1,it.l2]:[it.w,it.l1,it.l2]).filter(Boolean),
 q:it=>it.set?.mode=='v'?`Кто ${it.w}?`:it.set?.mode=='p'?`Где ${lcf(it.l1).replace(/\.$/,'')}?`:`Где ${it.w}?`,
 no:it=>!it.set||it.set.mode=='n'?`Это ${it.w}.`:'Посмотри ещё.',
 yes:(it,p)=>!it.set||it.set.mode=='n'?[`Это ${it.w}.`,p]:[p,it.l1],
 sq:it=>`${it.set.sq}: ${it.snd}?`,
};

/* ---------- числа ---------- */
const NUMW=['ноль','один','два','три','четыре','пять','шесть','семь','восемь','девять','десять'];
const numg=(n,g)=>n==1?{m:'один',f:'одна',n:'одно'}[g]:n==2&&g=='f'?'две':NUMW[n];
const form=(n,f)=>n%10==1&&n%100!=11?f[0]:[2,3,4].includes(n%10)&&!(n%100>10&&n%100<15)?f[1]:f[2];
const COUNT=[
 {img:'01-01',g:'n',acc:'яблоки',f:['яблоко','яблока','яблок']},
 {img:'09-08',g:'f',acc:'машинки',f:['машинка','машинки','машинок']},
 {img:'09-02',g:'m',acc:'мячики',f:['мячик','мячика','мячиков']},
 {img:'04-08',g:'f',acc:'уточек',f:['уточка','уточки','уточек']},
 {img:'34-06',g:'f',acc:'звёздочки',f:['звёздочка','звёздочки','звёздочек']},
 {img:'01-03',g:'m',acc:'бананы',f:['банан','банана','бананов']},
 {img:'25-01',g:'f',acc:'бабочек',f:['бабочка','бабочки','бабочек']},
 {img:'03-02',g:'f',acc:'собачек',f:['собачка','собачки','собачек']}];
const CP={
 count:c=>`Посчитай ${c.acc}.`,
 total:(c,n)=>`Всего ${numg(n,c.g)} ${form(n,c.f)}!`,
 how:c=>`Сколько здесь ${c.f[2]}?`,
 one:c=>`Где ${numg(1,c.g)} ${c.f[0]}?`,
 many:c=>`Где много ${c.f[2]}?`,
 n:k=>cap(NUMW[k]),
 digit:k=>`Где цифра ${NUMW[k]}?`,
 basket:n=>`Положи в корзинку ${numg(n,'n')} ${form(n,COUNT[0].f)}.`,
 carrots:n=>`Зайка хочет ${n==1?'одну':numg(n,'f')} ${form(n,['морковку','морковки','морковок'])}.`,
};

/* ---------- буквы ---------- */
const AB='АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
const LN='а|бэ|вэ|гэ|дэ|е|ё|жэ|зэ|и|и краткое|ка|эль|эм|эн|о|пэ|эр|эс|тэ|у|эф|ха|цэ|че|ша|ща|твёрдый знак|ы|мягкий знак|э|ю|я'.split('|');
const LW=('арбуз,автобус,апельсин|банан,бабочка,барабан|волк,вишня,ведёрко|гриб,гитара,груша|дом,дельфин,дерево|ель,ежевика|ёж|жираф,жук,жёлудь|зебра,заяц,зонт|игла|йогурт|кошка,кит,корова|лиса,лимон,лев|мяч,мама,машина|нос,носки,ножницы|обезьяна,облако,огурец|папа,поезд,пчела|рыбка,ракета,рука|слон,собака,солнце|тигр,трактор,тыква|утка,улитка,ухо|флаг,фонарь,фен|хлеб,хомяк,халат|цветок,цирк,цыплёнок|чашка,черепаха,чайник|шапка,шарф,шишка|щётка,щенок,щёки|подъезд|сыр,мышка|пень,гвоздь|экскаватор,эвакуатор|юла|яблоко,яйцо,ягнёнок').split('|').map(x=>x.split(',').map(w=>BY[w]).filter(Boolean));
const LSTART='АОУИМПБДКН';
const LP={name:i=>`Буква ${LN[i]}.`,find:i=>`Где буква ${LN[i]}?`,starts:i=>`Что начинается на букву ${LN[i]}?`,small:i=>`Найди маленькую букву ${LN[i]}.`};
const NOSTART=['Ъ','Ы','Ь','Й','Ё'];

/* ---------- игры: данные ---------- */
const FEED=[['Дай зайке морковку.','02-01','Морковка оранжевая.'],['Дай зайке яблоко.','01-01','Яблоко красное и круглое.'],['Дай зайке огурец.','02-02','Огурец зелёный и длинный.'],['Дай зайке банан.','01-03','Банан жёлтый и длинный.'],['Дай зайке капусту.','02-06','Капуста зелёная и круглая.'],['Дай зайке клубнику.','17-01','Клубника красная.'],
 ['Дай зайке кашу.','18-01','Каша в мисочке.'],['Дай зайке хлеб.','18-02','Хлеб румяный.'],['Дай зайке яйцо.','18-03','Яйцо белое и гладкое.'],['Дай зайке сыр.','18-04','Сыр жёлтый, с дырочками.'],['Дай зайке йогурт.','18-07','Йогурт в стаканчике.'],['Дай зайке блин.','18-08','Блин круглый.'],['Дай зайке бутерброд.','18-10','Бутерброд на хлебе.'],
 ['Дай зайке суп.','19-01','Суп горячий.'],['Дай зайке макароны.','19-02','Макароны в мисочке.'],['Дай зайке котлету.','19-04','Котлета на тарелке.'],['Дай зайке салат.','19-05','Салат из овощей.'],['Дай зайке пюре.','19-06','Пюре из картошки.'],['Дай зайке печенье.','19-10','Печенье круглое.'],
 ['Дай зайке малину.','17-02','Малина красная.'],['Дай зайке виноград.','17-05','Виноград растёт гроздьями.'],
 ['Зайка хочет пить. Дай зайке молоко.','18-05','Молоко белое, в кувшине.'],['Зайка хочет пить. Дай зайке сок.','19-09','Сок в стакане с трубочкой.'],['Зайка хочет пить. Дай зайке компот.','19-08','Компот в кувшине.'],['Зайка хочет пить. Дай зайке воду.','14-01','Вода прозрачная.']];
const DRINK='Спасибо! Буль-буль, вкусно!';
const DOC=[['Послушаем мишку. Где фонендоскоп?','07-05',['08-02','09-02'],'Тук-тук, стучит сердечко!'],['Измерим температуру. Где градусник?','07-04',['43-01','01-03'],'Температура хорошая!'],['Мишка поцарапал лапку. Чем заклеим?','07-03',['08-01','12-01'],'Вот пластырь!'],['Мишка хочет пить. Из чего напоим?','08-01',['09-02','30-08'],'Мишке лучше! Спасибо, доктор!']];
const RIDERS=[['04-01','корову'],['04-02','лошадку'],['04-03','козу'],['04-04','овечку'],['04-05','свинку'],['04-06','курочку'],['04-07','петушка'],['04-08','уточку'],['21-01','котёнка'],['21-02','щенка'],['23-01','слона'],['23-02','жирафа'],['23-03','зебру'],['23-04','льва'],['23-05','тигра'],['23-07','обезьянку'],['20-02','зайку'],['20-05','ёжика'],['03-07','черепашку'],['09-03','мишку']];
const STOPS=[['34-06','звёздочку','со звёздочкой'],['01-01','яблоко','с яблоком'],['52-12','цветок','с цветком'],['32-01','солнышко','с солнышком']];
const BP={cmd:(r,s)=>`Посади ${r[1]} на ${s[1]}.`,seat:s=>`Здесь место ${s[2]}.`,go:'Все на месте. Поехали!'};
const MOMS=[['21-01','03-01','котёнка'],['21-02','03-02','щенка'],['21-03','04-01','телёнка'],['21-04','04-02','жеребёнка'],['21-05','04-03','козлёнка'],['21-06','04-04','ягнёнка'],['21-07','04-05','поросёнка'],['21-08','04-06','цыплёнка'],['21-09','04-08','утёнка'],['21-10','04-09','гусёнка']];
const EATS=[['03-06','кролик','02-01','Кролик любит морковку!'],['23-07','обезьянка','01-03','Обезьянка любит бананы!'],['03-09','мышка','18-04','Мышка любит сыр!'],['03-01','кошка','18-05','Кошка любит молоко!'],['20-04','белка','45-04','Белка любит шишки!'],['20-03','медведь','17-02','Медведь любит малину!'],['20-05','ёжик','45-06','Ёжик любит грибы!'],['25-02','пчела','46-06','Пчела любит цветочки!']];
const TASKS=['Найди дома мягкую игрушку!','Покажи, где у мамы нос!','Принеси что-нибудь красное!','Похлопай в ладоши три раза!','Обними маму крепко-крепко!','Попрыгай, как зайка!','Найди дома что-нибудь круглое!','Помаши ручкой: привет!'];
const SORTS=[['01','Фрукты','02','Овощи','Это фрукт или овощ?'],['04','Животные','05','Машины','Это животное или машина?'],['12','Одежда','08','Посуда','Это одежда или посуда?'],['09','Игрушки','18','Еда','Это игрушка или еда?'],['20','Лес','24','Море','Кто живёт в лесу, а кто в море?']];
const HOMES=[['20','47-05','в лесу'],['24','47-03','в море'],['03','28-10','дома'],['25','47-07','на лугу']];
const LIVE={q:it=>`Где живёт ${it.w}?`,a:(it,h)=>`${cap(it.w)} живёт ${h[2]}.`};
const TALES=[
 ['Буся идёт гулять','51-02',[['15-06','Зайка Буся проснулся. Доброе утро!'],['На улице холодно. Что наденет Буся?','12-01',['18-02'],'Шапка тёплая!'],['Идёт дождик. Что возьмём с собой?','30-09',['09-02'],'Под зонтиком сухо!'],['Буся пришёл на площадку. На чём покатаемся?','29-01',['08-07'],'У-ух! С горки!'],['28-10','Погуляли! Пора домой. Пока-пока!']]],
 ['Плюша и малыши','51-04',[['51-04','Кошечка Плюша гуляет по ферме.'],['Цыплёнок плачет: пи-пи! Где его мама?','04-06',['04-03'],'Вот мама-курочка! Ко-ко-ко!','21-08'],['Телёнок зовёт маму: му-у! Где его мама?','04-01',['04-04'],'Вот мама-корова!','21-03'],['Утёнок потерялся. Где его мама?','04-08',['04-05'],'Вот мама-уточка! Кря-кря!','21-09'],['51-04','Все малыши нашли своих мам! Спасибо, Плюша!']]],
 ['Тиша варит суп','51-06',[['51-06','Мишка Тиша проголодался. Сварим суп!'],['В чём варят суп?','08-07',['09-02'],'В кастрюле!'],['Положим в суп морковку. Где морковка?','02-01',['30-03'],'Морковка в супе!'],['Чем будем есть суп?','08-02',['43-01'],'Ложкой! Ам-ам!'],['19-01','Вкусный суп! Спасибо, Тиша!']]],
 ['Пип и снеговик','51-07',[['51-07','Пингвинёнок Пип вышел на улицу. Идёт снег!'],['Что наденем на ручки?','12-07',['08-03'],'В варежках тепло!'],['Слепим снеговика! Что будет носом?','02-01',['09-08'],'Нос-морковка!'],['Брр, холодно! Из чего попьём тёплый чай?','08-01',['32-09'],'Тёплый чай! М-м-м!'],['51-07','Пип согрелся. Какой хороший день!']]],
 ['Феня ложится спать','51-05',[['48-03','Вечер. Лисичка Феня собирается спать.'],['Сначала искупаемся! Где ванна?','14-04',['13-01'],'Буль-буль! Чистая лисичка!'],['Почистим зубки. Где щётка?','14-08',['50-04'],'Зубки чистые!'],['Что наденем для сна?','12-10',['30-02'],'Мягкая пижама!'],['Куда ляжем спать?','13-03',['13-02'],'Спокойной ночи, Феня!'],['48-04','Феня сладко спит. Тише, тише.']]]];
const SECT={words:'Первые слова',count:'Считаем',read:'Читаем',think:'Думаем',create:'Творим',world:'Мой мир',lesson:'Занятие на сегодня'};
const FIXED=['Привет, Майя! Давай поиграем!','Повторяем','Смотрим','Ищем','Угадываем','Цифры','Алфавит','Буквы','Найди букву','Что начинается на букву?','Большая и маленькая','Найди такую же картинку.','Найди такую же','Мемори','Найди две одинаковые картинки.','Что лишнее?','Что пропало?','Запомни картинки.','Закрой глазки!','Вот что пропало!','Чья это тень?','Чья тень?','Чья мама?','Кто что любит?','Большой и маленький','Кто большой?','Кто маленький?','Цвета','Фигуры','Посчитай','Сколько здесь?','Найди цифру','Корзинка','Покорми зайчика','Один и много','Где больше?','Где меньше?','Верно!','Посчитай ещё раз.','Посмотри на образец.','Посмотри ещё.','Всё верно!','Спасибо! Ням-ням!','Спасибо! Вкусно!','Покорми зайку','Лечим мишку','Автобус','Рисуем пальчиком!','Рисуем','Сыграем на пианино!','Пианино','Украсим полянку!','Штампики','Все пары найдены!','Ура! Занятие закончено! Ты молодец!','А теперь поиграем с мамой!','Зайка устал. Пора отдохнуть! Пока-пока!','Мои карточки',...PRAISE];

/* ---------- все фразы (для озвучки) ---------- */
function allPhrases(){const P=new Set(FIXED);const add=(...a)=>a.flat().forEach(x=>x&&P.add(x));
 Object.values(SECT).forEach(x=>add(x));SETS.forEach(s=>add(s.t));
 ITEMS.forEach(it=>{add(PH.lines(it),PH.q(it),PH.no(it));if(it.snd)add(PH.sq(it))});
 Object.values(BYIMG).forEach(it=>add(it.w,`Это ${it.w}.`));
 COUNT.forEach(c=>{add(CP.count(c),CP.how(c),CP.one(c),CP.many(c));for(let n=1;n<=10;n++)add(CP.total(c,n))});
 for(let k=0;k<=10;k++)add(CP.n(k),CP.digit(k));for(let n=1;n<=5;n++)add(CP.basket(n),CP.carrots(n));
 AB.split('').forEach((L,i)=>{add(LP.name(i),LP.find(i),LP.small(i));if(!NOSTART.includes(L))add(LP.starts(i));LW[i].forEach(it=>add(it.w))});
 FEED.forEach(f=>add(f[0],f[2]));add(DRINK);DOC.forEach(f=>add(f[0],f[3]));
 RIDERS.forEach(r=>STOPS.forEach(s=>add(BP.cmd(r,s))));STOPS.forEach(s=>add(BP.seat(s)));add(BP.go);
 MOMS.forEach(m=>add(`Где мама ${m[2]}?`));add('Половинки','Найди вторую половинку!','Разложи по домикам','Всё разложили!','Кто где живёт?','Сказки','Ещё сказку');SORTS.forEach(p=>add(p[4]));HOMES.forEach(h=>S(h[0]).items.forEach(it=>add(LIVE.q(it),LIVE.a(it,h))));TALES.forEach(t=>{add(t[0]);t[2].forEach(sc=>{if(sc.length==2)add(sc[1]);else add(sc[0],sc[3])})});EATS.forEach(e=>add(`Что любит ${e[1]}?`,e[3]));add(TASKS);
 return [...P]}
if(typeof document=='undefined'){W.ALL_PHRASES=allPhrases;return}

/* ---------- настройки и хранилище ---------- */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const DEF={rate:1,opts:2,limit:0,abc:'start',max:3,voice:'k',auto:4,hide:[]};
let P={...DEF};try{P={...DEF,...JSON.parse(localStorage.getItem('mm-prefs')||'{}')}}catch{}
const save=()=>{try{localStorage.setItem('mm-prefs',JSON.stringify(P))}catch{}};
let REC=[];try{REC=JSON.parse(localStorage.getItem('mm-rec')||'[]')}catch{}
const remember=it=>{if(it.i==null)return;REC=[it.i,...REC.filter(x=>x!==it.i)].slice(0,40);try{localStorage.setItem('mm-rec',JSON.stringify(REC))}catch{}};

let DBP;const idb=()=>DBP||(DBP=new Promise((ok,no)=>{const r=indexedDB.open('maykin',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const kv={async get(k){try{const d=await idb();return await new Promise(ok=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok()})}catch{}},
 async set(k,v){const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('kv','readwrite');v===undefined?t.objectStore('kv').delete(k):t.objectStore('kv').put(v,k);t.oncomplete=ok;t.onerror=()=>no(t.error)})}};
const PHOTO={},OWN={};let MY={id:'my',t:'Мои карточки',mode:'n',items:[],g:{t:'Моё'}},MYRAW=[];
async function loadLocal(){try{for(const it of S('16').items){const b=await kv.get('photo:'+it.w);if(b)PHOTO[it.w]=URL.createObjectURL(b)}
 MYRAW=(await kv.get('cards'))||[];buildMy()}catch{}}
function buildMy(){MY.items=MYRAW.map((c,k)=>{const src=URL.createObjectURL(c.img);if(c.snd)OWN[c.w]=URL.createObjectURL(c.snd);return{w:c.w,src,set:MY,img:'my'+k,id:c.id}})}

/* ---------- звук ---------- */
const VOICE=W.VOICE||{};const MISS=W.MISS=new Set();
const au=new Audio();au.preload='auto';try{au.preservesPitch=true}catch{}
let TTS=null,seq=0,tmr=0,LAST=null;
try{W.claude?.use?.('tts').then(t=>TTS=t,()=>{})}catch{}
function stop(){seq++;clearTimeout(tmr);try{au.pause()}catch{};try{speechSynthesis.cancel()}catch{};try{TTS?.stop()}catch{}}
function say(t,done){stop();LAST=t;const my=seq,list=[].concat(t).filter(Boolean);
 const next=i=>{if(my!==seq)return;if(i>=list.length)return done?.();one(list[i],()=>{if(my===seq)tmr=setTimeout(()=>next(i+1),200)})};next(0)}
const BUN={},CLIP={};
const bundle=b=>BUN[b]??=fetch(`audio/v${b}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>{delete BUN[b];throw e});
async function clip(t){if(CLIP[t])return CLIP[t];const [b,o,l]=VOICE[t],buf=await bundle(b);return CLIP[t]=URL.createObjectURL(new Blob([buf.slice(o,o+l)],{type:'audio/mpeg'}))}
function playUrl(f,end){au.src=f;au.playbackRate=P.rate;au.onended=end;au.onerror=end;au.play().catch(end)}
function one(t,end){if(P.voice=='off')return end();const my=seq;
 if(OWN[t])return playUrl(OWN[t],end);
 if(VOICE[t]&&P.voice=='k'){if(CLIP[t])return playUrl(CLIP[t],end);clip(t).then(u=>{if(my===seq)playUrl(u,end)},()=>{if(my===seq)synth(t,end)});return}
 synth(t,end)}
function synth(t,end){
 if(!VOICE[t])MISS.add(t);
 if(TTS&&P.voice!='device'){TTS.speak(t,{language:'ru',rate:P.rate}).then(end,end);return}
 try{const u=new SpeechSynthesisUtterance(t);u.lang='ru-RU';u.rate=P.rate*.95;const v=speechSynthesis.getVoices().find(v=>/^ru/i.test(v.lang));if(v)u.voice=v;u.onend=end;u.onerror=end;speechSynthesis.speak(u)}catch{end()}}
let AC=null;
function fx(k){try{AC??=new (W.AudioContext||W.webkitAudioContext)();AC.resume();const N={win:[523,659,784,1047],no:[294,262],tap:[880],pop:[660,990]}[k]||[k];
 N.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.09;o.type=k=='no'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.3);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.32)})}catch{}}
function note(f){try{AC??=new (W.AudioContext||W.webkitAudioContext)();AC.resume();const t=AC.currentTime,o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain();o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+1.2);o.connect(g);o2.connect(g);g.connect(AC.destination);o.start(t);o2.start(t);o.stop(t+1.25);o2.stop(t+1.25)}catch{}}

/* ---------- отрисовка ---------- */
const pic=(it,c='')=>{const s=it.src||(it.set?.id=='16'&&PHOTO[it.w]);if(s)return`<img class="pic ${c}" src="${s}" alt="${esc(it.w)}" draggable="false">`;
 const [t,k]=it.img.split('-'),[cols,rows]=W.SPR[t]||[1,1],i=+k-1,x=i%cols,y=Math.floor(i/cols);
 return`<span class="pic sp ${c}" role="img" aria-label="${esc(it.w)}" style="background-image:url(img/${c.includes('shadow')?'h':'s'}${t}.webp);background-size:${cols*100}% ${rows*100}%;background-position:${cols>1?x/(cols-1)*100:0}% ${rows>1?y/(rows-1)*100:0}%"></span>`};
const im=(id,c='')=>pic(BYIMG[id]||{w:'',img:id},c);
const ACT={};let BACK=null,AUTO=0,LESSON=null,T0=Date.now(),AGAIN=null;
function show(t,body,back,keep){stop();if(!keep)clearInterval(AUTO);if(restCheck())return;BACK=back||null;
 $('#app').innerHTML=`<header class=top><button class=ico data-a=home aria-label="На главную">${im('51-01')}</button><h1>${esc(t)}</h1><button class=ico data-a=rep aria-label="Повторить">${im('51-03')}</button></header>${LESSON?lbar():''}<main>${body}</main>${back?'<button class=back data-a=back>← Назад</button>':''}`;scrollTo(0,0)}
const tiles=(arr)=>`<div class=grid>${arr.map(([a,v,img,t])=>`<button class=tile data-a="${a}" data-v="${v??''}">${img}<span>${esc(t)}</span></button>`).join('')}</div>`;
function party(big){const d=document.createElement('div');d.className='party';const C=['#e8453c','#ffc83d','#1f7a6f','#5aa9ff','#ff8fc2','#8e5bd8'];
 d.innerHTML=Array.from({length:big?60:28},()=>`<i style="left:${Math.random()*100}%;background:${R(C)};animation-delay:${Math.random()*.4}s"></i>`).join('')+im('51-02','jump');document.body.append(d);setTimeout(()=>d.remove(),1900)}
function bounce(el){if(!el)return;el.classList.remove('bounce');void el.offsetWidth;el.classList.add('bounce')}
function win(lines,next,big,label){fx('win');party(big);say(lines);AGAIN=next;const m=$('#msg');if(m)m.innerHTML=LESSON?`<button class=go data-a=lnext>Дальше ${im('34-06')}</button>`:next?`<button class=go data-a=again>${label||'Ещё'}</button>`:''}
ACT.again=()=>AGAIN&&AGAIN();ACT.back=()=>BACK&&BACK();ACT.rep=()=>LAST&&say(LAST);
ACT.home=()=>{LESSON=null;home()};

/* вопрос с вариантами */
let A=null;
function ask(c){A={...c,miss:0,done:0};const o=c.opts;
 show(c.t,(c.top||'')+`<div class="opts n${o.length}">${o.map((x,i)=>`<button class="opt ${x.c||''}" data-a=pick data-v=${i}>${x.html}</button>`).join('')}</div><div id=msg></div>`,c.back);say(c.q)}
ACT.pick=(i,el)=>{if(!A||A.done)return;const o=A.opts[i];
 if(!o.ok){fx('no');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');say([].concat(o.no||'Посмотри ещё.',A.q));if(++A.miss>=2)$$('.opt')[A.opts.findIndex(x=>x.ok)]?.classList.add('hint');return}
 A.done=1;el.classList.add('ok');A.onWin?.();win(A.yes,A.next,0,A.nextLabel)};
const nOpts=(max)=>Math.min(P.opts,max);

/* ---------- главный экран ---------- */
function home(){stop();clearInterval(AUTO);if(restCheck())return;BACK=null;
 const S6=[['words','51-04'],['count','51-06'],['read','51-05'],['think','51-08'],['create','51-07'],['world','51-01']];
 $('#app').innerHTML=`<div class=home><div class=hero><h1>Майкин<br>мир</h1><button data-a=hi aria-label="Зайка Буся">${im('51-02')}</button></div>
 <button class=today data-a=lesson>${im('34-06')}<span>Занятие на сегодня</span></button>
 <div class=sec>${S6.map(([k,img])=>`<button class=tile data-a=sec data-v=${k}>${im(img)}<span>${SECT[k]}</span></button>`).join('')}</div>
 <button class=hold data-hold><i></i><span>Для взрослых: нажмите и держите</span></button></div>`}
ACT.hi=(v,el)=>{bounce(el);say('Привет, Майя! Давай поиграем!')};
ACT.sec=k=>({words,count,read,think,create,world})[k]();

/* ---------- первые слова ---------- */
const visible=()=>GROUPS.map(g=>({t:g.t,sets:g.sets.filter(s=>!P.hide.includes(s.id))})).filter(g=>g.sets.length);
function words(){const my=MY.items.length?`<div class=lbl>Моё</div>`+tiles([['set','my',pic(MY.items[0]),MY.t]]):'';
 show(SECT.words,`<div class=row><button class=go data-a=repeat>${im('51-04')} Повторяем</button></div>`+my+visible().map(g=>`<div class=lbl>${esc(g.t)}</div>`+tiles(g.sets.map(s=>['set',s.i,pic(s.items[0]),s.t]))).join(''),home);say(SECT.words)}
const setOf=v=>v==='my'?MY:SETS[v];
ACT.set=v=>setMenu(setOf(v));
function setMenu(s){const k=s===MY?'my':s.i,snd=s.items.filter(x=>x.snd).length>=2;
 show(s.t,`<div class=thumbs>${s.items.map((it,j)=>`<button data-a=open data-v=${j}>${pic(it)}</button>`).join('')}</div>
 <div class=row><button class=go data-a=look data-v=${k}>Смотрим</button><button class=go data-a=find data-v=${k}>Ищем</button>${snd?`<button class=go data-a=guess data-v=${k}>Угадываем</button>`:''}</div>`,words);CUR=s;say(s.t)}
let CUR=null,CV={};
ACT.open=j=>cards(CUR,j);ACT.look=v=>cards(setOf(v),0);
function cards(s,pos){CV={s,pos,taps:0,seen:0,auto:false};card()}
function card(){const {s,pos}=CV,it=s.items[pos];CV.taps=0;remember(it);
 show(s.t,`<button class=card data-a=tap>${pic(it)}<b>${esc(it.w)}</b>${it.set?.mode=='p'?`<small>${esc(it.l1)}</small>`:''}</button>
 <div class=row><button class=arr data-a=cm data-v=-1 aria-label="Предыдущая">‹</button><button data-a=auto>${CV.auto?'Стоп':'Листать само'}</button><button class=arr data-a=cm data-v=1 aria-label="Следующая">›</button></div><div id=msg></div>`,LESSON?null:()=>setMenu(s),CV.auto);
 say(PH.name(it));swipe($('.card'),d=>ACT.cm(d));
 if(LESSON&&++CV.seen>=5)$('#msg').innerHTML=`<button class=go data-a=lnext>Дальше ${im('34-06')}</button>`}
ACT.tap=(v,el)=>{if(SWIPED)return;const it=CV.s.items[CV.pos],L=PH.lines(it);CV.taps=(CV.taps+1)%L.length;bounce(el.querySelector('.pic'));fx('tap');say(L[CV.taps])};
ACT.cm=d=>{const n=CV.s.items.length;CV.pos=(CV.pos+d+n)%n;if(LESSON)CV.seen=CV.seen;card()};
ACT.auto=()=>{CV.auto=!CV.auto;clearInterval(AUTO);if(CV.auto)AUTO=setInterval(()=>ACT.cm(1),P.auto*1000);card()};
let SWIPED=0;function swipe(el,f){if(!el)return;let x0=null;el.addEventListener('pointerdown',e=>x0=e.clientX);el.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>60){SWIPED=1;setTimeout(()=>SWIPED=0,80);f(dx<0?1:-1)}})}
function findIn(s,back,last){const pool=s.items,t=R(pool.filter(x=>x!==last)||pool),o=mix([t,...pick(pool,nOpts(pool.length)-1,[t])]);
 ask({t:s.t,q:PH.q(t),opts:o.map(x=>({html:pic(x),ok:x===t,no:PH.no(x)})),yes:PH.yes(t,R(PRAISE)),next:()=>findIn(s,back,t),back})}
ACT.find=v=>{const s=setOf(v);findIn(s,()=>setMenu(s))};
function guess(s,back,last){const pool=s.items.filter(x=>x.snd),t=R(pool.filter(x=>x!==last)),o=mix([t,...pick(s.items,nOpts(s.items.length)-1,[t])]);
 ask({t:s.t,q:PH.sq(t),opts:o.map(x=>({html:pic(x),ok:x===t,no:PH.no(x)})),yes:[R(PRAISE),t.l1],next:()=>guess(s,back,t),back})}
ACT.guess=v=>{const s=setOf(v);guess(s,()=>setMenu(s))};
ACT.repeat=()=>repeat();
function repeat(){let pool=REC.map(i=>ITEMS[i]).filter(it=>it&&it.set.mode=='n'&&!P.hide.includes(it.set.id));if(pool.length<4)pool=R(nounSets()).items;
 const t=R(pool),o=mix([t,...pick(pool,nOpts(pool.length)-1,[t])]);
 ask({t:'Повторяем',q:PH.q(t),opts:o.map(x=>({html:pic(x),ok:x===t,no:PH.no(x)})),yes:PH.yes(t,R(PRAISE)),next:repeat,back:words})}

/* ---------- считаем ---------- */
const mini=(id,n,x='')=>`<span class=mini>${Array.from({length:n},()=>im(id)).join('')}${x}</span>`;
function count(){show(SECT.count,tiles([['ctap','',mini('01-01',3,'<b>1 2 3</b>'),'Посчитай'],['how','',mini('09-08',2,'<b>?</b>'),'Сколько здесь?'],['digits',1,`<span class="num tnum">123</span>`,'Цифры'],['fdig','',`<span class="num tnum">5</span>`,'Найди цифру'],['basket','',mini('52-05',1,'<b>+ 2</b>'),'Корзинка'],['carrot','',mini('02-01',3,'<b>3</b>'),'Покорми зайчика'],['onemany','',`<span class="mini duo"><i>${im('04-08')}</i><i>${Array.from({length:4},()=>im('04-08')).join('')}</i></span>`,'Один и много'],['moreless','',`<span class="mini duo"><i>${Array.from({length:2},()=>im('25-01')).join('')}</i><i>${Array.from({length:4},()=>im('25-01')).join('')}</i></span>`,'Где больше?']])+
 `<p class=lbl>Считаем до: <span class=seg style="display:inline-flex">${[3,5,10].map(n=>`<button class="${P.max==n?'on':''}" data-a=max data-v=${n}>${n}</button>`).join('')}</span></p>`,home);say(SECT.count)}
ACT.max=n=>{P.max=n;save();count()};
const SZ=()=>P.max<=3?'27%':P.max<=5?'21%':'17%';
const rn=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
ACT.ctap=()=>ctap();
let CT={};
function ctap(c=R(COUNT),n=rn(1,Math.min(P.max,6))){CT={c,n,k:0};
 show('Посчитай',`<div class="things stage" style="--sz:${SZ()}">${Array.from({length:n},()=>`<button data-a=ct>${im(c.img)}</button>`).join('')}</div><div id=msg></div>`,LESSON?null:count);say(CP.count(c))}
ACT.ct=(v,el)=>{if(el.classList.contains('done')||CT.k>=CT.n)return;CT.k++;el.classList.add('done');el.dataset.n=CT.k;bounce(el);fx('tap');
 if(CT.k==CT.n)win([CP.n(CT.k),CP.total(CT.c,CT.n)],()=>ctap());else say(CP.n(CT.k))};
ACT.how=()=>how();
function how(last){const c=R(COUNT),n=rn(1,P.max),nums=mix([n,...pick(Array.from({length:P.max},(_,i)=>i+1),2,[n])]);
 ask({t:'Сколько здесь?',top:`<div class="things stage" style="--sz:${SZ()}">${Array.from({length:n},()=>im(c.img)).join('')}</div>`,q:CP.how(c),opts:nums.map(x=>({html:`<span class=num>${x}</span>`,ok:x==n,no:'Посчитай ещё раз.'})),yes:['Верно!',CP.n(n)],next:how,back:count})}
ACT.digits=n=>digit(+n||0);
function digit(n){CT={n,k:0};show('Цифры',`<div style="text-align:center"><button class=letter data-a=dsay>${n}</button></div><div class="things stage" style="--sz:17%">${Array.from({length:n},()=>`<button data-a=dstar>${im('34-06')}</button>`).join('')||'<p>Ноль — ничего нет.</p>'}</div>
 <div class=row><button class=arr data-a=dm data-v=-1>‹</button><button class=arr data-a=dm data-v=1>›</button></div>`,count);say(CP.n(n));swipe($('.letter'),d=>ACT.dm(d))}
ACT.dsay=()=>say(CP.n(CT.n));ACT.dm=d=>digit((CT.n+d+11)%11);
ACT.dstar=(v,el)=>{if(el.classList.contains('done'))return;CT.k++;el.classList.add('done');el.dataset.n=CT.k;bounce(el);fx('tap');say(CP.n(CT.k))};
ACT.fdig=()=>fdig();
function fdig(){const n=rn(0,P.max==10?10:P.max+2),o=mix([n,...pick([0,1,2,3,4,5,6,7,8,9,10],nOpts(4)<3?2:nOpts(4)-1,[n])]);
 ask({t:'Найди цифру',top:`<div class=ask><span class=num>${n}</span></div>`,q:CP.digit(n),opts:o.map(x=>({html:`<span class=num>${x}</span>`,ok:x==n,no:'Посмотри на образец.'})),yes:[R(PRAISE),CP.n(n)],next:fdig,back:count})}
ACT.basket=()=>basket();
function basket(n=rn(1,Math.min(P.max,5))){CT={n,k:0,c:COUNT[0]};
 show('Корзинка',`<div class=things>${Array.from({length:5},()=>`<button data-a=bk>${im('01-01')}</button>`).join('')}</div><div class=ask style="position:relative">${im('52-05')}</div><p id=bn class=num style="text-align:center;margin:0">0</p><div id=msg></div>`,count);say(CP.basket(n))}
ACT.bk=(v,el)=>{if(CT.k>=CT.n)return;el.style.visibility='hidden';CT.k++;$('#bn').textContent=CT.k;bounce($('.ask .pic'));fx('pop');
 if(CT.k==CT.n)win([CP.n(CT.k),CP.total(CT.c,CT.n)],()=>basket());else say(CP.n(CT.k))};
ACT.carrot=()=>carrot();
function carrot(n=rn(1,Math.min(P.max,5))){CT={n,k:0};
 show('Покорми зайчика',`<div class=ask>${im('51-02')}</div><p id=bn class=num style="text-align:center;margin:0">0</p><div class=things>${Array.from({length:5},()=>`<button data-a=cr>${im('02-01')}</button>`).join('')}</div><div id=msg></div>`,count);say(CP.carrots(n))}
ACT.cr=(v,el)=>{if(CT.k>=CT.n)return;el.style.visibility='hidden';CT.k++;$('#bn').textContent=CT.k;bounce($('.ask .pic'));fx('pop');
 if(CT.k==CT.n)win([CP.n(CT.k),'Спасибо! Ням-ням!'],()=>carrot());else say(CP.n(CT.k))};
ACT.onemany=()=>onemany();
function onemany(){const c=R(COUNT),one=Math.random()<.5,m=rn(3,5),g=k=>`<div class="things box">${Array.from({length:k},()=>im(c.img)).join('')}</div>`;
 const o=mix([{html:g(1),ok:one},{html:g(m),ok:!one}]);ask({t:'Один и много',q:one?CP.one(c):CP.many(c),opts:o,yes:[R(PRAISE)],next:onemany,back:count})}
ACT.moreless=()=>moreless();
function moreless(){const c=R(COUNT),a=rn(1,4),b=a+rn(1,2),more=Math.random()<.5,g=k=>`<div class="things box">${Array.from({length:k},()=>im(c.img)).join('')}</div>`;
 const o=mix([{html:g(a),ok:!more},{html:g(b),ok:more}]);ask({t:more?'Где больше?':'Где меньше?',q:more?'Где больше?':'Где меньше?',opts:o,yes:[R(PRAISE)],next:moreless,back:count})}

/* ---------- читаем ---------- */
const letters=()=>P.abc=='all'?AB.split(''):LSTART.split('');
function read(){show(SECT.read,`<div class=row><button class=go data-a=lfind>Найди букву</button><button class=go data-a=lstart>Что начинается на…</button><button class=go data-a=lsmall>Большая и маленькая</button></div>
 <div class=abc>${letters().map(L=>`<button data-a=let data-v=${AB.indexOf(L)}>${L}</button>`).join('')}</div>
 <p class=lbl>Буквы: <span class=seg style="display:inline-flex"><button class="${P.abc!='all'?'on':''}" data-a=abc data-v=start>первые 10</button><button class="${P.abc=='all'?'on':''}" data-a=abc data-v=all>все 33</button></span></p>`,home);say('Алфавит')}
ACT.abc=v=>{P.abc=v;save();read()};
ACT.let=i=>letter(+i);
let LI=0;
function letter(i){LI=i;const L=AB[i],ws=LW[i];
 show('Буквы',`<div style="text-align:center"><button class=letter data-a=lname>${L}${L.toLowerCase()}</button></div><div class=opts style="grid-template-columns:repeat(${Math.max(ws.length,1)},minmax(0,1fr))">${ws.map(it=>`<button class=opt data-a=lword data-v=${it.img}>${pic(it)}<b>${esc(it.w)}</b></button>`).join('')}</div>
 <div class=row><button class=arr data-a=lm data-v=-1>‹</button><button class=arr data-a=lm data-v=1>›</button></div>`,read);
 say([LP.name(i),ws[0]?.w]);swipe($('.letter'),d=>ACT.lm(d))}
ACT.lname=(v,el)=>{bounce(el);say(LP.name(LI))};ACT.lword=(id,el)=>{bounce(el);say(BYIMG[id].w)};
ACT.lm=d=>{const ls=letters(),k=ls.indexOf(AB[LI]);letter(AB.indexOf(ls[((k<0?0:k)+d+ls.length)%ls.length]))};
ACT.lfind=()=>lfind();
function lfind(){const ls=letters().filter(L=>!'ЪЬ'.includes(L)),L=R(ls),i=AB.indexOf(L),o=mix([L,...pick(ls,Math.max(2,nOpts(4))-1,[L])]);
 ask({t:'Найди букву',top:`<div class=ask><span class=num>${L}</span></div>`,q:LP.find(i),opts:o.map(x=>({html:`<span class=num>${x}</span>`,ok:x==L,no:'Посмотри на образец.'})),yes:[R(PRAISE),LP.name(i)],next:lfind,back:read})}
ACT.lstart=()=>lstart();
function lstart(){const ls=letters().filter(L=>!NOSTART.includes(L)&&LW[AB.indexOf(L)].length),L=R(ls),i=AB.indexOf(L),t=R(LW[i]);
 const others=pick(ITEMS.filter(it=>it.set.mode=='n'&&it.w[0].toUpperCase()!=L&&it.set.id!='16'),nOpts(4)-1);const o=mix([t,...others]);
 ask({t:'Что начинается на…',top:`<div class=ask><span class=num>${L}${L.toLowerCase()}</span></div>`,q:LP.starts(i),opts:o.map(x=>({html:pic(x),ok:x===t,no:PH.no(x)})),yes:[t.w,R(PRAISE)],next:lstart,back:read})}
ACT.lsmall=()=>lsmall();
function lsmall(){const ls=letters(),L=R(ls),i=AB.indexOf(L),o=mix([L,...pick(ls,Math.max(2,nOpts(4))-1,[L])]);
 ask({t:'Большая и маленькая',top:`<div class=ask><span class=num>${L}</span></div>`,q:LP.small(i),opts:o.map(x=>({html:`<span class=num style="color:var(--teal)">${x.toLowerCase()}</span>`,ok:x==L,no:'Посмотри ещё.'})),yes:[R(PRAISE),LP.name(i)],next:lsmall,back:read})}

/* ---------- думаем ---------- */
function think(){show(SECT.think,tiles([['same','',im('09-03'),'Найди такую же'],['memo',2,im('51-08'),'Мемори'],['odd','',im('01-01'),'Что лишнее?'],['gone','',im('52-07'),'Что пропало?'],['shadow','',im('23-01','shadow'),'Чья тень?'],['moms','',im('21-01'),'Чья мама?'],['eats','',im('03-06'),'Кто что любит?'],['bigsm','',im('38-01'),'Большой и маленький'],['halves','',im('23-02'),'Половинки'],['sort','',im('01-01'),'Разложи по домикам'],['homes','',im('47-05'),'Кто где живёт?'],['set',S('33').i,im('33-01'),'Цвета'],['set',S('34').i,im('34-03'),'Фигуры']]),home);say(SECT.think)}
ACT.same=()=>same();
function same(){const s=R(nounSets()),t=R(s.items),o=mix([t,...pick(s.items,nOpts(s.items.length)-1,[t])]);
 ask({t:'Найди такую же',top:`<div class=ask>${pic(t)}</div>`,q:'Найди такую же картинку.',opts:o.map(x=>({html:pic(x),ok:x===t,no:PH.no(x)})),yes:PH.yes(t,R(PRAISE)),next:same,back:LESSON?null:think})}
let MM={};ACT.memo=n=>memo(+n||2);
function memo(n){const its=pick(R(nounSets()).items,n),deck=mix([...its,...its]);MM={n,deck,open:[],got:0,lock:0};
 show('Мемори',`<div class=mem>${deck.map((it,j)=>`<button data-a=mf data-v=${j}>${pic(it)}</button>`).join('')}</div><div id=msg></div>`,think);say('Найди две одинаковые картинки.')}
ACT.mf=(j,el)=>{if(MM.lock||el.classList.contains('f')||el.classList.contains('m'))return;el.classList.add('f');fx('tap');MM.open.push([j,el]);say(MM.deck[j].w);
 if(MM.open.length<2)return;const [[a,ea],[b,eb]]=MM.open;MM.open=[];
 if(MM.deck[a]===MM.deck[b]){ea.className=eb.className='m';fx('pop');if(++MM.got==MM.n)setTimeout(()=>win(['Все пары найдены!',R(PRAISE)],()=>memo(MM.n>=4?2:MM.n+1)),500)}
 else{MM.lock=1;setTimeout(()=>{ea.classList.remove('f');eb.classList.remove('f');MM.lock=0},1000)}};
ACT.odd=()=>odd();
function odd(){const sets=nounSets(),a=R(sets),b=R(sets.filter(s=>s.g!==a.g)),three=pick(a.items,3),x=R(b.items),o=mix([...three,x]);
 ask({t:'Что лишнее?',q:'Что лишнее?',opts:o.map(it=>({html:pic(it),ok:it===x,no:'Посмотри ещё.'})),yes:[R(PRAISE),PH.no(x)],next:odd,back:think})}
ACT.gone=()=>gone();
function gone(){const s=R(nounSets()),three=pick(s.items,3),miss=R(three),dis=R(s.items.filter(x=>!three.includes(x)));
 show('Что пропало?',`<div class=opts style="grid-template-columns:repeat(3,minmax(0,1fr))">${three.map(it=>`<div class=opt>${pic(it)}</div>`).join('')}</div><div class=row><button class=go data-a=gone2>Запомнила!</button></div>`,think);say('Запомни картинки.');
 ACT.gone2=()=>{show('Что пропало?',`<div class=cover>Закрой глазки!</div>`,think);say('Закрой глазки!');setTimeout(()=>{
  const left=three.filter(x=>x!==miss),o=mix([miss,dis]);
  ask({t:'Что пропало?',top:`<div class=opts style="opacity:.75">${left.map(it=>`<div class=opt>${pic(it)}</div>`).join('')}</div><p style="text-align:center;margin:0">Чего не стало?</p>`,q:'Что пропало?',opts:o.map(it=>({html:pic(it),ok:it===miss,no:PH.no(it)})),yes:['Вот что пропало!',PH.no(miss)],next:gone,back:think})},1800)}}
ACT.shadow=()=>shadow();
function shadow(){const s=S(R(ANIMALS.concat(['05','09','06']))),t=R(s.items),o=mix([t,...pick(s.items,nOpts(s.items.length)-1,[t])]);
 ask({t:'Чья тень?',top:`<div class=ask>${pic(t,'shadow')}</div>`,q:'Чья это тень?',opts:o.map(x=>({html:pic(x),ok:x===t,no:PH.no(x)})),yes:PH.yes(t,R(PRAISE)),onWin:()=>{$('.ask').innerHTML=pic(t)},next:shadow,back:LESSON?null:think})}
ACT.moms=()=>moms();
function moms(){const m=R(MOMS),o=mix([m,...pick(MOMS,nOpts(4)-1,[m])]);
 ask({t:'Чья мама?',top:`<div class=ask>${im(m[0])}</div>`,q:`Где мама ${m[2]}?`,opts:o.map(x=>({html:im(x[1]),ok:x===m,no:PH.no(BYIMG[x[1]])})),yes:[BYIMG[m[0]].l1,R(PRAISE)],next:moms,back:think})}
ACT.eats=()=>eats();
function eats(){const e=R(EATS),o=mix([e,...pick(EATS,nOpts(4)-1,[e])]);
 ask({t:'Кто что любит?',top:`<div class=ask>${im(e[0])}</div>`,q:`Что любит ${e[1]}?`,opts:o.map(x=>({html:im(x[2]),ok:x===e,no:PH.no(BYIMG[x[2]])})),yes:[e[3],R(PRAISE)],next:eats,back:think})}
ACT.bigsm=()=>bigsm();
function bigsm(){const t=R(S(R(ANIMALS)).items),big=Math.random()<.5,o=mix([{html:`<div class=bigsmall style="height:min(40vw,220px)">${pic(t)}</div>`,ok:big},{html:`<div class=bigsmall style="height:min(40vw,220px)"><div style="width:42%">${pic(t)}</div></div>`,ok:!big}]);
 ask({t:'Большой и маленький',q:big?'Кто большой?':'Кто маленький?',opts:o,yes:[R(PRAISE)],next:bigsm,back:think})}

/* ---------- творим ---------- */
function create(){show(SECT.create,tiles([['draw','',im('50-02'),'Рисуем'],['piano','',im('44-01'),'Пианино'],['stamps','',im('34-07'),'Штампики']]),home);say(SECT.create)}
ACT.draw=()=>{const C=['#e8453c','#ff9f1c','#ffd23d','#3fbf5a','#3a7bf0','#8e5bd8','#ff7eb6','#5a3a2a','#ffffff'];let col=C[0];
 show('Рисуем',`<canvas class=paper></canvas><div class=pal>${C.map((c,i)=>`<button style="background:${c}" class="${i?'':'on'}" data-c="${c}" aria-label="Цвет"></button>`).join('')}<button data-a=clr style="width:auto;padding:0 14px">Чисто</button></div>`,create);say('Рисуем пальчиком!');
 const cv=$('.paper'),dpr=devicePixelRatio||1,r=cv.getBoundingClientRect();cv.width=r.width*dpr;cv.height=r.height*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);g.lineCap=g.lineJoin='round';g.lineWidth=Math.max(12,r.width/40);
 const pts={};const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts[e.pointerId]=pos(e);g.fillStyle=col;g.beginPath();g.arc(...pts[e.pointerId],g.lineWidth/2,0,7);g.fill()};
 cv.onpointermove=e=>{const p=pts[e.pointerId];if(!p)return;const q=pos(e);g.strokeStyle=col;g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke();pts[e.pointerId]=q};
 cv.onpointerup=cv.onpointercancel=e=>delete pts[e.pointerId];
 $$('.pal [data-c]').forEach(b=>b.onclick=()=>{col=b.dataset.c;$$('.pal button').forEach(x=>x.classList.toggle('on',x===b));fx('tap')});
 ACT.clr=()=>{g.clearRect(0,0,cv.width,cv.height);fx('pop')}};
ACT.piano=()=>{const K=[[262,'#e8453c'],[294,'#ff9f1c'],[330,'#ffd23d'],[349,'#3fbf5a'],[392,'#4fc1e8'],[440,'#3a7bf0'],[494,'#8e5bd8'],[523,'#ff7eb6']];
 show('Пианино',`<div class=keys>${K.map(([f,c])=>`<button style="background:${c}" data-f=${f} aria-label="Нота"></button>`).join('')}</div>`,create);say('Сыграем на пианино!');
 $$('.keys button').forEach(b=>b.onpointerdown=e=>{e.preventDefault();stop();note(+b.dataset.f);b.classList.add('on');setTimeout(()=>b.classList.remove('on'),180)})};
ACT.stamps=()=>{const ST=['34-06','34-07','46-06','25-01','25-07','32-01','46-08','22-01','03-09'];let cur=ST[0];
 show('Штампики',`<div class=meadow></div><div class=stp>${ST.map((id,i)=>`<button class="${i?'':'on'}" data-s=${id}>${im(id)}</button>`).join('')}<button data-a=sclr style="width:auto">Чисто</button></div>`,create);say('Украсим полянку!');
 const m=$('.meadow');m.onpointerdown=e=>{const b=m.getBoundingClientRect();m.insertAdjacentHTML('beforeend',`<div class=stamp style="left:${e.clientX-b.left}px;top:${e.clientY-b.top}px">${im(cur)}</div>`);fx(R([523,587,659,698,784]))};
 $$('.stp [data-s]').forEach(b=>b.onclick=()=>{cur=b.dataset.s;$$('.stp button').forEach(x=>x.classList.toggle('on',x===b))});
 ACT.sclr=()=>{m.innerHTML='';fx('pop')}};

/* ---------- мой мир ---------- */
function world(){show(SECT.world,tiles([['feed',0,im('15-01'),'Покорми зайку'],['doc',0,im('51-06'),'Лечим мишку'],['bus','',im('05-02'),'Автобус'],['tales','',im('51-02'),'Сказки']]),home);say(SECT.world)}
ACT.feed=()=>feed();
function feed(last){const f=R(FEED.filter(x=>x!==last)),[q,a,hint]=f,o=mix([a,...pick(FEED.filter(x=>x!==f),2).map(x=>x[1])]);
 ask({t:'Покорми зайку',top:`<div class=scene><img src="img/kitchen.webp" alt="Зайка на кухне"><div class=plate></div></div>`,q,opts:o.map(x=>({html:im(x),ok:x==a,no:[PH.no(BYIMG[x]),hint]})),yes:[q.startsWith('Зайка хочет пить')?DRINK:'Спасибо! Вкусно!'],onWin:()=>{$('.plate').innerHTML=im(a)},next:()=>feed(f),back:LESSON?null:world})}
ACT.doc=r=>doc(+r||0);
function doc(r){const [q,a,others]=DOC[r],o=mix([a,...others]),last=r==DOC.length-1;
 ask({t:'Лечим мишку',top:`<div class=ask>${im('51-06')}</div>`,q,opts:o.map(x=>({html:im(x),ok:x==a,no:PH.no(BYIMG[x])})),yes:[DOC[r][3]],next:()=>doc(last?0:r+1),back:world});if(last)A.onWin=()=>party(true)}
let BUS={};
ACT.bus=()=>newBus();
function newBus(){const prev=BUS.guests||[];BUS={guests:pick(RIDERS,3,prev),stops:mix(STOPS),route:mix([0,1,2,3]).slice(0,3),seats:[null,null,null,null],step:0,picked:0,miss:0};busScreen()}
function busScreen(){const t=BUS,done=t.step==3,r=t.guests[t.step],q=done?BP.go:BP.cmd(r,t.stops[t.route[t.step]]);
 const wins=t.stops.map((s,j)=>`<button data-a=board data-v=${j} ${t.picked&&!t.seats[j]?'':'disabled'} aria-label="Место ${esc(s[2])}">${im(t.seats[j]||s[0])}</button>`).join('');
 let panel='';if(done)panel='';else if(t.picked)panel=`<div class=wait>${im(r[0])}</div>`;
 else{const o=mix([r,...pick(RIDERS,2,t.guests)]);panel=`<div class="opts n3">${o.map(x=>`<button class=opt data-a=inv data-v=${x[0]}>${im(x[0])}</button>`).join('')}</div>`}
 show('Автобус',`<div class="coach ${done?'go2':''}">${wins}</div>${panel}<div id=msg></div>`,world);
 if(done)win2();else say(q);function win2(){win([BP.go],newBus,true)}}
ACT.inv=(id,el)=>{const r=BUS.guests[BUS.step];if(BUS.picked)return;if(id!==r[0]){fx('no');bounce(el);say([PH.no(BYIMG[id]),BP.cmd(r,BUS.stops[BUS.route[BUS.step]])]);if(++BUS.miss>=2)$(`[data-v="${r[0]}"]`)?.classList.add('hint');return}
 BUS.picked=1;BUS.miss=0;fx('pop');busScreen()};
ACT.board=(j,el)=>{const t=BUS,want=t.route[t.step],r=t.guests[t.step];if(!t.picked||t.seats[j])return;
 if(j!==want){fx('no');bounce(el);say([BP.seat(t.stops[j]),BP.cmd(r,t.stops[want])]);if(++t.miss>=2)$$('.coach button')[want].classList.add('hint');return}
 t.seats[j]=r[0];t.step++;t.picked=0;t.miss=0;fx('pop');busScreen()};


/* ---------- новые игры ---------- */
ACT.halves=()=>halves();
function halves(){const s=R(nounSets().filter(x=>x.id!='34'&&x.id!='33')),t=R(s.items),o=mix([t,...pick(s.items,nOpts(4)<3?1:2,[t])]);
 const half=(it,r)=>`<div class="hf ${r?'r':''}">${pic(it)}</div>`;
 ask({t:'Половинки',top:`<div class=whole>${half(t,0)}<div class="hf gap"></div></div>`,q:'Найди вторую половинку!',opts:o.map(x=>({html:`<div class=hfo>${half(x,1)}</div>`,ok:x===t,no:'Посмотри ещё.'})),yes:PH.yes(t,R(PRAISE)),onWin:()=>{$('.whole').outerHTML=`<div class=ask>${pic(t)}</div>`},next:halves,back:think})}
let SO={};ACT.sort=()=>sortGame();
function sortGame(){const p=R(SORTS),a=S(p[0]),b=S(p[2]),items=mix([...pick(a.items,3),...pick(b.items,3)]);SO={p,a,b,items,k:0,miss:0};sortScreen();say(p[4])}
function sortScreen(){const {p,a,b,items,k}=SO,it=items[k];
 show('Разложи по домикам',`<div class=lbar>${items.map((_,i)=>`<i class="${i<k?'d':i==k?'c':''}"></i>`).join('')}</div><div class=ask>${pic(it)}</div>
 <div class="opts bins"><button class=opt data-a=bin data-v=0>${pic(a.items[0])}<b>${esc(p[1])}</b></button><button class=opt data-a=bin data-v=1>${pic(b.items[0])}<b>${esc(p[3])}</b></button></div><div id=msg></div>`,think);
 if(k)say(it.w)}
ACT.bin=(v,el)=>{const {a,b,items,k}=SO,it=items[k];if(!it)return;const ok=(v==0?a:b)===it.set;
 if(!ok){fx('no');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');say(['Посмотри ещё.',it.w]);return}
 fx('pop');bounce(el);SO.k++;if(SO.k<items.length)setTimeout(sortScreen,350);else{$('.ask').innerHTML='';win(['Всё разложили!',R(PRAISE)],sortGame)}};
ACT.homes=()=>homes();
function homes(last){const h=R(HOMES),t=R(S(h[0]).items.filter(x=>x!==last)),o=mix([h,...pick(HOMES,nOpts(4)<3?1:Math.min(3,nOpts(4)-1),[h])]);
 ask({t:'Кто где живёт?',top:`<div class=ask>${pic(t)}</div>`,q:LIVE.q(t),opts:o.map(x=>({html:im(x[1]),ok:x===h,no:'Посмотри ещё.'})),yes:[LIVE.a(t,h),R(PRAISE)],next:()=>homes(t),back:think})}

/* ---------- сказки ---------- */
ACT.tales=()=>tales();
function tales(){show('Сказки',tiles(TALES.map((t,i)=>['tale',i,im(t[1]),t[0]])),world);say('Сказки')}
let TL={};ACT.tale=i=>{TL={i,k:0};tale()};
function tale(){const [name,,sc]=TALES[TL.i],s=sc[TL.k],end=TL.k==sc.length-1,back=tales;
 if(s.length==2){show(name,`<div class=ask>${im(s[0])}</div><p class=story>${esc(s[1])}</p><div class=row><button class=go data-a=${end?'tales':'tnext'}>${end?'Ещё сказку':'Дальше'}</button></div>`,back);if(end){party(true);fx('win')}say(s[1]);return}
 const [q,a,others,yes,hero]=s,o=mix([a,...others]);
 ask({t:name,top:`<div class=ask>${im(hero||TALES[TL.i][1])}</div><p class=story>${esc(q)}</p>`,q,opts:o.map(x=>({html:im(x),ok:x==a,no:[PH.no(BYIMG[x]),q]})),yes:[yes],next:()=>ACT.tnext(),nextLabel:'Дальше',back})}
ACT.tnext=()=>{TL.k++;tale()};
/* ---------- занятие на сегодня ---------- */
function lbar(){return`<div class=lbar>${LESSON.steps.map((_,i)=>`<i class="${i<LESSON.i?'d':i==LESSON.i?'c':''}"></i>`).join('')}</div>`}
ACT.lesson=()=>{const as=S(R(['03','04','23','20'])),snd=SETS.filter(s=>s.items.filter(x=>x.snd).length>=3&&ANIMALS.includes(s.id));
 LESSON={i:0,steps:[()=>cards(as,0),()=>guess(R(snd)),()=>guess(R(snd)),()=>ctap(COUNT[0],3),()=>findIn(S('33')),()=>shadow(),()=>feed(),()=>mama()]};LESSON.steps[0]()};
ACT.lnext=()=>{if(!LESSON)return home();LESSON.i++;if(LESSON.i<LESSON.steps.length)return LESSON.steps[LESSON.i]();
 const L=LESSON;LESSON=null;show('Занятие на сегодня',`<div class=ask>${im('51-02')}</div><h2 style="text-align:center;font-size:30px;margin:6px 0">Ура! Занятие закончено!</h2><div class=row><button class=go data-a=home>На главную</button></div>`);party(true);fx('win');say('Ура! Занятие закончено! Ты молодец!')};
function mama(){const t=R(TASKS);show('Играем с мамой',`<div class=ask>${im('51-02')}</div><h2 style="text-align:center;font-size:clamp(24px,6vw,34px);margin:6px 0">${esc(t)}</h2><div class=row><button class=go data-a=mdone>Сделали!</button></div><div id=msg></div>`);say(['А теперь поиграем с мамой!',t])}
ACT.mdone=()=>win([R(PRAISE)]);

/* ---------- таймер отдыха ---------- */
let RESTING=0;
function restCheck(){if(!P.limit||Date.now()-T0<P.limit*60000)return false;LESSON=null;RESTING=1;stop();
 $('#app').innerHTML=`<div class=rest>${im('15-03')}<h1>Зайка устал.<br>Пора отдохнуть!</h1><button class=hold data-hold><i></i><span>Для взрослых: нажмите и держите</span></button></div>`;
 say('Зайка устал. Пора отдохнуть! Пока-пока!');return true}

/* ---------- для взрослых ---------- */
document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-hold],.card,.opt,.things'))e.preventDefault()});
let HT=0;
document.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-hold]');if(!h)return;h.classList.add('on');HT=setTimeout(()=>{h.classList.remove('on');T0=Date.now();RESTING=0;parent()},2000)});
['pointerup','pointercancel'].forEach(k=>document.addEventListener(k,e=>{if(!HT)return;clearTimeout(HT);HT=0;$$('[data-hold]').forEach(h=>h.classList.remove('on'))},true));
const seg=(k,opts)=>`<div class=seg>${opts.map(([v,t])=>`<button class="${P[k]==v?'on':''}" data-a=pref data-v="${k}:${v}">${t}</button>`).join('')}</div>`;
ACT.pref=v=>{const [k,x]=v.split(':');P[k]=isNaN(x)?x:+x;save();if(k=='limit')T0=Date.now();parent(scrollY)};
ACT.hide=id=>{id=String(id).padStart(2,'0');P.hide=P.hide.includes(id)?P.hide.filter(x=>x!==id):[...P.hide,id];save();parent(scrollY)};
function parent(y=0){BACK=home;stop();
 $('#app').innerHTML=`<header class=top><button class=ico data-a=home aria-label="На главную">${im('51-01')}</button><h1>Для взрослых</h1><span style="width:58px"></span></header><div class=par>
 <h2>Голос</h2>${seg('voice',[['k','Ксения'],['device','Голос устройства'],['off','Без звука']])}
 <p>Темп речи</p>${seg('rate',[[0.85,'Медленнее'],[1,'Обычный'],[1.12,'Быстрее']])}<button data-a=test>Послушать</button>
 <h2>Игры</h2><p>Сколько картинок на выбор</p>${seg('opts',[[2,'2'],[3,'3'],[4,'4'],[6,'6']])}
 <p>Считаем до</p>${seg('max',[[3,'3'],[5,'5'],[10,'10']])}<p>Буквы</p>${seg('abc',[['start','Первые 10: А О У И М П Б Д К Н'],['all','Все 33']])}
 <p>Автопоказ карточек</p>${seg('auto',[[3,'3 с'],[4,'4 с'],[6,'6 с'],[8,'8 с']])}
 <h2>Время занятий</h2><p>Через это время зайка скажет «Пора отдохнуть», и продолжить можно будет только долгим нажатием.</p>${seg('limit',[[0,'Без ограничения'],[10,'10 минут'],[15,'15 минут'],[20,'20 минут'],[30,'30 минут']])}
 <h2>Фото семьи</h2><p>Нажмите на карточку и выберите фото: оно появится в теме «Семья» вместо рисунка.</p>
 <div class=fam>${S('16').items.map(it=>`<label>${pic(it)}<span>${esc(it.w)}</span><input type=file accept="image/*" data-photo="${esc(it.w)}"></label>`).join('')}</div>
 ${Object.keys(PHOTO).length?'<div class=row><button data-a=unphoto>Вернуть рисунки</button></div>':''}
 <h2>Мои карточки</h2><p>Своя карточка: фото любимой игрушки, питомца или вещи. Озвучка — ваш аудиофайл (например, запись с диктофона) или голос устройства.</p>
 <div class=add><input type=text id=mw placeholder="Название, например: Зайка Пуша" maxlength=40><label>Фото: <input type=file id=mi accept="image/*"></label><label>Звук (необязательно): <input type=file id=ms accept="audio/*"></label><button class=go data-a=addcard>Добавить карточку</button><p id=mm></p></div>
 <div class=fam style="margin-top:10px">${MY.items.map((it,k)=>`<div style="text-align:center">${pic(it)}<b>${esc(it.w)}</b><br><button data-a=delcard data-v=${k} style="min-height:40px;font-size:14px">Удалить</button></div>`).join('')}</div>
 <h2>Темы карточек</h2><p>Зачёркнутые темы скрыты от ребёнка. Нажмите, чтобы скрыть или вернуть.</p>
 ${GROUPS.map(g=>`<p class=lbl>${esc(g.t)}</p><div class=chips>${g.sets.map(s=>`<button class="${P.hide.includes(s.id)?'off':''}" data-a=hide data-v="${s.id}">${esc(s.t)}</button>`).join('')}</div>`).join('')}
 <h2>Что подходит по возрасту</h2>
 <div style="overflow-x:auto"><table><tr><th></th><th>1,5–2 года</th><th>2–3 года</th><th>3–4 года</th></tr>
 <tr><td>Карточки</td><td>Смотрим, «Кто говорит?»</td><td>Ищем из 3–4, признаки, действия</td><td>Все темы, понятия</td></tr>
 <tr><td>Счёт</td><td>Один и много, счёт до 3</td><td>Счёт до 5, корзинка</td><td>До 10, где больше</td></tr>
 <tr><td>Буквы</td><td>Слушаем названия</td><td>Первые 10 букв</td><td>Весь алфавит, первая буква слова</td></tr>
 <tr><td>Логика</td><td>Найди такую же, тени</td><td>Мемори, чья мама, что лишнее</td><td>Что пропало, мемори на 4 пары</td></tr></table></div>
 <p style="color:#7a6440;font-size:14px;margin-top:20px">Настройки, фото и свои карточки хранятся только в этом браузере на этом устройстве.</p>
 <div class=row><button class=go data-a=home>Вернуться к игре</button></div></div>`;scrollTo(0,y)}
ACT.test=()=>say('Привет, Майя! Давай поиграем!');
ACT.unphoto=async()=>{for(const w of Object.keys(PHOTO)){await kv.set('photo:'+w,undefined).catch(()=>{});delete PHOTO[w]}parent(scrollY)};
document.addEventListener('change',async e=>{const w=e.target.dataset?.photo;if(!w||!e.target.files[0])return;const b=e.target.files[0];PHOTO[w]=URL.createObjectURL(b);try{await kv.set('photo:'+w,b)}catch{}parent(scrollY)});
ACT.addcard=async()=>{const w=$('#mw').value.trim(),img=$('#mi').files[0],snd=$('#ms').files[0];if(!w||!img){$('#mm').textContent='Нужно название и фото.';return}
 MYRAW.push({id:Date.now(),w,img,snd:snd||null});try{await kv.set('cards',MYRAW)}catch{$('#mm').textContent='Не получилось сохранить на этом устройстве.'}buildMy();parent(scrollY)};
ACT.delcard=async k=>{MYRAW.splice(k,1);try{await kv.set('cards',MYRAW)}catch{}buildMy();parent(scrollY)};

/* ---------- запуск ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=ACT[b.dataset.a];if(!f)return;const v=b.dataset.v;f(v===undefined||v===''?undefined:/^-?\d+(\.\d+)?$/.test(v)&&!/^0\d/.test(v)?+v:v,b)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
document.addEventListener('pointerdown',function un(){document.removeEventListener('pointerdown',un,true);try{au.src='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4Ljc2LjEwMAAAAAAAAAAAAAAA//tQxAADB8AhSmxhIIEVCSiJrDCQBTcu3UrAIwUdkRgQbFAZC1CQEwTJ9mjRvBA4UOLD8nKVOWfh+UlK3z/177OXrfOdKl7pyn3Xf//WreyTRUoAWgBgkOAGbZHBgG1OF6zM82DWbZaUmMBptgQhGjsyYqc9ae9XFz280948NMBWInljyzsNRFLPWdnZGWrddDsjK1unuSrVN9jJsK8KuQtQCtMBjCEtImISdNKJOopIpBFpNSMbIHCSRpRR5iakjTiyzLhchUUBwCgyKiweBv/7UsQbg8isVNoMPMjAAAA0gAAABEVFGmgqK////9bP/6XCykxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq';au.play().catch(()=>{})}catch{}},true);
for(const t of ['Привет, Майя! Давай поиграем!',...PRAISE])if(VOICE[t])bundle(VOICE[t][0]).catch(()=>{});
W.MM_DEBUG={ITEMS,SETS,allPhrases,MISS};
home();loadLocal();
try{if('serviceWorker' in navigator&&location.protocol=='https:'&&!/claude|claudeusercontent|frame\./.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch{}
})();
