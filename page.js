const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],types=all('#types button'), tabs=all('.tabs button'),picker=$('#param');
const tariffs=[[30,9900],[35,9900],[40,9900],[45,11900],[50,12100],[60,17000],[70,19000],[80,21000],[90,21000],[100,22800],[110,22800],[120,24600],[130,25600],[140,26600],[150,29800],[160,31800],[170,33800],[180,35800],[190,37800],[200,38600],[210,40500],[220,42500]];
const support=[5000,5000,5700,6700],labels=['1 комната','2 комнаты','3 комнаты','4 комнаты'],currency=n=>n.toLocaleString('ru-RU')+' ₽',start=n=>'от '+currency(n);
let type=0,room=1,area=2,part=0,more=false;
function refresh(){
 let i=type?area:room, options=type?tariffs.map(t=>t[0]+' м²'):labels;
 types.forEach((b,j)=>b.setAttribute('aria-pressed',j===type));
 $('#caption').textContent=type?'Площадь квартиры':'Количество комнат';
 picker.innerHTML=options.map((v,j)=>'<option value="'+j+'">'+v+'</option>').join('');
 picker.selectedIndex=i;
 $('#minus').disabled=i===0;$('#plus').disabled=i===options.length-1;
 $('#sum').textContent=type===2&&tariffs[i][0]===200?'По запросу':start(type?tariffs[i][1]:support[i]);
 $('#hint').textContent=type?'Уточним стоимость с учётом загрязнений и состава работ.':'Разовый выезд. Минимальная сумма заказа — 5 000 ₽.';
}
function setParam(i){if(type)area=i;else room=i;refresh()}
types.forEach((b,i)=>b.onclick=()=>{type=i;refresh()});picker.onchange=()=>setParam(picker.selectedIndex);
$('#plus').onclick=()=>setParam(picker.selectedIndex+1);$('#minus').onclick=()=>setParam(picker.selectedIndex-1);
function table(title,heads,rows,note){return '<div class="table"><h3>'+title+'</h3><table><thead><tr>'+heads.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((v,i)=>i?'<td>'+v+'</td>':'<th scope="row">'+v+'</th>').join('')+'</tr>').join('')+'</tbody></table>'+(note?'<p class="foot">'+note+'</p>':'')+'</div>'}
function render(){
 tabs.forEach((t,i)=>t.setAttribute('aria-pressed',i===part));
 let h='';
 if(!part){
 h=table('Поддерживающая уборка',['Квартира','Разовый выезд'],labels.map((v,i)=>[v,start(support[i])]),'В расчёте учтён минимальный заказ 5 000 ₽. Условия регулярной уборки уточняются отдельно.')+
 table('Генеральная уборка и уборка после ремонта',['Площадь','Генеральная','После ремонта'],tariffs.slice(0,more?tariffs.length:8).map(([m,p])=>[m+' м²',start(p),m===200?'По запросу':start(p)]),'')+'<button id="expand" aria-expanded="'+more+'">'+(more?'Свернуть таблицу':'Все площади до 220 м²')+'</button>';
 }else if(part===1){
 h=table('Мойка окон',['Окно или элемент','Цена'],[['Одна створка','265 ₽'],['Две створки','475 ₽'],['Три створки','685 ₽'],['Окно с балконной дверью','630 ₽'],['Створка на лоджии','210 ₽'],['Фрамуга','160 ₽'],['Москитная сетка','210 ₽'],['Жалюзи, 1 м²','160 ₽'],['Нестандартное остекление, 1 м²','210 ₽']],'Стоимость отдельных работ. Итог зависит от размеров, количества окон и загрязнений. Условия отдельного выезда уточняются при заказе.');
 }else if(part===2){
 h=table('Дополнительно к поддерживающей уборке',['Работа','Стоимость'],[['Вымыть холодильник внутри, 30 мин','500 ₽'],['Вымыть духовку внутри, 30 мин','500 ₽'],['Вымыть микроволновку внутри, 30 мин','300 ₽'],['Вымыть кухонные шкафы внутри, 30 мин','500 ₽'],['Дополнительный санузел, 30 мин','1 000 ₽']],'Согласуйте дополнительные работы заранее. Итог зависит от необходимого времени.');
 }else if(part===3){
 h=table('Химчистка на дому',['Мебель или покрытие','Цена'],[['Двухместный диван','1 200 ₽'],['Трёхместный диван','1 800 ₽'],['Угловой диван','2 800 ₽'],['Кресло','900 ₽'],['Матрас 90 × 200 см, одна сторона','850 ₽'],['Матрас 160 × 200 см, одна сторона','1 700 ₽'],['Синтетический ковёр с низким ворсом, 1 м²','250 ₽'],['Шерстяной ковёр с коротким ворсом, 1 м²','300 ₽']],'Стоимость указана за отдельные предметы и покрытия. Общая сумма зависит от материала, размера и состояния обивки.');
 }else{
 h=table('Уборка домов и офисов',['Объект','Расчёт'],[['Коттедж','По запросу'],['Офис, разовая уборка','По запросу'],['Офис, ежедневное обслуживание','По запросу'],['Офис после ремонта','По запросу']],'Для расчёта сообщите площадь, количество санузлов и желаемую периодичность. Для загородного дома укажите также населённый пункт.');
 }
 $('#prices').innerHTML=h;
 if($('#expand'))$('#expand').onclick=()=>{more=!more;render();$('#expand').focus({preventScroll:true});if(!more)$('#price').scrollIntoView()};
}
tabs.forEach((b,i)=>b.onclick=()=>{part=i;render()});
all('.choose').forEach(b=>b.onclick=()=>{type=Number(b.dataset.k);refresh();$('#start').scrollIntoView();types[type].focus({preventScroll:true})});
const modal=$('#modal');
all('.launch').forEach(b=>b.onclick=()=>{$('#summary').textContent=['Поддерживающая уборка','Генеральная уборка','Уборка после ремонта'][type]+' · '+picker.selectedOptions[0].textContent;$('#total').textContent=$('#sum').textContent;modal.showModal()});
$('#x').onclick=$('#back').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()};
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));all('nav a').forEach(a=>a.onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')});
refresh();render();
