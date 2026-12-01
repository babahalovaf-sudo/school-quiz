const $ = s => document.querySelector(s);
const home = $("#home"), view = $("#view");

const questions = [
 {id:1,title:"История школы",text:"В каком году была открыта наша школа?",options:["1958 год","1965 год","1967–1968 год","1970 год"],correct:2},
 {id:2,title:"Название школы",text:"В честь кого названа наша школа?",options:["Семёна Васильевича Пенькова","Василия Семёновича Пенькова","Сергея Васильевича Пенькова","Александра Семёновича Пенькова"],correct:0},
 {id:3,title:"Угадай кабинет по фотографии",text:"Из какого кабинета сделана эта фотография?",options:["Кабинет физкультуры","Кабинет физики","Кабинет химии","Коридор","Раздевалка","Коворкинг"],correct:2,image:"school-window.jpg"},
 {id:4,title:"Количество кабинетов",text:"Сколько учебных кабинетов находится в нашей школе?",options:["10","12","14","16"],correct:2},
 {id:5,title:"Количество учителей",text:"Сколько учителей работает в нашей школе?",options:["10","11","12","14"],correct:2},
 {id:6,title:"Школьные воспоминания",text:"Какой класс за всё время обучения в школе тебе запомнился больше всего и почему?",type:"text"},
 {id:7,title:"Голосование",text:"Какой класс сейчас самый дружный и активный?",options:["7 класс","8 класс","9 класс","10 класс","11 класс"],type:"vote"},
 {id:8,title:"Самый опытный учитель",text:"Кто из учителей работает в нашей школе дольше всех?",options:["Просветова Елена Викторовна","Калинин Александр Алексеевич","Николаева Татьяна Васильевна","Животворева Светлана Петровна"],correct:2},
 {id:9,title:"Найди выдумку",text:"Какой из перечисленных фактов о нашей школе является выдуманным?",options:["Наша школа находится на месте бывшей церкви.","Окно в раздевалке регулярно разбивается.","Всех мужчин-учителей нашей школы зовут Александр.","В один год в школе обучалось 1000 человек."],correct:3},
 {id:10,title:"История школьных предметов",text:"Какой из этих предметов раньше не преподавали в нашей школе?",options:["Православие","Черчение","Астрономия","Такого предмета не было — все перечисленные предметы преподавались."],correct:3},
 {id:11,title:"Охота за секретами",text:"Найди три спрятанных в школе слова и введи их. Каждое найденное слово даёт 10 дополнительных конкурсных баллов.",type:"secrets"},
 {id:12,title:"Обратная связь",text:"Оцени викторину и поделись впечатлениями.",type:"feedback"}
];
const evaluated = [1,2,3,4,5,8,9,10];
const secretAnswers = ["КММ11РУС","ПЕВ11МАТ","ЛАС11ХИМ"];
let answers = {}, step = 0, secrets = ["","",""], feedback = {rating:"",like:"",improve:"",ideas:""};

const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function show(html){view.innerHTML=html;view.classList.remove("hidden");home.classList.add("hidden");window.scrollTo({top:0,behavior:"smooth"});}
function goHome(){view.classList.add("hidden");home.classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"});}
function rules(){
 show(`<div class="eyebrow">ПЕРЕД СТАРТОМ</div><h2>Правила викторины</h2>
 <ul><li>Викторина состоит из 12 заданий.</li><li>8 вопросов влияют на основной результат — за каждый правильный ответ начисляется 1 балл.</li><li>Задания о воспоминаниях, голосовании и обратной связи не оцениваются.</li><li>Три секретных слова дают до 30 дополнительных конкурсных баллов.</li><li>Основной результат — максимум 8 баллов. Конкурсные баллы — максимум 110.</li><li>Можно проходить викторину повторно. Результаты не сохраняются и доступны только до закрытия/обновления страницы.</li></ul>
 <button class="primary" id="ruleStart">Начать</button> <button class="secondary" id="backHome">Назад</button>`);
 $("#ruleStart").onclick=start; $("#backHome").onclick=goHome;
}
function start(){answers={};step=0;secrets=["","",""];feedback={rating:"",like:"",improve:"",ideas:""};render();}
function capture(){
 const q=questions[step];
 if(evaluated.includes(q.id)){const v=document.querySelector('input[name="answer"]:checked');if(v)answers[q.id]=Number(v.value);}
 if(q.id===6)answers[6]=$("#freeAnswer").value;
 if(q.id===7){const v=document.querySelector('input[name="answer"]:checked');if(v)answers[7]=v.value;}
 if(q.id===11)secrets=[...document.querySelectorAll(".secret")].map(x=>x.value.trim());
 if(q.id===12)feedback={rating:$("#rating").value,like:$("#like").value,improve:$("#improve").value,ideas:$("#ideas").value};
}
function render(){
 const q=questions[step], progress=Math.round((step+1)/questions.length*100);
 let body="";
 if(q.image)body+=`<img class="quizphoto" src="${q.image}" alt="Фотография окна школьного кабинета">`;
 if(q.type==="text")body+=`<label class="field">Твой ответ<textarea id="freeAnswer" maxlength="2000" placeholder="Напиши ответ...">${esc(answers[6]||"")}</textarea></label>`;
 else if(q.type==="secrets")body+=`<p class="muted small">Введи найденные слова. Можно заполнить только те поля, для которых нашёл подсказку.</p>`+secrets.map((v,i)=>`<label class="field">Секретное слово ${i+1}<input class="secret" data-i="${i}" value="${esc(v)}" placeholder="Введи найденное слово" autocomplete="off"></label>`).join("");
 else if(q.type==="feedback")body+=`<label class="field">Оценка от 1 до 10<select id="rating"><option value="">Выбери оценку</option>${Array.from({length:10},(_,i)=>`<option value="${i+1}" ${feedback.rating==i+1?"selected":""}>${i+1}</option>`).join("")}</select></label><label class="field">Что понравилось?<textarea id="like">${esc(feedback.like)}</textarea></label><label class="field">Что можно улучшить?<textarea id="improve">${esc(feedback.improve)}</textarea></label><label class="field">Идеи для следующих мероприятий<textarea id="ideas">${esc(feedback.ideas)}</textarea></label>`;
 else body+=q.options.map((o,i)=>`<label class="option"><input type="radio" name="answer" value="${i}" ${String(answers[q.id])===String(i)?"checked":""}><span>${esc(o)}</span></label>`).join("");
 show(`<div class="qmeta">ЗАДАНИЕ ${step+1} ИЗ 12</div><div class="progress"><span style="width:${progress}%"></span></div><h2>${esc(q.title)}</h2><p>${esc(q.text)}</p>${body}<div class="quiznav"><button class="secondary" id="prev" ${step===0?"disabled":""}>Назад</button><button class="primary" id="next">${step===11?"Завершить":"Далее"}</button></div>`);
 $("#prev").onclick=()=>{capture();step--;render();};
 $("#next").onclick=()=>{capture();if(step===11)finish();else{step++;render();}};
 document.querySelectorAll(".secret").forEach(el=>el.addEventListener("input",()=>secrets[Number(el.dataset.i)]=el.value));
}
function finish(){
 const score=evaluated.reduce((n,id)=>n+(answers[id]===questions[id-1].correct?1:0),0);
 const normalizeSecret = s => String(s || "").toLocaleUpperCase("ru-RU").replace(/[\s-]/g, "");
 const found=secrets.filter((s,i)=>normalizeSecret(s)===secretAnswers[i]).length;
 const contest=score*10+found*10;
 let title,icon;
 if(score<=2){title="Новичок";icon="🌱";}
 else if(score<=4){title="Знакомый со школой";icon="📘";}
 else if(score<=6){title="Знаток школы";icon="🎓";}
 else if(score===7){title="Эксперт";icon="🏅";}
 else{title="Легенда школы";icon="👑";}
 const achievements=[];
 if(score===8)achievements.push("Без единой ошибки");
 if(found>=1)achievements.push("Искатель секретов");
 if(found===2)achievements.push("Следопыт");
 if(found===3)achievements.push("Мастер секретов");
 if(score>=6&&found===3)achievements.push("Гордость школы");
 show(`<div class="eyebrow">ТВОЙ РЕЗУЛЬТАТ</div><h2>Викторина завершена!</h2>
 <div class="titlebox"><div class="medal">${icon}</div><div class="small">ТВОЙ ТИТУЛ</div><h2>${title}</h2><p>${title==="Легенда школы"?"Ты правильно ответил(а) на все оцениваемые вопросы!":"Продолжай узнавать историю и жизнь своей школы."}</p></div>
 <div class="statgrid"><div class="stat"><strong>${score}/8</strong><span>Правильных ответов</span></div><div class="stat"><strong>${Math.round(score/8*100)}%</strong><span>Знание школы</span></div><div class="stat"><strong>${found}/3</strong><span>Секретных слов</span></div><div class="stat"><strong>${contest}/110</strong><span>Конкурсные баллы</span></div></div>
 <h3>Достижения</h3>${achievements.length?achievements.map(a=>`<span class="tag">✦ ${a}</span>`).join(""):"<p class='muted'>Пока нет дополнительных достижений. Попробуй ещё раз!</p>"}
 <div class="actions"><button class="primary" id="again">Пройти ещё раз</button><button class="secondary" id="review">Посмотреть ответы</button><button class="textbtn" id="homeBtn">На главную</button></div>
 <p class="small muted note">Результат показан только на этом устройстве. Он не отправляется организаторам и исчезнет после обновления или закрытия страницы.</p>`);
 $("#again").onclick=start;$("#homeBtn").onclick=goHome;$("#review").onclick=review;
}
function review(){
 const rows=evaluated.map(id=>{const q=questions[id-1], user=answers[id], ok=user===q.correct;return `<div class="reviewrow"><strong>${id}. ${q.title}</strong><p class="${ok?"success":"wrong"}">${ok?"Верно":"Неверно"} · Правильный ответ: ${esc(q.options[q.correct])}</p></div>`;}).join("");
 show(`<h2>Разбор ответов</h2>${rows}<button class="primary" id="again">Пройти ещё раз</button> <button class="secondary" id="homeBtn">На главную</button>`);
 $("#again").onclick=start;$("#homeBtn").onclick=goHome;
}
$("#startBtn").onclick=start;$("#rulesBtn").onclick=rules;