const questions = [
    {
    q: "Qual é um banco de dados?",
    a: ["HTML", "CSS", "MySQL", "JS"],
    correct: 2
  },
  {
    q: "Qual é linguagem de estilo?",
    a: ["CSS", "Python", "C#", "Java"],
    correct: 0
  }
];

let current = 0;
let score = 0;
let playerName = "";

function startQuiz() {
  playerName = document.getElementById("name").value;
  if (!playerName) return alert("Digite seu nome!");
  document.getElementById("start").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  const q = questions[current];
  document.getElementById("question").innerText = q.q;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.a.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.innerText = answer;
    btn.onclick = () => checkAnswer(index);
    answersDiv.appendChild(btn);
  });
}

function checkAnswer(index) {
  if (index === questions[current].correct) score++;
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("score").innerText = `${playerName}, sua pontuação: ${score}`;
}

function saveScore() {
  let ranking = JSON.parse(localStorage.getItem("ranking")) || [];
  ranking.push({ name: playerName, score: score });

  ranking.sort((a, b) => b.score - a.score);
  localStorage.setItem("ranking", JSON.stringify(ranking));

  displayRanking();

  // MOSTRA ranking só depois de salvar
  document.getElementById("rankingContainer").classList.remove("hidden");
}

function displayRanking() {
  const ranking = JSON.parse(localStorage.getItem("ranking")) || [];
  const list = document.getElementById("ranking");
  list.innerHTML = "";

  ranking.forEach(player => {
    const li = document.createElement("li");
    li.innerText = `${player.name} - ${player.score}`;
    list.appendChild(li);
  });
}