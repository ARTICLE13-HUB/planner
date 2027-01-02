'use strict';
// название: [ккал, белки, жиры, углеводы, D3 мкг, железо мг, магний мг, калий мг] на 100 г, значения приблизительные
const FOODS={'Куриная грудка':[165,31,3.6,0,.1,1,29,256],'Говядина нежирная':[187,26,9,0,.1,2.6,22,320],'Яйца куриные':[155,13,11,1.1,2,1.8,12,138],
'Овсянка (сухая)':[389,17,7,66,0,4.7,177,429],'Гречка (сухая)':[343,13,3.4,72,0,2.2,231,460],'Рис (сухой)':[365,7,.7,80,0,.8,25,115],
'Картофель':[77,2,.1,17,0,.8,23,421],'Лосось':[208,20,13,0,11,.3,27,363],'Творог 5%':[121,17,5,1.8,0,.3,23,110],'Молоко 2,5%':[52,2.9,2.5,4.7,0,.1,11,150],
'Банан':[89,1.1,.3,23,0,.3,27,358],'Яблоко':[52,.3,.2,14,0,.1,5,107],'Хлеб':[250,9,3,48,0,2.5,50,200],'Помидор':[18,.9,.2,3.9,0,.3,11,237],'Огурец':[15,.7,.1,3.6,0,.3,13,147],'Масло оливковое':[884,0,100,0,0,.6,0,1]};
const BASE={"🥩 Мясо и птица": "Куриное бедро,185,21,11,0;Куриный фарш,143,17,8,0;Индейка филе,115,24,1.5,0;Свинина,259,17,21,0;Фарш говяжий,254,17,20,0;Печень куриная,119,17,5,1;Сосиски,266,11,24,2;Колбаса докторская,257,13,22,1.5;Ветчина,145,18,8,1;Бекон,541,37,42,1", "🐟 Рыба": "Минтай,72,16,1,0;Треска,82,18,.7,0;Горбуша,142,20,6.5,0;Скумбрия,205,19,14,0;Тунец консервированный,116,26,1,0;Сельдь,158,18,9,0;Креветки,99,24,.3,0;Крабовые палочки,95,6,1,15", "🥛 Молочное": "Кефир 1%,40,3,1,4;Йогурт натуральный,60,4,3,4.7;Греческий йогурт,73,9,2,4;Творог обезжиренный,71,16,.5,2;Сметана 15%,162,2.6,15,3.6;Сливки 10%,118,3,10,4;Сыр твёрдый,356,25,28,1;Моцарелла,280,28,17,3;Фета,264,14,21,4;Масло сливочное,717,.9,81,.1", "🌾 Крупы и хлеб": "Макароны (сухие),371,13,1.5,75;Булгур (сухой),342,12,1.3,76;Киноа (сухая),368,14,6,64;Перловка (сухая),354,10,1.2,78;Пшено (сухое),378,11,4,73;Мука пшеничная,364,10,1,76;Хлеб ржаной,259,8.5,3.3,48;Лаваш,275,9,1.2,56;Хлебцы,366,11,3,73;Гранола,471,10,20,64", "🫘 Бобовые": "Чечевица (сухая),353,25,1,60;Фасоль консервированная,99,7,.5,17;Нут (сухой),364,19,6,61;Горошек консервированный,69,4,.4,12;Кукуруза консервированная,86,3,1.2,19;Тофу,76,8,4.8,1.9", "🥦 Овощи и грибы": "Лук,40,1.1,.1,9;Морковь,41,.9,.2,10;Капуста,25,1.3,.1,6;Брокколи,34,2.8,.4,7;Цветная капуста,25,1.9,.3,5;Перец болгарский,31,1,.3,6;Кабачок,17,1.2,.3,3;Баклажан,25,1,.2,6;Свёкла,43,1.6,.2,10;Тыква,26,1,.1,7;Шпинат,23,2.9,.4,3.6;Салат,15,1.4,.2,2.9;Чеснок,149,6,.5,33;Шампиньоны,22,3.1,.3,3.3;Квашеная капуста,19,.9,.1,4", "🍓 Фрукты и ягоды": "Апельсин,47,.9,.1,12;Мандарин,53,.8,.3,13;Груша,57,.4,.1,15;Киви,61,1.1,.5,15;Виноград,69,.7,.2,18;Клубника,32,.7,.3,8;Черника,57,.7,.3,14;Лимон,29,1.1,.3,9;Авокадо,160,2,15,9;Финики,282,2.5,.4,75;Курага,241,3.4,.5,63;Изюм,299,3,.5,79", "🥜 Орехи и прочее": "Грецкий орех,654,15,65,14;Миндаль,579,21,50,22;Арахис,567,26,49,16;Арахисовая паста,588,25,50,20;Семечки,584,21,51,20;Мёд,304,.3,0,82;Сахар,387,0,0,100;Тёмный шоколад,546,5,31,61;Масло подсолнечное,884,0,100,0;Майонез,680,1,75,.6;Кетчуп,101,1.7,.1,25;Соевый соус,53,8,.6,5", "🍲 Готовые блюда": "Гречка варёная,110,4,1,21;Рис варёный,130,2.7,.3,28;Макароны варёные,158,6,.9,31;Борщ,49,2.2,2,6;Щи,32,1.5,1.5,3.5;Куриный суп,36,3,1.5,2.5;Плов,190,7,9,21;Пельмени,248,12,12,23;Вареники с картошкой,148,4,3,27;Котлета домашняя,250,15,17,9;Оливье,198,5,16,8;Винегрет,77,1.6,4,8;Сырники,220,14,10,18;Блины,233,6,12,26;Пицца,266,11,10,33;Шаурма,215,11,11,19"};
const CATS={'Из моего списка':['Куриная грудка','Говядина нежирная','Яйца куриные','Овсянка (сухая)','Гречка (сухая)','Рис (сухой)','Картофель','Лосось','Творог 5%','Молоко 2,5%','Банан','Яблоко','Хлеб','Помидор','Огурец','Масло оливковое']};
const MORE={"🥩 Мясо и птица": "Куриные крылья,222,19,16,0;Куриное филе варёное,153,30,3,0;Утка,337,19,28,0;Баранина,294,25,21,0;Телятина,172,24,8,0;Кролик,183,21,11,0;Печень говяжья,135,20,3.6,4;Сердце куриное,153,16,9,1;Шашлык свиной,280,23,21,1;Стейк говяжий,250,26,16,0;Сало,797,2.4,89,0;Колбаса копчёная,455,17,42,1;Салями,378,22,31,2;Буженина,233,15,19,0;Тушёнка говяжья,232,17,18,0;Нагетсы,296,15,19,16", "🐟 Рыба": "Сёмга слабосолёная,202,23,12,0;Форель,148,21,7,0;Карп,127,18,6,0;Щука,84,18,1,0;Судак,84,18,1,0;Камбала,90,16,3,0;Хек,86,17,2,0;Кальмар,92,18,1.4,3;Мидии,86,12,2,4;Икра красная,263,32,14,1;Шпроты,363,17,32,0;Сардины в масле,208,25,11,0;Роллы,150,6,4,23", "🥛 Молочное": "Молоко 3,2%,60,2.9,3.2,4.7;Молоко 1,5%,44,2.9,1.5,4.8;Ряженка 4%,67,2.8,4,4.2;Простокваша,59,3,3.2,4.1;Творог 9%,159,17,9,2;Сырок глазированный,407,8.5,27,32;Йогурт фруктовый,95,3.5,3,13;Сметана 20%,206,2.8,20,3.2;Сгущёнка,320,7,8.5,56;Сыр плавленый,257,17,19,4;Брынза,260,18,20,1;Пармезан,392,36,26,3;Мороженое пломбир,227,3.5,15,20;Протеин сывороточный,380,75,6,8", "🌾 Крупы и хлеб": "Манка (сухая),360,13,1,73;Ячневая крупа (сухая),324,10,1.3,66;Кускус (сухой),376,13,.6,77;Хлопья кукурузные,357,7,.4,84;Мюсли,352,10,6,66;Батон,262,7.5,3,51;Хлеб цельнозерновой,247,13,3.4,41;Булочка сдобная,339,8,9,55;Круассан,406,8,21,46;Сушки,339,11,1.3,71;Печенье овсяное,437,6.5,14,71;Печенье,417,7.5,10,74;Пряники,366,6,5,75;Гречневая лапша,336,14,1,71;Крахмал,343,0,0,85", "🫘 Бобовые": "Горох (сухой),298,21,2,49;Фасоль (сухая),298,21,2,47;Соя (сухая),381,35,17,17;Хумус,166,8,10,14;Чечевица варёная,116,9,.4,20;Фасоль стручковая,31,1.8,.2,7", "🥦 Овощи и грибы": "Редис,16,.7,.1,3.4;Зелень (укроп петрушка),40,3,.6,7;Лук зелёный,32,1.8,.2,7;Сельдерей,16,.7,.2,3;Пекинская капуста,16,1.2,.2,3;Брюссельская капуста,43,3.4,.3,9;Помидоры черри,18,.9,.2,3.9;Огурцы солёные,11,.8,.1,1.7;Оливки,115,.8,11,6;Батат,86,1.6,.1,20;Белые грибы,34,3.7,1.7,1;Вешенки,33,3.3,.4,6;Кабачковая икра,119,1.9,9,8;Корейская морковь,134,1.2,9,12", "🍓 Фрукты и ягоды": "Персик,39,.9,.3,10;Абрикос,48,1.4,.4,11;Слива,46,.7,.3,11;Черешня,63,1.1,.2,16;Малина,52,1.2,.7,12;Смородина,56,1.4,.4,14;Арбуз,30,.6,.2,8;Дыня,34,.8,.2,8;Ананас,50,.5,.1,13;Манго,60,.8,.4,15;Гранат,83,1.7,1.2,19;Хурма,70,.6,.2,19;Грейпфрут,42,.8,.1,11;Клюква,46,.4,.1,12;Чернослив,240,2.2,.4,64", "🥜 Орехи и прочее": "Кешью,553,18,44,30;Фундук,628,15,61,17;Фисташки,560,20,45,28;Кокосовая стружка,660,7,65,24;Молочный шоколад,535,8,30,59;Конфеты шоколадные,500,5,28,57;Вафли,510,6,28,60;Торт,380,5,20,46;Халва,523,12,30,54;Варенье,263,.4,.1,65;Ореховая паста сладкая,539,6,31,58;Чипсы,536,7,35,53;Сухарики,390,11,12,62;Горчица,143,7,6,14;Томатная паста,82,4,.5,19;Сок апельсиновый,45,.7,.2,10;Кола,42,0,0,11;Квас,27,.2,0,6;Компот,60,.2,0,15;Кофе с молоком,58,2,2,8;Чай с сахаром,28,0,0,7;Пиво,43,.5,0,3.6;Энергетик,45,0,0,11", "🍲 Готовые блюда": "Яичница,196,13,15,1;Омлет,154,11,11,2;Каша овсяная на молоке,102,3.2,4,14;Каша манная,98,3,3,15;Картофельное пюре,106,2,4,15;Картофель жареный,192,3,10,23;Картофель фри,312,3.4,15,41;Гречка с мясом,160,10,6,17;Рис с курицей,150,10,4,19;Макароны по-флотски,220,10,10,23;Гуляш,150,13,9,4;Тефтели,190,11,11,12;Голубцы,120,7,7,8;Перец фаршированный,100,6,5,9;Курица жареная,250,26,16,0;Отбивная свиная,305,20,21,9;Рыба жареная,190,17,11,6;Солянка,70,5,4,3;Окрошка,60,2.5,3,6;Гороховый суп,66,4,2,9;Лапша куриная,48,3,1.5,6;Сельдь под шубой,208,8,17,6;Цезарь с курицей,190,12,13,7;Крабовый салат,180,6,12,12;Хачапури,290,12,13,31;Беляш,305,11,17,27;Чебурек,278,9,15,28;Пирожок с капустой,235,6,9,33;Бургер,265,13,12,26;Хот-дог,290,10,17,25;Манты,220,11,10,22;Хинкали,235,11,12,21;Бутерброд с колбасой,290,11,16,26;Бутерброд с сыром,320,12,18,28;Запеканка творожная,180,13,7,17"};
for(const src of [BASE,MORE])for(const [cat,str] of Object.entries(src))CATS[cat]=(CATS[cat]||[]).concat(str.split(';').map(x=>{const p=x.split(','),v=p.splice(-4),n=p.join(',');FOODS[n]=[...v.map(Number),0,0,0,0];return n}));
const RECIPES=[["🍳", "Омлет с помидорами", 15, [["Яйца куриные", 165], ["Молоко 2,5%", 50], ["Помидор", 100], ["Масло оливковое", 5]], "Взбейте яйца с молоком, вылейте на помидоры, готовьте под крышкой 7 минут."], ["🥪", "Яичница с тостом", 10, [["Яйца куриные", 110], ["Хлеб", 60], ["Помидор", 100]], "Поджарьте яйца, подсушите хлеб, добавьте помидор."], ["🥣", "Овсянка с бананом", 10, [["Овсянка (сухая)", 60], ["Молоко 2,5%", 200], ["Банан", 100]], "Сварите овсянку на молоке 5 минут, сверху банан."], ["🥞", "Банановые блинчики", 15, [["Банан", 100], ["Яйца куриные", 110], ["Овсянка (сухая)", 30]], "Разомните всё вместе и жарьте небольшие блинчики."], ["🧀", "Сырники", 25, [["Творог 5%", 200], ["Яйца куриные", 55], ["Мука пшеничная", 30], ["Масло подсолнечное", 10]], "Замесите, сформуйте, обжарьте по 4 минуты с каждой стороны."], ["🍨", "Творог с ягодами", 5, [["Творог 5%", 200], ["Клубника", 100], ["Мёд", 10]], "Смешайте в миске."], ["🥤", "Протеиновый смузи", 5, [["Кефир 1%", 250], ["Банан", 100], ["Творог обезжиренный", 100]], "Взбейте блендером."], ["🍗", "Курица с гречкой", 30, [["Куриная грудка", 150], ["Гречка (сухая)", 70], ["Огурец", 150], ["Масло оливковое", 5]], "Отварите гречку, обжарьте курицу, подайте с огурцом."], ["🥘", "Курица с рисом и овощами", 35, [["Куриная грудка", 150], ["Рис (сухой)", 70], ["Морковь", 60], ["Лук", 50], ["Масло подсолнечное", 10]], "Обжарьте лук и морковь с курицей, добавьте рис и воду, тушите 20 минут."], ["🍝", "Паста с курицей", 25, [["Макароны (сухие)", 80], ["Куриная грудка", 120], ["Сливки 10%", 60], ["Чеснок", 5]], "Отварите пасту, обжарьте курицу, добавьте сливки и чеснок."], ["🍝", "Паста болоньезе", 35, [["Макароны (сухие)", 80], ["Фарш говяжий", 120], ["Помидор", 150], ["Лук", 50]], "Обжарьте фарш с луком, добавьте помидоры, тушите 15 минут."], ["🐟", "Лосось с картофелем", 35, [["Лосось", 130], ["Картофель", 250], ["Лимон", 20], ["Масло оливковое", 5]], "Запеките при 200° около 25 минут."], ["🐠", "Минтай с овощами", 30, [["Минтай", 200], ["Морковь", 80], ["Лук", 60], ["Помидор", 100], ["Масло подсолнечное", 10]], "Тушите овощи 10 минут, добавьте рыбу и готовьте ещё 15."], ["🥗", "Салат с тунцом", 10, [["Тунец консервированный", 100], ["Огурец", 120], ["Помидор", 120], ["Яйца куриные", 55], ["Масло оливковое", 10]], "Нарежьте и заправьте маслом."], ["🥗", "Греческий салат", 10, [["Огурец", 120], ["Помидор", 150], ["Перец болгарский", 80], ["Фета", 60], ["Масло оливковое", 10]], "Крупно нарежьте, сверху сыр и масло."], ["🥑", "Тост с авокадо и яйцом", 10, [["Хлеб ржаной", 60], ["Авокадо", 70], ["Яйца куриные", 55]], "Разомните авокадо на тосте, сверху яйцо."], ["🥩", "Говядина с рисом", 50, [["Говядина нежирная", 150], ["Рис (сухой)", 70], ["Помидор", 120], ["Лук", 50]], "Тушите мясо с луком и помидорами 40 минут, рис отдельно."], ["🍄", "Гречка с грибами", 30, [["Гречка (сухая)", 80], ["Шампиньоны", 200], ["Лук", 60], ["Масло подсолнечное", 10]], "Обжарьте грибы с луком и смешайте с гречкой."], ["🥔", "Картошка с грибами", 35, [["Картофель", 300], ["Шампиньоны", 200], ["Лук", 60], ["Масло подсолнечное", 15]], "Обжарьте картофель, затем добавьте грибы и лук."], ["🍲", "Суп из чечевицы", 35, [["Чечевица (сухая)", 60], ["Морковь", 60], ["Лук", 50], ["Помидор", 100], ["Масло оливковое", 5]], "Обжарьте овощи, добавьте чечевицу и воду, варите 25 минут."], ["🍜", "Куриный суп", 40, [["Куриная грудка", 100], ["Картофель", 100], ["Морковь", 50], ["Лук", 40], ["Макароны (сухие)", 25]], "Сварите бульон, добавьте овощи, в конце макароны."], ["🌯", "Лаваш с курицей", 15, [["Лаваш", 80], ["Куриная грудка", 120], ["Помидор", 80], ["Огурец", 80], ["Йогурт натуральный", 40]], "Заверните начинку и подсушите на сковороде."], ["🍚", "Рис с яйцом и горошком", 20, [["Рис (сухой)", 70], ["Яйца куриные", 110], ["Горошек консервированный", 80], ["Соевый соус", 10]], "Обжарьте готовый рис с яйцом и горошком."], ["🦐", "Паста с креветками", 20, [["Макароны (сухие)", 80], ["Креветки", 120], ["Чеснок", 8], ["Масло оливковое", 10]], "Обжарьте креветки с чесноком и смешайте с пастой."], ["🥦", "Запеканка с брокколи", 35, [["Брокколи", 200], ["Яйца куриные", 110], ["Молоко 2,5%", 80], ["Сыр твёрдый", 30]], "Залейте брокколи смесью и запекайте 25 минут."], ["🌶", "Фасоль с фаршем", 30, [["Фасоль консервированная", 150], ["Фарш говяжий", 100], ["Помидор", 120], ["Лук", 50]], "Обжарьте фарш, добавьте остальное и тушите 15 минут."], ["🦃", "Индейка с булгуром", 30, [["Индейка филе", 150], ["Булгур (сухой)", 70], ["Перец болгарский", 100], ["Масло оливковое", 5]], "Обжарьте индейку с перцем, булгур отварите."], ["🥬", "Тушёная капуста с курицей", 40, [["Капуста", 300], ["Куриное бедро", 120], ["Морковь", 60], ["Лук", 50]], "Обжарьте курицу, добавьте овощи и тушите 30 минут."]];
const PLAN={
 work:[['07:00','07:15','Подъём, стакан воды','FIXED'],['07:30','08:30','Завтрак и сборы','FIXED'],['08:45','09:45','Обучение','STUDY'],['10:00','19:00','Работа','WORK'],['13:00','13:30','Обед','FIXED'],['20:00','20:30','Ужин','FIXED'],['23:00','23:15','Отбой','FIXED']],
 train:[['08:00','08:15','Подъём, стакан воды','FIXED'],['08:30','09:00','Завтрак','FIXED'],['10:00','11:00','Тренировка','GYM'],['11:30','13:00','Обучение','STUDY'],['13:00','13:30','Обед','FIXED'],['19:00','19:30','Ужин','FIXED'],['23:00','23:15','Отбой','FIXED']],
 rest:[['09:00','09:15','Подъём, стакан воды','FIXED'],['09:30','10:00','Завтрак','FIXED'],['11:00','12:00','Обучение','STUDY'],['13:00','13:30','Обед','FIXED'],['15:00','18:00','Свободное время','LIFE'],['23:00','23:15','Отбой','FIXED']],
 heal:[['09:00','09:15','Подъём, стакан воды','FIXED'],['10:00','10:40','Прогулка','LIFE'],['11:00','11:20','Растяжка','GYM'],['13:00','13:30','Обед','FIXED'],['16:00','16:30','Чтение','STUDY'],['22:30','22:45','Отбой','FIXED']]};
// упражнение: id, название, инвентарь, подходы, повторы
const SPLITS={
 'А':[['a1','Жим гантелей лёжа на полу','Гантели',4,10],['a2','Тяга гантели в наклоне','Гантели',4,10],['a3','Подтягивания','Турник',3,6],['c3','Отжимания','Вес тела',3,10],['a4','Степпер','Степпер',1,15]],
 'Б':[['b1','Румынская тяга с гантелями','Гантели',4,10],['b2','Жим гантелей стоя','Гантели',4,10],['b3','Махи гирей','Гиря',3,15],['b4','Подтягивания обратным хватом','Турник',3,6],['c3','Отжимания','Вес тела',3,10]],
 'В':[['c1','Гоблет-присед с гирей','Гиря',4,8],['c2','Выпады с гантелями','Гантели',4,8],['c3','Отжимания','Вес тела',3,10],['c4','Планка, секунды','Вес тела',3,30]]};

const KEY='regime.v1';
const blank=()=>({fitdays:[1,3,5],days:{},tasks:[],habits:[],goals:[],money:[],custom:{},fridge:[],removed:{},todo:[],plans:null,week:['rest','work','work','work','work','work','rest'],balance:{},name:'',theme:'night',profile:null,set:{kcal:2500,p:170,f:80,c:250,water:2500,study:60,steps:8000,limit:10,price:12}});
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
let ui={adj:{},pday:0,undoPlan:'',planNote:'',tpl:false,sel:null,view:'day',pick:null,undo:'',period:7,ex:'',fq:'',rq:'',ready:false,open:-1,cat:'Из моего списка',menu:0,edit:false,tab:'day',date:iso(new Date()),split:'А',equip:'Все',range:30,food:'diary',meal:'Завтрак',grams:100,q:'',off:[]};

const blankDay=k=>({type:db.week[new Date(k+'T12:00').getDay()],transport:'car',done:{},sets:{},food:[],water:0,steps:0,akcal:0,mins:0,study:0,smokes:0,weight:0,note:''});
const example=t=>PLAN[t].map((b,i)=>({id:t+i,from:b[0],to:b[1],title:b[2],tag:b[3]}));
// прошлые дни хранят копию распорядка, чтобы правки шаблона не меняли историю
function freeze(type,list){const today=iso(new Date());for(const [k,d] of Object.entries(db.days))if(k<today&&d.type===type&&!d.snap)d.snap=list.map(b=>({...b}))}
function initPlans(){if(db.plans)return;Object.keys(PLAN).forEach(t=>freeze(t,example(t)));db.plans={work:[],train:[],rest:[],heal:[]};save()}
const peek=k=>db.days[k]||blankDay(k);
const day=()=>db.days[ui.date]||(db.days[ui.date]=blankDay(ui.date));

function schedule(k){
  const d=peek(k);
  const base=(d.snap&&k<iso(new Date())?d.snap:db.plans[d.type]).map(b=>({...b}));
  const wd=new Date(k+'T12:00').getDay();
  const own=db.tasks.filter(t=>t.days&&t.days.length?k>=t.date&&t.days.includes(wd):t.date===k).map(t=>({...t,tag:t.tag||'TASK',own:true}));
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
const setText=(id,x)=>id==='a4'?x.r+' мин':x.w+'×'+x.r;
const nextSplit=()=>{const names=Object.keys(SPLITS),k=Object.keys(db.days).filter(k=>k<iso(new Date())&&Object.keys(db.days[k].sets).length).sort().at(-1);
  if(!k)return 'А';const id=Object.keys(db.days[k].sets).find(x=>x!=='c3')||'c3',i=names.findIndex(n=>SPLITS[n].some(e=>e[0]===id));return names[(i+1)%names.length]};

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

const STAPLE=['Масло оливковое','Масло подсолнечное','Чеснок','Лимон','Соевый соус'];
const low=x=>String(x).toLowerCase().replace(/ё/g,'е');
function fridgeList(){
  const q=low(ui.fq);
  const names=Object.entries(CATS).filter(([c])=>!c.includes('Готовые')).flatMap(x=>x[1]);
  const list=q?names.filter(n=>low(n).includes(q)):[...new Set([...db.fridge,...RECIPES.flatMap(r=>r[3].map(i=>i[0]))])].filter(n=>!STAPLE.includes(n));
  return list.slice(0,q?20:60).map(n=>`<button class="chip ${db.fridge.includes(n)?'on':''}" data-a="fridge" data-v="${n}">${n}</button>`).join('')||'<span class="lb">Нет такого продукта</span>';
}
function recipeList(){
  const q=low(ui.rq),all=foods();
  const rows=RECIPES.map((r,id)=>{const miss=r[3].map(i=>i[0]).filter(n=>!STAPLE.includes(n)&&!db.fridge.includes(n));return {r,id,miss,have:r[3].length-miss.length}})
    .filter(x=>!q||low(x.r[1]+' '+x.r[3].map(i=>i[0]).join(' ')).includes(q))
    .filter(x=>!ui.ready||!x.miss.length)
    .sort((a,b)=>db.fridge.length?a.miss.length-b.miss.length||b.have-a.have:0);
  return rows.map(({r:[e,name,min,ing,how],id,miss})=>{const t=i=>Math.round(ing.reduce((a,[n,g])=>a+all[n][i]*g/100,0));
    return `<article class="recipe ${miss.length?'':'ready'}"><button class="rhead" data-a="open" data-v="${id}" aria-expanded="${ui.open===id}"><span class="emo">${e}</span><span class="grow"><b>${name}</b><span class="lb">${min} мин · ${t(0)} ккал · белок ${t(1)} г</span><span class="${miss.length?'lb':'lime'}">${miss.length?'Не хватает: '+miss.join(', '):'✓ Всё есть'}</span></span></button>${ui.open===id?`<div class="rbody">${ing.map(([n,g])=>`<div class="flex between"><span>${n}</span><span class="mono lime">${g} г</span></div>`).join('')}<p style="margin:10px 0">${how}</p><button class="on" data-a="cook" data-v="${id}" style="width:100%">Съел: добавить в дневник</button></div>`:''}</article>`}).join('')||'<span class="lb">Ничего не найдено</span>';
}
function fridgeView(){
  const web='https://yandex.ru/search/?text='+encodeURIComponent('рецепт из '+(db.fridge.join(', ')||ui.rq||'простых продуктов'));
  return `<section><h2>Что есть дома · выбрано ${db.fridge.length}</h2><input data-i="fq" placeholder="Найти продукт" value="${esc(ui.fq)}" style="width:100%"><div class="flex" id="fridge" style="margin-top:8px">${fridgeList()}</div>${db.fridge.length?'<button data-a="clear" style="margin-top:8px">Очистить</button>':''}</section>
  <section><h2>Рецепты</h2><input data-i="rq" placeholder="Название или продукт" value="${esc(ui.rq)}" style="width:100%"><div class="flex" style="margin:8px 0"><button class="grow ${ui.ready?'on':''}" data-a="ready">Только из того, что есть</button></div><div id="recipes">${recipeList()}</div>
  <p style="margin-top:12px"><a href="${web}" target="_blank" rel="noopener">Искать ещё рецепты в интернете →</a></p></section>`;
}

// ---------- итоги ----------
const span=(end,n)=>[...Array(n)].map((_,i)=>add(end,i-n+1));
function totals(keys){
  const t={done:0,planned:0,work:0,study:0,sets:0,reps:0,volume:0,workouts:0,steps:0,stepDays:0,kcal:0,prot:0,foodDays:0,smokes:0,days:0};
  for(const k of keys){const d=db.days[k];if(!d)continue;t.days++;
    const list=schedule(k);t.planned+=list.length;
    list.filter(b=>d.done[b.id]).forEach(b=>{t.done++;if(b.tag==='WORK')t.work+=(mins(b.to)-mins(b.from))/60});
    t.study+=d.study/60;t.smokes+=d.smokes;
    const sets=Object.entries(d.sets).flatMap(([id,o])=>Object.values(o).map(x=>id==='a4'?{w:0,r:0}:x));if(sets.length)t.workouts++;
    sets.forEach(x=>{t.sets++;t.reps+=x.r;t.volume+=x.w*x.r});
    if(d.steps){t.steps+=d.steps;t.stepDays++}
    if(d.food.length){t.foodDays++;t.kcal+=d.food.reduce((a,x)=>a+x.n[0],0);t.prot+=d.food.reduce((a,x)=>a+x.n[1],0)}
  }
  t.pct=t.planned?t.done/t.planned*100:0;return t;
}
const nice=n=>Math.round(n*10)/10;
function diff(now,was,less){
  const d=nice(now-was);
  if(!was)return '<span class="lb">не с чем сравнить</span>';
  if(!d)return '<span class="lb">без изменений</span>';
  return `<span class="${(d<0)===!!less?'lime':'acc'}">${d>0?'▲ +':'▼ '}${d.toLocaleString('ru-RU')}</span>`;
}
const stat=(label,value,delta)=>`<div class="tile"><span class="lb">${label}</span><b>${value}</b><small>${delta}</small></div>`;
const short=k=>fmt(k,{day:'numeric',month:'short'});
function weightCard(keys){
  const all=Object.keys(db.days).filter(k=>db.days[k].weight&&k<=ui.date).sort();
  const pts=all.filter(k=>k>=keys[0]).map(k=>[db.days[k].weight,short(k)]);
  const first=all.length?db.days[all[0]].weight:0,cur=all.length?db.days[all.at(-1)].weight:0,target=db.set.target||0,waist=Object.keys(db.days).filter(k=>db.days[k].waist&&k<=ui.date).sort();
  // темп по записям за последние 28 дней, только если между ними не меньше недели
  const recent=all.filter(k=>k>=add(ui.date,-28));
  const gap=recent.length>1?(new Date(recent.at(-1))-new Date(recent[0]))/864e5:0;
  const rate=gap>=7?(cur-db.days[recent[0]].weight)/gap*7:null;
  let goal='Задайте целевой вес, чтобы видеть, сколько осталось';
  let progress=0;
  if(target&&cur){
    const left=nice(cur-target);progress=Math.abs(first-target)<.05?(Math.abs(left)<.05?1:0):clamp((first-cur)/(first-target));
    const weeks=rate&&Math.sign(rate)===-Math.sign(left)&&Math.abs(rate)>.05?Math.ceil(Math.abs(left/rate)):0;
    goal=Math.abs(left)<.05?'Цель достигнута 🎉':`До цели ${Math.abs(left)} кг`+(weeks&&weeks<200?` · при таком темпе около ${weeks} нед.`:'');
  }
  return `<section><h2>Вес и тело</h2><div class="tiles">${tile(cur||'—','Сейчас, кг')}${tile(cur?(cur>first?'+':'')+nice(cur-first):'—','С начала, кг')}${tile(rate===null?'—':(rate>0?'+':'')+nice(rate),'Кг в неделю')}</div>
  ${lineChart(pts,'#c2f261','Вес')}<div class="bar" style="--c:var(--lime)"><i style="width:${progress*100}%"></i></div><p class="lb" style="margin-top:6px">${goal}</p>
  ${rate!==null&&cur&&rate<-cur*.01?'<p class="acc">Вес уходит быстрее 1% в неделю. Это слишком резко: увеличьте калории или посоветуйтесь с врачом.</p>':''}
  ${lineChart(waist.filter(k=>k>=keys[0]).map(k=>[db.days[k].waist,short(k)]),'#ffb800','Талия, см')}
  <div class="flex" style="margin-top:10px"><button class="grow" data-a="weight">+ Вес</button><button class="grow" data-a="waist">+ Талия</button><button class="grow out" data-a="target">Цель${target?': '+target+' кг':''}</button></div></section>`;
}
function exerciseCard(){
  const rows=[...new Map(Object.values(SPLITS).flat().map(e=>[e[0],e])).values()].map(([id,name,eq])=>{
    const h=Object.keys(db.days).filter(k=>k<=ui.date&&db.days[k].sets[id]).sort().map(k=>{const a=Object.values(db.days[k].sets[id]);return {k,w:Math.max(...a.map(x=>x.w)),r:Math.max(...a.map(x=>x.r)),total:a.reduce((q,x)=>q+x.r,0)}});
    if(!h.length)return '';
    const weighted=h.some(x=>x.w>0),val=x=>weighted?x.w:x.total,unit=weighted?'кг':id==='c4'?'сек':id==='a4'?'мин':'повт';
    const best=Math.max(...h.map(val)),start=val(h[0]),now=val(h.at(-1)),up=nice(now-start);
    return `<div class="ex"><button class="rhead" data-a="exopen" data-v="${id}" aria-expanded="${ui.ex===id}"><span class="grow"><b>${name}</b><span class="lb">${h.length} трен. · рекорд ${best} ${unit}${weighted?' × '+Math.max(...h.filter(x=>x.w===best).map(x=>x.r)):''}</span></span><span class="${up>0?'lime':up<0?'acc':'lb'}">${up>0?'+':''}${up} ${unit}</span></button>${ui.ex===id?`<div>${lineChart(h.slice(-20).map(x=>[val(x),short(x.k)]),'#ff2d6f',name)}</div>`:''}</div>`}).join('');
  return `<section><h2>Упражнения · нажмите, чтобы увидеть график</h2>${rows||'<span class="lb">Отметьте подходы во вкладке «Форма», и здесь появится прогресс</span>'}</section>`;
}

// ---------- приветствие, темы ----------
const THEMES=[['night','Ночь','#ff4500'],['sunset','Закат','#ffb02e'],['ocean','Океан','#35d0ff'],['forest','Лес','#8be05a'],['berry','Ягоды','#ff5ca8'],['violet','Космос','#a78bff']];
function hello(d){
  const h=new Date().getHours(),g=h<5?'Доброй ночи':h<12?'Доброе утро':h<18?'Добрый день':'Добрый вечер';
  return `<section><div class="flex between"><button class="hi" data-a="name">${g}${db.name?', '+esc(db.name):''}</button><span style="font-size:34px">${h>=6&&h<19?'☀️':'🌙'}</span></div>
  <h2 style="margin-top:12px">Настроение</h2><div class="moods">${['😞','🙁','😐','🙂','😄'].map((e,i)=>`<button data-a="mood" data-v="${i+1}" class="${d.mood===i+1?'on':''}" aria-label="${i+1} из 5">${e}</button>`).join('')}</div>
  <div class="flex between" style="margin-top:12px"><span>😴 Сон: <b>${d.sleep||0} ч</b></span><span><button data-a="sleep" data-v="-0.5">−</button> <button data-a="sleep" data-v="0.5">+</button></span></div>
  <h2 style="margin-top:14px">Оформление</h2><div class="swatches">${THEMES.map(([id,n,c])=>`<button data-a="theme" data-v="${id}" class="sw ${db.theme===id?'sel':''}" data-t="${id}" style="--sw:${c}">${n}</button>`).join('')}</div></section>`;
}
// ---------- неделя с перетаскиванием ----------
const HOUR=40;
const hhmm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const monday=k=>add(k,-((new Date(k+'T12:00').getDay()+6)%7));
function lanes(list){ // пересекающиеся дела ставим рядом
  const out=[],ends=[];let group=[],end=0;
  const close=()=>{group.forEach(x=>x.n=ends.length);group=[];ends.length=0};
  for(const b of list){const a=mins(b.from),z=Math.max(mins(b.to),a+30);
    if(a>=end)close();
    let i=ends.findIndex(e=>e<=a);if(i<0)i=ends.length;ends[i]=z;end=Math.max(end,z);
    const x={b,a,z,i};group.push(x);out.push(x)}
  close();return out;
}
function weekView(){
  const days=span(add(monday(ui.date),6),7),lists=days.map(schedule);
  const first=Math.min(6,...lists.flat().map(b=>Math.floor(mins(b.from)/60))),today=iso(new Date());
  let picked='';
  const cols=days.map((k,n)=>{const d=peek(k);return `<div class="col-day" data-day="${k}">${lanes(lists[n]).map(({b,a,z,i,n:count})=>{
    const sel=ui.pick&&ui.pick.id===b.id&&ui.pick.date===k;if(sel)picked=pickCard(b,k,days);
    return `<div class="ev ${b.tag} ${d.done[b.id]?'done':''} ${sel?'sel':''}" role="button" tabindex="0" data-id="${b.id}" data-day="${k}" aria-label="${esc(b.title)} ${b.from}" style="top:${(a/60-first)*HOUR}px;height:${(z-a)/60*HOUR-2}px;left:${Math.min(i,2)*30}%;width:${100-Math.min(i,2)*30}%;z-index:${i+1}">${esc(b.title)}</div>`}).join('')}</div>`}).join('');
  return `<section class="weekbox"><p class="lb">Удерживайте дело и тяните на другой день или время. Нажатие открывает действия.</p>
  <div class="whead"><span></span>${days.map(k=>`<button data-a="goday" data-v="${k}" class="${k===today?'on':''}">${fmt(k,{weekday:'short'})}<b>${+k.slice(8)}</b></button>`).join('')}</div>
  <div class="wgrid" style="height:${(24-first)*HOUR}px"><div class="hours">${[...Array(24-first)].map((_,i)=>`<span style="top:${i*HOUR}px">${first+i}</span>`).join('')}</div>${cols}</div></section>`+picked+
  (ui.undo?'<section><button class="out" data-a="undo" style="width:100%">↩ Отменить перенос</button></section>':'');
}
function pickCard(b,k,days){
  return `<section class="pick"><h2>Выбрано</h2><b style="font-size:19px">${esc(b.title)}</b><div class="lb">${fmt(k,{weekday:'long',day:'numeric'})} · ${b.from}–${b.to}</div>
  <div class="flex" style="margin-top:10px"><button class="grow on" data-a="evdone">${peek(k).done[b.id]?'Снять отметку':'Выполнено'}</button><button data-a="shift" data-v="-15">−15 мин</button><button data-a="shift" data-v="15">+15 мин</button></div>
  <div class="wd7">${days.map(x=>`<button data-a="today2" data-v="${x}" class="${x===k?'on':''}" aria-label="Перенести на ${x}">${fmt(x,{weekday:'short'})}</button>`).join('')}</div></section>`;
}
// перенос только этого раза: повторы и пункты распорядка на других днях не меняются
function moveEvent(id,from,to,start){
  const b=schedule(from).find(x=>x.id===id);if(!b)return;
  const len=Math.max(15,mins(b.to)-mins(b.from));
  start=Math.max(0,Math.min(1439-len,Math.round(start/15)*15));
  if(from===to&&start===mins(b.from))return;
  ui.undo=JSON.stringify([db.tasks,db.removed,db.days]);
  const done=peek(from).done[id];
  let t=db.tasks.find(x=>x.id===id&&!(x.days&&x.days.length));
  if(!t){(db.removed[id]||(db.removed[id]={skip:[]})).skip.push(from);t={id:uid(),title:b.title,tag:b.tag};db.tasks.push(t)}
  if(done)delete db.days[from].done[id];
  Object.assign(t,{date:to,from:hhmm(start),to:hhmm(start+len),days:[]});
  if(done)(db.days[to]||(db.days[to]=blankDay(to))).done[t.id]=1;
  if(ui.pick)ui.pick={id:t.id,date:to};
  save();
}
// ---------- колесо баланса ----------
const SPHERES=[['Здоровье','#ff5a5a'],['Работа','#ff9f1a'],['Деньги','#ffd21a'],['Учёба','#8be05a'],['Семья','#35d0ff'],['Друзья','#5a8cff'],['Отдых','#a78bff'],['Я','#ff5ca8']];
function wheel(){
  const pt=(r,a)=>`${(150+r*Math.cos(a)).toFixed(1)} ${(150+r*Math.sin(a)).toFixed(1)}`,step=Math.PI/4;
  const petals=SPHERES.map(([n,c],i)=>{const r=(db.balance[n]||5)*9.5,a=i*step-Math.PI/2,z=a+step;return `<path d="M150 150L${pt(r,a)}A${r} ${r} 0 0 1 ${pt(r,z)}Z" fill="${c}" opacity=".85"/><text x="${150+120*Math.cos(a+step/2)}" y="${154+120*Math.sin(a+step/2)}" text-anchor="middle">${n}</text>`}).join('');
  return `<section><h2>Колесо баланса</h2><svg class="wheel" viewBox="-10 0 320 300" role="img" aria-label="Колесо баланса"><circle cx="150" cy="150" r="95" fill="none" stroke="#ffffff22"/><circle cx="150" cy="150" r="47" fill="none" stroke="#ffffff18"/>${petals}</svg>
  ${SPHERES.map(([n,c])=>`<label class="slide"><span>${n}</span><input type="range" min="1" max="10" value="${db.balance[n]||5}" data-i="bal" data-n="${n}" style="accent-color:${c}"><b>${db.balance[n]||5}</b></label>`).join('')}</section>`;
}

// ---------- мои цели ----------
const goalPct=g=>g.steps&&g.steps.length?Math.round(g.steps.filter(x=>x.done).length/g.steps.length*100):g.pct;
function goalsView(){
  return db.goals.map(g=>{const p=goalPct(g),steps=g.steps||[];return `<section><div class="flex between"><b style="font-size:19px" class="grow">${esc(g.title)}</b><span class="mono lime">${p}%</span><button class="x" data-a="del" data-l="goals" data-v="${g.id}" aria-label="Удалить цель">✕</button></div>
  <div class="bar" style="--c:var(--lime)"><i style="width:${p}%"></i></div>
  <h2 style="margin-top:12px">Что буду делать</h2><textarea data-i="gplan" data-g="${g.id}" placeholder="Напишите своими словами">${esc(g.plan||'')}</textarea>
  <label class="flex" style="margin-top:8px"><span class="lb">Срок</span><input type="date" data-i="gdue" data-g="${g.id}" value="${g.due||''}" class="grow"></label>
  <h2 style="margin-top:12px">Шаги</h2>${steps.map(x=>`<div class="row ${x.done?'ok':''}"><button class="chk ${x.done?'ok':''}" data-a="step" data-v="${g.id}" data-i2="${x.id}">[${x.done?'×':' '}]</button><div class="grow t">${esc(x.title)}</div><button class="x" data-a="unstep" data-v="${g.id}" data-i2="${x.id}" aria-label="Удалить шаг">✕</button></div>`).join('')}
  <form class="flex" data-f="step" style="margin-top:8px"><input type="hidden" name="goal" value="${g.id}"><input name="title" class="grow" placeholder="Новый шаг" required><button class="on">+</button></form>
  ${steps.length?'':`<div class="flex" style="margin-top:8px"><span class="lb grow">Без шагов прогресс отмечается вручную</span><button data-a="goal" data-v="${g.id}" data-i2="-10">−</button><button data-a="goal" data-v="${g.id}" data-i2="10">+</button></div>`}</section>`}).join('')+
  `<section><h2 class="acc">Новая цель</h2><form class="flex" data-f="goal"><input name="title" class="grow" placeholder="Название цели" required><button class="on">Добавить</button></form></section>`;
}

const TYPES=[['work','Работа'],['train','Трени­ровка'],['rest','Выход­ной'],['heal','Восста­новление']];
const TYPE={work:'Работа',train:'Тренировка',rest:'Выходной',heal:'Восстановление'};
const CAT={LIFE:'Личное',WORK:'Работа',STUDY:'Учёба',GYM:'Спорт',FIXED:'Важное',TASK:'Дело'};
const catOptions=cur=>['LIFE','WORK','STUDY','GYM','FIXED'].map(c=>`<option value="${c}" ${c===cur?'selected':''}>${CAT[c]}</option>`).join('');
function templateEditor(type){
  const list=db.plans[type];
  return `<section class="hero"><h2>Шаблон: ${TYPE[type]}</h2><p class="lb">Эти дела появляются сами, когда вы выбираете такой день.</p>
  ${list.map(b=>`<div class="tpl"><input data-tpl="title" data-id="${b.id}" value="${esc(b.title)}" aria-label="Дело" class="wide"><input type="time" data-tpl="from" data-id="${b.id}" value="${b.from}" aria-label="Начало"><input type="time" data-tpl="to" data-id="${b.id}" value="${b.to}" aria-label="Конец"><select data-tpl="tag" data-id="${b.id}" aria-label="Тип">${catOptions(b.tag)}</select><button class="x" data-a="tpldel" data-v="${b.id}" aria-label="Удалить">✕</button></div>`).join('')}
  <form data-f="tpl" class="tpl new"><input name="title" placeholder="Новое дело" required class="wide"><input type="time" name="from" required aria-label="Начало"><input type="time" name="to" required aria-label="Конец"><select name="tag" aria-label="Тип">${catOptions('LIFE')}</select><button class="on wide">Добавить в шаблон</button></form>
  ${list.length?'':'<button data-a="tplex" style="width:100%;margin-top:8px">Вставить пример и переделать под себя</button>'}
  <h2 style="margin-top:16px">Обычно по дням недели</h2><div class="weekmap">${[1,2,3,4,5,6,0].map((n,i)=>`<label><span>${['пн','вт','ср','чт','пт','сб','вс'][i]}</span><select data-wd="${n}">${TYPES.map(([v])=>`<option value="${v}" ${db.week[n]===v?'selected':''}>${TYPE[v]}</option>`).join('')}</select></label>`).join('')}</div>
  <button class="on" data-a="tpl" style="width:100%;margin-top:12px">Готово</button></section>`;
}
// ---------- дневник ----------
function diaryView(d){
  const list=schedule(ui.date).filter(b=>d.done[b.id]),sets=setsOf(d),kcal=Math.round(d.food.reduce((a,x)=>a+x.n[0],0));
  const facts=[list.length&&`✓ дел: ${list.length}`,sets&&`🏋️ подходов: ${sets}`,d.study&&`📚 учёба: ${d.study} мин`,kcal&&`🍽 ${kcal} ккал`,d.steps&&`👟 ${d.steps} шагов`].filter(Boolean);
  const past=Object.keys(db.days).filter(k=>k!==ui.date&&(db.days[k].diary||db.days[k].note)).sort().reverse().slice(0,30);
  return `<section class="hero"><h2>Что я сделал за день</h2><textarea data-i="diary" rows="8" placeholder="Что сделал, что получилось, что перенести на завтра">${esc(d.diary||d.note||'')}</textarea>
  <div class="flex" style="margin-top:8px">${facts.map(f=>`<span class="fact">${f}</span>`).join('')||'<span class="lb">Отмеченное за день появится здесь</span>'}</div>
  ${list.length?`<div style="margin-top:12px">${list.map(b=>`<div class="row"><span class="mono lime">${b.from}</span><span class="grow">${esc(b.title)}</span></div>`).join('')}</div>`:''}</section>
  <section><h2>Прошлые записи</h2>${past.map(k=>`<button class="entry" data-a="entry" data-v="${k}"><b>${fmt(k,{day:'numeric',month:'long',weekday:'short'})}</b><span>${esc((db.days[k].diary||db.days[k].note).slice(0,160))}</span></button>`).join('')||'<span class="lb">Пока записей нет</span>'}</section>`;
}
// ---------- порция: выбор граммов ----------
const PIECE={'Яйца куриные':55,'Банан':120,'Яблоко':170,'Апельсин':180,'Мандарин':80,'Помидор':100,'Огурец':100,'Хлеб':30,'Хлеб ржаной':35,'Сосиски':50,'Котлета домашняя':80,'Сырники':60,'Блины':50,'Мёд':12,'Сахар':7,'Масло сливочное':10,'Масло оливковое':10,'Масло подсолнечное':10,'Картофель':100};
const sheet=document.body.appendChild(document.createElement('div'));sheet.id='sheet';sheet.hidden=true;
const per100=()=>{if(!ui.sel)return null;if(ui.sel.id){const x=day().food.find(f=>f.id===ui.sel.id);return x&&{name:x.name,n:x.n.map(v=>v*100/x.g)}}
  const n=foods()[ui.sel.name]||(ui.off.find(x=>x[0]===ui.sel.name)||[])[1];return n&&{name:ui.sel.name,n}};
const nums=n=>[['ккал',0],['белки',1],['жиры',2],['углев.',3]].map(([l,i])=>tile(Math.round(n[i]*ui.grams/100),l)).join('');
function drawSheet(){
  const f=ui.tab==='food'&&per100();sheet.hidden=!f;if(!f){sheet.innerHTML='';return}
  const piece=PIECE[f.name];
  sheet.innerHTML=`<div role="dialog" aria-label="${esc(f.name)}"><div class="flex between"><b class="grow" style="font-size:18px">${esc(f.name)}</b><button class="x" data-a="close" aria-label="Закрыть">✕</button></div>
  <div class="gram"><button data-a="gstep" data-v="-10">−10</button><label><input type="number" inputmode="numeric" data-s="grams" value="${ui.grams}" aria-label="Граммы"> г</label><button data-a="gstep" data-v="10">+10</button></div>
  <input type="range" min="5" max="600" step="5" value="${ui.grams}" data-s="range" aria-label="Граммы ползунком">
  <div class="flex">${[30,50,100,150,200,300].map(g=>`<button class="chip grow" data-a="gset" data-v="${g}">${g} г</button>`).join('')}</div>
  ${piece?`<div class="flex" style="margin-top:8px">${[1,2,3].map(q=>`<button class="chip grow" data-a="gset" data-v="${piece*q}">${q} шт</button>`).join('')}</div>`:''}
  <div class="tiles" style="--n:4;margin:12px 0" id="nums">${nums(f.n)}</div>
  <button class="on" data-a="addfood" style="width:100%;min-height:52px">${ui.sel.id?'Сохранить':'Добавить · '+ui.meal}</button></div>`;
}
sheet.addEventListener('input',e=>{const s=e.target.dataset.s;if(!s)return;ui.grams=Math.min(3000,num(e.target.value));
  sheet.querySelector(s==='range'?'[data-s=grams]':'[data-s=range]').value=ui.grams;sheet.querySelector('#nums').innerHTML=nums(per100().n)});
// ---------- своё фото на фоне ----------
const BG='regime.bg';
function applyBg(){let u='';try{u=localStorage.getItem(BG)||''}catch(e){}document.body.style.setProperty('--photo',u?`url(${u})`:'none');document.body.classList.toggle('photo',!!u)}
function pickBg(){const f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=()=>{const img=new Image();
  img.onload=()=>{const k=Math.min(1,1400/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(img.src);
    try{localStorage.setItem(BG,c.toDataURL('image/jpeg',.8));applyBg()}catch(e){alert('Не хватило места для фото. Выберите картинку поменьше.')}};
  img.onerror=()=>alert('Не удалось открыть картинку');img.src=URL.createObjectURL(f.files[0])};f.click()}

// ---------- авторасстановка по свободным окнам ----------
const DAY_START=420,DAY_END=1380,GAP=10;
const LENS=[[15,'15 минут'],[30,'30 минут'],[60,'1 час'],[90,'1,5 часа'],[120,'2 часа'],[180,'3 часа']];
const lenText=m=>(LENS.find(x=>x[0]===m)||[0,m+' мин'])[1];
function arrange(k){
  const now=new Date(),today=iso(now);if(k<today)return;
  let start=DAY_START;
  if(k===today)start=Math.max(start,Math.ceil((now.getHours()*60+now.getMinutes()+5)/15)*15);
  const busy=schedule(k).map(b=>[mins(b.from),Math.max(mins(b.to),mins(b.from)+5)]);
  const snap=JSON.stringify([db.tasks,db.todo]),left=[];let placed=0;
  for(const t of [...db.todo].sort((a,b)=>b.urgent-a.urgent)){
    let a=start;
    for(const [x,y] of [...busy].sort((p,q)=>p[0]-q[0]))if(x<a+t.len+GAP&&y+GAP>a)a=y+GAP;
    if(a+t.len>DAY_END){left.push(t);continue}
    busy.push([a,a+t.len]);placed++;
    db.tasks.push({id:uid(),date:k,title:t.title,from:hhmm(a),to:hhmm(a+t.len),days:[],urgent:t.urgent});
  }
  db.todo=left;
  ui.undoPlan=placed?snap:'';
  ui.planNote=`Расставлено: ${placed}.`+(left.length?` Не поместилось: ${left.length}, они остались в списке.`:'');
}
const unfinished=()=>{const today=iso(new Date()),from=add(today,-14);
  return db.tasks.filter(t=>!(t.days&&t.days.length)&&!t.moved&&t.date<today&&t.date>=from&&!peek(t.date).done[t.id]&&!db.removed[t.id])};
function todoCard(){
  const today=iso(new Date()),old=ui.date===today?unfinished():[];
  return (old.length?`<section class="hero"><h2>Не сделано раньше: ${old.length}</h2>${old.map(t=>`<div class="row"><div class="grow">${esc(t.title)}<div class="lb">${fmt(t.date,{day:'numeric',month:'short'})}</div></div><button data-a="carry" data-v="${t.id}">Перенести</button><button class="x" data-a="forget" data-v="${t.id}" aria-label="Не переносить">✕</button></div>`).join('')}<button class="on" data-a="carry" data-v="" style="width:100%;margin-top:12px">Перенести всё в список</button></section>`:'')+
  `<section><h2>Задачи без времени</h2>
  ${db.todo.map(t=>`<div class="row"><div class="grow">${t.urgent?'🔥 ':''}${esc(t.title)}<div class="lb">${lenText(t.len)}</div></div><button class="x" data-a="tododel" data-v="${t.id}" aria-label="Удалить">✕</button></div>`).join('')}
  <form class="flex" data-f="todo" style="margin-top:8px"><input name="title" placeholder="Что нужно сделать" required style="flex:1 1 100%"><select name="len" class="grow" aria-label="Сколько займёт">${LENS.map(([v,l])=>`<option value="${v}" ${v===60?'selected':''}>${l}</option>`).join('')}</select><label class="flex"><input type="checkbox" name="urgent" style="width:22px;min-height:22px"> Срочно</label><button class="on" aria-label="Добавить в список">+</button></form>
  ${db.todo.length?(ui.date>=today?'<button class="on" data-a="arrange" style="width:100%;margin-top:12px">✨ Расставить на этот день</button>':'<p class="lb">Расставить можно на сегодня или вперёд</p>'):''}
  ${ui.planNote?`<p class="lime" style="margin-top:8px">${ui.planNote}</p>`:''}
  ${ui.undoPlan?'<button data-a="unplan" style="width:100%;margin-top:8px">↩ Отменить расстановку</button>':''}</section>`;
}

// ---------- фигура и мышцы ----------
const BODY='M100 6C87 6 81 16 82 29C83 41 90 49 92 52L91 64C82 70 66 70 55 78C44 86 42 100 42 112C38 130 36 146 34 160C28 178 24 196 22 214C18 222 17 236 23 242C30 244 34 232 34 220C42 200 50 182 54 166C60 150 64 134 66 122C70 142 74 160 75 180C72 196 68 206 67 220C62 250 62 280 70 312C68 330 66 346 70 362C72 378 76 392 76 402C70 410 66 416 72 418L92 418C96 412 92 404 91 398C92 380 97 362 96 344C96 332 93 322 93 312C97 290 98 260 100 232Z';
const HEADP='M100 6C87 6 81 16 82 29C83 43 92 55 100 55C108 55 117 43 118 29C119 16 113 6 100 6Z';
const FIG={front:[["back","M92 58L91 66L76 74L97 74L97 62Z"],["sh","M74 76C60 74 46 84 45 100C44 108 46 114 48 116C56 110 60 98 66 90C70 84 76 80 78 78Z"],["chest","M98 78C86 75 74 80 68 92C63 102 64 112 70 118C80 124 92 122 98 114Z"],["bi","M48 119C54 113 63 106 65 113C66 126 61 144 53 158C47 162 41 158 40 150C40 138 44 128 48 119Z"],["fore","M39 162C46 166 52 164 52 170C48 186 40 204 33 216L25 213C27 196 32 178 39 162Z"],["abs","M98 122L86 124Q83 129 85 135L98 136Z"],["abs","M98 139L86 141Q83 146 85 152L98 153Z"],["abs","M98 156L86 158Q83 163.5 85 170L98 171Z"],["abs","M98 174L85 173Q82 196 98 214Z"],["abs","M71 122C74 128 80 130 81 134C79 150 80 166 82 184L76 192C76 170 73 146 71 122Z"],["quad","M73 208C66 228 64 262 70 292C72 300 76 304 78 298C76 270 76 240 82 214Z"],["quad","M84 216C78 240 77 268 82 298C86 302 89 296 90 286C94 262 93 238 88 220Z"],["quad","M97 236C92 250 94 270 90 290C86 300 84 306 90 308C96 298 97 270 97 236Z"],["calf","M72 320C68 336 70 356 76 374C80 366 80 340 78 320Z"],["calf","M88 320C94 330 95 346 90 366C86 356 85 336 88 320Z"]],back:[["back","M98 54L92 62L90 68L70 76C82 82 90 100 98 132Z"],["sh","M68 77C54 76 45 88 45 104C45 110 46 114 48 116C56 108 62 96 76 86Z"],["back","M68 94C76 90 86 104 96 136L96 162C84 158 74 146 70 130C67 118 66 104 68 94Z"],["tri","M48 119C55 110 64 102 65 114C66 128 62 142 54 158L48 150L43 156C39 146 42 132 48 119Z"],["fore","M39 162C46 166 52 164 52 170C48 186 40 204 33 216L25 213C27 196 32 178 39 162Z"],["back","M98 150L86 160Q82 178 86 192L98 198Z"],["glute","M97 198C86 192 72 198 69 214C68 230 76 240 86 240C94 240 98 232 98 224Z"],["ham","M71 244C66 262 68 288 74 306L80 300C76 282 76 262 80 244Z"],["ham","M83 245C80 264 82 286 86 304C92 296 95 268 96 244C92 248 87 248 83 245Z"],["calf","M80 316C72 322 68 340 74 356C78 362 82 358 83 352Z"],["calf","M85 316C94 322 96 340 90 356C87 362 84 358 84 350Z"]]};
const MUS={a1:['chest','tri'],a2:['back','bi'],a3:['back','bi','fore'],c3:['chest','tri'],a4:['quad','glute','calf'],b1:['ham','glute'],b2:['sh','tri'],b3:['glute','ham'],b4:['back','bi','fore'],c1:['quad','glute'],c2:['quad','glute'],c4:['abs']};
// [код, название, подходов в неделю по программе]
const GROUPS=[['chest','Грудь',10],['back','Спина',10],['sh','Плечи',4],['bi','Бицепс',6],['tri','Трицепс',8],['abs','Пресс',3],['quad','Квадрицепсы',8],['ham','Задняя часть бедра',6],['glute','Ягодицы',8]];
const musSets=keys=>{const o={};for(const k of keys)for(const [id,x] of Object.entries((db.days[k]||{sets:{}}).sets))for(const g of MUS[id]||[])o[g]=(o[g]||0)+Object.keys(x).length;return o};
const half2=(cls,p,extra='')=>`<path class="${cls}"${extra} d="${p}"/><path class="${cls}"${extra} transform="matrix(-1 0 0 1 200 0)" d="${p}"/>`;
let litBefore={};
function figure(side,lit,want={}){
  const base=half2('fb',BODY)+`<path class="fb" d="${HEADP}"/>`+FIG[side].map(([g,p])=>half2(want[g]?'fm fp':'fm',p)).join('');
  const hot=FIG[side].filter(([g])=>lit[g]).map(([g,p])=>half2(litBefore[g]?'fh':'fh new',p,` style="opacity:${Math.min(1,.65+lit[g]*.07)}"`)).join('');
  return `<figure><svg viewBox="12 0 176 424" role="img" aria-label="${side==='front'?'Мышцы спереди':'Мышцы сзади'}"><g filter="url(#steel)">${base}</g>${hot?`<g filter="url(#lava)">${hot}</g>`:''}</svg><figcaption>${side==='front'?'спереди':'сзади'}</figcaption></figure>`;
}
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="met" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#aab6c6"/><stop offset=".5" stop-color="#667284"/><stop offset="1" stop-color="#333b48"/></linearGradient>
<linearGradient id="hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".5" stop-color="#ff6a00"/><stop offset="1" stop-color="#c92400"/></linearGradient>
<filter id="steel" x="-10%" y="-5%" width="120%" height="110%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="b"/><feSpecularLighting in="b" surfaceScale="6" specularConstant="1" specularExponent="18" lighting-color="#e8f2ff" result="s"><feDistantLight azimuth="225" elevation="42"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k2="1" k3=".85"/></filter>
<filter id="lava" x="-30%" y="-15%" width="160%" height="130%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="b"/><feSpecularLighting in="b" surfaceScale="5" specularConstant=".9" specularExponent="16" lighting-color="#ffe6a0" result="s"><feDistantLight azimuth="225" elevation="45"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k2="1" k3=".8" result="l"/><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="gl"/><feMerge><feMergeNode in="gl"/><feMergeNode in="l"/></feMerge></filter></defs></svg>`;
const LAKE=(()=>{let n=7;const rnd=()=>(n=(n*73+41)%997)/997;
  const ridge=(y,a,c,col)=>`<path fill="${col}" d="M0 320 ${[...Array(c+1)].map((_,i)=>`L${Math.round(i*400/c)} ${Math.round(y-rnd()*a)}`).join(' ')} L400 320Z"/>`;
  const land=ridge(200,150,9,'#5d7596')+ridge(250,110,12,'#3b506d')+ridge(285,60,16,'#27394f')+[...Array(80)].map((_,i)=>{const h=Math.round(14+rnd()*24*(i<24||i>56?1:.4));return `<path fill="#12202c" d="M${i*5} ${318-h}l6 ${h}h-12Z"/>`}).join('');
  return `<svg class="lake" viewBox="0 0 400 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16233c"/><stop offset="1" stop-color="#93abc6"/></linearGradient><linearGradient id="lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48607d" stop-opacity=".3"/><stop offset="1" stop-color="#080d15"/></linearGradient></defs><rect width="400" height="320" fill="url(#sky)"/>${land}<rect y="318" width="400" height="202" fill="#1b2a3d"/><g transform="matrix(1 0 0 -.6 0 509)" opacity=".5">${land}</g><rect y="318" width="400" height="202" fill="url(#lk)"/>${[...Array(16)].map((_,i)=>`<rect x="${Math.round(rnd()*340)}" y="${332+i*11}" width="${Math.round(30+rnd()*80)}" height="1" fill="#cfe0f5" opacity=".2"/>`).join('')}</svg>`})();
const ring100=v=>`<svg class="sc" viewBox="0 0 100 100" role="img" aria-label="Оценка дня ${v} из 100"><circle cx="50" cy="50" r="43" stroke="#ffffff33"/>${v?`<circle cx="50" cy="50" r="43" stroke="#ff6a00" stroke-linecap="round" stroke-dasharray="${270*v/100} 300" transform="rotate(-90 50 50)"/>`:''}<text x="50" y="61">${v}</text></svg>`;
const waterGoal=d=>db.set.water+(d.type==='train'?500:0);
const splitOf=d=>{const names=Object.keys(SPLITS),id=Object.keys(d.sets).filter(x=>Object.keys(d.sets[x]).length).find(x=>x!=='c3');return id?names.find(n=>SPLITS[n].some(e=>e[0]===id)):''};
function fitPlan(){
  const names=Object.keys(SPLITS),d=peek(ui.date),began=Object.values(d.sets).some(x=>Object.keys(x).length);
  let i0=names.indexOf(ui.split),used=0;
  return [0,1,2,3,4,5,6].map(i=>{const k=add(ui.date,i),train=db.fitdays.includes(new Date(k+'T12:00').getDay())||i===0&&began;
    if(!train)return {k,split:''};
    if(!used&&i)i0=names.indexOf(began?ui.split:nextSplit())+(began?1:0);
    return {k,split:names[(i0+used++)%names.length]}});
}
const splitGroups=s=>[...new Set(SPLITS[s].flatMap(e=>MUS[e[0]]))].filter(g=>GROUPS.some(x=>x[0]===g));
function dayList(p){
  const was=ui.date;ui.date=p.k;
  const rows=SPLITS[p.split].map(e=>{const t=plan(e);return `<div class="row"><div class="grow">${e[1]}</div><span class="mono">${e[0]==='a4'?t.r+' мин':t.n+' × '+t.r+(t.w?' · '+t.w+' кг':'')}</span></div>`}).join('');
  ui.date=was;return `<div class="dl">${rows}</div>`;
}
function fitScene(d){
  const all=SPLITS[ui.split],total=all.reduce((a,e)=>a+e[3],0),n=all.reduce((a,e)=>a+Object.keys(d.sets[e[0]]||{}).slice(0,e[3]).length,0);
  const days=fitPlan(),p=days[ui.pday],now=ui.pday===0,lit=now?musSets([ui.date]):{},week=musSets([0,1,2,3,4,5,6].map(i=>add(ui.date,-i)));
  const score=Math.round(n/total*80+clamp(d.water/waterGoal(d))*20);
  const next=all.find(e=>Object.keys(d.sets[e[0]]||{}).length<e[3]),nm=g=>GROUPS.find(x=>x[0]===g)?.[1].toLowerCase()||'';
  const dn=fmt(p.k,{weekday:'long'}),Dn=dn[0].toUpperCase()+dn.slice(1),head1=now&&ui.date===iso(new Date())?'Сегодня':Dn;
  const title=!now?`${Dn}<br><i>${p.split?'сплит '+p.split:'отдых'}.</i>`:n?(score>=100?'Всё сделано.':!next?'Тренировка<br><i>сделана.</i>':`Подходов: ${n}.<br><i>Дальше ${nm(MUS[next[0]][0])}.</i>`):`${head1}<br><i>${p.split?'сплит '+p.split:'отдых'}.</i>`;
  const groups=p.split?splitGroups(p.split):[],want=Object.fromEntries(groups.map(g=>[g,1]));
  const chips=days.map((x,i)=>`<button data-a="pday" data-v="${i}" class="${ui.pday===i?'on':''}" aria-label="${fmt(x.k,{weekday:'long',day:'numeric'})}: ${x.split?'сплит '+x.split:'отдых'}">${fmt(x.k,{weekday:'short'})}<b>${+x.k.slice(8)}</b><small>${x.split||'—'}</small></button>`).join('');
  const html=`<section class="scene">${LAKE}${DEFS}<div class="sh"><h1>${title}</h1>${now?ring100(score):''}</div><div class="days">${chips}</div><div class="figs">${figure('front',lit,want)}${figure('back',lit,want)}</div><div class="call">${p.split?'Тренируем: '+groups.map(nm).join(', '):'Отдых: мышцы восстанавливаются'}</div>${!now&&p.split?dayList(p):''}</section>`;
  if(now)litBefore=lit;
  return {html,week:`<section><h2>Мышцы за 7 дней</h2>${GROUPS.map(([g,name,t])=>`<div class="mg"><span>${name}</span><div class="bar"><i style="width:${clamp((week[g]||0)/t)*100}%"></i></div><em>${week[g]||0} из ${t}</em></div>`).join('')}</section>`};
}
function fuel(d){
  const goal=waterGoal(d),part=clamp(d.water/goal),y=66-part*58;
  return `<section class="water"><svg viewBox="0 0 60 70" aria-hidden="true"><defs><clipPath id="gl"><path d="M8 4h44l-6 62H14Z"/></clipPath></defs><rect x="0" y="${y}" width="60" height="${70-y}" fill="#2f8cff" clip-path="url(#gl)"/><path d="M8 4h44l-6 62H14Z" fill="none" stroke="#cfe6ff" stroke-width="2"/></svg><b>${d.water} из ${goal} мл</b><span class="lb">вода · 1 стакан = 250 мл</span><div class="flex"><button data-a="water" data-v="-250" aria-label="Убрать 250 мл">−250 мл</button><button data-a="water" data-v="250" class="grow">+1 стакан · 250 мл</button></div></section>`;
}
function exCard([id,name,eq,,r],d){
  const prev=Object.keys(db.days).filter(k=>k<ui.date&&db.days[k].sets[id]&&Object.keys(db.days[k].sets[id]).length).sort().at(-1);
  const t=plan(SPLITS[ui.split].find(e=>e[0]===id)),n=t.n,done=d.sets[id]||{};
  const last=ui.adj[id]||Object.values(done).at(-1)||t,eff=(d.effort||{})[id];
  const step=eq==='Гиря'?4:1;
  const field=(k,val,by,label)=>`<span class="st"><button data-a="adj" data-v="${id}" data-i2="${k}" data-by="${-by}" aria-label="${label}: меньше">−</button><input id="${k}-${id}" data-adj="${id}" inputmode="decimal" value="${val}" aria-label="${label}"><button data-a="adj" data-v="${id}" data-i2="${k}" data-by="${by}" aria-label="${label}: больше">+</button><small>${label}</small></span>`;
  const weighted=!['Вес тела','Турник','Степпер'].includes(eq);
  return `<div class="ex"><div><b>${name}</b><div class="lb">${eq} · диапазон ${r}–${t.top}${id==='a4'?' мин':''}${prev?` · прошлый раз ${Object.values(db.days[prev].sets[id]).map(x=>setText(id,x)).join(', ')}`:''}</div>
   <div class="today"><b class="lime">Сегодня: ${id==='a4'?t.r+' мин':n+' × '+t.r+(t.w?' · '+t.w+' кг':'')}</b><div class="lb">${t.why}</div></div>
   <div class="flex steps">${id==='a4'?`<input type="hidden" id="w-${id}" value="0">`+field('r',last.r,1,'мин'):field('w',last.w,step,weighted?'кг':'доп. кг')+field('r',last.r,1,'повт')}</div>
   <div class="pills">${[...Array(n)].map((_,i)=>{const x=done[i];return `<button data-a="set" data-v="${id}" data-i2="${i}" class="${x?'on':''}" aria-label="Подход ${i+1}">${x?x.r:last.r}${id==='a4'?' мин':''}${x&&x.w?`<small>${x.w} кг</small>`:''}</button>`}).join('')}</div></div>${d.sets[id]&&Object.keys(done).length?`<div><div class="lb" style="margin-bottom:6px">Как прошло?</div>${seg('effort',eff,[['easy','Легко'],['ok','Нормально'],['hard','Тяжело']]).replaceAll('data-v="',`data-i2="${id}" data-v="`)}</div>`:''}</div>`;
}
document.head.insertAdjacentHTML('beforeend',`<style>
.scene{position:relative;overflow:hidden}.scene>*{position:relative}.scene>.lake{position:absolute;inset:0;width:100%;height:100%}
.sh{display:flex;align-items:center;gap:10px}.sh h1{flex:1;min-width:0;font-size:24px;text-shadow:0 2px 10px #0009}
.sc{width:88px;height:88px;flex:none}.sc circle{fill:rgba(10,16,28,.4);stroke-width:8}.sc circle+circle{fill:none}.sc text{fill:#fff;font-weight:800;font-size:30px;text-anchor:middle}
.figs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}.figs figure{text-align:center}.figs svg{width:100%;display:block;overflow:visible}.figs figcaption{font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#dbe6f5}
.fb{fill:#343b47;stroke:#4d5666}.fm{fill:url(#met);stroke:#1a1f28;stroke-width:1.3}.fh{fill:url(#hot);stroke:#5a1400;stroke-width:1.2}.fh.new{animation:lit .8s ease-out}
@keyframes lit{from{fill-opacity:0;stroke-opacity:0}}
.call{margin-top:10px;border:1px solid #ff6a00;border-radius:14px;padding:10px;text-align:center;font-weight:700;background:rgba(5,8,14,.6)}
.days{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:10px}.days button{padding:4px 0;font-size:11px;line-height:1.25;border-radius:12px;text-align:center}.days b,.days small{display:block}.days b{font-size:16px}.days small{font-size:11px;font-weight:700}
.fm.fp{fill:#ff7a1a;fill-opacity:.42;stroke:#ffb36b;stroke-width:1.6}.dl{margin-top:8px;background:rgba(5,8,14,.6);border-radius:14px;padding:2px 12px;font-size:14px}
.mg{display:grid;grid-template-columns:96px 1fr 60px;gap:8px;align-items:center;padding:5px 0;font-size:13px}.mg .bar{margin:0;height:7px}.mg em{font-style:normal;color:#a5a5ae;text-align:right;font-size:12px}
.steps{margin-top:10px;column-gap:8px}.st{display:flex;align-items:center}.st button{width:32px;padding:0;border-radius:10px}.st input{width:44px;text-align:center;padding:8px 2px}.st{gap:3px}.st small{color:#a5a5ae;font-size:11px}
.pills{display:grid;grid-template-columns:repeat(auto-fit,minmax(54px,1fr));gap:8px;margin-top:10px}.pills button{border-radius:14px;font-weight:800;font-size:16px;min-height:48px;padding:4px}.pills button small{display:block;font-size:10px;font-weight:600}.pills button.on{background:linear-gradient(#ff9a36,#ff4d00);border-color:#ffab55;color:#1a0800}
section.water{text-align:center}.water>svg{display:block;margin:0 auto 6px;height:70px;width:60px}.water>b{display:block;font-size:24px}.water .flex{margin-top:10px;flex-wrap:nowrap}.water button{border-radius:12px}
</style>`);

const V={
stats(){
  const n=ui.period,keys=span(ui.date,n),a=totals(keys),b=totals(span(add(ui.date,-n),n));
  const avg=(t,x,c)=>t[c]?Math.round(t[x]/t[c]):0;
  const series=(f,label,color)=>{ // по дням за 7, по неделям дальше
    const groups=n===7?keys.map(k=>[k]):[...Array(Math.ceil(n/7))].map((_,i,q)=>span(add(ui.date,-7*(q.length-1-i)),7));
    const v=groups.map(g=>[f(totals(g)),n===7?fmt(g[0],{weekday:'short'}):+g[6].slice(8)]);
    return `<h2 style="margin-top:14px">${label}</h2>${chart(v,Math.max(1,...v.map(x=>x[0])),label)}`;
  };
  return head('Итоги <s>// прогресс</s>','сравнение с прошлым периодом')+
  `<section>${seg('period',n,[[7,'7 дней'],[30,'30 дней'],[90,'90 дней']])}<div class="tiles" style="--n:2">
   ${stat('Дела выполнены',Math.round(a.pct)+'%',diff(Math.round(a.pct),Math.round(b.pct)))}${stat('Тренировки',a.workouts,diff(a.workouts,b.workouts))}
   ${stat('Работа, ч',nice(a.work),diff(a.work,b.work))}${stat('Обучение, ч',nice(a.study),diff(a.study,b.study))}
   ${stat('Поднято, кг',Math.round(a.volume).toLocaleString('ru-RU'),diff(Math.round(a.volume),Math.round(b.volume)))}${stat('Повторы',a.reps,diff(a.reps,b.reps))}
   ${stat('Шаги в день',avg(a,'steps','stepDays'),diff(avg(a,'steps','stepDays'),avg(b,'steps','stepDays')))}${stat('Сигареты',a.smokes,diff(a.smokes,b.smokes,true))}</div></section>`+
  weightCard(keys)+
  `<section><h2>Питание · в дни с записями</h2><div class="tiles">${tile(a.foodDays,'Дней в дневнике')}${tile(avg(a,'kcal','foodDays'),`Ккал в день / ${db.set.kcal}`,avg(a,'kcal','foodDays')/db.set.kcal)}${tile(avg(a,'prot','foodDays'),`Белок, г / ${db.set.p}`,avg(a,'prot','foodDays')/db.set.p,'var(--lime)')}</div>
   ${series(t=>t.foodDays?Math.round(t.kcal/t.foodDays):0,'Калории в среднем')}</section>
  <section><h2>Работа и учёба</h2>${series(t=>nice(t.work),'Часы работы')}${series(t=>nice(t.study),'Часы обучения')}<p class="lb" style="margin-top:8px">Часы работы считаются по отмеченным блокам «Работа»</p></section>
  <section><h2>Тренировки</h2>${series(t=>Math.round(t.volume),'Поднятый вес, кг')}${series(t=>t.reps,'Повторы')}</section>`+
  exerciseCard()+
  `<section><h2>Привычки за период</h2>${db.habits.map(h=>{const c=keys.filter(k=>h.done.includes(k)).length;return `<div class="row"><div class="grow">${esc(h.title)}<div class="bar" style="--c:var(--lime)"><i style="width:${c/n*100}%"></i></div></div><span class="mono">${c}/${n}</span></div>`}).join('')||'<span class="lb">Добавьте привычки во вкладке «Рост»</span>'}</section>`;
},
day(){
  const d=peek(ui.date),s=score(ui.date),list=schedule(ui.date),done=list.filter(b=>d.done[b.id]).length;
  const now=new Date().toTimeString().slice(0,5);
  const next=ui.date===iso(new Date())&&list.find(b=>!d.done[b.id]&&b.to>now);
  const top=head('Новая жизнь <i>//</i> <s>режим</s>','день · планер')+`<div class="tabs4">${seg('view',ui.view,[['day','День'],['week','Неделя'],['goals','Цели'],['diary','Дневник']])}</div>`;
  if(ui.view==='week') return top+weekView();
  if(ui.view==='goals') return top+goalsView();
  if(ui.view==='diary') return top+diaryView(d);
  const h=new Date().getHours(),g=h<5?'Доброй ночи':h<12?'Доброе утро':h<18?'Добрый день':'Добрый вечер';
  return top+
  `<section class="hero"><div class="flex"><div class="grow"><button class="hi" data-a="name">${g}${db.name?', '+esc(db.name):''}</button>
   <div class="lb" style="margin-top:12px">${next?'Следующее дело':'Сегодня'}</div><div class="big">${next?next.from:done+'/'+list.length}</div><div class="nexttitle">${next?esc(next.title):'выполнено'}</div></div>
   ${rings([[s.dis/10,'#c2f261'],[s.edu/10,'#fff'],[s.fit/10,'#ff4500']],s.all.toFixed(1),'из 10')}</div>
   ${next?`<button class="on" data-a="block" data-v="${next.id}" style="width:100%;margin-top:16px">Готово</button>`:''}</section>
  <section><h2>Какой сегодня день?</h2>${seg('type',d.type,TYPES)}<button data-a="tpl" style="width:100%">✎ Изменить шаблон «${TYPE[d.type]}»</button></section>
  ${ui.tpl?templateEditor(d.type):''}
  <section><h2>Распорядок дня</h2>${list.length?'':'<p class="lb">Пока пусто. Заполните шаблон этого дня или добавьте дело ниже.</p>'}${list.map(b=>`<div class="row ${d.done[b.id]?'ok':''}"><button class="chk ${d.done[b.id]?'ok':''}" data-a="block" data-v="${b.id}">[${d.done[b.id]?'×':' '}]</button><div class="grow"><div class="t">${esc(b.title)}</div><div class="lb mono">${b.from}–${b.to}${b.days&&b.days.length?' · ↻ '+daysText(b.days):''}</div></div><span class="tag ${b.tag}">${CAT[b.tag]}</span><button class="x" data-a="ask" data-v="${b.id}" aria-label="Убрать">✕</button></div>${ui.ask===b.id?`<div class="flex" style="padding:8px 0">${b.own&&!(b.days&&b.days.length)?`<button class="grow out" data-a="drop" data-v="${b.id}">Удалить</button>`:`<button class="grow" data-a="skip" data-v="${b.id}">Только в этот день</button><button class="grow out" data-a="stop" data-v="${b.id}">С этого дня всегда</button>`}<button data-a="ask" data-v="">Отмена</button></div>`:''}`).join('')}
   <details><summary>+ Разовое или повторяющееся дело</summary><form class="flex" data-f="task" style="margin-top:12px"><input name="title" placeholder="Своя задача" required style="flex:1 1 100%"><input type="time" name="from" required class="grow" aria-label="Начало"><input type="time" name="to" required class="grow" aria-label="Конец">
   <div class="lb" style="flex:1 1 100%">Повторять (ничего не выбрано = один раз)</div><div class="wd">${WD.map(([n,l])=>`<label><input type="checkbox" name="d${n}"><span>${l}</span></label>`).join('')}</div>
   <label class="wd" style="flex:1 1 100%"><input type="checkbox" data-i="all"><span>Каждый день</span></label><button class="on" style="flex:1 1 100%">Добавить дело</button></form></details></section>
  `+todoCard()+holiday()+
  `<section><h2>Самочувствие</h2><div class="moods">${['😞','🙁','😐','🙂','😄'].map((e,i)=>`<button data-a="mood" data-v="${i+1}" class="${d.mood===i+1?'on':''}" aria-label="${i+1} из 5">${e}</button>`).join('')}</div>
   <div class="flex between" style="margin-top:12px"><span>😴 Сон: <b>${d.sleep||0} ч</b></span><span><button data-a="sleep" data-v="-0.5">−</button> <button data-a="sleep" data-v="0.5">+</button></span></div></section>`+levelCard()+
  `<section><h2>Неделя</h2>${chart(week().map(k=>[score(k).all,fmt(k,{weekday:'short'})]),10,'Рост')}<h2 style="margin-top:16px">Сутки</h2>${timeline(list,d.done)}<h2 style="margin-top:16px">35 дней роста</h2>${heat(k=>score(k).all/10,'#c2f261')}</section>
  <section><h2>Apple Watch · активность</h2><div class="tiles">${tile(d.steps,'Шаги',d.steps/db.set.steps)}${tile(d.akcal,'Актив. ккал')}${tile(d.mins+' мин','Нагрузка')}</div>
   <div class="flex" style="margin-top:8px"><button class="grow" data-a="watch">Ввести</button><button class="grow out" data-a="paste">Вставить из Команд</button></div></section>
  <section><h2>Оформление</h2><div class="swatches">${THEMES.map(([id,n,c])=>`<button data-a="theme" data-v="${id}" class="sw ${db.theme===id?'sel':''}" style="--sw:${c}">${n}</button>`).join('')}</div>
   <div class="flex" style="margin-top:8px"><button class="grow" data-a="bg">🖼 Своё фото на фон</button><button data-a="nobg">Убрать фото</button></div></section>`;
},
food(){
  const d=peek(ui.date),S=db.set,sum=i=>d.food.reduce((a,x)=>a+x.n[i],0),k=Math.round(sum(0));
  const water=S.water+(d.type==='train'?500:0),all={...FOODS,...db.custom};
  let body;
  if(ui.food==='diary') body=profileCard()+`<section><h2>Цель ${S.kcal} ккал</h2><div class="flex" style="margin-bottom:12px">${rings([[k/S.kcal,'#ff4500'],[sum(1)/S.p,'#c2f261'],[sum(2)/S.f,'#ffb800'],[sum(3)/S.c,'#fff']],k,'ккал')}<div class="grow lb"><div class="acc">● калории</div><div class="lime">● белки</div><div style="color:#ffb800">● жиры</div><div style="color:#fff">● углеводы</div></div></div><div class="tiles" style="--n:4">${tile(S.kcal-k,'Остаток ккал',k/S.kcal)}${[['p','Белки',1],['f','Жиры',2],['c','Углев.',3]].map(([x,l,i])=>tile(Math.round(sum(i))+`<small class="lb">/${S[x]}</small>`,l,sum(i)/S[x],'var(--lime)')).join('')}</div><button data-a="goals" style="margin-top:8px;width:100%">Изменить цели</button></section>
  `+menuCard()+`
  <section><h2>Добавить еду</h2><div class="flex"><select data-i="meal" class="grow">${['Завтрак','Обед','Ужин','Перекус'].map(m=>`<option ${m===ui.meal?'selected':''}>${m}</option>`).join('')}</select></div><p class="lb" style="margin-top:8px">Нажмите на продукт, чтобы выбрать граммы</p>
   <input data-i="q" placeholder="Поиск продукта" value="${esc(ui.q)}" style="width:100%;margin-top:8px">
   <div class="flex" style="margin-top:8px"><button class="grow" data-a="off">Товары из магазина</button><button class="grow out" data-a="barcode">Штрихкод</button></div>
   <div class="cats">${[...Object.keys(CATS),'Мои'].map(c=>`<button class="chip ${ui.cat===c?'on':''}" data-a="cat" data-v="${c}">${c}</button>`).join('')}</div><div class="list" id="found">${found()}</div><button data-a="own" style="margin-top:8px;width:100%">+ Свой продукт</button></section>
  <section><h2>Съедено ${k} ккал</h2>${d.food.length?d.food.map(x=>`<div class="row"><button class="food grow" data-a="regram" data-v="${x.id}">${esc(x.name)}<span class="lb">${x.meal} · ${x.g} г · ${Math.round(x.n[0])} ккал · изменить</span></button><button class="x" data-a="unfood" data-v="${x.id}">✕</button></div>`).join(''):'<span class="lb">Пока пусто</span>'}</section>
  <section><h2>Вода${d.type==='train'?' · +500 мл за тренировку':''}</h2><div class="tank"><div style="height:${clamp(d.water/water)*100}%"></div><b>${Math.round(d.water/water*100)}%</b></div><div class="flex"><span class="grow mono lime">${d.water} / ${water} мл</span><button data-a="water" data-v="-250">−250</button><button data-a="water" data-v="250">+250</button><button data-a="water" data-v="500">+500</button></div><div class="bar" style="--c:var(--lime)"><i style="width:${d.water/water*100}%"></i></div></section>
  <section><h2>Микроэлементы · только по «моему списку»</h2><div class="tiles" style="--n:2">${[['Витамин D3, мкг',4,15],['Железо, мг',5,10],['Магний, мг',6,400],['Калий, мг',7,3500]].map(([l,i,g])=>tile(`${r1(sum(i))}<small class="lb"> / ${g}</small>`,l,sum(i)/g)).join('')}</div></section>`;
  else body=fridgeView();
  return head('Питание <s>// дневник</s>','калории · вода')+`<section>${seg('foodtab',ui.food,[['diary','Дневник калорий'],['fridge','Рецепты · холодильник']])}</section>`+body;
},
fit(){
  const d=peek(ui.date),ws=Object.keys(db.days).filter(k=>db.days[k].weight&&k<=ui.date).sort();
  const w=ws.length?db.days[ws.at(-1)].weight:0,delta=ws.length?r1(w-db.days[ws[0]].weight):0;
  const from=ui.range?add(ui.date,1-ui.range):'';
  const hist=Object.keys(db.days).filter(k=>k>=from&&k<=ui.date&&Object.keys(db.days[k].sets).length).sort();
  const reps=k=>Object.entries(db.days[k].sets).filter(e=>e[0]!=='a4').flatMap(e=>Object.values(e[1])).reduce((a,x)=>a+x.r,0);
  const list=SPLITS[ui.split].filter(e=>ui.equip==='Все'||e[2]===ui.equip),scene=fitScene(d);
  return head(`Форма <s>· сплит ${ui.split}</s>`,'гантели · гиря · турник · степпер',`<button class="mono lime" data-a="weight" style="border-color:var(--lime)">Вес: ${w||'—'} кг (${delta>0?'+':''}${delta})</button>`)+scene.html+
  `<section>${seg('split',ui.split,Object.keys(SPLITS).map(s=>[s,'Сплит '+s]))}<p class="lb">По очереди: сплит ${nextSplit()}. Вес и повторы подбираются по вашим результатам. При резкой боли остановитесь.</p>
   <h2 style="margin-top:14px">Мои дни тренировок</h2><div class="days">${[1,2,3,4,5,6,0].map(n=>`<button data-a="fitday" data-v="${n}" class="${db.fitdays.includes(n)?'on':''}">${['вс','пн','вт','ср','чт','пт','сб'][n]}</button>`).join('')}</div></section>
  <section>${list.map(e=>exCard(e,d)).join('')||'<span class="lb">В этом сплите нет такого инвентаря</span>'}
   <div class="flex">${['Все','Гиря','Гантели','Турник','Степпер','Вес тела'].map(e=>`<button data-a="equip" data-v="${e}" class="${ui.equip===e?'on':''}">${e}</button>`).join('')}</div></section>`+
  fuel(d)+scene.week+
  `<section><h2>Вес тела, кг</h2>${lineChart(ws.slice(-20).map(k=>[db.days[k].weight,fmt(k,{day:'numeric',month:'short'})]),'#c2f261','Вес')}</section>
  <section><h2>Прогресс · повторы за тренировку</h2><div class="flex">${[[30,'30 дн'],[90,'90 дн'],[0,'всё']].map(([v,l])=>`<button data-a="range" data-v="${v}" class="${ui.range===v?'on':''}">${l}</button>`).join('')}</div>
   <p class="lb" style="margin:10px 0">Тренировок: ${hist.length}</p>${hist.length?chart(hist.slice(-12).map(k=>[reps(k),fmt(k,{day:'numeric'})]),Math.max(...hist.map(reps)),'Повторы'):''}</section>`;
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
  return head('Рост <s>// я</s>','обучение · привычки · деньги')+
  `<section><h2>Фокус-таймер</h2><div class="flex">${[15,25,50].map(m=>`<button class="grow out" data-a="focus" data-v="${m}">${m} мин</button>`).join('')}</div><p class="lb" style="margin-top:8px">Минуты сами добавятся в обучение</p></section>
  <section><h2>Обучение сегодня</h2><div class="flex"><span class="grow mono">${d.study} / ${db.set.study} мин</span><button data-a="study" data-v="-15">−15</button><button data-a="study" data-v="15">+15</button><button data-a="study" data-v="30">+30</button></div><div class="bar"><i style="width:${d.study/db.set.study*100}%"></i></div></section>
  <section><h2>Обучение · неделя, мин</h2>${chart(week().map(k=>[peek(k).study,fmt(k,{weekday:'short'})]),Math.max(db.set.study,...week().map(k=>peek(k).study)),'Минуты')}</section>
  <section><h2>Привычки · 7 дней</h2>${db.habits.map(h=>`<div class="row"><div class="grow">${esc(h.title)}</div>${week().map(k=>`<button data-a="habit" data-v="${h.id}" data-i2="${k}" class="${h.done.includes(k)?'on':''}" style="width:30px;padding:0;min-height:34px;font-size:10px">${+k.slice(8)}</button>`).join('')}<button class="x" data-a="del" data-l="habits" data-v="${h.id}">✕</button></div>`).join('')}
   <form class="flex" data-f="habit" style="margin-top:8px"><input name="title" class="grow" placeholder="Новая привычка" required><button class="on">+</button></form></section>
  
  <section><h2>Деньги за месяц · баланс ${bal.toLocaleString('ru-RU')} ₽</h2>${money.map(m=>`<div class="row"><div class="grow">${esc(m.title)}</div><span class="mono ${m.sum>0?'lime':'acc'}">${m.sum>0?'+':''}${m.sum.toLocaleString('ru-RU')}</span><button class="x" data-a="del" data-l="money" data-v="${m.id}">✕</button></div>`).join('')}
   <form class="flex" data-f="money" style="margin-top:8px"><input name="title" placeholder="На что / откуда" required style="flex:1 1 100%"><input name="sum" inputmode="decimal" placeholder="Сумма" required class="grow"><select name="sign"><option value="-1">Расход</option><option value="1">Доход</option></select><button class="on">+</button></form></section>
  `+wheel()+`
  <section><h2>Достижения</h2><div class="tiles" style="--n:2">${badges(stats()).map(([n,text,v,goal])=>`<div class="tile badge ${v>=goal?'got':''}"><b>${v>=goal?'★':'☆'}</b>${n}<span class="lb">${text} · ${Math.min(v,goal)}/${goal}</span><div class="bar" style="--c:var(--lime)"><i style="width:${v/goal*100}%"></i></div></div>`).join('')}</div></section>
  <section><h2>Перенос данных</h2><p class="lb" style="margin-bottom:8px">1. «Сохранить» на старом устройстве. 2. Передайте файл по AirDrop. 3. «Восстановить» на новом.</p><div class="flex"><button class="grow" data-a="export">Сохранить</button><button class="grow" data-a="import">Восстановить</button></div></section>`;
}};

function foods(){return {...db.custom,...FOODS}}
function found(){
  const q=low(ui.q.trim());
  const all=foods();
  const names=q?Object.keys(all).filter(n=>low(n).includes(q)).sort((a,b)=>low(b).startsWith(q)-low(a).startsWith(q)):(ui.cat==='Мои'?Object.keys(db.custom):CATS[ui.cat]||[]);
  return names.slice(0,40).map(n=>[n,all[n]]).concat(ui.off).map(([n,v])=>`<button data-a="eat" data-v="${esc(n)}"><span class="grow">${esc(n)}<span class="lb">Б ${r1(v[1])} · Ж ${r1(v[2])} · У ${r1(v[3])}</span></span><b>${Math.round(v[0])}</b></button>`).join('')||'<button data-a="off">Нет в базе. Искать в интернете</button>';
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
  move:v=>{ui.adj={};ui.pday=0;ui.date=add(ui.date,+v);ui.undoPlan='';ui.planNote=''}, today:()=>{ui.adj={};ui.pday=0;ui.date=iso(new Date());ui.undoPlan='';ui.planNote=''},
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
  period:v=>ui.period=+v, exopen:v=>ui.ex=ui.ex===v?'':v,
  waist:()=>askNum('Обхват талии, см',day(),'waist'),
  target:()=>{const a=ask('Целевой вес, кг (0 — убрать)',db.set.target||'');if(a===null)return;const v=num(a),h=db.profile&&db.profile.height;
    if(v&&h&&v<18.5*(h/100)**2){alert('Это ниже здорового веса для вашего роста. Такую цель лучше обсудить с врачом.');return}db.set.target=v},
  view:v=>{ui.view=v;ui.pick=null},
  goday:v=>{ui.date=v;ui.view='day'},
  name:()=>{const n=prompt('Как вас называть?',db.name);if(n!==null)db.name=n.trim().slice(0,30)},
  mood:v=>day().mood=+v, sleep:v=>{const d=day();d.sleep=Math.max(0,Math.min(16,(d.sleep||0)+ +v))},
  theme:v=>db.theme=v,
  evdone:()=>{const {id,date}=ui.pick,d=db.days[date]||(db.days[date]=blankDay(date));d.done[id]?delete d.done[id]:d.done[id]=1},
  shift:v=>{const {id,date}=ui.pick,b=schedule(date).find(x=>x.id===id);moveEvent(id,date,date,mins(b.from)+ +v)},
  today2:v=>{const {id,date}=ui.pick,b=schedule(date).find(x=>x.id===id);moveEvent(id,date,v,mins(b.from))},
  undo:()=>{[db.tasks,db.removed,db.days]=JSON.parse(ui.undo);ui.undo='';ui.pick=null},
  step:(v,el)=>{const x=db.goals.find(g=>g.id===v).steps.find(x=>x.id===el.dataset.i2);x.done=!x.done},
  unstep:(v,el)=>{const g=db.goals.find(g=>g.id===v);if(confirm('Удалить шаг?'))g.steps=g.steps.filter(x=>x.id!==el.dataset.i2)},
  arrange:()=>arrange(ui.date),
  unplan:()=>{[db.tasks,db.todo]=JSON.parse(ui.undoPlan);ui.undoPlan='';ui.planNote=''},
  tododel:v=>{db.todo=db.todo.filter(t=>t.id!==v)},
  carry:v=>{for(const t of unfinished().filter(t=>!v||t.id===v)){t.moved=true;db.todo.push({id:uid(),title:t.title,len:Math.max(15,mins(t.to)-mins(t.from)),urgent:!!t.urgent})}ui.undoPlan='';ui.planNote=''},
  forget:v=>{db.tasks.find(t=>t.id===v).moved=true},
  tpl:()=>ui.tpl=!ui.tpl,
  tpldel:v=>{const t=day().type;if(!confirm('Убрать из шаблона?'))return;freeze(t,db.plans[t]);db.plans[t]=db.plans[t].filter(b=>b.id!==v)},
  tplex:()=>{const t=day().type;freeze(t,db.plans[t]);db.plans[t]=example(t).map(b=>({...b,id:uid()}))},
  entry:v=>{ui.date=v}, bg:()=>pickBg(), nobg:()=>{try{localStorage.removeItem(BG)}catch(e){}applyBg()},
  foodtab:v=>ui.food=v,
  eat:v=>{ui.sel={name:v};ui.grams=PIECE[v]||100},
  regram:v=>{ui.sel={id:v};ui.grams=day().food.find(f=>f.id===v).g},
  close:()=>ui.sel=null, gset:v=>ui.grams=+v, gstep:v=>ui.grams=Math.max(5,ui.grams+ +v),
  addfood:()=>{const f=per100();if(!f||!ui.grams)return;const n=f.n.map(x=>x*ui.grams/100);
    if(ui.sel.id)Object.assign(day().food.find(x=>x.id===ui.sel.id),{g:ui.grams,n});else day().food.push({id:uid(),name:f.name,meal:ui.meal,g:ui.grams,n});ui.sel=null},
  unfood:v=>{const d=day();d.food=d.food.filter(x=>x.id!==v)},
  off:()=>{if(ui.q.trim())off('https://ru.openfoodfacts.org/cgi/search.pl?json=1&search_simple=1&action=process&page_size=15&search_terms='+encodeURIComponent(ui.q))},
  barcode:()=>{const c=ask('Введите цифры штрихкода','');if(c)off(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(c)}.json`)},
  own:()=>{const n=ask('Название продукта','');if(!n)return;const a=ask('На 100 г: ккал белки жиры углеводы (через пробел)','');if(!a)return;const v=a.split(/\s+/).map(num);db.custom[n]=[0,1,2,3,4,5,6,7].map(i=>v[i]||0)},
  goals:()=>{for(const [k,l] of [['kcal','Калории в день'],['p','Белки, г'],['f','Жиры, г'],['c','Углеводы, г'],['water','Вода, мл']])askNum(l,db.set,k)},
  water:v=>{const d=day();d.water=Math.max(0,d.water+ +v)},
  cat:v=>{ui.cat=v;ui.q='';ui.off=[]},
  open:v=>ui.open=ui.open===+v?-1:+v, ready:()=>ui.ready=!ui.ready, clear:()=>db.fridge=[],
  cook:v=>{const all=foods(),[,name,,ing]=RECIPES[+v],n=[0,1,2,3,4,5,6,7].map(i=>ing.reduce((a,[x,g])=>a+all[x][i]*g/100,0));
    day().food.push({id:uid(),name,meal:ui.meal,g:ing.reduce((a,x)=>a+x[1],0),n});ui.food='diary';alert('Добавлено в дневник: '+name)},
  fridge:v=>db.fridge=db.fridge.includes(v)?db.fridge.filter(x=>x!==v):[...db.fridge,v],
  adj:(v,el)=>{const a=ui.adj[v]||(ui.adj[v]={w:num(document.getElementById('w-'+v).value),r:num(document.getElementById('r-'+v).value)});const k=el.dataset.i2;a[k]=Math.max(0,r1(num(document.getElementById(k+'-'+v).value)+ +el.dataset.by))},
  pday:v=>ui.pday=+v,
  fitday:v=>{const n=+v;db.fitdays=db.fitdays.includes(n)?db.fitdays.filter(x=>x!==n):[...db.fitdays,n]},
  split:v=>{ui.split=v;ui.pday=0;ui.adj={}}, range:v=>ui.range=+v, equip:v=>ui.equip=v,
  weight:()=>askNum('Вес, кг',day(),'weight'),
  set:(v,el)=>{const d=day(),i=el.dataset.i2,s=d.sets[v]||{};if(s[i])delete s[i];else v==='a4'||startTimer('rest',v[0]==='c'&&v!=='c1'&&v!=='c2'?60:90),s[i]={w:num(document.getElementById('w-'+v).value),r:num(document.getElementById('r-'+v).value)};Object.keys(s).length?d.sets[v]=s:delete d.sets[v];delete ui.adj[v]},
  smoke:v=>{const d=day();d.smokes=Math.max(0,d.smokes+ +v)},
  smokeset:()=>{askNum('Лимит сигарет в день',db.set,'limit');askNum('Цена одной сигареты, ₽',db.set,'price')},
  study:v=>{const d=day();d.study=Math.max(0,d.study+ +v)},
  habit:(v,el)=>{const h=db.habits.find(x=>x.id===v),k=el.dataset.i2;h.done=h.done.includes(k)?h.done.filter(x=>x!==k):[...h.done,k]},
  goal:(v,el)=>{const g=db.goals.find(x=>x.id===v);g.pct=Math.min(100,Math.max(0,g.pct+ +el.dataset.i2))},
  del:(v,el)=>{if(confirm('Удалить?'))db[el.dataset.l]=db[el.dataset.l].filter(x=>x.id!==v)},
  export:async()=>{
    const name=`regime-${iso(new Date())}.json`,file=new File([JSON.stringify(db)],name,{type:'application/json'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}
    const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;a.click()},
  import:()=>{const f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=()=>f.files[0].text().then(t=>{const x=JSON.parse(t);if(!x.days||!x.set)throw 0;if(confirm('Заменить текущие данные?')){db=merge(x);save();render()}}).catch(()=>alert('Это не файл копии'));f.click()}
};
const F={
  todo:f=>{if(!f.title.trim())return false;db.todo.push({id:uid(),title:f.title.trim(),len:+f.len,urgent:!!f.urgent});ui.undoPlan='';ui.planNote=''},
  tpl:f=>{if(f.to<=f.from){alert('Конец должен быть позже начала');return false}const t=day().type;freeze(t,db.plans[t]);
    db.plans[t]=[...db.plans[t],{id:uid(),title:f.title,from:f.from,to:f.to,tag:f.tag}].sort((a,b)=>a.from.localeCompare(b.from))},
  step:f=>{const g=db.goals.find(x=>x.id===f.goal);(g.steps||(g.steps=[])).push({id:uid(),title:f.title,done:false})},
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
const ICON={stats:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',day:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',food:'<path d="M7 3v8M4 3v5a3 3 0 006 0V3M7 11v10M18 21V3c-3 2-4 6-4 10h4"/>',fit:'<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>',smoke:'<path d="M3 16h14v4H3zM20 16v4M17 12c0-3 4-2 4-6"/>',grow:'<path d="M3 20h18M5 16l5-6 4 3 6-8M15 5h5v5"/>'};
const TABS=[['day','День'],['food','Питание'],['fit','Форма'],['smoke','Дым'],['grow','Рост'],['stats','Итоги']];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOVING='.arc,.bar i,.chart i,.tank>div';
const prop=el=>el.matches('.arc')?'strokeDashoffset':el.matches('.bar i')?'width':'height';
let shown='';
function render(){
  const y=scrollY,key=ui.tab+ui.date+ui.split+ui.food+ui.view,enter=key!==shown;shown=key;
  if(ui.tab!=='food')ui.sel=null;
  const old=[...app.querySelectorAll(MOVING)].map(el=>el.style[prop(el)]);
  app.innerHTML=V[ui.tab]();document.body.dataset.tab=ui.tab;document.body.dataset.theme=db.theme;drawSheet();
  document.getElementById('nav').innerHTML=TABS.map(([v,l])=>`<button data-tab="${v}" class="${ui.tab===v?'on':''}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[v]}</svg>${l}</button>`).join('');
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
  if(b.dataset.tab){ui.tab=b.dataset.tab;ui.pday=0;if(ui.tab==='fit')ui.split=nextSplit();render();scrollTo(0,0);return}
  const a=b.dataset.a;if(!a)return;
  const fresh=['block','set','habit'].includes(a)&&!/\b(ok|on)\b/.test(b.className)||a==='water'&&+b.dataset.v>0;
  if(fresh) burst(e.clientX,e.clientY);
  A[a](b.dataset.v,b);save();render();
});
app.addEventListener('change',e=>{const f=e.target.dataset.tpl,w=e.target.dataset.wd;
  if(f){const t=day().type,b=db.plans[t].find(x=>x.id===e.target.dataset.id),v=e.target.value.trim();
    if(!v||f==='from'&&v>=b.to||f==='to'&&v<=b.from){if(v)alert('Конец должен быть позже начала');render();return}
    freeze(t,db.plans[t]);b[f]=v;db.plans[t].sort((a,z)=>a.from.localeCompare(z.from));save();render()}
  if(w!==undefined){
    // прошлые дни уже сохранены со своим типом, пустые будущие берут новый
    db.week[w]=e.target.value;save();render()}
});
app.addEventListener('change',e=>{if(e.target.dataset.i==='bal')render()});
app.addEventListener('change',e=>{const id=e.target.dataset.adj;if(id){ui.adj[id]={w:num(document.getElementById('w-'+id).value),r:num(document.getElementById('r-'+id).value)};render()}});
// перетаскивание: мышью сразу, пальцем после удержания
let drag=null;
const openEv=el=>{ui.pick={id:el.dataset.id,date:el.dataset.day};render()};
function lift(){drag.on=true;drag.el.classList.add('lift');if(navigator.vibrate)navigator.vibrate(10)}
function drop(){if(!drag)return;clearTimeout(drag.timer);drag.el.classList.remove('lift');drag.el.style.transform='';drag=null}
app.addEventListener('pointerdown',e=>{const el=e.target.closest('.ev');if(!el||e.button>0)return;
  drag={el,x:e.clientX,y:e.clientY,on:false,moved:false,mouse:e.pointerType==='mouse',id:e.pointerId};
  if(!drag.mouse)drag.timer=setTimeout(lift,300);
});
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y,far=Math.hypot(dx,dy)>8;
  if(far)drag.moved=true;
  if(!drag.on){if(far){if(drag.mouse)lift();else drop()}if(!drag||!drag.on)return}
  drag.el.style.transform=`translate(${dx}px,${dy}px)`;
  if(e.clientY<80)scrollBy(0,-12);if(e.clientY>innerHeight-100)scrollBy(0,12);
});
addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;
  const {el,on,moved}=drag;
  if(on&&moved){
    const r=el.getBoundingClientRect(),x=r.left+r.width/2;
    const col=[...document.querySelectorAll('.col-day')].find(c=>{const b=c.getBoundingClientRect();return x>=b.left&&x<b.right});
    drop();
    if(col){const first=+document.querySelector('.hours span').textContent;moveEvent(el.dataset.id,el.dataset.day,col.dataset.day,(first+(r.top-col.getBoundingClientRect().top)/HOUR)*60)}
    render();
  }else{drop();if(!moved)openEv(el)}
});
addEventListener('pointercancel',drop);
app.addEventListener('touchmove',e=>{if(drag&&drag.on)e.preventDefault()},{passive:false});
app.addEventListener('contextmenu',e=>{if(e.target.closest('.ev'))e.preventDefault()});
app.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.ev'))openEv(e.target)});
app.addEventListener('submit',e=>{e.preventDefault();if(F[e.target.dataset.f](Object.fromEntries(new FormData(e.target)))===false)return;save();render()});
app.addEventListener('input',e=>{const i=e.target.dataset.i,v=e.target.value;
  if(i==='all')e.target.form.querySelectorAll('.wd input[name]').forEach(c=>c.checked=e.target.checked);
  if(i==='bal'){db.balance[e.target.dataset.n]=+v;e.target.nextElementSibling.textContent=v;save()}
  if(i==='gplan'||i==='gdue'){db.goals.find(g=>g.id===e.target.dataset.g)[i==='gplan'?'plan':'due']=v;save()}
  if(i==='diary'){day().diary=v;day().note='';save()}
  if(i==='note'){day().note=v;save()}
  if(i==='meal')ui.meal=v;
  if(i==='grams')ui.grams=num(v);
  if(i==='fq'){ui.fq=v;document.getElementById('fridge').innerHTML=fridgeList()}
  if(i==='rq'){ui.rq=v;document.getElementById('recipes').innerHTML=recipeList()}
  if(i==='q'){ui.q=v;ui.off=[];document.getElementById('found').innerHTML=found()}
});
initPlans();applyBg();render();
// свет следует за пальцем
addEventListener('pointermove',e=>{document.body.style.setProperty('--x',e.clientX+'px');document.body.style.setProperty('--y',e.clientY+'px')},{passive:true});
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
