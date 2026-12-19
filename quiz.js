const questions = [
  {text:"Выберите раскрытие (x − 6)².", options:["x² + 36","x² − 12x + 36","x² + 12x + 36","x² − 12x − 36"], correct:1, source:"Зачёт 6, №17"},
  {text:"Вычислите (−6)² − 6².", options:["72","−72","36","0"], correct:3, source:"Зачёт 4, №17"},
  {text:"Какова степень одночлена −9a³b⁵?", options:["9","15","8","5"], correct:2, source:"Зачёт 5, №18"},
  {text:"Вычислите степень степени (x⁴)³.", options:["x¹²","x¹⁶","x⁷","x⁵"], correct:0, source:"Зачёт 4, №20"},
  {text:"Разложите x³ + 216.", options:["(x + 6)³","(x + 6)(x² + 6x + 36)","(x − 6)(x² + 6x + 36)","(x + 6)(x² − 6x + 36)"], correct:3, source:"Зачёт 6, №22"},
  {text:"Выберите правильное раскрытие скобок: (x + 3)(x − 7).", options:["x² − 21","x² − 10x − 21","x² − 4x − 21","x² − 4x + 21"], correct:2, source:"Зачёт 5, №24"},
  {text:"Выберите стандартный вид числа 0,0063.", options:["63 · 10⁻⁴","6,3 · 10⁻²","6,3 · 10⁻³","6,3 · 10³"], correct:2, source:"Зачёт 4, №24"},
  {text:"Чему равен коэффициент при xy в (4x − 3y)(3x + 5y)?", options:["11","20","29","−9"], correct:0, source:"Зачёт 5, №26"},
  {text:"Вычислите (44² − 16²) : (41² − 19²).", options:["14/11","11/14","7/15","30/11"], correct:0, source:"Зачёт 6, №26"},
  {text:"Вычислите (4,93² + 3,07²) : 2 + 4,93 · 3,07.", options:["8","16","32","64"], correct:2, source:"Зачёт 6, №27"}
];

const app = document.getElementById("app");
const letters = ["A","B","C","D"];
let index = 0;
let responses = [];
let selected = null;

function startQuiz() {
  index = 0;
  responses = [];
  selected = null;
  renderQuestion();
}

function renderStart() {
  app.innerHTML = `
    <section class="card">
      <div class="eyebrow">Проверка знаний</div>
      <h1>Зачет по 4-6 темам по профильной Математике</h1>
      <p class="lead">10 вопросов из зачётов. Выбирайте один вариант ответа и сразу узнавайте результат.</p>
      <div class="topics">
        <div class="topic"><span class="number">04</span> Степень с целым показателем</div>
        <div class="topic"><span class="number">05</span> Одночлены и многочлены</div>
        <div class="topic"><span class="number">06</span> Формулы сокращённого умножения</div>
      </div>
      <button class="primary" id="start">Начать квиз →</button>
    </section>`;
  document.getElementById("start").onclick = startQuiz;
}

function renderQuestion() {
  selected = null;
  const q = questions[index];
  app.innerHTML = `
    <section class="card">
      <div class="meta"><span>Вопрос ${index + 1} из ${questions.length}</span><span class="pill">${q.source}</span></div>
      <div class="progress" role="progressbar" aria-label="Прогресс" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${index}"><div class="progress-fill" style="width:${index / questions.length * 100}%"></div></div>
      <div class="eyebrow">Один правильный ответ</div>
      <h2>${q.text}</h2>
      <div class="answers">
        ${q.options.map((option,i) => `<button class="answer" data-index="${i}"><span class="letter">${letters[i]}</span><span>${option}</span></button>`).join("")}
      </div>
      <p class="feedback" id="feedback" role="status">Выберите ответ.</p>
      <div class="actions"><button class="primary" id="next" disabled>${index === questions.length - 1 ? "Результат" : "Далее →"}</button></div>
    </section>`;
  document.querySelectorAll(".answer").forEach(button => {
    button.onclick = () => selectAnswer(Number(button.dataset.index));
  });
  document.getElementById("next").onclick = nextQuestion;
}

function selectAnswer(choice) {
  if (selected !== null) return;
  selected = choice;
  const q = questions[index];
  const right = choice === q.correct;
  document.querySelectorAll(".answer").forEach((button,i) => {
    button.disabled = true;
    if (i === q.correct) button.classList.add("correct");
    else if (i === choice) button.classList.add("wrong");
  });
  const feedback = document.getElementById("feedback");
  feedback.className = "feedback " + (right ? "good" : "bad");
  feedback.textContent = right ? "✓ Верно!" : "Неверно. Правильный ответ: " + q.options[q.correct];
  document.getElementById("next").disabled = false;
}

function nextQuestion() {
  if (selected === null) return;
  responses.push(selected);
  index++;
  if (index < questions.length) renderQuestion();
  else renderResults();
}

function renderResults() {
  const score = responses.filter((answer,i) => answer === questions[i].correct).length;
  app.innerHTML = `
    <section class="card">
      <div class="eyebrow">Квиз завершён</div>
      <h1>Ваш результат</h1>
      <div class="score">${score} / ${questions.length}</div>
      <p class="lead">Правильных ответов: ${score}. Результат: ${Math.round(score / questions.length * 100)}%.</p>
      <div class="actions"><button class="secondary" id="home">На главную</button><button class="primary" id="retry">Пройти ещё раз</button></div>
      <h2>Разбор ответов</h2>
      <div class="review">
        ${questions.map((q,i) => `<details><summary><span class="${responses[i] === q.correct ? "good" : "bad"}">${responses[i] === q.correct ? "✓" : "✗"}</span> ${i+1}. ${q.text}</summary><p>Ваш ответ: ${q.options[responses[i]]}</p><p class="good">Правильный ответ: ${q.options[q.correct]}</p><p>${q.source}</p></details>`).join("")}
      </div>
    </section>`;
  document.getElementById("retry").onclick = startQuiz;
  document.getElementById("home").onclick = renderStart;
}

document.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  const key = event.key.toUpperCase();
  const choice = letters.indexOf(key);
  if (choice >= 0 && document.querySelector(".answer")) selectAnswer(choice);
});

renderStart();
