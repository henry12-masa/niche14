
let questions = [];
let currentIndex = 0;
let score = 0;
let answered = false;

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startQuiz() {
  questions = shuffleArray(window.quizQuestions).slice(0, 50);
  currentIndex = 0;
  score = 0;
  answered = false;
  document.getElementById("startArea").style.display = "none";
  document.getElementById("quizArea").style.display = "block";
  document.getElementById("resultArea").style.display = "none";
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const q = questions[currentIndex];
  const progress = Math.round((currentIndex / questions.length) * 100);

  document.getElementById("quizArea").innerHTML = `
    <div class="quiz-card">
      <div class="quiz-head">
        <div>
          <p class="badge">${q.category}</p>
          <h2>問題 ${currentIndex + 1} / ${questions.length}</h2>
        </div>
        <div class="score">正解 ${score}</div>
      </div>

      <div class="progress"><div style="width:${progress}%"></div></div>

      <p class="question">${q.question}</p>

      <div class="choices">
        ${q.choices.map(choice => `
          <button class="choice" onclick="answerQuestion(this, '${escapeText(choice)}')">${choice}</button>
        `).join("")}
      </div>

      <div id="feedback"></div>
    </div>
  `;
}

function escapeText(text) {
  return String(text).replace(/'/g, "\\'").replace(/"/g, "&quot;");
}

function answerQuestion(button, selected) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const buttons = document.querySelectorAll(".choice");

  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === q.answer) {
      btn.classList.add("correct");
    }
  });

  if (selected === q.answer) {
    score++;
    button.classList.add("correct");
    document.getElementById("feedback").innerHTML = `
      <div class="feedback ok">正解！<br>${q.explanation}</div>
    `;
  } else {
    button.classList.add("wrong");
    document.getElementById("feedback").innerHTML = `
      <div class="feedback ng">不正解。正解は「${q.answer}」です。<br>${q.explanation}</div>
    `;
  }

  setTimeout(() => {
    currentIndex++;
    if (currentIndex >= questions.length) {
      showResult();
    } else {
      renderQuestion();
    }
  }, 1200);
}

function showResult() {
  const percent = Math.round((score / questions.length) * 100);
  document.getElementById("quizArea").style.display = "none";
  document.getElementById("resultArea").style.display = "block";
  document.getElementById("resultArea").innerHTML = `
    <div class="quiz-card center">
      <p class="badge">結果</p>
      <h2>クイズ終了</h2>
      <p class="big-score">${score} / ${questions.length}</p>
      <p>正答率：${percent}%</p>
      <button class="main-btn" onclick="startQuiz()">もう一度挑戦</button>
      <button class="sub-btn" onclick="location.href='index.html'">ホームへ戻る</button>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("quizArea").style.display = "none";
  document.getElementById("resultArea").style.display = "none";
});
