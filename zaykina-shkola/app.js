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
let LANG='ru';
for(const l of (W.CONTENT_EN||'').split('\n')){const [id,t,ws]=l.split('|').length>=3?[l.slice(0,2),l.split('|')[1],l.split('|').slice(2).join('|')]:[];if(!id)continue;const s=S(id);if(!s)continue;s.en=t;
 ws.split(';').forEach((w,i)=>{const it=s.items[i];if(!it)return;if(s.mode=='p'){const [a,b]=w.split('|');it.en=a;it.enP=b;return}it.enNo=w[0]=='!';it.enPl=w[0]=='+';it.en=w.replace(/^[!+]/,'')})}
const EN_PRAISE=['Good job!','Well done!','Great!','Yes!','You found it!'];
const enArtA=it=>it.enNo||it.enPl?it.en:(/^[aeiou]/i.test(it.en)?'an ':'a ')+it.en;
const ENP={
 name:it=>it.en,
 lines:it=>{const m=it.set.mode;return it.set.id=='37'||m=='a'?[it.en]:m=='v'?[it.en,`The bunny is ${it.en}.`]:m=='p'?[it.en,`The balloon is ${it.enP}.`]:[...new Set([it.en,enArtA(it)])]},
 q:it=>{const m=it.set.mode;return m=='v'?`Who is ${it.en}?`:m=='p'?`Where is the balloon ${it.enP}?`:m=='a'?`Find ${it.en}!`:it.enPl?`Where are the ${it.en}?`:it.enNo?`Where is ${it.en}?`:`Where is the ${it.en}?`},
 no:it=>it.set.mode!='n'?'Try again.':it.enPl?`Those are ${it.en}.`:it.enNo?`That's ${it.en}.`:`That's the ${it.en}.`,
 yes:(it,p)=>it.set.mode=='n'?[ENP.no(it),p]:[p,ENP.lines(it)[1]||it.en],
};
const nounSets=()=>SETS.filter(s=>s.mode=='n'&&!['16','10','11','27','40'].includes(s.id));
const ANIMALS=['03','04','20','22','23','24','25','21'];

const PRAISE=['Молодец!','Умница!','Вот и нашли!','Правильно!','Ура!','Здорово!'];
const RPH={
 name:it=>it.set?.mode=='p'?it.l1:it.w,
 lines:it=>(it.set?.mode=='p'?[it.l1,it.l2]:[it.w,it.l1,it.l2]).filter(Boolean),
 q:it=>it.set?.mode=='v'?`Кто ${it.w}?`:it.set?.mode=='p'?`Где ${lcf(it.l1).replace(/\.$/,'')}?`:`Где ${it.w}?`,
 no:it=>!it.set||it.set.mode=='n'?`Это ${it.w}.`:'Посмотри ещё.',
 yes:(it,p)=>!it.set||it.set.mode=='n'?[`Это ${it.w}.`,p]:[p,it.l1],
 sq:it=>`${it.set.sq}: ${it.snd}?`,
};
const PH={};for(const k in RPH)PH[k]=(...a)=>LANG=='en'&&a[0]?.en&&ENP[k]?ENP[k](...a):RPH[k](...a);
const PR=()=>R(LANG=='en'?EN_PRAISE:PRAISE);

/* ---------- числа ---------- */
const NUMW=['ноль','один','два','три','четыре','пять','шесть','семь','восемь','девять','десять','одиннадцать','двенадцать','тринадцать','четырнадцать','пятнадцать','шестнадцать','семнадцать','восемнадцать','девятнадцать','двадцать'];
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
 ['Феня ложится спать','51-05',[['48-03','Вечер. Лисичка Феня собирается спать.'],['Сначала искупаемся! Где ванна?','14-04',['13-01'],'Буль-буль! Чистая лисичка!'],['Почистим зубки. Где щётка?','14-08',['50-04'],'Зубки чистые!'],['Что наденем для сна?','12-10',['30-02'],'Мягкая пижама!'],['Куда ляжем спать?','13-03',['13-02'],'Спокойной ночи, Феня!'],['48-04','Феня сладко спит. Тише, тише.']]],
 ['Бублик у врача','51-08',[['51-08','Щенок Бублик заболел. Пойдём к врачу!'],['Врач слушает Бублика. Где фонендоскоп?','07-05',['08-02'],'Тук-тук, стучит сердечко!','07-01'],['Измерим температуру. Где градусник?','07-04',['09-02'],'Температура хорошая!','07-01'],['Бублик поцарапал лапку. Где пластырь?','07-03',['12-02'],'Вот пластырь!','51-08'],['51-08','Бублик здоров! Гав-гав, спасибо, доктор!']]],
 ['Буся в магазине','51-02',[['42-01','Зайка Буся идёт в магазин.'],['Купим хлеб. Где хлеб?','18-02',['43-01'],'Вот хлеб!'],['Купим молоко. Где молоко?','18-05',['30-02'],'Вот молоко!'],['Куда положим покупки?','30-08',['08-04'],'В сумку!'],['28-10','Покупки дома! Молодец!']]],
 ['День рождения Буси','51-02',[['51-02','У зайки Буси день рождения!'],['Что подарим Бусе?','09-10',['43-02'],'Воздушный шарик!'],['Чем угостим гостей?','19-10',['14-09'],'Вкусным печеньем!'],['На чём сыграем весёлую песенку?','44-01',['31-04'],'Ля-ля-ля!'],['51-02','Ура! С днём рождения, Буся!']]],
 ['Плюша на площадке','51-04',[['51-04','Кошечка Плюша пришла на площадку.'],['На чём покачаемся?','29-02',['13-04'],'Кач-кач, высоко!'],['Чем будем копать песок?','29-09',['14-07'],'Лопаткой!'],['Куда насыплем песок?','29-04',['31-01'],'В ведёрко!'],['51-04','Весело погуляли!']]],
 ['Тиша едет к бабушке','51-06',[['51-06','Мишка Тиша едет к бабушке.'],['На чём поедем?','05-03',['05-07'],'На поезде! Чух-чух!'],['Где ждём поезд?','42-07',['42-10'],'На вокзале!'],['Что возьмём в дорогу?','30-07',['13-05'],'Рюкзак!'],['16-04','Бабушка встречает Тишу!']]],
 ['Пип на море','51-07',[['47-03','Пингвинёнок Пип приехал на море.'],['Кто живёт в море?','24-02',['20-03'],'Дельфин!'],['Что наденем от солнышка?','30-10',['12-07'],'Кепку!'],['Чем сделаем куличик?','29-06',['31-06'],'Формочкой!'],['47-09','Какой чудесный пляж!']]],
 ['Феня в лесу','51-05',[['47-05','Лисичка Феня гуляет в лесу.'],['Кто прыгает по веткам?','20-04',['23-04'],'Белочка!'],['Что растёт под деревом?','45-06',['31-02'],'Грибок!'],['Кто стучит по дереву: тук-тук?','22-05',['04-05'],'Дятел!'],['51-05','Пока, лес! Феня идёт домой.']]],
 ['Бублик на стройке','51-08',[['51-08','Щенок Бублик смотрит на стройку.'],['Кто копает яму?','06-02',['05-08'],'Экскаватор!'],['Кто поднимает тяжёлое?','06-03',['09-07'],'Кран!'],['Что наденет строитель?','06-10',['12-10'],'Каску!'],['28-10','Дом построили! Ура!']]],
 ['Тиша и пожарные','51-06',[['51-06','Ой! Что-то дымится. Надо звать на помощь!'],['Какая машина спешит на пожар?','26-02',['26-03'],'Пожарная машина! Уи-уи!'],['Кто тушит огонь?','41-04',['41-01'],'Пожарный!'],['41-04','Пожарные всё потушили! Спасибо!']]],
 ['Плюша и дождик','51-04',[['32-03','Пошёл дождик! Кап-кап.'],['Что возьмём с собой?','30-09',['09-02'],'Зонтик!'],['Что наденем на ножки?','30-02',['30-03'],'Резиновые сапожки!'],['Что появилось после дождя?','32-06',['32-08'],'Радуга!'],['32-06','Какая красивая радуга!']]]];
const COLORS=[['red','красный','красное','#e53935',['01-01','02-03','02-09','17-01','17-04','17-09','05-01','05-02','26-02','25-07','34-07','08-07']],
 ['yellow','жёлтый','жёлтое','#fdd835',['01-02','01-03','01-05','04-08','21-08','21-09','32-01','34-01','34-06','06-10','05-09','46-09','46-10']],
 ['green','зелёный','зелёное','#43a047',['01-08','02-02','02-06','02-10','17-07','03-07','23-08','25-06','34-02','34-10','46-03','45-02','12-09']],
 ['blue','синий','синее','#1e5bd8',['17-03','24-01','34-08','12-05','30-04','24-02']],
 ['orange','оранжевый','оранжевое','#fb8c00',['01-04','01-10','02-01','02-07','20-01','23-05','24-07']],
 ['pink','розовый','розовое','#f48fb1',['04-05','21-07','24-04','09-10','12-04','30-03']]];
const CP2={all:c=>`Найди всё ${c[2]}!`,not:c=>`Это не ${c[2]}.`,done:c=>`Всё ${c[2]} нашли!`,which:it=>`Какого цвета ${it.w}?`,name:c=>cap(c[1])+'!'};
const SEQ=[['Утро зайки',[['15-03','Зайка проснулся.'],['15-07','Зайка умывается.'],['15-01','Зайка завтракает.']]],
 ['Утро, день, вечер, ночь',[['48-01','Утро.'],['48-02','День.'],['48-03','Вечер.'],['48-04','Ночь.']]],
 ['Времена года',[['48-05','Весна.'],['48-06','Лето.'],['48-07','Осень.'],['48-08','Зима.']]],
 ['Цыплёнок',[['18-03','Сначала яйцо.'],['21-08','Потом цыплёнок.'],['04-06','А потом курочка.']]],
 ['Бабочка',[['25-08','Сначала гусеница.'],['25-01','Потом бабочка.']]],
 ['Варим суп',[['02-01','Берём морковку.'],['08-07','Варим в кастрюле.'],['19-01','Готов суп!']]],
 ['Купание',[['14-04','Набираем ванну.'],['14-02','Моемся с мылом.'],['14-03','Вытираемся полотенцем.']]],
 ['Чистим зубки',[['14-08','Берём щётку.'],['37-05','Чистим зубки.'],['11-08','Зубки чистые!']]],
 ['Прогулка',[['37-09','Одеваемся.'],['15-04','Идём гулять.'],['29-01','Катаемся с горки!']]],
 ['Ложимся спать',[['12-10','Надеваем пижаму.'],['13-03','Ложимся в кровать.'],['15-03','Спим.']]]];
const GOES=[['Куда едет пожарная машина?','26-02','54-01','На пожарную станцию!'],['Куда едет скорая помощь?','26-01','54-02','В больницу!'],['Куда едет полицейская машина?','26-04','54-03','В полицию!'],['Куда летит самолёт?','05-04','54-05','В аэропорт!'],['Куда приезжает поезд?','05-03','54-06','На вокзал!'],['Куда приплывает корабль?','05-05','54-07','В порт!'],['Где останавливается автобус?','05-02','54-08','На остановке!'],['Куда едет экскаватор?','06-02','54-09','На стройку!'],['Куда едет трактор?','06-01','54-10','На ферму!'],['Куда едет мусоровоз?','26-03','54-11','На переработку!'],['Куда эвакуатор везёт машину?','26-05','54-12','В автосервис!'],['Куда едет фургон с посылками?','26-07','54-15','На почту!'],['Куда такси везёт маму?','05-09','54-16','Домой!']];
const WORK=[['Где работает врач?','07-01','54-02','В больнице!'],['Где работает учитель?','41-07','54-13','В школе!'],['Где работает продавец?','41-05','54-14','В магазине!'],['Где работает ветеринар?','41-09','54-04','В ветклинике!'],['Где работает почтальон?','41-08','54-15','На почте!'],['Где работает пожарный?','41-04','54-01','На пожарной станции!'],['Где работает строитель?','41-02','54-09','На стройке!'],['Где работает пилот?','41-10','54-05','В аэропорту!']];
const WEAR=[['32-03','Идёт дождь. Что наденем?',['53-01','53-02','53-03']],['32-04','Идёт снег. Что наденем?',['53-05','53-06','53-07','53-08']],['32-01','Жарко, светит солнышко. Что наденем?',['53-09','53-10','53-11','53-12']],['48-04','Ночь, пора спать. Что наденем?',['53-13','53-14']]];
const STICK=['51-02','51-04','51-05','51-06','51-07','51-08','03-01','03-02','04-01','04-05','04-08','20-01','20-04','21-01','21-08','22-04','23-01','23-02','23-04','23-07','24-02','24-04','25-01','25-07','25-10','01-09','17-01','05-05','09-03','09-05','32-01','32-06','34-06','34-07','49-06','46-10'];
const SECT={words:'Первые слова',count:'Считаем',read:'Читаем',think:'Думаем',create:'Творим',world:'Мой мир',lesson:'Занятие на сегодня'};
const FIXED=['Привет, Майя! Давай поиграем!','Повторяем','Смотрим','Ищем','Угадываем','Цифры','Алфавит','Буквы','Найди букву','Что начинается на букву?','Большая и маленькая','Найди такую же картинку.','Найди такую же','Мемори','Найди две одинаковые картинки.','Что лишнее?','Что пропало?','Запомни картинки.','Закрой глазки!','Вот что пропало!','Чья это тень?','Чья тень?','Чья мама?','Кто что любит?','Большой и маленький','Кто большой?','Кто маленький?','Цвета','Фигуры','Посчитай','Сколько здесь?','Найди цифру','Корзинка','Покорми зайчика','Один и много','Где больше?','Где меньше?','Верно!','Посчитай ещё раз.','Посмотри на образец.','Посмотри ещё.','Всё верно!','Спасибо! Ням-ням!','Спасибо! Вкусно!','Покорми зайку','Лечим мишку','Автобус','Рисуем пальчиком!','Рисуем','Сыграем на пианино!','Пианино','Украсим полянку!','Штампики','Все пары найдены!','Ура! Занятие закончено! Ты молодец!','А теперь поиграем с мамой!','Зайка устал. Пора отдохнуть! Пока-пока!','Мои карточки',...PRAISE];

/* ---------- все фразы (для озвучки) ---------- */
function allPhrases(){const P=new Set(FIXED);const add=(...a)=>a.flat().forEach(x=>x&&P.add(x));
 Object.values(SECT).forEach(x=>add(x));SETS.forEach(s=>add(s.t));
 ITEMS.forEach(it=>{add(PH.lines(it),PH.q(it),PH.no(it));if(it.snd)add(PH.sq(it))});
 Object.values(BYIMG).forEach(it=>add(it.w,`Это ${it.w}.`));
 COUNT.forEach(c=>{add(CP.count(c),CP.how(c),CP.one(c),CP.many(c));for(let n=1;n<=20;n++)add(CP.total(c,n))});
 for(let k=0;k<=20;k++)add(CP.n(k),CP.digit(k));for(let n=1;n<=20;n++)add(CP.basket(n),CP.carrots(n));
 AB.split('').forEach((L,i)=>{add(LP.name(i),LP.find(i),LP.small(i));if(!NOSTART.includes(L))add(LP.starts(i));LW[i].forEach(it=>add(it.w))});
 FEED.forEach(f=>add(f[0],f[2]));add(DRINK);DOC.forEach(f=>add(f[0],f[3]));
 RIDERS.forEach(r=>STOPS.forEach(s=>add(BP.cmd(r,s))));STOPS.forEach(s=>add(BP.seat(s)));add(BP.go);
 MOMS.forEach(m=>add(`Где мама ${m[2]}?`));add(EN_PRAISE,'Try again.','English','Русский');COLORS.forEach(c=>{add(CP2.all(c),CP2.not(c),CP2.done(c),CP2.name(c));c[4].forEach(id=>add(CP2.which(BYIMG[id])))});
 SEQ.forEach(q=>{add(q[0]);q[1].forEach(x=>add(x[1]))});add('Что было сначала?','Что было раньше?','Что сначала?','Куда едет?','Кто где работает?','Найди цвет','Какого цвета?','Новая наклейка!','Альбом наклеек','Все наклейки собраны!','Посмотри ещё.');
 GOES.concat(WORK).forEach(g=>add(g[0],g[3]));WEAR.forEach(w=>add(w[1]));add('Что наденем?');
 add('Прятки','Кто спрятался?','Ку-ку!','Всех нашли!','Обводилки','Помоги зайке дойти до морковки!','Получилось!','Пазлы','Собери картинку!','Найди отличия','Найди отличия!','Нашли!','Все отличия нашли!','Привет! Давай поиграем!');AB.split('').forEach((L,i)=>add(`Обведи букву ${LN[i]}.`));for(let k=0;k<10;k++)add(`Обведи цифру ${NUMW[k]}.`);
 add('Половинки','Найди вторую половинку!','Разложи по домикам','Всё разложили!','Кто где живёт?','Сказки','Ещё сказку');SORTS.forEach(p=>add(p[4]));HOMES.forEach(h=>S(h[0]).items.forEach(it=>add(LIVE.q(it),LIVE.a(it,h))));TALES.forEach(t=>{add(t[0]);t[2].forEach(sc=>{if(sc.length==2)add(sc[1]);else add(sc[0],sc[3])})});EATS.forEach(e=>add(`Что любит ${e[1]}?`,e[3]));add(TASKS);
 return [...P]}
function allEN(){const P=new Set(EN_PRAISE);P.add('Try again.');P.add('English');SETS.forEach(s=>{if(s.en)P.add(s.en);s.items.forEach(it=>{if(!it.en)return;ENP.lines(it).forEach(x=>P.add(x));P.add(ENP.q(it));P.add(ENP.no(it))})});return[...P]}
if(typeof document=='undefined'){W.ALL_PHRASES=allPhrases;W.ALL_EN=allEN;return}

/* ---------- настройки и хранилище ---------- */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const DEF={calm:0,lang:'ru',rate:1,opts:2,limit:0,abc:'start',max:5,voice:'k',auto:4,hide:[]};
let P={...DEF};try{P={...DEF,...JSON.parse(localStorage.getItem('mm-prefs')||'{}')}}catch{}
LANG=P.lang||'ru';if(![5,10,20].includes(P.max))P.max=5;
const save=()=>{try{localStorage.setItem('mm-prefs',JSON.stringify(P))}catch{}};
if(P.mx!==2){P.max=5;P.mx=2;save()}
let PROFS=[{id:'p0',name:'Майя',ava:'51-02'}];try{PROFS=JSON.parse(localStorage.getItem('mm-profs'))||PROFS}catch{}
let PROF=(()=>{try{return localStorage.getItem('mm-prof')||'p0'}catch{return'p0'}})();if(!PROFS.find(p=>p.id==PROF))PROF='p0';
const KEY=k=>PROF=='p0'?'mm-'+k:`mm-${PROF}-${k}`;const ME=()=>PROFS.find(p=>p.id==PROF)||PROFS[0];
const saveProfs=()=>{try{localStorage.setItem('mm-profs',JSON.stringify(PROFS));localStorage.setItem('mm-prof',PROF)}catch{}};
let REC=[];const loadKid=()=>{try{REC=JSON.parse(localStorage.getItem(KEY('rec'))||'[]')}catch{REC=[]}try{STAT=JSON.parse(localStorage.getItem(KEY('stat'))||'{}')}catch{STAT={}}try{STK=JSON.parse(localStorage.getItem(KEY('stk'))||'[]');WINS=+localStorage.getItem(KEY('wins'))||0}catch{STK=[];WINS=0}};
const remember=it=>{if(it.i==null)return;REC=[it.i,...REC.filter(x=>x!==it.i)].slice(0,40);try{localStorage.setItem(KEY('rec'),JSON.stringify(REC))}catch{}};

let DBP;const idb=()=>DBP||(DBP=new Promise((ok,no)=>{const r=indexedDB.open('maykin',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const kv={async get(k){try{const d=await idb();return await new Promise(ok=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok()})}catch{}},
 async set(k,v){const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('kv','readwrite');v===undefined?t.objectStore('kv').delete(k):t.objectStore('kv').put(v,k);t.oncomplete=ok;t.onerror=()=>no(t.error)})}};
const PHOTO={},OWN={};let MY={id:'my',t:'Мои карточки',mode:'n',items:[],g:{t:'Моё'}},MYRAW=[];
async function loadLocal(){try{for(const it of S('16').items){const b=await kv.get('photo:'+it.w);if(b)PHOTO[it.w]=URL.createObjectURL(b)}
 MYRAW=(await kv.get('cards'))||[];buildMy()}catch{}}
function buildMy(){MY.items=MYRAW.map((c,k)=>{const src=URL.createObjectURL(c.img);if(c.snd)OWN[c.w]=URL.createObjectURL(c.snd);return{w:c.w,src,set:MY,img:'my'+k,id:c.id}})}

/* ---------- звук ---------- */
const VOICE=Object.assign({},W.VOICE||{},W.VOICE_EN||{});const MISS=W.MISS=new Set();
const au=new Audio();au.preload='auto';try{au.preservesPitch=true}catch{}
let TTS=null,seq=0,tmr=0,LAST=null;
try{W.claude?.use?.('tts').then(t=>TTS=t,()=>{})}catch{}
function stop(){seq++;clearTimeout(tmr);try{au.pause()}catch{};try{speechSynthesis.cancel()}catch{};try{TTS?.stop()}catch{}}
function say(t,done){stop();LAST=t;const my=seq,list=[].concat(t).filter(Boolean);
 const next=i=>{if(my!==seq)return;if(i>=list.length)return done?.();one(list[i],()=>{if(my===seq)tmr=setTimeout(()=>next(i+1),200)})};next(0)}
const BUN={},CLIP={};
const bundle=b=>BUN[b]??=fetch(`audio/v${b}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>{delete BUN[b];throw e});
async function clip(t){if(CLIP[t])return CLIP[t];const [b,o,l]=VOICE[t],buf=await bundle(b);return CLIP[t]=URL.createObjectURL(new Blob([buf.slice(o,o+l)],{type:'audio/mpeg'}))}
function playUrl(f,end){au.src=f;au.playbackRate=P.calm?Math.min(P.rate,.92):P.rate;au.volume=P.calm?.6:1;au.onended=end;au.onerror=end;au.play().catch(end)}
function one(t,end){if(P.voice=='off')return end();const my=seq;
 if(OWN[t])return playUrl(OWN[t],end);
 if(VOICE[t]&&P.voice=='k'){if(CLIP[t])return playUrl(CLIP[t],end);clip(t).then(u=>{if(my===seq)playUrl(u,end)},()=>{if(my===seq)synth(t,end)});return}
 synth(t,end)}
function synth(t,end){
 if(!VOICE[t])MISS.add(t);
 if(TTS&&P.voice!='device'){TTS.speak(t,{language:'ru',rate:P.rate}).then(end,end);return}
 try{const u=new SpeechSynthesisUtterance(t);u.lang='ru-RU';u.rate=P.rate*.95;const v=speechSynthesis.getVoices().find(v=>/^ru/i.test(v.lang));if(v)u.voice=v;u.onend=end;u.onerror=end;speechSynthesis.speak(u)}catch{end()}}
let AC=null;
function fx(k){if(P.calm&&k!='tap'&&k!='pop'&&k!='win')return;try{AC??=new (W.AudioContext||W.webkitAudioContext)();AC.resume();const N={win:[523,659,784,1047],no:[294,262],tap:[880],pop:[660,990]}[k]||[k];
 N.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.09;o.type=k=='no'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.3);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.32)})}catch{}}
function note(f){try{AC??=new (W.AudioContext||W.webkitAudioContext)();AC.resume();const t=AC.currentTime,o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain();o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+1.2);o.connect(g);o2.connect(g);g.connect(AC.destination);o.start(t);o2.start(t);o.stop(t+1.25);o2.stop(t+1.25)}catch{}}

/* ---------- отрисовка ---------- */
const pic=(it,c='')=>{const s=it.src||(it.set?.id=='16'&&PHOTO[it.w]);if(s)return`<img class="pic ${c}" src="${s}" alt="${esc(it.w)}" draggable="false">`;
 const [t,k]=it.img.split('-'),[cols,rows]=W.SPR[t]||[1,1],i=+k-1,x=i%cols,y=Math.floor(i/cols);
 return`<span class="pic sp ${c}" role="img" aria-label="${esc(it.w)}" style="background-image:url(img/${c.includes('shadow')?'h':'s'}${t}.webp);background-size:${cols*100}% ${rows*100}%;background-position:${cols>1?x/(cols-1)*100:0}% ${rows>1?y/(rows-1)*100:0}%"></span>`};
const im=(id,c='')=>pic(BYIMG[id]||{w:'',img:id},c);
const ACT={};let BACK=null,AUTO=0,LESSON=null,T0=Date.now(),AGAIN=null;
function show(t,body,back,keep){stop();clearTimeout(NEXT_T);if(!keep)clearInterval(AUTO);if(restCheck())return;BACK=back||null;
 $('#app').innerHTML=`<header class=top><button class=ico data-a=home aria-label="На главную">${im('51-01')}</button><h1>${esc(t)}</h1><button class=ico data-a=rep aria-label="Повторить">${im('51-03')}</button></header>${LESSON?lbar():''}<main>${body}</main>${back?'<button class=back data-a=back>← Назад</button>':''}`;scrollTo(0,0)}
const tiles=(arr)=>`<div class=grid>${arr.map(([a,v,img,t])=>`<button class=tile data-a="${a}" data-v="${v??''}">${img}<span>${esc(t)}</span></button>`).join('')}</div>`;
function party(big){if(P.calm)return;const d=document.createElement('div');d.className='party';const C=['#e8453c','#ffc83d','#1f7a6f','#5aa9ff','#ff8fc2','#8e5bd8'];
 d.innerHTML=Array.from({length:big?60:28},()=>`<i style="left:${Math.random()*100}%;background:${R(C)};animation-delay:${Math.random()*.4}s"></i>`).join('')+im('51-02','jump');document.body.append(d);setTimeout(()=>d.remove(),1900)}
function bounce(el){if(!el)return;el.classList.remove('bounce');void el.offsetWidth;el.classList.add('bounce')}
let NEXT_T=0,STK_PENDING=0;
function win(lines,next,big,label){if(!LESSON){WINS++;try{localStorage.setItem(KEY('wins'),WINS)}catch{};if(WINS%10==0)STK_PENDING=1}fx('win');party(big);AGAIN=next;const go=LESSON?()=>ACT.lnext():next;
 const m=$('#msg');if(m)m.innerHTML='';clearTimeout(NEXT_T);
 say(lines,()=>{NEXT_T=setTimeout(()=>{if(STK_PENDING){STK_PENDING=0;award(go)}else go?.()},900)})}
ACT.again=()=>AGAIN&&AGAIN();ACT.back=()=>BACK&&BACK();ACT.rep=()=>LAST&&say(LAST);
ACT.home=()=>{LESSON=null;home()};

/* вопрос с вариантами */
let A=null;
function ask(c){A={...c,miss:0,done:0};const o=c.opts;
 show(c.t,(c.top||'')+`<div class="opts n${o.length}">${o.map((x,i)=>`<button class="opt ${x.c||''}" data-a=pick data-v=${i}>${x.html}</button>`).join('')}</div><div id=msg></div>`,c.back);say(c.q)}
ACT.pick=(i,el)=>{if(!A||A.done)return;const o=A.opts[i];if(A.track&&!A.tracked){A.tracked=1;stat(A.track,!!o.ok)}
 if(!o.ok){fx('no');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');say([].concat(o.no||'Посмотри ещё.',A.q));if(++A.miss>=2)$$('.opt')[A.opts.findIndex(x=>x.ok)]?.classList.add('hint');return}
 A.done=1;el.classList.add('ok');A.onWin?.();win(A.yes,A.next,0,A.nextLabel)};
var STAT={};
function stat(it,ok){if(it.i==null)return;const k=LANG+it.i,v=STAT[k]||[0,0,0,1];v[0]++;ok?v[1]++:v[2]++;v[3]=ok?1:0;STAT[k]=v;try{localStorage.setItem(KEY('stat'),JSON.stringify(STAT))}catch{}}
const known=it=>{const v=STAT[LANG+it.i];return v&&v[1]>=2&&v[3]&&v[1]/v[0]>=.75},confused=it=>{const v=STAT[LANG+it.i];return v&&(v[3]==0||v[2]>v[1])};
const nOpts=(max)=>Math.min(P.opts,max);

/* ---------- главный экран ---------- */
function home(){stop();clearTimeout(NEXT_T);clearInterval(AUTO);if(restCheck())return;BACK=null;
 const S6=P.calm?[['words','51-04'],['tales','51-02'],['create','51-07']]:[['words','51-04'],['count','51-06'],['read','51-05'],['think','51-08'],['create','51-07'],['world','51-01']];
 document.body.classList.toggle('calm',!!P.calm);
 const kids=PROFS.length>1?`<div class=kids>${PROFS.map(p=>`<button class="${p.id==PROF?'on':''}" data-a=kid data-v="${p.id}">${im(p.ava)}<span>${esc(p.name)}</span></button>`).join('')}</div>`:'';
 $('#app').innerHTML=`<div class=home>${kids}<div class=hero><h1>Зайкина<br>школа</h1><button data-a=hi aria-label="Зайка Буся">${im('51-02')}</button></div>
 ${P.calm?`<p class=story style="margin:0">Тихий вечер. Спокойной ночи!</p>`:`<button class=today data-a=lesson>${im('34-06')}<span>Занятие на сегодня</span></button>`}
 <div class=sec>${S6.map(([k,img])=>`<button class=tile data-a=sec data-v=${k}>${im(img)}<span>${k=='tales'?'Сказки':SECT[k]}</span></button>`).join('')}</div>
 <div class=row style="margin:4px 0"><button data-a=album style="flex:0 1 auto;display:flex;gap:8px;align-items:center">${im('34-07')}<span>Мои наклейки: ${STK.length}</span></button></div><button class=hold data-hold><i></i><span>Для взрослых: нажмите и держите</span></button></div>`}
ACT.hi=(v,el)=>{bounce(el);say(ME().name=='Майя'?'Привет, Майя! Давай поиграем!':'Привет! Давай поиграем!')};
ACT.kid=id=>{PROF=id;saveProfs();loadKid();home()};
ACT.sec=k=>({words,count,read,think,create,world,tales})[k]();

/* ---------- первые слова ---------- */
const visible=()=>GROUPS.map(g=>({t:g.t,sets:g.sets.filter(s=>!P.hide.includes(s.id))})).filter(g=>g.sets.length);
function words(){const my=MY.items.length?`<div class=lbl>Моё</div>`+tiles([['set','my',pic(MY.items[0]),MY.t]]):'';
 show(SECT.words,`<div class=row><button class=go data-a=repeat>${im('51-04')} Повторяем</button><button class=go data-a=lang style="background:${LANG=='en'?'#3a5bd8':'var(--teal)'};border-color:transparent">${LANG=='en'?'English → Русский':'Русский → English'}</button></div>`+my+visible().map(g=>`<div class=lbl>${esc(g.t)}</div>`+tiles(g.sets.map(s=>['set',s.i,pic(s.items[0]),LANG=='en'&&s.en?s.en:s.t]))).join(''),home);say(LANG=='en'?'English':SECT.words)}
ACT.lang=()=>{P.lang=LANG=LANG=='en'?'ru':'en';save();words()};
const setOf=v=>v==='my'?MY:SETS[v];
ACT.set=v=>setMenu(setOf(v));
function setMenu(s){const k=s===MY?'my':s.i,snd=LANG!='en'&&s.items.filter(x=>x.snd).length>=2;
 show(s.t,`<div class=thumbs>${s.items.map((it,j)=>`<button data-a=open data-v=${j}>${pic(it)}</button>`).join('')}</div>
 <div class=row><button class=go data-a=look data-v=${k}>Смотрим</button><button class=go data-a=find data-v=${k}>Ищем</button>${snd?`<button class=go data-a=guess data-v=${k}>Угадываем</button>`:''}</div>`,words);CUR=s;say(LANG=='en'&&s.en?s.en:s.t)}
let CUR=null,CV={};
ACT.open=j=>cards(CUR,j);ACT.look=v=>cards(setOf(v),0);
function cards(s,pos){CV={s,pos,taps:0,seen:0,auto:false};card()}
function card(){const {s,pos}=CV,it=s.items[pos];CV.taps=0;remember(it);
 show(LANG=='en'&&s.en?s.en:s.t,`<button class=card data-a=tap>${pic(it)}<b>${esc(LANG=='en'&&it.en?it.en:it.w)}</b>${LANG=='en'&&it.en?`<small>${esc(it.w)}</small>`:it.set?.mode=='p'?`<small>${esc(it.l1)}</small>`:''}</button>
 <div class=row><button class=arr data-a=cm data-v=-1 aria-label="Предыдущая">‹</button><button data-a=auto>${CV.auto?'Стоп':'Листать само'}</button><button class=arr data-a=cm data-v=1 aria-label="Следующая">›</button></div><div id=msg></div>`,LESSON?null:()=>setMenu(s),CV.auto);
 say(PH.name(it));swipe($('.card'),d=>ACT.cm(d));
 if(LESSON&&++CV.seen>=5)$('#msg').innerHTML=`<button class=go data-a=lnext>Дальше ${im('34-06')}</button>`}
ACT.tap=(v,el)=>{if(SWIPED)return;const it=CV.s.items[CV.pos],L=PH.lines(it);CV.taps=(CV.taps+1)%L.length;bounce(el.querySelector('.pic'));fx('tap');say(L[CV.taps])};
ACT.cm=d=>{const n=CV.s.items.length;CV.pos=(CV.pos+d+n)%n;if(LESSON)CV.seen=CV.seen;card()};
ACT.auto=()=>{CV.auto=!CV.auto;clearInterval(AUTO);if(CV.auto)AUTO=setInterval(()=>ACT.cm(1),P.auto*1000);card()};
let SWIPED=0;function swipe(el,f){if(!el)return;let x0=null;el.addEventListener('pointerdown',e=>x0=e.clientX);el.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>60){SWIPED=1;setTimeout(()=>SWIPED=0,80);f(dx<0?1:-1)}})}
function findIn(s,back,last){const pool=s.items,t=R(pool.filter(x=>x!==last)||pool),o=mix([t,...pick(pool,nOpts(pool.length)-1,[t])]);
 ask({t:s.t,q:PH.q(t),opts:o.map(x=>({html:pic(x),ok:x===t,no:PH.no(x)})),yes:PH.yes(t,PR()),next:()=>findIn(s,back,t),back,track:t})}
ACT.find=v=>{const s=setOf(v);findIn(s,()=>setMenu(s))};
function guess(s,back,last){const pool=s.items.filter(x=>x.snd),t=R(pool.filter(x=>x!==last)),o=mix([t,...pick(s.items,nOpts(s.items.length)-1,[t])]);
 ask({t:s.t,q:PH.sq(t),opts:o.map(x=>({html:pic(x),ok:x===t,no:PH.no(x)})),yes:[R(PRAISE),t.l1],next:()=>guess(s,back,t),back,track:t})}
ACT.guess=v=>{const s=setOf(v);guess(s,()=>setMenu(s))};
ACT.repeat=()=>repeat();
function repeat(){let pool=REC.map(i=>ITEMS[i]).filter(it=>it&&it.set.mode=='n'&&!P.hide.includes(it.set.id));if(pool.length<4)pool=R(nounSets()).items;
 const hard=ITEMS.filter(it=>it.set.mode=='n'&&confused(it));const t=hard.length&&Math.random()<.6?R(hard):R(pool),o=mix([t,...pick(pool.filter(x=>x.set===t.set).length>=3?pool.filter(x=>x.set===t.set):t.set.items,nOpts(10)-1,[t])]);
 ask({t:'Повторяем',q:PH.q(t),opts:o.map(x=>({html:pic(x),ok:x===t,no:PH.no(x)})),yes:PH.yes(t,PR()),next:repeat,back:words,track:t})}

/* ---------- считаем ---------- */
const mini=(id,n,x='')=>`<span class=mini>${Array.from({length:n},()=>im(id)).join('')}${x}</span>`;
function count(){show(SECT.count,tiles([['ctap','',mini('01-01',3,'<b>1 2 3</b>'),'Посчитай'],['how','',mini('09-08',2,'<b>?</b>'),'Сколько здесь?'],['digits',1,`<span class="num tnum">123</span>`,'Цифры'],['fdig','',`<span class="num tnum">5</span>`,'Найди цифру'],['basket','',mini('52-05',1,'<b>+ 2</b>'),'Корзинка'],['carrot','',mini('02-01',3,'<b>3</b>'),'Покорми зайчика'],['onemany','',`<span class="mini duo"><i>${im('04-08')}</i><i>${Array.from({length:4},()=>im('04-08')).join('')}</i></span>`,'Один и много'],['moreless','',`<span class="mini duo"><i>${Array.from({length:2},()=>im('25-01')).join('')}</i><i>${Array.from({length:4},()=>im('25-01')).join('')}</i></span>`,'Где больше?']])+
 `<p class=lbl>Считаем до: <span class=seg style="display:inline-flex">${[5,10,20].map(n=>`<button class="${P.max==n?'on':''}" data-a=max data-v=${n}>${n}</button>`).join('')}</span></p>`,home);say(SECT.count)}
ACT.max=n=>{P.max=n;save();count()};
const SZ=()=>P.max<=5?'21%':P.max<=10?'17%':'13%';
const rn=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
ACT.ctap=()=>ctap();
let CT={};
function ctap(c=R(COUNT),n=rn(1,P.max)){CT={c,n,k:0};
 show('Посчитай',`<div class="things stage" style="--sz:${SZ()}">${Array.from({length:n},()=>`<button data-a=ct>${im(c.img)}</button>`).join('')}</div><div id=msg></div>`,LESSON?null:count);say(CP.count(c))}
ACT.ct=(v,el)=>{if(el.classList.contains('done')||CT.k>=CT.n)return;CT.k++;el.classList.add('done');el.dataset.n=CT.k;bounce(el);fx('tap');
 if(CT.k==CT.n)win([CP.n(CT.k),CP.total(CT.c,CT.n)],()=>ctap());else say(CP.n(CT.k))};
ACT.how=()=>how();
function how(last){const c=R(COUNT),n=rn(1,P.max),nums=mix([n,...pick(Array.from({length:P.max},(_,i)=>i+1),2,[n])]);
 ask({t:'Сколько здесь?',top:`<div class="things stage" style="--sz:${SZ()}">${Array.from({length:n},()=>im(c.img)).join('')}</div>`,q:CP.how(c),opts:nums.map(x=>({html:`<span class=num>${x}</span>`,ok:x==n,no:'Посчитай ещё раз.'})),yes:['Верно!',CP.n(n)],next:how,back:count})}
ACT.digits=n=>digit(+n||0);
function digit(n){CT={n,k:0};show('Цифры',`<div style="text-align:center"><button class=letter data-a=dsay>${n}</button></div><div class="things stage" style="--sz:${SZ()}">${Array.from({length:n},()=>`<button data-a=dstar>${im('34-06')}</button>`).join('')||'<p>Ноль — ничего нет.</p>'}</div>
 <div class=row><button class=arr data-a=dm data-v=-1>‹</button><button class=arr data-a=dm data-v=1>›</button></div>`,count);say(CP.n(n));swipe($('.letter'),d=>ACT.dm(d))}
ACT.dsay=()=>say(CP.n(CT.n));ACT.dm=d=>digit((CT.n+d+P.max+1)%(P.max+1));
ACT.dstar=(v,el)=>{if(el.classList.contains('done'))return;CT.k++;el.classList.add('done');el.dataset.n=CT.k;bounce(el);fx('tap');say(CP.n(CT.k))};
ACT.fdig=()=>fdig();
function fdig(){const n=rn(0,P.max),o=mix([n,...pick(Array.from({length:P.max+1},(_,i)=>i),nOpts(4)<3?2:nOpts(4)-1,[n])]);
 ask({t:'Найди цифру',top:`<div class=ask><span class=num>${n}</span></div>`,q:CP.digit(n),opts:o.map(x=>({html:`<span class=num>${x}</span>`,ok:x==n,no:'Посмотри на образец.'})),yes:[R(PRAISE),CP.n(n)],next:fdig,back:count})}
ACT.basket=()=>basket();
function basket(n=rn(1,P.max)){CT={n,k:0,c:COUNT[0]};const tot=Math.min(P.max,n+rn(1,3));
 show('Корзинка',`<div class="things stage" style="--sz:${SZ()};height:auto;min-height:20vh">${Array.from({length:tot},()=>`<button data-a=bk>${im('01-01')}</button>`).join('')}</div><div class=ask style="position:relative">${im('52-05')}</div><p id=bn class=num style="text-align:center;margin:0">0</p><div id=msg></div>`,count);say(CP.basket(n))}
ACT.bk=(v,el)=>{if(CT.k>=CT.n)return;el.style.visibility='hidden';CT.k++;$('#bn').textContent=CT.k;bounce($('.ask .pic'));fx('pop');
 if(CT.k==CT.n)win([CP.n(CT.k),CP.total(CT.c,CT.n)],()=>basket());else say(CP.n(CT.k))};
ACT.carrot=()=>carrot();
function carrot(n=rn(1,P.max)){CT={n,k:0};const tot=Math.min(P.max,n+rn(1,3));
 show('Покорми зайчика',`<div class=ask>${im('51-02')}</div><p id=bn class=num style="text-align:center;margin:0">0</p><div class="things stage" style="--sz:${SZ()};height:auto;min-height:20vh">${Array.from({length:tot},()=>`<button data-a=cr>${im('02-01')}</button>`).join('')}</div><div id=msg></div>`,count);say(CP.carrots(n))}
ACT.cr=(v,el)=>{if(CT.k>=CT.n)return;el.style.visibility='hidden';CT.k++;$('#bn').textContent=CT.k;bounce($('.ask .pic'));fx('pop');
 if(CT.k==CT.n)win([CP.n(CT.k),'Спасибо! Ням-ням!'],()=>carrot());else say(CP.n(CT.k))};
ACT.onemany=()=>onemany();
function onemany(){const c=R(COUNT),one=Math.random()<.5,m=rn(3,Math.min(P.max,10)),g=k=>`<div class="things box" style="--bz:${k>6?'18%':'28%'}">${Array.from({length:k},()=>im(c.img)).join('')}</div>`;
 const o=mix([{html:g(1),ok:one},{html:g(m),ok:!one}]);ask({t:'Один и много',q:one?CP.one(c):CP.many(c),opts:o,yes:[R(PRAISE)],next:onemany,back:count})}
ACT.moreless=()=>moreless();
function moreless(){const c=R(COUNT),a=rn(1,P.max-2),b=a+rn(1,2),more=Math.random()<.5,g=k=>`<div class="things box" style="--bz:${b>12?'13%':b>6?'18%':'28%'}">${Array.from({length:k},()=>im(c.img)).join('')}</div>`;
 const o=mix([{html:g(a),ok:!more},{html:g(b),ok:more}]);ask({t:more?'Где больше?':'Где меньше?',q:more?'Где больше?':'Где меньше?',opts:o,yes:[R(PRAISE)],next:moreless,back:count})}

/* ---------- читаем ---------- */
const letters=()=>P.abc=='all'?AB.split(''):LSTART.split('');
function read(){show(SECT.read,`<div class=row><button class=go data-a=trl>Обведи букву</button><button class=go data-a=lfind>Найди букву</button><button class=go data-a=lstart>Что начинается на…</button><button class=go data-a=lsmall>Большая и маленькая</button></div>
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
function think(){show(SECT.think,tiles([['same','',im('09-03'),'Найди такую же'],['memo',2,im('51-08'),'Мемори'],['odd','',im('01-01'),'Что лишнее?'],['gone','',im('52-07'),'Что пропало?'],['shadow','',im('23-01','shadow'),'Чья тень?'],['moms','',im('21-01'),'Чья мама?'],['eats','',im('03-06'),'Кто что любит?'],['bigsm','',im('38-01'),'Большой и маленький'],['seq','',im('48-05'),'Что сначала?'],['puzzle',2,im('23-03'),'Пазлы'],['diff','',im('52-07'),'Найди отличия'],['halves','',im('23-02'),'Половинки'],['sort','',im('01-01'),'Разложи по домикам'],['homes','',im('47-05'),'Кто где живёт?'],['colfind','',im('33-01'),'Найди цвет'],['paint','',im('33-03'),'Какого цвета?'],['set',S('33').i,im('33-04'),'Цвета'],['set',S('34').i,im('34-03'),'Фигуры']]),home);say(SECT.think)}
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
function create(){show(SECT.create,tiles([['trace','',`<span class="num tnum">А</span>`,'Обводилки'],['draw','',im('50-02'),'Рисуем'],['piano','',im('44-01'),'Пианино'],['stamps','',im('34-07'),'Штампики']]),home);say(SECT.create)}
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
function world(){show(SECT.world,tiles([['pk','',im('45-07'),'Прятки'],['feed',0,im('15-01'),'Покорми зайку'],['doc',0,im('51-06'),'Лечим мишку'],['bus','',im('05-02'),'Автобус'],['wear','',im('53-05'),'Что наденем?'],['goes','',im('26-02'),'Куда едет?'],['work','',im('41-04'),'Кто где работает?'],['tales','',im('51-02'),'Сказки']]),home);say(SECT.world)}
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
/* ---------- цвета ---------- */
let CF={};ACT.colfind=()=>colfind();
function colfind(){const c=R(COLORS),yes=pick(c[4],3),no=pick(COLORS.filter(x=>x!==c).flatMap(x=>x[4]),3,c[4]),all=mix([...yes,...no]);CF={c,yes,got:0};
 show('Найди цвет',`<div class=ask><span class=swatch style="background:${c[3]}"></span></div><div class="opts n3">${all.map(id=>`<button class=opt data-a=cf data-v="${id}">${im(id)}</button>`).join('')}</div><div id=msg></div>`,think);say(CP2.all(c))}
ACT.cf=(id,el)=>{if(CF.got>=3||el.classList.contains('ok'))return;if(!CF.yes.includes(id)){fx('no');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');say([CP2.not(CF.c),CP2.all(CF.c)]);return}
 el.classList.add('ok');fx('pop');if(++CF.got==3)win([CP2.done(CF.c),R(PRAISE)],colfind);else say(BYIMG[id].w)};
const mask=id=>{const [t,k]=id.split('-'),[cols,rows]=W.SPR[t],i=+k-1,x=i%cols,y=Math.floor(i/cols),pos=`${cols>1?x/(cols-1)*100:0}% ${rows>1?y/(rows-1)*100:0}%`,sz=`${cols*100}% ${rows*100}%`;return`-webkit-mask-image:url(img/s${t}.webp);mask-image:url(img/s${t}.webp);-webkit-mask-size:${sz};mask-size:${sz};-webkit-mask-position:${pos};mask-position:${pos};-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat`};
let PT={};ACT.paint=()=>paint();
function paint(last){const c=R(COLORS),id=R(c[4].filter(x=>x!==last)),it=BYIMG[id];PT={c,id,done:0};
 show('Какого цвета?',`<div class=ask><span class="pic paint" style="${mask(id)};background-color:#d9d2c3"></span></div><div class=pal>${COLORS.map((x,i)=>`<button style="background:${x[3]}" data-a=pc data-v=${i} aria-label="${x[1]}"></button>`).join('')}</div><div id=msg></div>`,think);say(CP2.which(it))}
ACT.pc=(i,el)=>{if(PT.done)return;const c=COLORS[i],p=$('.paint');p.style.backgroundColor=c[3];bounce(p);
 if(c!==PT.c){fx('no');say(['Посмотри ещё.',CP2.which(BYIMG[PT.id])]);return}
 PT.done=1;setTimeout(()=>{$('.ask').innerHTML=im(PT.id)},700);win([CP2.name(c),R(PRAISE)],()=>paint(PT.id))};
/* ---------- что сначала ---------- */
let SQ={};ACT.seq=()=>seq_();
function seq_(last){const q=R(SEQ.filter(x=>x!==last)),cards=mix(q[1].map((x,i)=>i));SQ={q,k:0};
 show('Что сначала?',`<p class=story>${esc(q[0])}</p><div class=slots style="grid-template-columns:repeat(${q[1].length},minmax(0,1fr))">${q[1].map((_,i)=>`<div class=slot data-n="${i+1}"></div>`).join('')}</div>
 <div class=opts style="grid-template-columns:repeat(${q[1].length},minmax(0,1fr))">${cards.map(i=>`<button class=opt data-a=sq data-v=${i}>${im(q[1][i][0])}</button>`).join('')}</div><div id=msg></div>`,think);say('Что было сначала?')}
ACT.sq=(i,el)=>{const {q}=SQ;if(SQ.k>=q[1].length||el.style.visibility=='hidden')return;if(i!==SQ.k){fx('no');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');say('Что было раньше?');return}
 $$('.slot')[SQ.k].innerHTML=im(q[1][i][0]);el.style.visibility='hidden';fx('pop');SQ.k++;
 if(SQ.k==q[1].length)win([q[1][i][1],R(PRAISE)],()=>seq_(q));else say(q[1][i][1])};
/* ---------- куда едет, кто где работает ---------- */
function pairGame(list,title,last,back){const g=R(list.filter(x=>x!==last)),o=mix([g[2],...pick([...new Set(list.map(x=>x[2]))],2,[g[2]])]);
 ask({t:title,top:`<div class=ask>${im(g[1])}</div>`,q:g[0],opts:o.map(x=>({html:im(x),ok:x==g[2],no:PH.no(BYIMG[x])})),yes:[g[3],R(PRAISE)],next:()=>pairGame(list,title,g,back),back:world})}
ACT.goes=()=>pairGame(GOES,'Куда едет?');
ACT.wear=()=>wear();
function wear(last){const w=R(WEAR),a=R(w[2].filter(x=>x!==last)),o=mix([a,...pick(WEAR.filter(x=>x!==w).flatMap(x=>x[2]),2)]),it=BYIMG[a];
 ask({t:'Что наденем?',top:`<div class=ask>${im(w[0])}</div>`,q:w[1],opts:o.map(x=>({html:im(x),ok:x==a,no:PH.no(BYIMG[x])})),yes:[PH.no(it),it.l1],next:()=>wear(a),back:world})}ACT.work=()=>pairGame(WORK,'Кто где работает?');
/* ---------- наклейки ---------- */
var STK=[],WINS=0;loadKid();
let AFTER=null;
function award(then){AFTER=then||null;const left=STICK.filter(x=>!STK.includes(x));if(!left.length){then?.();return}const id=R(left);STK.push(id);try{localStorage.setItem(KEY('stk'),JSON.stringify(STK))}catch{}
 const d=document.createElement('div');d.className='sticker';d.innerHTML=`<div><h2>Новая наклейка!</h2>${im(id)}<button class=go data-a=stclose>Ура!</button></div>`;document.body.append(d);party(true);fx('win');setTimeout(()=>say('Новая наклейка!'),300)}
ACT.stclose=()=>{$('.sticker')?.remove();const f=AFTER;AFTER=null;f?.()};
ACT.album=()=>{show('Альбом наклеек',`<p style="text-align:center;margin:0 0 8px">Собрано ${STK.length} из ${STICK.length}</p><div class=album>${STICK.map(id=>`<div class="${STK.includes(id)?'':'no'}">${im(id)}</div>`).join('')}</div>`,home);say('Альбом наклеек')};
/* ---------- прятки ---------- */
const COVERS=['45-07','46-01','13-05','29-01','45-08','46-03'];
let HD={};ACT.pk=()=>hideGame();
function hideGame(){const n=P.max<=3?3:4,an=pick(ANIMALS.flatMap(t=>S(t).items),n),cv=pick(COVERS,n);HD={an,got:0};
 show('Прятки',`<div class=hides style="grid-template-columns:repeat(${n==3?3:2},minmax(0,1fr))">${an.map((it,i)=>`<button class=hs data-a=peek data-v=${i}><span class=who>${pic(it)}</span><span class=cov>${im(cv[i])}</span></button>`).join('')}</div><div id=msg></div>`,world);say('Кто спрятался?')}
ACT.peek=(i,el)=>{if(el.classList.contains('open'))return;el.classList.add('open');fx('pop');const it=HD.an[i];
 if(++HD.got==HD.an.length)setTimeout(()=>win(['Всех нашли!',PR()],hideGame),900);say(['Ку-ку!',PH.no(it)])};
/* ---------- обводилки ---------- */
let TR={};ACT.trace=()=>show('Обводилки',tiles([['trl','',`<span class="num tnum">А</span>`,'Буквы'],['trd','',`<span class="num tnum">3</span>`,'Цифры'],['trp','',im('51-02'),'Дорожки']]),create);
ACT.trl=()=>trace('l');ACT.trd=()=>trace('d');ACT.trp=()=>trace('p');
const PATHS=[(w,h)=>[[.12,.5],[.88,.5]],(w,h)=>Array.from({length:21},(_,i)=>[.1+i*.04,.5+.18*Math.sin(i/20*Math.PI*2)]),(w,h)=>[[.1,.3],[.3,.7],[.5,.3],[.7,.7],[.9,.3]],(w,h)=>[[.15,.75],[.15,.25],[.85,.25],[.85,.75]],(w,h)=>Array.from({length:25},(_,i)=>[.5+.36*Math.cos(Math.PI+i/24*Math.PI),.62+.32*Math.sin(Math.PI+i/24*Math.PI)])];
function trace(kind,k){const L=letters().filter(x=>!'ЪЬЫЙЁЩ'.includes(x));let what,q;
 if(kind=='l'){k=k??AB.indexOf(R(L));what=AB[k];q=`Обведи букву ${LN[k]}.`}else if(kind=='d'){k=k??rn(0,9);what=String(k);q=`Обведи цифру ${NUMW[k]}.`}else{k=k??rn(0,PATHS.length-1);q='Помоги зайке дойти до морковки!'}
 TR={kind,k,done:0};
 show('Обводилки',`<div class=trw><canvas class=paper id=tc></canvas>${kind=='p'?`<span class=trs>${im('51-02')}</span><span class=tre>${im('02-01')}</span>`:''}</div><div class=row><button data-a=trc>Ещё раз</button><button class=go data-a=trn>Другая</button></div><div id=msg></div>`,kind=='l'?read:kind=='d'?count:create);say(q);
 const cv=$('#tc'),dpr=devicePixelRatio||1,r=cv.getBoundingClientRect(),W2=r.width,H2=r.height;cv.width=W2*dpr;cv.height=H2*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);
 const gd=document.createElement('canvas');gd.width=W2;gd.height=H2;const gg=gd.getContext('2d');gg.lineCap=gg.lineJoin='round';
 if(kind=='p'){const pts=PATHS[k]().map(([x,y])=>[x*W2,y*H2]);gg.lineWidth=Math.min(W2,H2)*.13;gg.beginPath();pts.forEach(([x,y],i)=>i?gg.lineTo(x,y):gg.moveTo(x,y));gg.stroke();
  const pl=(sel,[x,y])=>{const e=$(sel);e.style.left=x+'px';e.style.top=y+'px'};pl('.trs',pts[0]);pl('.tre',pts[pts.length-1])}
 else{gg.font=`900 ${H2*.86}px Nunito, system-ui, sans-serif`;gg.textAlign='center';gg.textBaseline='middle';gg.fillText(what,W2/2,H2*.54)}
 const guide=gg.getImageData(0,0,W2,H2).data;let total=0;for(let i=3;i<guide.length;i+=16)if(guide[i]>100)total++;
 const draw=()=>{g.clearRect(0,0,W2,H2);g.globalAlpha=1;g.drawImage(gd,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#ead9b0';g.fillRect(0,0,W2,H2);g.globalCompositeOperation='source-over'};draw();
 if(kind!='p'){g.save();g.setLineDash([2,10]);g.lineWidth=2;g.strokeStyle='#b89a5a';g.font=gg.font;g.textAlign='center';g.textBaseline='middle';g.strokeText(what,W2/2,H2*.54);g.restore()}
 const ink=document.createElement('canvas');ink.width=W2;ink.height=H2;const ig=ink.getContext('2d');ig.lineCap=ig.lineJoin='round';ig.lineWidth=Math.min(W2,H2)*.11;ig.strokeStyle='#000';
 const pts={},pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 const check=()=>{if(TR.done)return;const d=ig.getImageData(0,0,W2,H2).data;let hit=0;for(let i=3;i<guide.length;i+=16)if(guide[i]>100&&d[i]>100)hit++;if(hit/total>.68){TR.done=1;win(['Получилось!',PR()],()=>trace(kind))}};
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts[e.pointerId]=pos(e)};
 cv.onpointermove=e=>{const p=pts[e.pointerId];if(!p)return;const q2=pos(e);for(const c of [g,ig]){c.strokeStyle=c===g?'#e8453c':'#000';c.lineWidth=ig.lineWidth;c.lineCap='round';c.beginPath();c.moveTo(...p);c.lineTo(...q2);c.stroke()}pts[e.pointerId]=q2};
 cv.onpointerup=cv.onpointercancel=e=>{delete pts[e.pointerId];check()};
 ACT.trc=()=>trace(kind,k);ACT.trn=()=>trace(kind)}
/* ---------- пазлы ---------- */
let PZ={};ACT.puzzle=n=>puzzle(+n||2);
function puzzle(n){const it=R(nounSets().filter(s=>!['33','34','40'].includes(s.id)).flatMap(s=>s.items)),[kx,ky]=n==2?[2,1]:n==3?[3,1]:[2,2];PZ={n,it,kx,ky,left:n};
 const S2=Math.min(innerWidth-60,300),[t,k]=it.img.split('-'),[cols,rows]=W.SPR[t],i=+k-1,x=i%cols,y=Math.floor(i/cols),pw=S2/kx,ph=S2/ky;
 const piece=(j)=>{const px=j%kx,py=Math.floor(j/kx);return`<span class=pz draggable=false data-j=${j} style="width:${pw}px;height:${ph}px;background-image:url(img/s${t}.webp);background-size:${cols*S2}px ${rows*S2}px;background-position:${-(x*S2+px*pw)}px ${-(y*S2+py*ph)}px"></span>`};
 show('Пазлы',`<div class=pzb style="width:${S2}px;height:${S2}px;grid-template-columns:repeat(${kx},1fr)">${Array.from({length:n},(_,j)=>`<div class=pzs data-j=${j}></div>`).join('')}</div>
 <div class=pzp>${mix(Array.from({length:n},(_,j)=>j)).map(piece).join('')}</div><div id=msg></div>`,think);say('Собери картинку!');
 $$('.pz').forEach(el=>{el.onpointerdown=e=>{if(el.classList.contains('in'))return;e.preventDefault();el.setPointerCapture(e.pointerId);const r=el.getBoundingClientRect(),ox=e.clientX-r.left,oy=e.clientY-r.top;el.classList.add('drag');fx('tap');
  el.onpointermove=m=>{el.style.position='fixed';el.style.left=m.clientX-ox+'px';el.style.top=m.clientY-oy+'px';el.style.zIndex=5};
  el.onpointerup=u=>{el.onpointermove=el.onpointerup=null;el.classList.remove('drag');const j=+el.dataset.j,slot=$(`.pzs[data-j="${j}"]`),sr=slot.getBoundingClientRect(),cx=u.clientX-ox+pw/2,cy=u.clientY-oy+ph/2;
   el.style.position='';el.style.left=el.style.top=el.style.zIndex='';
   if(cx>sr.left-pw*.4&&cx<sr.right+pw*.4&&cy>sr.top-ph*.4&&cy<sr.bottom+ph*.4){slot.append(el);el.classList.add('in');fx('pop');if(--PZ.left==0){$('.pzb').classList.add('full');win([PH.no(it),PR()],()=>puzzle(n>=4?2:n+1))}}else{fx('no');bounce(el)}}}})}
/* ---------- найди отличия ---------- */
let DF={};ACT.diff=()=>diff();
function diff(){const s=R(nounSets().filter(x=>!['33','34','40','10','11'].includes(x.id))),its=pick(s.items,6),slots=[[8,8],[38,6],[68,10],[10,52],[40,50],[70,54]],nd=P.max<=3?2:3,ch=pick([0,1,2,3,4,5],nd),kinds=ch.map(()=>R(['gone','swap','swap']));
 const other=pick(s.items.filter(x=>!its.includes(x)),nd);DF={ch,got:0};
 const panel=b=>`<div class=dfp>${its.map((it,i)=>{const c=ch.indexOf(i),kd=c>=0&&b?kinds[c]:'';return`<button class="dfi ${kd=='flip'?'flip':''}" data-a=dfc data-v=${i} style="left:${slots[i][0]}%;top:${slots[i][1]}%">${kd=='gone'?'':pic(kd=='swap'?other[c]:it)}</button>`}).join('')}</div>`;
 show('Найди отличия',panel(0)+panel(1)+'<div id=msg></div>',think);say('Найди отличия!')}
ACT.dfc=(i,el)=>{if(!DF.ch.includes(i)){fx('no');bounce(el);return}if($$(`.dfi[data-v="${i}"]`)[0].classList.contains('got'))return;$$(`.dfi[data-v="${i}"]`).forEach(x=>x.classList.add('got'));fx('pop');
 if(++DF.got==DF.ch.length)win(['Все отличия нашли!',PR()],diff);else say('Нашли!')};
/* ---------- занятие на сегодня ---------- */
function lbar(){return`<div class=lbar>${LESSON.steps.map((_,i)=>`<i class="${i<LESSON.i?'d':i==LESSON.i?'c':''}"></i>`).join('')}</div>`}
ACT.lesson=()=>{const as=S(R(['03','04','23','20'])),snd=SETS.filter(s=>s.items.filter(x=>x.snd).length>=3&&ANIMALS.includes(s.id));
 LESSON={i:0,steps:[()=>cards(as,0),()=>guess(R(snd)),()=>guess(R(snd)),()=>ctap(COUNT[0],3),()=>findIn(S('33')),()=>shadow(),()=>feed(),()=>mama()]};LESSON.steps[0]()};
ACT.lnext=()=>{if(!LESSON)return home();LESSON.i++;if(LESSON.i<LESSON.steps.length)return LESSON.steps[LESSON.i]();
 const L=LESSON;LESSON=null;show('Занятие на сегодня',`<div class=ask>${im('51-02')}</div><h2 style="text-align:center;font-size:30px;margin:6px 0">Ура! Занятие закончено!</h2><div class=row><button class=go data-a=home>На главную</button></div>`);party(true);fx('win');say('Ура! Занятие закончено! Ты молодец!',()=>award())};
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
 <h2>Дети</h2><p>У каждого ребёнка свои наклейки, прогресс и «Повторяем». Переключаются на главном экране.</p>
 <div class=chips>${PROFS.map((p,i)=>`<span class=pchip>${im(p.ava)}<b>${esc(p.name)}</b>${p.id==PROF?' (сейчас)':''}${i?`<button data-a=delkid data-v="${p.id}" style="min-height:32px;font-size:13px">удалить</button>`:''}</span>`).join('')}</div>
 <div class=add style="margin-top:8px"><input type=text id=kn placeholder="Имя ребёнка" maxlength=20><div class=chips>${['51-02','51-04','51-05','51-06','51-07','51-08'].map(a=>`<button data-a=kava data-v="${a}" class="${NEWAVA==a?'on':''}" style="padding:2px;width:52px">${im(a)}</button>`).join('')}</div><button class=go data-a=addkid>Добавить ребёнка</button></div>
 <h2>Спокойный режим</h2><p>Перед сном: без конфетти и громких звуков, голос тише и медленнее, на главном экране только карточки, сказки и рисование.</p>${seg('calm',[[0,'Выключен'],[1,'Включён']])}
 <h2>Карточки для печати</h2><p>PDF с картинками всех тем: карточки с подписями и лото. Можно распечатать и играть без экрана.</p><div class=row><a class=go href="https://vulpiks.ru/zaykina-shkola/print/kartochki.pdf" target=_blank style="text-decoration:none">Карточки (PDF)</a><a class=go href="https://vulpiks.ru/zaykina-shkola/print/loto.pdf" target=_blank style="text-decoration:none">Лото (PDF)</a></div>
 <h2>Голос</h2>${seg('voice',[['k','Ксения'],['device','Голос устройства'],['off','Без звука']])}
 <p>Темп речи</p>${seg('rate',[[0.85,'Медленнее'],[1,'Обычный'],[1.12,'Быстрее']])}<button data-a=test>Послушать</button>
 <h2>Игры</h2><p>Сколько картинок на выбор</p>${seg('opts',[[2,'2'],[3,'3'],[4,'4'],[6,'6']])}
 <p>Считаем до</p>${seg('max',[[5,'5'],[10,'10'],[20,'20']])}<p>Буквы</p>${seg('abc',[['start','Первые 10: А О У И М П Б Д К Н'],['all','Все 33']])}
 <p>Автопоказ карточек</p>${seg('auto',[[3,'3 с'],[4,'4 с'],[6,'6 с'],[8,'8 с']])}
 <h2>Время занятий</h2><p>Через это время зайка скажет «Пора отдохнуть», и продолжить можно будет только долгим нажатием.</p>${seg('limit',[[0,'Без ограничения'],[10,'10 минут'],[15,'15 минут'],[20,'20 минут'],[30,'30 минут']])}
 <h2>Фото семьи</h2><p>Нажмите на карточку и выберите фото: оно появится в теме «Семья» вместо рисунка.</p>
 <div class=fam>${S('16').items.map(it=>`<label>${pic(it)}<span>${esc(it.w)}</span><input type=file accept="image/*" data-photo="${esc(it.w)}"></label>`).join('')}</div>
 ${Object.keys(PHOTO).length?'<div class=row><button data-a=unphoto>Вернуть рисунки</button></div>':''}
 <h2>Мои карточки</h2><p>Своя карточка: фото любимой игрушки, питомца или вещи. Озвучка — ваш аудиофайл (например, запись с диктофона) или голос устройства.</p>
 <div class=add><input type=text id=mw placeholder="Название, например: Зайка Пуша" maxlength=40><label>Фото: <input type=file id=mi accept="image/*"></label><label>Звук (необязательно): <input type=file id=ms accept="audio/*"></label><button class=go data-a=addcard>Добавить карточку</button><p id=mm></p></div>
 <div class=fam style="margin-top:10px">${MY.items.map((it,k)=>`<div style="text-align:center">${pic(it)}<b>${esc(it.w)}</b><br><button data-a=delcard data-v=${k} style="min-height:40px;font-size:14px">Удалить</button></div>`).join('')}</div>
 ${progress()}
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
function progress(){const its=ITEMS.filter(it=>STAT[LANG+it.i]),k=its.filter(known),c=its.filter(it=>!known(it)&&confused(it)),chip=it=>`<span class=pchip>${pic(it)}${esc(LANG=='en'&&it.en?it.en:it.w)}</span>`;
 return`<h2>Прогресс${LANG=='en'?' (English)':''}</h2><p>Встречались в играх: ${its.length} слов. Учитываются «Ищем», «Угадываем», «Повторяем» и занятие.</p>
 <p class=lbl>Узнаёт: ${k.length}</p><div class=pchips>${k.map(chip).join('')||'<span>пока нет</span>'}</div><p class=lbl>Путает: ${c.length}</p><div class=pchips>${c.map(chip).join('')||'<span>пока нет</span>'}</div>
 <p>Слова, которые Майя путает, чаще попадаются в «Повторяем».</p>${its.length?'<button data-a=resetstat>Сбросить прогресс</button>':''}`}
ACT.resetstat=()=>{STAT={};try{localStorage.removeItem(KEY('stat'))}catch{};parent(scrollY)};
let NEWAVA='51-04';ACT.kava=a=>{NEWAVA=a;parent(scrollY)};
ACT.addkid=()=>{const n=$('#kn').value.trim();if(!n)return;const id='p'+Date.now().toString(36);PROFS.push({id,name:n,ava:NEWAVA});saveProfs();parent(scrollY)};
ACT.delkid=id=>{PROFS=PROFS.filter(p=>p.id!==id);if(PROF==id){PROF='p0';loadKid()}saveProfs();parent(scrollY)};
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
