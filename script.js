// DOM Elements
const quizSelectScreen = document.getElementById('quiz-select-screen');
const quizBtns = document.querySelectorAll('.quiz-btn');
const quizScreen = document.getElementById('quiz-screen');
const scoreScreen = document.getElementById('score-screen');
const questionEl = document.getElementById('question');
const optionBtns = document.querySelectorAll('.option-btn');
const scoreEl = document.getElementById('score');
const currentEl = document.getElementById('current');
const totalEl = document.getElementById('total');
const retryBtn = document.getElementById('retry-btn');
const backBtn = document.getElementById('back-btn');

let currentQuestion = 0;
let score = 0;
let currentQuiz = [];

// Quizzes Data
const quizzes = {
  general: [
    { question: "Which planet is known as the Red Planet?", options: ["Earth","Mars","Jupiter","Venus"], answer: 1 },
    { question: "Which ocean is the largest?", options: ["Atlantic","Indian","Arctic","Pacific"], answer: 3 }
  ],
  science: [
    { question: "What is H2O commonly known as?", options: ["Oxygen","Water","Hydrogen","Salt"], answer: 1 },
    { question: "The center of an atom is called?", options: ["Electron","Nucleus","Proton","Neutron"], answer: 1 }
  ],
  math: [
    { question: "5 + 7 = ?", options: ["10","12","11","13"], answer: 1 },
    { question: "Square root of 64?", options: ["6","8","7","9"], answer: 1 }
  ],
  programming: [
    { question: "Which language runs in a browser?", options: ["Python","C","JavaScript","Java"], answer: 2 },
    { question: "HTML stands for?", options: ["Hyper Text Markup Language","High Text Markup Language","Hyperlink Text Markup Language","None"], answer: 0 }
  ]
};

// Quiz Selection
quizBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const quizType = btn.dataset.quiz;
    currentQuiz = quizzes[quizType];
    quizSelectScreen.classList.remove('active-screen');
    quizScreen.classList.add('active-screen');
    currentQuestion = 0;
    score = 0;
    totalEl.textContent = currentQuiz.length;
    loadQuestion();
  });
});

// Retry Quiz
retryBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  scoreScreen.classList.remove('active-screen');
  quizScreen.classList.add('active-screen');
  loadQuestion();
});

// Back to Quiz Selection
backBtn.addEventListener('click', () => {
  scoreScreen.classList.remove('active-screen');
  quizSelectScreen.classList.add('active-screen');
});

// Load Question
function loadQuestion() {
  const current = currentQuiz[currentQuestion];
  questionEl.textContent = current.question;
  currentEl.textContent = currentQuestion + 1;

  optionBtns.forEach((btn, index) => {
    btn.textContent = current.options[index];
    btn.disabled = false;
    btn.classList.remove('correct','wrong');
    btn.onclick = () => selectAnswer(index);
  });
}

// Handle Answer
function selectAnswer(index) {
  const correct = currentQuiz[currentQuestion].answer;

  optionBtns.forEach((btn,i)=>{
    btn.disabled = true;
    if(i===correct) btn.classList.add('correct');
    else if(i===index) btn.classList.add('wrong');
  });

  if(index === correct) score++;

  setTimeout(()=>{
    currentQuestion++;
    if(currentQuestion < currentQuiz.length) loadQuestion();
    else showScore();
  },1000);
}

// Show Score
function showScore() {
  quizScreen.classList.remove('active-screen');
  scoreScreen.classList.add('active-screen');
  scoreEl.textContent = `${score} / ${currentQuiz.length}`;
}
