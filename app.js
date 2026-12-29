'use strict';
// название: [ккал, белки, жиры, углеводы, D3 мкг, железо мг, магний мг, калий мг] на 100 г, значения приблизительные
const FOODS={'Куриная грудка':[165,31,3.6,0,.1,1,29,256],'Говядина нежирная':[187,26,9,0,.1,2.6,22,320],'Яйца куриные':[155,13,11,1.1,2,1.8,12,138],
'Овсянка (сухая)':[389,17,7,66,0,4.7,177,429],'Гречка (сухая)':[343,13,3.4,72,0,2.2,231,460],'Рис (сухой)':[365,7,.7,80,0,.8,25,115],
'Картофель':[77,2,.1,17,0,.8,23,421],'Лосось':[208,20,13,0,11,.3,27,363],'Творог 5%':[121,17,5,1.8,0,.3,23,110],'Молоко 2,5%':[52,2.9,2.5,4.7,0,.1,11,150],
'Банан':[89,1.1,.3,23,0,.3,27,358],'Яблоко':[52,.3,.2,14,0,.1,5,107],'Хлеб':[250,9,3,48,0,2.5,50,200],'Помидор':[18,.9,.2,3.9,0,.3,11,237],'Огурец':[15,.7,.1,3.6,0,.3,13,147],'Масло оливковое':[884,0,100,0,0,.6,0,1]};
const RECIPES=[['Омлет с помидорами',['Яйца куриные','Молоко 2,5%','Помидор']],['Курица с гречкой',['Куриная грудка','Гречка (сухая)','Огурец']],
['Овсянка с бананом',['Овсянка (сухая)','Молоко 2,5%','Банан']],['Лосось с картофелем',['Лосось','Картофель']],['Говядина с рисом',['Говядина нежирная','Рис (сухой)','Помидор']],['Творог с яблоком',['Творог 5%','Яблоко']]];
const PLAN={
 work:[['07:00','07:15','Подъём, стакан воды','FIXED'],['07:30','08:30','Завтрак и сборы','FIXED'],['08:45','09:45','Обучение','STUDY'],['10:00','19:00','Работа','WORK'],['13:00','13:30','Обед','FIXED'],['20:00','20:30','Ужин','FIXED'],['23:00','23:15','Отбой','FIXED']],
 train:[['08:00','08:15','Подъём, стакан воды','FIXED'],['08:30','09:00','Завтрак','FIXED'],['10:00','11:00','Тренировка','GYM'],['11:30','13:00','Обучение','STUDY'],['13:00','13:30','Обед','FIXED'],['19:00','19:30','Ужин','FIXED'],['23:00','23:15','Отбой','FIXED']],
 rest:[['09:00','09:15','Подъём, стакан воды','FIXED'],['09:30','10:00','Завтрак','FIXED'],['11:00','12:00','Обучение','STUDY'],['13:00','13:30','Обед','FIXED'],['15:00','18:00','Свободное время','LIFE'],['23:00','23:15','Отбой','FIXED']],
 heal:[['09:00','09:15','Подъём, стакан воды','FIXED'],['10:00','10:40','Прогулка','LIFE'],['11:00','11:20','Растяжка','GYM'],['13:00','13:30','Обед','FIXED'],['16:00','16:30','Чтение','STUDY'],['22:30','22:45','Отбой','FIXED']]};
// упражнение: id, название, инвентарь, подходы, повторы
const SPLITS={
 'А':[['a1','Жим гантелей лёжа на полу','Гантели',4,10],['a2','Тяга гантели в наклоне','Гантели',4,10],['a3','Подтягивания','Турник',3,6],['a4','Степпер, минуты','Степпер',1,15]],
 'Б':[['b1','Румынская тяга с гантелями','Гантели',4,10],['b2','Жим гантелей стоя','Гантели',4,10],['b3','Махи гирей','Гиря',3,15],['b4','Подтягивания обратным хватом','Турник',3,6]],
 'В':[['c1','Гоблет-присед с гирей','Гиря',4,8],['c2','Выпады с гантелями','Гантели',4,8],['c3','Отжимания','Вес тела',3,10],['c4','Планка, секунды','Вес тела',3,30]]};

const KEY='regime.v1';
const blank=()=>({days:{},tasks:[],habits:[],goals:[],money:[],custom:{},fridge:[],removed:{},profile:null,set:{kcal:2500,p:170,f:80,c:250,water:2500,study:60,steps:8000,limit:10,price:12}});
let db=blank();
const merge=d=>Object.assign(blank(),d,{set:Object.assign(blank().set,d&&d.set)});
try{db=merge(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){alert('Не удалось сохранить данные')}};

const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const add=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fmt=(k,o)=>new Date(k+'T12:00').toLocaleDateString('ru-RU',o);
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)&&n>=0?n:0};
const r1=n=>Math.round(n*10)/10;
let ui={menu:0,edit:false,tab:'day',date:iso(new Date()),split:'А',equip:'Все',range:30,food:'diary',meal:'Завтрак',grams:100,q:'',off:[]};

const blankDay=k=>({type:[0,6].includes(new Date(k+'T12:00').getDay())?'rest':'work',transport:'car',done:{},sets:{},food:[],water:0,steps:0,akcal:0,mins:0,study:0,smokes:0,weight:0,note:''});
const peek=k=>db.days[k]||blankDay(k);
const day=()=>db.days[ui.date]||(db.days[ui.date]=blankDay(ui.date));

function schedule(k){
  const d=peek(k);
  const base=PLAN[d.type].map((b,i)=>({id:d.type+i,from:b[0],to:b[1],title:b[2],tag:b[3]}));
  const wd=new Date(k+'T12:00').getDay();
  const own=db.tasks.filter(t=>t.days&&t.days.length?k>=t.date&&t.days.includes(wd):t.date===k).map(t=>({...t,tag:'TASK',own:true}));
  const gone=b=>{const r=db.removed[b.id];return r&&((r.from&&k>=r.from)||(r.skip||[]).includes(k))};
  return base.concat(own).filter(b=>!gone(b)).sort((a,b)=>a.from.localeCompare(b.from));
}
function score(k){
  const d=db.days[k]; if(!d) return {all:0,dis:0,edu:0,fit:0};
  const s=schedule(k);
  const dis=s.length?s.filter(b=>d.done[b.id]).length/s.length*10:0;
  const edu=Math.min(10,d.study/db.set.study*10);
  const sets=Object.values(d.sets).reduce((a,x)=>a+Object.keys(x).length,0);
  const fit=Math.min(10,Math.max(sets/12*10,d.steps/db.set.steps*10));
  return {dis,edu,fit,all:(dis+edu+fit)/3};
}
// визуализации
const clamp=x=>Math.max(0,Math.min(1,x||0));
const arc=(r,p,c,w)=>{const L=2*Math.PI*r;return `<circle cx="60" cy="60" r="${r}" fill="none" stroke="#1c1c20" stroke-width="${w}"/><circle class="arc" cx="60" cy="60" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${L}" style="stroke-dashoffset:${L*(1-clamp(p))}" transform="rotate(-90 60 60)"/>`};
const rings=(list,big,small)=>`<svg class="ring" viewBox="0 0 120 120" role="img" aria-label="${big} ${small}">${list.map(([p,c],i)=>arc(list.length>3?55-i*8.5:54-i*11,p,c,list.length>3?6:8)).join('')}<text x="60" y="${small?62:68}" text-anchor="middle" style="font-size:${list.length>3?16:list.length>1?19:24}px">${big}</text>${small?`<text x="60" y="76" text-anchor="middle" class="sm">${small}</text>`:''}</svg>`;
function lineChart(pts,color,label){
  if(pts.length<2) return `<p class="lb">${label}: график появится после двух записей</p>`;
  const v=pts.map(p=>p[0]),min=Math.min(...v),max=Math.max(...v),x=i=>8+i*284/(v.length-1),y=n=>max===min?45:75-(n-min)/(max-min)*60;
  const d=v.map((n,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(n).toFixed(1)).join('');
  return `<svg viewBox="0 0 300 90" style="width:100%" role="img" aria-label="${label}"><path d="${d}L292 88L8 88Z" fill="${color}" opacity=".12"/><path class="draw" pathLength="1" d="${d}" fill="none" stroke="${color}" stroke-width="2.5"/><circle cx="${x(v.length-1)}" cy="${y(v.at(-1))}" r="4" fill="${color}"/></svg><div class="flex between lb"><span>${pts[0][1]} · ${r1(v[0])}</span><span>${pts.at(-1)[1]} · ${r1(v.at(-1))}</span></div>`;
}
const heat=(value,color)=>`<div class="heat">${[...Array(35)].map((_,i)=>{const k=add(ui.date,i-34),p=clamp(value(k));return `<i title="${k}" style="${p?`background:${color};opacity:${.25+p*.75}`:''};animation-delay:${i*12}ms"></i>`}).join('')}</div>`;
const mins=t=>+t.slice(0,2)*60+ +t.slice(3);
function timeline(list,done){
  const col={FIXED:'#c2f261',STUDY:'#fff',WORK:'#ff4500',GYM:'#ff4500',LIFE:'#85858f',TASK:'#ffb800'};
  const now=new Date();
  return `<div class="time">${list.map(b=>`<i title="${esc(b.title)}" style="left:${mins(b.from)/14.4}%;width:${Math.max(.8,(mins(b.to)-mins(b.from))/14.4)}%;background:${col[b.tag]};opacity:${done[b.id]?1:.35}"></i>`).join('')}${ui.date===iso(now)?`<b style="left:${(now.getHours()*60+now.getMinutes())/14.4}%"></b>`:''}</div><div class="flex between lb mono"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`;
}
const tile=(v,l,p,c)=>`<div class="tile"><b style="color:${c||'#fff'}">${v}</b><span class="lb">${l}</span>${p===undefined?'':`<div class="bar" style="--c:${c||'var(--acc)'}"><i style="width:${p*100}%"></i></div>`}</div>`;
const seg=(act,cur,items)=>`<div class="seg">${items.map(([v,l])=>`<button data-a="${act}" data-v="${v}" class="${cur===v?'on':''}">${l}</button>`).join('')}</div>`;
const chart=(vals,max,label)=>`<div class="chart">${vals.map(([v,l])=>`<div title="${label}: ${r1(v)}"><i style="height:${Math.min(100,v/(max||1)*78)}%"></i>${l}</div>`).join('')}</div>`;
const week=()=>[...Array(7)].map((_,i)=>add(ui.date,i-6));
const head=(title,sub,right='')=>`<header><div class="flex between"><button data-a="move" data-v="-1" aria-label="Назад">‹</button><button data-a="today" class="grow mono">${fmt(ui.date,{weekday:'short',day:'numeric',month:'short'})}</button><button data-a="move" data-v="1" aria-label="Вперёд">›</button></div><h1 style="margin-top:14px">${title}</h1><div class="flex between"><span class="lb">${sub}</span>${right}</div></header>`;

const WD=[[1,'пн'],[2,'вт'],[3,'ср'],[4,'чт'],[5,'пт'],[6,'сб'],[0,'вс']];
const daysText=d=>d.length===7?'ежедневно':WD.filter(w=>d.includes(w[0])).map(w=>w[1]).join(', ');
const removal=id=>db.removed[id]||(db.removed[id]={skip:[]});

// уровни, серии и достижения считаются из записей
const count=o=>Object.keys(o).length;
const setsOf=d=>Object.values(d.sets).reduce((a,x)=>a+count(x),0);
const active=k=>{const d=db.days[k];return !!d&&(count(d.done)>0||setsOf(d)>0||d.study>0)};
function stats(){
  const days=Object.values(db.days),sum=f=>days.reduce((a,d)=>a+f(d),0);
  const blocks=sum(d=>count(d.done)),sets=sum(setsOf),study=sum(d=>d.study),habits=db.habits.reduce((a,h)=>a+h.done.length,0);
  const xp=blocks*10+sets*5+study+habits*10,level=Math.floor(Math.sqrt(xp/100))+1;
  let run=0,best=0,prev='';
  Object.keys(db.days).filter(active).sort().forEach(k=>{run=prev&&add(prev,1)===k?run+1:1;best=Math.max(best,run);prev=k});
  const today=iso(new Date()),streak=prev===today||prev===add(today,-1)?run:0;
  return {blocks,sets,study,habits,xp,level,streak,best,from:(level-1)**2*100,to:level**2*100,water:days.filter(d=>d.water>=db.set.water).length};
}
const badges=t=>[['Старт','первое выполненное дело',t.blocks,1],['Неделя в ритме','7 дней подряд',t.best,7],['Месяц силы','30 дней подряд',t.best,30],
  ['Сотня дел','100 выполненных',t.blocks,100],['Железо','100 подходов',t.sets,100],['Ученик','10 часов обучения',t.study,600],['Водный баланс','норма воды 7 дней',t.water,7],['Привычка','50 отметок',t.habits,50]];
function levelCard(){
  const t=stats();
  return `<section class="level"><div class="flex between"><b>Уровень ${t.level}</b><span class="mono acc">серия ${t.streak} дн.</span></div><div class="bar" style="--c:var(--lime)"><i style="width:${(t.xp-t.from)/(t.to-t.from)*100}%"></i></div><div class="lb">${t.xp} XP · до уровня ${t.level+1} ещё ${t.to-t.xp}</div></section>`;
}
function holiday(){
  const now=new Date(),m=now.getMonth(),n=now.getDate();
  if(!(m===11&&n>=20||m===0&&n<=7)) return '';
  const left=Math.ceil((new Date(now.getFullYear()+1,0,1)-now)/36e5);
  return `<section class="ny"><h2>${m===11?'До Нового года':'С Новым годом'}</h2><b>${m===11?(left>24?Math.floor(left/24)+' дн. '+left%24+' ч':left+' ч'):'Новый год — новый режим'}</b></section>`;
}

// ---------- адаптивная программа (двойная прогрессия) ----------
const TOP={a1:12,a2:12,a3:10,a4:30,b1:12,b2:12,b3:20,b4:10,c1:12,c2:12,c3:20,c4:60};
const half=x=>Math.round(x*2)/2;
function plan([id,,eq,sets,low]){
  const hist=Object.keys(db.days).filter(k=>k<ui.date&&db.days[k].sets[id]).sort().reverse();
  const top=TOP[id],weighted=eq==='Гантели'||eq==='Гиря',unit=id==='c4'?' сек':id==='a4'?' мин':' повт';
  if(!hist.length) return {w:0,r:low,n:sets,top,why:weighted?'Первый раз: возьмите вес, с которым останется 2–3 повтора в запасе':'Первый раз: выполните столько, сколько получается чисто'};
  const read=k=>{const a=Object.values(db.days[k].sets[id]),w=Math.max(...a.map(x=>x.w));return {a,w,min:Math.min(...a.filter(x=>x.w===w).map(x=>x.r)),effort:(db.days[k].effort||{})[id]}};
  const p=read(hist[0]),before=hist[1]&&read(hist[1]);
  let w=p.w,r=p.min,n=Math.max(sets,Math.min(5,p.a.length)),why;
  if(p.a.length<sets){r=Math.max(low,p.min);why='Прошлый раз не все подходы: повторите и доделайте'}
  else if(p.min<low&&(p.effort==='hard'||before&&before.min<low)){if(weighted){w=half(w*.9);r=low;why='Было тяжело: вес снижен примерно на 10%'}else{r=Math.max(1,p.min);why='Закрепите этот объём'}}
  else if(p.effort==='hard'){why='Было тяжело: повторите тот же результат'}
  else if(p.min>=top){
    if(weighted&&w>0){w+=eq==='Гиря'?4:w<10?1:2;r=low;why='Верх диапазона взят: добавляем вес'}
    else{r=top;if(!weighted&&id!=='a4'){n=Math.min(5,n+1);why='Цель взята: добавляем подход'}else why=weighted?'Укажите вес, чтобы программа могла его повышать':'Держите результат'}
  }else{r=Math.min(top,p.min+(p.effort==='easy'?2:1));why=p.effort==='easy'?'Было легко: добавляем 2':'Шаг вперёд: добавляем 1'}
  return {w,r,n,top,why,unit};
}
const nextSplit=()=>{const names=Object.keys(SPLITS),k=Object.keys(db.days).filter(k=>k<iso(new Date())&&Object.keys(db.days[k].sets).length).sort().at(-1);
  if(!k)return 'А';const id=Object.keys(db.days[k].sets)[0],i=names.findIndex(n=>SPLITS[n].some(e=>e[0]===id));return names[(i+1)%names.length]};

// ---------- расчёт КБЖУ (Миффлин — Сан Жеор) и меню ----------
const ACT=[[1.2,'Сидячая, без спорта'],[1.375,'1–3 тренировки в неделю'],[1.55,'3–5 тренировок в неделю'],[1.725,'6–7 тренировок в неделю']];
const GOALS={keep:['Поддержание',1],lose:['Похудение (дефицит 15%)',.85],gain:['Набор массы (+10%)',1.1]};
function calc(p){
  const bmr=10*p.weight+6.25*p.height-5*p.age+(p.sex==='m'?5:-161),tdee=bmr*p.act,bmi=p.weight/(p.height/100)**2;
  const blocked=p.goal==='lose'&&(p.age<18||bmi<18.5),goal=blocked?'keep':p.goal;
  const kcal=Math.round(Math.max(tdee*GOALS[goal][1],goal==='lose'?bmr:0)/10)*10;
  const ref=Math.min(p.weight,25*(p.height/100)**2+10); // при большом весе белок считаем не от всей массы
  const prot=Math.round(ref*1.6),fat=Math.round(ref*.9),carb=Math.max(0,Math.round((kcal-prot*4-fat*9)/4));
  return {bmr:Math.round(bmr),tdee:Math.round(tdee),bmi,kcal,p:prot,f:fat,c:carb,water:Math.round(p.weight*30/50)*50,blocked,goal};
}
// продукт, базовые граммы, роль: p белок, c углеводы, o масло, - без изменений
const MENUS=[
 [['Завтрак',[['Овсянка (сухая)',60,'c'],['Молоко 2,5%',200,'-'],['Яйца куриные',110,'p'],['Банан',100,'-']]],
  ['Обед',[['Куриная грудка',150,'p'],['Гречка (сухая)',80,'c'],['Помидор',150,'-'],['Масло оливковое',5,'o']]],
  ['Перекус',[['Творог 5%',150,'p'],['Яблоко',150,'-']]],
  ['Ужин',[['Лосось',100,'p'],['Картофель',250,'c'],['Огурец',150,'-'],['Масло оливковое',5,'o']]]],
 [['Завтрак',[['Яйца куриные',165,'p'],['Хлеб',70,'c'],['Помидор',100,'-']]],
  ['Обед',[['Говядина нежирная',150,'p'],['Рис (сухой)',80,'c'],['Огурец',150,'-'],['Масло оливковое',5,'o']]],
  ['Перекус',[['Творог 5%',150,'p'],['Банан',100,'-']]],
  ['Ужин',[['Куриная грудка',150,'p'],['Гречка (сухая)',60,'c'],['Помидор',150,'-'],['Масло оливковое',5,'o']]]]];
function menu(i){
  const t=db.set,all=foods(),k={p:1,c:1,o:1},items=MENUS[i].flatMap(m=>m[1]);
  const total=x=>items.reduce((a,[n,g,role])=>a+all[n][x]*g*(k[role]||1)/100,0);
  const part=(x,role)=>items.filter(e=>e[2]===role).reduce((a,[n,g])=>a+all[n][x]*g*k[role]/100,0);
  for(let j=0;j<30;j++){
    let own=part(1,'p');k.p=Math.min(3,Math.max(.3,k.p*(t.p-(total(1)-own))/own));
    own=part(3,'c');k.c=Math.min(4,Math.max(.2,k.c*(t.c-(total(3)-own))/own));
    own=part(2,'o');k.o=Math.min(5,Math.max(0,k.o*(t.f-(total(2)-own))/(own||1)||.01));
  }
  const meals=MENUS[i].map(([name,list])=>[name,list.map(([n,g,role])=>[n,Math.round(g*(k[role]??1)/5)*5]).filter(x=>x[1]>0)]);
  const sum=x=>Math.round(meals.flatMap(m=>m[1]).reduce((a,[n,g])=>a+all[n][x]*g/100,0));
  return {meals,sum};
}
function profileCard(){
  const p=db.profile;
  if(p&&!ui.edit){const c=calc(p);return `<section><h2>Мои нормы · ${GOALS[c.goal][0]}</h2><div class="tiles">${tile(c.bmr,'Базовый обмен')}${tile(c.tdee,'Поддержание')}${tile(c.kcal,'Ваша норма',undefined,'var(--lime)')}</div><p class="lb" style="margin:8px 0">Б ${c.p} г · Ж ${c.f} г · У ${c.c} г · вода ${c.water} мл · ИМТ ${c.bmi.toFixed(1)}</p>${c.blocked?'<p class="acc">Дефицит не включён: при возрасте до 18 лет или низком весе худеть стоит только с врачом.</p>':''}<button data-a="edit" style="width:100%">Изменить параметры</button></section>`}
  const v=p||{sex:'m',age:'',height:'',weight:'',act:1.375,goal:'keep'};
  const opt=(list,cur)=>list.map(([x,l])=>`<option value="${x}" ${String(x)===String(cur)?'selected':''}>${l}</option>`).join('');
  return `<section><h2 class="acc">Рассчитать мою норму</h2><form class="flex" data-f="profile"><select name="sex" class="grow" aria-label="Пол">${opt([['m','Мужчина'],['f','Женщина']],v.sex)}</select><input name="age" type="number" inputmode="numeric" min="10" max="100" placeholder="Возраст" value="${v.age}" required class="grow">
   <input name="height" type="number" inputmode="numeric" min="120" max="230" placeholder="Рост, см" value="${v.height}" required class="grow"><input name="weight" type="number" inputmode="decimal" step="0.1" min="30" max="300" placeholder="Вес, кг" value="${v.weight}" required class="grow">
   <select name="act" style="flex:1 1 100%" aria-label="Активность">${opt(ACT,v.act)}</select><select name="goal" style="flex:1 1 100%" aria-label="Цель">${opt(Object.entries(GOALS).map(([x,g])=>[x,g[0]]),v.goal)}</select><button class="on" style="flex:1 1 100%">Рассчитать</button></form>
   <p class="lb" style="margin-top:8px">Это ориентир. При беременности, кормлении или болезнях уточните у врача.</p></section>`;
}
function menuCard(){
  if(!db.profile) return '';
  const m=menu(ui.menu);
  return `<section><h2>Что и сколько съесть</h2>${seg('menu',ui.menu,[[0,'Меню 1'],[1,'Меню 2']])}${m.meals.map(([name,list])=>`<div class="row"><div class="grow"><b>${name}</b>${list.map(([n,g])=>`<div class="flex between"><span>${n}</span><span class="mono lime">${g} г</span></div>`).join('')}</div><button data-a="plan" data-v="${name}" aria-label="Добавить в дневник">+</button></div>`).join('')}<p class="lb" style="margin-top:8px">Итого ≈ ${m.sum(0)} ккал · Б ${m.sum(1)} · Ж ${m.sum(2)} · У ${m.sum(3)}. Крупы взвешивать сухими. «+» добавит приём в дневник.</p></section>`;
}

const V={
day(){
  const d=peek(ui.date),s=score(ui.date),list=schedule(ui.date),done=list.filter(b=>d.done[b.id]).length;
  const now=new Date().toTimeString().slice(0,5);
  const next=ui.date===iso(new Date())&&list.find(b=>!d.done[b.id]&&b.to>now);
  return head('Новая жизнь <i>//</i> <s>режим</s>','день · планер')+holiday()+levelCard()+
  `<section><div class="flex">${rings([[s.dis/10,'#c2f261'],[s.edu/10,'#fff'],[s.fit/10,'#ff4500']],s.all.toFixed(1),'из 10')}
   <div class="grow"><h2>Рост дня</h2><div>Выполнено ${done} из ${list.length}</div>${next?`<div class="acc">Дальше: ${next.from} ${esc(next.title)}</div>`:''}</div></div>
   <div class="tiles" style="margin-top:12px">${tile(s.dis.toFixed(1),'Дисциплина',s.dis/10,'var(--lime)')}${tile(s.edu.toFixed(1),'Обучение',s.edu/10,'#fff')}${tile(s.fit.toFixed(1),'Форма',s.fit/10,'var(--acc)')}</div></section>
  <section><h2>Неделя</h2>${chart(week().map(k=>[score(k).all,fmt(k,{weekday:'short'})]),10,'Рост')}</section>
  <section><h2>Сутки</h2>${timeline(list,d.done)}</section>
  <section><h2>35 дней роста</h2>${heat(k=>score(k).all/10,'#c2f261')}</section>
  <section><h2>Apple Watch · активность</h2><div class="tiles">${tile(d.steps,'Шаги',d.steps/db.set.steps)}${tile(d.akcal,'Актив. ккал')}${tile(d.mins+' мин','Нагрузка')}</div>
   <div class="flex" style="margin-top:8px"><button class="grow" data-a="watch">Ввести</button><button class="grow out" data-a="paste">Вставить из Команд</button></div></section>
  <section><h2>Какой сегодня день?</h2>${seg('type',d.type,[['train','Трени­ровка'],['work','Работа'],['rest','Выход­ной'],['heal','Восста­новление']])}<p class="lb">От выбора зависит распорядок ниже. Свои дела остаются.</p></section>
  <section><h2 class="acc">Распорядок дня</h2>${list.map(b=>`<div class="row ${d.done[b.id]?'ok':''}"><button class="chk ${d.done[b.id]?'ok':''}" data-a="block" data-v="${b.id}">[${d.done[b.id]?'×':' '}]</button><div class="grow"><div class="t">${esc(b.title)}</div><div class="lb mono">${b.from}–${b.to}${b.days&&b.days.length?' · ↻ '+daysText(b.days):''}</div></div><span class="tag ${b.tag}">${b.tag}</span><button class="x" data-a="ask" data-v="${b.id}" aria-label="Убрать">✕</button></div>${ui.ask===b.id?`<div class="flex" style="padding:8px 0">${b.own&&!(b.days&&b.days.length)?`<button class="grow out" data-a="drop" data-v="${b.id}">Удалить</button>`:`<button class="grow" data-a="skip" data-v="${b.id}">Только в этот день</button><button class="grow out" data-a="stop" data-v="${b.id}">С этого дня всегда</button>`}<button data-a="ask" data-v="">Отмена</button></div>`:''}`).join('')}
   <form class="flex" data-f="task" style="margin-top:12px"><input name="title" placeholder="Своя задача" required style="flex:1 1 100%"><input type="time" name="from" required class="grow" aria-label="Начало"><input type="time" name="to" required class="grow" aria-label="Конец">
   <div class="lb" style="flex:1 1 100%">Повторять (ничего не выбрано = один раз)</div><div class="wd">${WD.map(([n,l])=>`<label><input type="checkbox" name="d${n}"><span>${l}</span></label>`).join('')}</div>
   <label class="wd" style="flex:1 1 100%"><input type="checkbox" data-i="all"><span>Каждый день</span></label><button class="on" style="flex:1 1 100%">Добавить дело</button></form></section>
  <section><h2>Заметка дня</h2><textarea data-i="note">${esc(d.note)}</textarea></section>`;
},
food(){
  const d=peek(ui.date),S=db.set,sum=i=>d.food.reduce((a,x)=>a+x.n[i],0),k=Math.round(sum(0));
  const water=S.water+(d.type==='train'?500:0),all={...FOODS,...db.custom};
  let body;
  if(ui.food==='diary') body=profileCard()+`<section><h2>Цель ${S.kcal} ккал</h2><div class="flex" style="margin-bottom:12px">${rings([[k/S.kcal,'#ff4500'],[sum(1)/S.p,'#c2f261'],[sum(2)/S.f,'#ffb800'],[sum(3)/S.c,'#fff']],k,'ккал')}<div class="grow lb"><div class="acc">● калории</div><div class="lime">● белки</div><div style="color:#ffb800">● жиры</div><div style="color:#fff">● углеводы</div></div></div><div class="tiles" style="--n:4">${tile(S.kcal-k,'Остаток ккал',k/S.kcal)}${[['p','Белки',1],['f','Жиры',2],['c','Углев.',3]].map(([x,l,i])=>tile(Math.round(sum(i))+`<small class="lb">/${S[x]}</small>`,l,sum(i)/S[x],'var(--lime)')).join('')}</div><button data-a="goals" style="margin-top:8px;width:100%">Изменить цели</button></section>
  `+menuCard()+`
  <section><h2>Добавить еду</h2><div class="flex"><select data-i="meal" class="grow">${['Завтрак','Обед','Ужин','Перекус'].map(m=>`<option ${m===ui.meal?'selected':''}>${m}</option>`).join('')}</select><input data-i="grams" type="number" inputmode="numeric" value="${ui.grams}" style="width:90px" aria-label="Граммы"><span class="lb">г</span></div>
   <input data-i="q" placeholder="Поиск продукта" value="${esc(ui.q)}" style="width:100%;margin-top:8px">
   <div class="flex" style="margin-top:8px"><button class="grow" data-a="off">Искать в Open Food Facts</button><button class="grow out" data-a="barcode">Штрихкод</button></div>
   <div class="list" id="found">${found()}</div><button data-a="own" style="margin-top:8px;width:100%">+ Свой продукт</button></section>
  <section><h2>Съедено ${k} ккал</h2>${d.food.length?d.food.map(x=>`<div class="row"><div class="grow">${esc(x.name)}<div class="lb">${x.meal} · ${x.g} г · ${Math.round(x.n[0])} ккал</div></div><button class="x" data-a="unfood" data-v="${x.id}">✕</button></div>`).join(''):'<span class="lb">Пока пусто</span>'}</section>
  <section><h2>Вода${d.type==='train'?' · +500 мл за тренировку':''}</h2><div class="tank"><div style="height:${clamp(d.water/water)*100}%"></div><b>${Math.round(d.water/water*100)}%</b></div><div class="flex"><span class="grow mono lime">${d.water} / ${water} мл</span><button data-a="water" data-v="-250">−250</button><button data-a="water" data-v="250">+250</button><button data-a="water" data-v="500">+500</button></div><div class="bar" style="--c:var(--lime)"><i style="width:${d.water/water*100}%"></i></div></section>
  <section><h2>Микроэлементы · оценка</h2><div class="tiles" style="--n:2">${[['Витамин D3, мкг',4,15],['Железо, мг',5,10],['Магний, мг',6,400],['Калий, мг',7,3500]].map(([l,i,g])=>tile(`${r1(sum(i))}<small class="lb"> / ${g}</small>`,l,sum(i)/g)).join('')}</div></section>`;
  else body=`<section><h2>Что есть в холодильнике</h2><div class="flex">${Object.keys(FOODS).map(n=>`<button data-a="fridge" data-v="${n}" class="${db.fridge.includes(n)?'on':''}">${n}</button>`).join('')}</div></section>
  <section><h2>Рецепты</h2>${RECIPES.map(([n,i])=>[n,i,i.filter(x=>!db.fridge.includes(x))]).sort((a,b)=>a[2].length-b[2].length).map(([n,i,m])=>`<div class="row"><div class="grow">${n}<div class="lb">${i.join(' · ')}</div></div><span class="${m.length?'lb':'lime'}">${m.length?'не хватает '+m.length:'всё есть'}</span></div>`).join('')}</section>`;
  return head('Питание <s>// дневник</s>','калории · вода')+`<section>${seg('foodtab',ui.food,[['diary','Дневник калорий'],['fridge','Рецепты · холодильник']])}</section>`+body;
},
fit(){
  const d=peek(ui.date),ws=Object.keys(db.days).filter(k=>db.days[k].weight&&k<=ui.date).sort();
  const w=ws.length?db.days[ws.at(-1)].weight:0,delta=ws.length?r1(w-db.days[ws[0]].weight):0;
  const from=ui.range?add(ui.date,1-ui.range):'';
  const hist=Object.keys(db.days).filter(k=>k>=from&&k<=ui.date&&Object.keys(db.days[k].sets).length).sort();
  const reps=k=>Object.values(db.days[k].sets).flatMap(Object.values).reduce((a,x)=>a+x.r,0);
  const list=SPLITS[ui.split].filter(e=>ui.equip==='Все'||e[2]===ui.equip);
  return head(`Форма <s>· сплит ${ui.split}</s>`,'гантели · гиря · турник · степпер',`<button class="mono lime" data-a="weight" style="border-color:var(--lime)">Вес: ${w||'—'} кг (${delta>0?'+':''}${delta})</button>`)+
  `<section><p class="lb" style="margin-bottom:8px">Программа сама подбирает вес и повторы по вашим результатам. По очереди следующий: сплит ${nextSplit()}. При резкой боли остановитесь.</p>${seg('split',ui.split,Object.keys(SPLITS).map(s=>[s,'Сплит '+s]))}</section>
  <section><div class="flex">${(()=>{const total=SPLITS[ui.split].reduce((a,e)=>a+e[3],0),n=SPLITS[ui.split].reduce((a,e)=>a+Object.keys(d.sets[e[0]]||{}).length,0);return rings([[n/total,'#c2f261']],n+'/'+total,'подходы')})()}<div class="grow"><h2>Вес тела, кг</h2>${lineChart(ws.slice(-20).map(k=>[db.days[k].weight,fmt(k,{day:'numeric',month:'short'})]),'#c2f261','Вес')}</div></div></section>
  <section><h2>Прогресс · повторы за тренировку</h2><div class="flex">${[[30,'30 дн'],[90,'90 дн'],[0,'всё']].map(([v,l])=>`<button data-a="range" data-v="${v}" class="${ui.range===v?'on':''}">${l}</button>`).join('')}</div>
   <p class="lb" style="margin:10px 0">Тренировок: ${hist.length}</p>${hist.length?chart(hist.slice(-12).map(k=>[reps(k),fmt(k,{day:'numeric'})]),Math.max(...hist.map(reps)),'Повторы'):''}
   <div class="flex" style="margin-top:10px">${['Все','Гиря','Гантели','Турник','Степпер','Вес тела'].map(e=>`<button data-a="equip" data-v="${e}" class="${ui.equip===e?'on':''}">${e}</button>`).join('')}</div></section>
  <section>${list.map(([id,name,eq,n,r])=>{
    const prev=Object.keys(db.days).filter(k=>k<ui.date&&db.days[k].sets[id]&&Object.keys(db.days[k].sets[id]).length).sort().at(-1);
    const t=plan(SPLITS[ui.split].find(e=>e[0]===id));n=t.n;
    const last=Object.values(d.sets[id]||{}).at(-1)||t,eff=(d.effort||{})[id];
    return `<div class="ex"><div><b>${name}</b><div class="lb">${eq} · диапазон ${r}–${t.top}${prev?` · прошлый раз ${Object.values(db.days[prev].sets[id]).map(x=>x.w+'×'+x.r).join(', ')}`:''}</div>
     <div class="today"><b class="lime">Сегодня: ${n} × ${t.r}${t.w?' · '+t.w+' кг':''}</b><div class="lb">${t.why}</div></div>
     <div class="flex" style="margin-top:8px"><label class="lb">кг <input id="w-${id}" inputmode="decimal" value="${last.w}" style="width:70px"></label><label class="lb">повт <input id="r-${id}" inputmode="numeric" value="${last.r}" style="width:70px"></label></div></div>
     <div class="sets">${[...Array(n)].map((_,i)=>{const x=d.sets[id]&&d.sets[id][i];return `<button data-a="set" data-v="${id}" data-i2="${i}" class="${x?'on':''}">${x?x.w+'×'+x.r:'[ ]'}<br>подх. ${i+1}</button>`}).join('')}</div>${d.sets[id]?`<div><div class="lb" style="margin-bottom:6px">Как прошло?</div>${seg('effort',eff,[['easy','Легко'],['ok','Нормально'],['hard','Тяжело']]).replaceAll('data-v="',`data-i2="${id}" data-v="`)}</div>`:''}</div>`}).join('')||'<span class="lb">В этом сплите нет такого инвентаря</span>'}</section>`;
},
smoke(){
  const d=peek(ui.date),S=db.set,keys=Object.keys(db.days).sort();
  let clean=0; if(keys.length) for(let k=ui.date;k>=keys[0]&&!peek(k).smokes;k=add(k,-1)) clean++;
  return head('Дым <s>// счётчик</s>','меньше с каждым днём')+
  `<section style="text-align:center"><div style="font-size:90px;font-weight:900;color:${d.smokes>S.limit?'var(--acc)':'var(--lime)'}">${d.smokes}</div><div class="lb">сегодня · лимит ${S.limit}</div><div class="bar"><i style="width:${d.smokes/(S.limit||1)*100}%"></i></div>
   <div class="flex" style="margin-top:14px"><button data-a="smoke" data-v="-1">−1</button><button class="on grow" data-a="smoke" data-v="1" style="min-height:60px">+1 сигарета</button></div></section>
  <section><div class="tiles">${tile(clean,'Дней без дыма',undefined,'var(--lime)')}${tile(Math.round(d.smokes*S.price)+' ₽','Потрачено за день')}${tile(Math.round(week().reduce((a,k)=>a+peek(k).smokes,0)*S.price)+' ₽','За 7 дней')}</div></section>
  <section><h2>7 дней</h2>${chart(week().map(k=>[peek(k).smokes,`${peek(k).smokes}<br>${fmt(k,{weekday:'short'})}`]),Math.max(1,...week().map(k=>peek(k).smokes)),'Сигареты')}</section>
  <section><h2>Тренд за 30 дней</h2>${lineChart([...Array(30)].map((_,i)=>add(ui.date,i-29)).filter(k=>db.days[k]).map(k=>[db.days[k].smokes,fmt(k,{day:'numeric',month:'short'})]),'#ff4500','Сигареты')}</section>
  <section><h2>Дни без дыма</h2>${heat(k=>db.days[k]&&!db.days[k].smokes?1:0,'#c2f261')}</section>
  <section><button data-a="smokeset" style="width:100%">Лимит и цена сигареты</button></section>`;
},
grow(){
  const d=peek(ui.date),month=ui.date.slice(0,7),money=db.money.filter(m=>m.date.startsWith(month)),bal=money.reduce((a,m)=>a+m.sum,0);
  return head('Рост <s>// я</s>','обучение · привычки · цели')+
  `<section><h2>Фокус-таймер</h2><div class="flex">${[15,25,50].map(m=>`<button class="grow out" data-a="focus" data-v="${m}">${m} мин</button>`).join('')}</div><p class="lb" style="margin-top:8px">Минуты сами добавятся в обучение</p></section>
  <section><h2>Обучение сегодня</h2><div class="flex"><span class="grow mono">${d.study} / ${db.set.study} мин</span><button data-a="study" data-v="-15">−15</button><button data-a="study" data-v="15">+15</button><button data-a="study" data-v="30">+30</button></div><div class="bar"><i style="width:${d.study/db.set.study*100}%"></i></div></section>
  <section><h2>Обучение · неделя, мин</h2>${chart(week().map(k=>[peek(k).study,fmt(k,{weekday:'short'})]),Math.max(db.set.study,...week().map(k=>peek(k).study)),'Минуты')}</section>
  <section><h2>Привычки · 7 дней</h2>${db.habits.map(h=>`<div class="row"><div class="grow">${esc(h.title)}</div>${week().map(k=>`<button data-a="habit" data-v="${h.id}" data-i2="${k}" class="${h.done.includes(k)?'on':''}" style="width:30px;padding:0;min-height:34px;font-size:10px">${+k.slice(8)}</button>`).join('')}<button class="x" data-a="del" data-l="habits" data-v="${h.id}">✕</button></div>`).join('')}
   <form class="flex" data-f="habit" style="margin-top:8px"><input name="title" class="grow" placeholder="Новая привычка" required><button class="on">+</button></form></section>
  <section><h2>Цели</h2>${db.goals.map(g=>`<div class="row"><div class="grow">${esc(g.title)} · ${g.pct}%<div class="bar" style="--c:var(--lime)"><i style="width:${g.pct}%"></i></div></div><button data-a="goal" data-v="${g.id}" data-i2="-10">−</button><button data-a="goal" data-v="${g.id}" data-i2="10">+</button><button class="x" data-a="del" data-l="goals" data-v="${g.id}">✕</button></div>`).join('')}
   <form class="flex" data-f="goal" style="margin-top:8px"><input name="title" class="grow" placeholder="Новая цель" required><button class="on">+</button></form></section>
  <section><h2>Деньги за месяц · баланс ${bal.toLocaleString('ru-RU')} ₽</h2>${money.map(m=>`<div class="row"><div class="grow">${esc(m.title)}</div><span class="mono ${m.sum>0?'lime':'acc'}">${m.sum>0?'+':''}${m.sum.toLocaleString('ru-RU')}</span><button class="x" data-a="del" data-l="money" data-v="${m.id}">✕</button></div>`).join('')}
   <form class="flex" data-f="money" style="margin-top:8px"><input name="title" placeholder="На что / откуда" required style="flex:1 1 100%"><input name="sum" inputmode="decimal" placeholder="Сумма" required class="grow"><select name="sign"><option value="-1">Расход</option><option value="1">Доход</option></select><button class="on">+</button></form></section>
  <section><h2>Достижения</h2><div class="tiles" style="--n:2">${badges(stats()).map(([n,text,v,goal])=>`<div class="tile badge ${v>=goal?'got':''}"><b>${v>=goal?'★':'☆'}</b>${n}<span class="lb">${text} · ${Math.min(v,goal)}/${goal}</span><div class="bar" style="--c:var(--lime)"><i style="width:${v/goal*100}%"></i></div></div>`).join('')}</div></section>
  <section><h2>Резервная копия</h2><div class="flex"><button class="grow" data-a="export">Сохранить</button><button class="grow" data-a="import">Восстановить</button></div></section>`;
}};

function foods(){return {...db.custom,...FOODS}}
function found(){
  const q=ui.q.toLowerCase();
  const local=Object.entries(foods()).filter(([n])=>n.toLowerCase().includes(q));
  return local.concat(ui.off).map(([n,v])=>`<button data-a="eat" data-v="${esc(n)}">${esc(n)} <span class="lb">${Math.round(v[0])} ккал/100 г</span></button>`).join('')||'<button disabled>Ничего не найдено</button>';
}
const fromOff=p=>{const n=p.nutriments||{},g=k=>num(n[k+'_100g']);
  return p.product_name&&n['energy-kcal_100g']!==undefined?[p.product_name,[g('energy-kcal'),g('proteins'),g('fat'),g('carbohydrates'),g('vitamin-d')*1e6,g('iron')*1e3,g('magnesium')*1e3,g('potassium')*1e3]]:null};
async function off(url){
  try{const r=await fetch(url);if(!r.ok) throw 0;const j=await r.json();
    ui.off=(j.products||(j.product?[j.product]:[])).map(fromOff).filter(Boolean);
    if(!ui.off.length) alert('Ничего не найдено');
  }catch(e){alert('Не удалось получить данные из Open Food Facts. Проверьте интернет.')}
  render();
}
const ask=(q,v)=>{const a=prompt(q,v);return a===null||a.trim()===''?null:a.trim()};
const askNum=(q,o,k)=>{const a=ask(q,o[k]);if(a!==null)o[k]=num(a)};

const A={
  move:v=>ui.date=add(ui.date,+v), today:()=>ui.date=iso(new Date()),
  type:v=>day().type=v, transport:v=>day().transport=v,
  block:v=>{const d=day();d.done[v]?delete d.done[v]:d.done[v]=1},
  watch:()=>{const d=day();askNum('Шаги',d,'steps');askNum('Активные ккал',d,'akcal');askNum('Минуты нагрузки',d,'mins')},
  paste:async()=>{try{const m=(await navigator.clipboard.readText()).replace(/\s/g,"").split(";");if(m.length!==3) throw 0;const d=day();[d.steps,d.akcal,d.mins]=m.map(x=>Math.round(num(x)));save();render()}catch(e){alert('В буфере должно быть три числа: шаги; ккал; минуты')}},
  ask:v=>ui.ask=v,
  skip:v=>{removal(v).skip.push(ui.date);ui.ask=''},
  stop:v=>{removal(v).from=ui.date;ui.ask=''},
  drop:v=>{db.tasks=db.tasks.filter(t=>t.id!==v);ui.ask=''},
  focus:v=>startTimer('focus',+v*60),
  edit:()=>ui.edit=true, menu:v=>ui.menu=+v,
  effort:(v,el)=>{const d=day();(d.effort||(d.effort={}))[el.dataset.i2]=v},
  plan:v=>{const all=foods();for(const [n,g] of menu(ui.menu).meals.find(m=>m[0]===v)[1])day().food.push({id:uid(),name:n,meal:v,g,n:all[n].map(x=>x*g/100)})},
  foodtab:v=>ui.food=v,
  eat:v=>{const n=foods()[v]||(ui.off.find(x=>x[0]===v)||[])[1];if(!n||!ui.grams)return;day().food.push({id:uid(),name:v,meal:ui.meal,g:ui.grams,n:n.map(x=>x*ui.grams/100)})},
  unfood:v=>{const d=day();d.food=d.food.filter(x=>x.id!==v)},
  off:()=>{if(ui.q.trim())off('https://world.openfoodfacts.org/cgi/search.pl?json=1&search_simple=1&action=process&page_size=15&search_terms='+encodeURIComponent(ui.q))},
  barcode:()=>{const c=ask('Введите цифры штрихкода','');if(c)off(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(c)}.json`)},
  own:()=>{const n=ask('Название продукта','');if(!n)return;const a=ask('На 100 г: ккал белки жиры углеводы (через пробел)','');if(!a)return;const v=a.split(/\s+/).map(num);db.custom[n]=[0,1,2,3,4,5,6,7].map(i=>v[i]||0)},
  goals:()=>{for(const [k,l] of [['kcal','Калории в день'],['p','Белки, г'],['f','Жиры, г'],['c','Углеводы, г'],['water','Вода, мл']])askNum(l,db.set,k)},
  water:v=>{const d=day();d.water=Math.max(0,d.water+ +v)},
  fridge:v=>db.fridge=db.fridge.includes(v)?db.fridge.filter(x=>x!==v):[...db.fridge,v],
  split:v=>ui.split=v, range:v=>ui.range=+v, equip:v=>ui.equip=v,
  weight:()=>askNum('Вес, кг',day(),'weight'),
  set:(v,el)=>{const d=day(),i=el.dataset.i2,s=d.sets[v]||{};if(s[i])delete s[i];else startTimer('rest',v[0]==='c'&&v!=='c1'&&v!=='c2'?60:90),s[i]={w:num(document.getElementById('w-'+v).value),r:num(document.getElementById('r-'+v).value)};Object.keys(s).length?d.sets[v]=s:delete d.sets[v]},
  smoke:v=>{const d=day();d.smokes=Math.max(0,d.smokes+ +v)},
  smokeset:()=>{askNum('Лимит сигарет в день',db.set,'limit');askNum('Цена одной сигареты, ₽',db.set,'price')},
  study:v=>{const d=day();d.study=Math.max(0,d.study+ +v)},
  habit:(v,el)=>{const h=db.habits.find(x=>x.id===v),k=el.dataset.i2;h.done=h.done.includes(k)?h.done.filter(x=>x!==k):[...h.done,k]},
  goal:(v,el)=>{const g=db.goals.find(x=>x.id===v);g.pct=Math.min(100,Math.max(0,g.pct+ +el.dataset.i2))},
  del:(v,el)=>{if(confirm('Удалить?'))db[el.dataset.l]=db[el.dataset.l].filter(x=>x.id!==v)},
  export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download=`regime-${iso(new Date())}.json`;a.click()},
  import:()=>{const f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=()=>f.files[0].text().then(t=>{const x=JSON.parse(t);if(!x.days||!x.set)throw 0;if(confirm('Заменить текущие данные?')){db=merge(x);save();render()}}).catch(()=>alert('Это не файл копии'));f.click()}
};
const F={
  profile:f=>{const p={sex:f.sex,age:num(f.age),height:num(f.height),weight:num(f.weight),act:num(f.act),goal:f.goal};
    db.profile=p;const c=calc(p);Object.assign(db.set,{kcal:c.kcal,p:c.p,f:c.f,c:c.c,water:c.water});
    const t=iso(new Date());(db.days[t]||(db.days[t]=blankDay(t))).weight=p.weight;ui.edit=false},
  task:f=>{if(f.to<=f.from){alert('Конец должен быть позже начала');return false}
    db.tasks.push({id:uid(),date:ui.date,title:f.title,from:f.from,to:f.to,days:WD.map(w=>w[0]).filter(n=>f['d'+n])})},
  habit:f=>db.habits.push({id:uid(),title:f.title,done:[]}),
  goal:f=>db.goals.push({id:uid(),title:f.title,pct:0}),
  money:f=>{const s=num(f.sum);if(s)db.money.push({id:uid(),title:f.title,sum:s*+f.sign,date:ui.date})}
};
const app=document.getElementById('app');
const TABS=[['day','День'],['food','Питание'],['fit','Форма'],['smoke','Дым'],['grow','Рост']];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOVING='.arc,.bar i,.chart i,.tank>div';
const prop=el=>el.matches('.arc')?'strokeDashoffset':el.matches('.bar i')?'width':'height';
let shown='';
function render(){
  const y=scrollY,key=ui.tab+ui.date+ui.split+ui.food,enter=key!==shown;shown=key;
  const old=[...app.querySelectorAll(MOVING)].map(el=>el.style[prop(el)]);
  app.innerHTML=V[ui.tab]();
  document.getElementById('nav').innerHTML=TABS.map(([v,l])=>`<button data-tab="${v}" class="${ui.tab===v?'on':''}">${l}</button>`).join('');
  app.className=enter?'enter':'';
  scrollTo(0,y);
  if(calm) return;
  app.querySelectorAll(MOVING).forEach((el,i)=>{
    const p=prop(el),to=el.style[p];
    const from=!enter&&old[i]!==undefined?old[i]:el.matches('.arc')?el.getAttribute('stroke-dasharray'):'0%';
    if(from!==to) el.animate([{[p]:from},{[p]:to}],{duration:enter?900:450,easing:'cubic-bezier(.2,.8,.2,1)'});
  });
}
function burst(x,y){
  if(calm) return;
  for(let i=0;i<14;i++){
    const e=document.body.appendChild(document.createElement('span'));
    e.className='spark';e.style.cssText=`left:${x}px;top:${y}px;background:${i%2?'#ff4500':'#c2f261'}`;
    const a=i/14*Math.PI*2,r=30+Math.random()*30;
    e.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(.2)`,opacity:0}],{duration:600,easing:'ease-out'}).onfinish=()=>e.remove();
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.tab){ui.tab=b.dataset.tab;if(ui.tab==='fit')ui.split=nextSplit();render();scrollTo(0,0);return}
  const a=b.dataset.a;if(!a)return;
  const fresh=['block','set','habit'].includes(a)&&!/\b(ok|on)\b/.test(b.className)||a==='water'&&+b.dataset.v>0;
  if(fresh) burst(e.clientX,e.clientY);
  A[a](b.dataset.v,b);save();render();
});
app.addEventListener('submit',e=>{e.preventDefault();if(F[e.target.dataset.f](Object.fromEntries(new FormData(e.target)))===false)return;save();render()});
app.addEventListener('input',e=>{const i=e.target.dataset.i,v=e.target.value;
  if(i==='all')e.target.form.querySelectorAll('.wd input[name]').forEach(c=>c.checked=e.target.checked);
  if(i==='note'){day().note=v;save()}
  if(i==='meal')ui.meal=v;
  if(i==='grams')ui.grams=num(v);
  if(i==='q'){ui.q=v;ui.off=[];document.getElementById('found').innerHTML=found()}
});
render();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');

// таймер хранит время окончания, поэтому не сбивается при сворачивании
const TKEY='regime.timer';
let timer=null,audio=null;
try{timer=JSON.parse(localStorage.getItem(TKEY))}catch(e){}
const box=document.body.appendChild(document.createElement('div'));
box.id='timer';box.hidden=true;
box.innerHTML='<div><span class="lb"></span><b class="mono"></b></div><button>Стоп</button><i></i>';
const keep=()=>{try{localStorage.setItem(TKEY,JSON.stringify(timer))}catch(e){}};
function startTimer(kind,sec){
  if(timer&&timer.kind==='focus'){if(kind==='rest')return;credit((timer.total-(timer.end-Date.now())/1000)/60)}
  timer={kind,total:sec,end:Date.now()+sec*1000,date:iso(new Date())};keep();
  try{audio=audio||new AudioContext();audio.resume()}catch(e){}
  tick();
}
function credit(min){
  const m=Math.floor(Math.min(min,timer.total/60));if(m<1)return;
  const d=db.days[timer.date]||(db.days[timer.date]=blankDay(timer.date));d.study+=m;save();
}
function stopTimer(done){
  if(timer.kind==='focus')credit(done?timer.total/60:(timer.total-(timer.end-Date.now())/1000)/60);
  if(done){
    try{const o=audio.createOscillator();o.connect(audio.destination);o.frequency.value=880;o.start();o.stop(audio.currentTime+.4)}catch(e){}
    burst(innerWidth/2,innerHeight-130);
  }
  timer=null;keep();box.hidden=true;render();
}
function tick(){
  if(!timer)return;
  const left=Math.ceil((timer.end-Date.now())/1000);
  if(left<=0)return stopTimer(true);
  box.hidden=false;
  box.querySelector('span').textContent=timer.kind==='rest'?'Отдых':'Фокус';
  box.querySelector('b').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
  box.querySelector('i').style.width=left/timer.total*100+'%';
}
box.querySelector('button').onclick=e=>{e.stopPropagation();stopTimer(false)};
setInterval(tick,500);tick();
// снег в новогодние дни
(()=>{const n=new Date(),m=n.getMonth(),d=n.getDate();
  if(calm||!(m===11&&d>=20||m===0&&d<=7))return;
  for(let i=0;i<28;i++){const f=document.body.appendChild(document.createElement('span'));f.className='snow';f.textContent='•';
    f.style.cssText=`left:${Math.random()*100}%;font-size:${8+Math.random()*12}px;animation-duration:${7+Math.random()*9}s;animation-delay:${-Math.random()*16}s`}
})();
