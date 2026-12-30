
// ============================================
// 애니메이션 퀴즈 챔피언
// JavaScript 게임 기능 전체 코드
// ============================================


// 1. 게임 설정
const QUESTION_TIME = 15;
const POINT_PER_ANSWER = 10;
const COMBO_BONUS = 5;
const STORAGE_KEY = "animeQuizRecords";


// 2. 애니메이션 퀴즈 문제
const questions = [
  {
    category: "🍥 나루토",
    question: "나루토가 가장 되고 싶어 하는 것은?",
    answers: ["호카게", "해적왕", "마법사", "경찰"],
    correct: 0,
    explanation: "나루토의 꿈은 호카게가 되는 거예요!"
  },
  {
    category: "🏴‍☠️ 원피스",
    question: "루피가 되고 싶어 하는 것은?",
    answers: ["해군 대장", "해적왕", "요리사", "검사"],
    correct: 1,
    explanation: "루피의 꿈은 해적왕이에요!"
  },
  {
    category: "⚔️ 귀멸의 칼날",
    question: "탄지로의 여동생 이름은?",
    answers: ["시노부", "미츠리", "네즈코", "카나오"],
    correct: 2,
    explanation: "탄지로의 여동생은 네즈코예요!"
  },
  {
    category: "⚡ 포켓몬스터",
    question: "지우의 대표적인 파트너 포켓몬은?",
    answers: ["파이리", "꼬부기", "이상해씨", "피카츄"],
    correct: 3,
    explanation: "지우의 파트너는 피카츄예요!"
  },
  {
    category: "🕵️ 명탐정 코난",
    question: "코난의 원래 이름은?",
    answers: [
      "쿠도 신이치",
      "핫토리 헤이지",
      "아카이 슈이치",
      "모리 코고로"
    ],
    correct: 0,
    explanation: "코난의 원래 이름은 쿠도 신이치예요!"
  },
  {
    category: "👨‍👩‍👧 스파이 패밀리",
    question: "아냐의 특별한 능력은?",
    answers: [
      "순간이동",
      "마음 읽기",
      "투명해지기",
      "시간 멈추기"
    ],
    correct: 1,
    explanation: "아냐는 다른 사람의 마음을 읽어요!"
  },
  {
    category: "🏐 하이큐!!",
    question: "하이큐!!에서 주인공들이 하는 운동은?",
    answers: ["축구", "농구", "배구", "야구"],
    correct: 2,
    explanation: "하이큐!!는 배구 애니메이션이에요!"
  },
  {
    category: "🐉 드래곤볼",
    question: "손오공이 사용하는 대표 기술은?",
    answers: [
      "나선환",
      "고무고무 총",
      "물의 호흡",
      "에네르기파"
    ],
    correct: 3,
    explanation: "손오공의 대표 기술은 에네르기파예요!"
  },
  {
    category: "👻 주술회전",
    question: "이타도리 유지는 무엇을 삼켰을까요?",
    answers: [
      "스쿠나의 손가락",
      "마법의 반지",
      "용의 비늘",
      "신비한 구슬"
    ],
    correct: 0,
    explanation: "유지는 스쿠나의 손가락을 삼켰어요!"
  },
  {
    category: "🌙 세일러문",
    question: "세일러문의 주인공 이름은?",
    answers: [
      "키노 마코토",
      "츠키노 우사기",
      "미즈노 아미",
      "히노 레이"
    ],
    correct: 1,
    explanation: "주인공은 츠키노 우사기예요!"
  },
  {
    category: "🌳 이웃집 토토로",
    question: "토토로는 어떤 존재일까요?",
    answers: [
      "바다 괴물",
      "우주 외계인",
      "숲의 신비한 생물",
      "로봇"
    ],
    correct: 2,
    explanation: "토토로는 숲속의 신비로운 생물이에요!"
  },
  {
    category: "💌 너의 이름은.",
    question: "너의 이름은.의 두 주인공은?",
    answers: [
      "탄지로와 네즈코",
      "나루토와 사쿠라",
      "루피와 나미",
      "타키와 미츠하"
    ],
    correct: 3,
    explanation: "주인공은 타키와 미츠하예요!"
  },
  {
    category: "🧹 마녀 배달부 키키",
    question: "키키가 하는 일은?",
    answers: [
      "빵집에서 배달하기",
      "해적 활동",
      "탐정 활동",
      "학교 선생님"
    ],
    correct: 0,
    explanation: "키키는 마법으로 배달 일을 해요!"
  },
  {
    category: "🦸 나의 히어로 아카데미아",
    question: "미도리야 이즈쿠의 별명은?",
    answers: [
      "카카시",
      "데쿠",
      "조로",
      "고죠"
    ],
    correct: 1,
    explanation: "미도리야의 별명은 데쿠예요!"
  },
  {
    category: "🪄 장송의 프리렌",
    question: "프리렌의 종족은?",
    answers: [
      "인간",
      "드워프",
      "엘프",
      "요정"
    ],
    correct: 2,
    explanation: "프리렌은 엘프 마법사예요!"
  }
];


// 3. 게임에 사용할 변수
let currentQuestion = 0;
let score = 0;
let correctCount = 0;
let combo = 0;
let timeLeft = QUESTION_TIME;
let timer = null;
let answered = false;
let gameQuestions = [];


// 4. HTML 요소 가져오기
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const nextButton = document.getElementById("next-button");
const clearRecordButton =
  document.getElementById("clear-record-button");

const questionNumber =
  document.getElementById("question-number");

const scoreText =
  document.getElementById("score");

const timerText =
  document.getElementById("timer");

const categoryText =
  document.getElementById("category");

const questionText =
  document.getElementById("question-text");

const answerButtons =
  document.getElementById("answer-buttons");

const feedback =
  document.getElementById("feedback");

const progressBar =
  document.getElementById("progress-bar");

const comboBox =
  document.getElementById("combo-box");


// 5. 화면 바꾸기
function showScreen(screen) {
  startScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");

  screen.classList.remove("hidden");
}


// 6. 저장된 기록 가져오기
function getRecords() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return [];
    }

    const records = JSON.parse(saved);

    if (!Array.isArray(records)) {
      return [];
    }

    // 잘못된 기록은 제외해요.
    return records.filter(record =>
      record &&
      Number.isFinite(record.score) &&
      typeof record.date === "string"
    );

  } catch (error) {
    console.error("기록 읽기 오류:", error);
    return [];
  }
}


// 7. 최고 점수 확인하기
function getBestScore() {
  const records = getRecords();

  if (records.length === 0) {
    return 0;
  }

  return Math.max(
    ...records.map(record => record.score)
  );
}


// 8. 기록 화면 업데이트하기
function updateRecordDisplay() {
  const records = getRecords();

  const recordList =
    document.getElementById("record-list");

  const bestScore = getBestScore();

  document.getElementById(
    "start-best-score"
  ).textContent = bestScore + "점";

  recordList.innerHTML = "";

  if (records.length === 0) {
    const empty = document.createElement("p");

    empty.className = "empty-record";
    empty.textContent = "아직 기록이 없어요!";

    recordList.appendChild(empty);

    return;
  }

  records.forEach((record, index) => {
    const item = document.createElement("div");

    item.className = "record-item";

    const left = document.createElement("span");
    const right = document.createElement("strong");

    const date = new Date(record.date);

    left.textContent =
      (index + 1) + "위 · " +
      date.toLocaleDateString("ko-KR");

    right.textContent = record.score + "점";

    item.appendChild(left);
    item.appendChild(right);

    recordList.appendChild(item);
  });
}


// 9. 게임 기록 저장하기
function saveRecord() {
  const records = getRecords();

  records.push({
    score: score,
    correct: correctCount,
    date: new Date().toISOString()
  });

  // 높은 점수 순으로 정렬
  records.sort((a, b) => b.score - a.score);

  // 최대 5개까지만 저장
  const topRecords = records.slice(0, 5);

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(topRecords)
    );

    return true;

  } catch (error) {
    alert("기록 저장에 실패했어요.");
    return false;
  }
}


// 10. 게임 시작하기
function startGame() {
  clearInterval(timer);

  currentQuestion = 0;
  score = 0;
  correctCount = 0;
  combo = 0;

  // 문제 순서를 무작위로 섞어요.
  gameQuestions = [...questions];

  for (let i = gameQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [gameQuestions[i], gameQuestions[j]] =
      [gameQuestions[j], gameQuestions[i]];
  }

  showScreen(quizScreen);

  showQuestion();
}


// 11. 문제 보여주기
function showQuestion() {
  clearInterval(timer);

  answered = false;

  // 마지막 문제까지 풀었는지 확인
  if (currentQuestion >= gameQuestions.length) {
    finishGame();
    return;
  }

  const question = gameQuestions[currentQuestion];

  questionNumber.textContent =
    (currentQuestion + 1) +
    " / " +
    gameQuestions.length;

  scoreText.textContent = score + "점";

  categoryText.textContent = question.category;
  questionText.textContent = question.question;

  comboBox.textContent =
    "🔥 연속 정답 " + combo + "회";

  feedback.textContent = "";
  feedback.className = "feedback";

  nextButton.classList.add("hidden");

  // 선택지 버튼 만들기
  answerButtons.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.className = "answer-button";

    button.textContent =
      (index + 1) + ". " + answer;

    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    answerButtons.appendChild(button);
  });

  // 시간 초기화
  timeLeft = QUESTION_TIME;

  updateTimerDisplay();

  startTimer();
}


// 12. 시간 표시하기
function updateTimerDisplay() {
  timerText.textContent = timeLeft + "초";

  const percentage =
    (timeLeft / QUESTION_TIME) * 100;

  progressBar.style.width = percentage + "%";

  if (timeLeft <= 5) {
    progressBar.style.background = "#ef4444";
    timerText.style.color = "#dc2626";
  } else {
    progressBar.style.background = "#22c55e";
    timerText.style.color = "#4338ca";
  }
}


// 13. 타이머 시작하기
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;

    updateTimerDisplay();

    if (timeLeft <= 0) {
      clearInterval(timer);
      timeOver();
    }
  }, 1000);
}


// 14. 시간 초과 처리하기
function timeOver() {
  if (answered) {
    return;
  }

  answered = true;
  combo = 0;

  const question = gameQuestions[currentQuestion];

  const buttons =
    answerButtons.querySelectorAll("button");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.correct) {
      button.classList.add("correct");
    }
  });

  feedback.textContent =
    "⏰ 시간이 끝났어요! 정답은 " +
    question.answers[question.correct] +
    "이에요. " +
    question.explanation;

  feedback.className = "feedback bad";

  comboBox.textContent = "🔥 콤보가 초기화됐어요!";

  nextButton.classList.remove("hidden");
}


// 15. 정답 확인하기
function checkAnswer(selectedIndex) {
  if (answered) {
    return;
  }

  answered = true;

  clearInterval(timer);

  const question = gameQuestions[currentQuestion];

  const buttons =
    answerButtons.querySelectorAll("button");

  buttons.forEach(button => {
    button.disabled = true;
  });

  // 정답을 맞혔을 때
  if (selectedIndex === question.correct) {
    score += POINT_PER_ANSWER;

    combo++;
    let bonus = 0;

    // 두 번 이상 연속 정답이면 보너스
    if (combo >= 2) {
      bonus = COMBO_BONUS;
      score += bonus;
    }

    correctCount++;

    buttons[selectedIndex].classList.add("correct");

    feedback.textContent =
      "🎉 정답이에요! +" +
      (POINT_PER_ANSWER + bonus) +
      "점! " +
      question.explanation;

    feedback.className = "feedback good";

    comboBox.textContent =
      "🔥 연속 정답 " + combo + "회";

  } else {
    // 오답이면 콤보 초기화
    combo = 0;

    buttons[selectedIndex].classList.add("wrong");

    buttons[question.correct].classList.add("correct");

    feedback.textContent =
      "아쉽지만 틀렸어요! 정답은 " +
      question.answers[question.correct] +
      "이에요. " +
      question.explanation;

    feedback.className = "feedback bad";

    comboBox.textContent =
      "🔥 콤보가 초기화됐어요!";
  }

  scoreText.textContent = score + "점";

  nextButton.classList.remove("hidden");
}


// 16. 다음 문제로 이동하기
function nextQuestion() {
  if (!answered) {
    return;
  }

  currentQuestion++;

  showQuestion();
}


// 17. 게임 종료하기
function finishGame() {
  clearInterval(timer);

  const oldBest = getBestScore();

  // 결과 저장
  saveRecord();

  const newBest = getBestScore();

  showScreen(resultScreen);

  document.getElementById(
    "final-score"
  ).textContent = score + "점";

  document.getElementById(
    "correct-count"
  ).textContent = correctCount + "개";

  document.getElementById(
    "best-score"
  ).textContent = newBest + "점";

  // 결과 메시지
  const message =
    document.getElementById("result-message");

  if (correctCount === gameQuestions.length) {
    message.textContent =
      "🌟 완벽해요! 애니메이션 박사네요!";
  } else if (correctCount >= 10) {
    message.textContent =
      "👏 대단해요! 애니메이션 고수예요!";
  } else if (correctCount >= 5) {
    message.textContent =
      "😊 잘했어요! 조금만 더 도전해 봐요!";
  } else {
    message.textContent =
      "💪 괜찮아요! 다시 도전해 봐요!";
  }

  // 최고 기록 달성 여부 확인
  const newRecord =
    document.getElementById("new-record");

  if (score > oldBest) {
    newRecord.classList.remove("hidden");
  } else {
    newRecord.classList.add("hidden");
  }

  updateRecordDisplay();
}


// 18. 기록 삭제하기
function clearRecords() {
  const answer = confirm(
    "저장된 게임 기록을 모두 삭제할까요?"
  );

  if (!answer) {
    return;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);

    updateRecordDisplay();

    alert("게임 기록을 삭제했어요!");

  } catch (error) {
    alert("기록을 삭제하지 못했어요.");
  }
}


// 19. 버튼에 기능 연결하기
startButton.addEventListener("click", startGame);

restartButton.addEventListener("click", startGame);

nextButton.addEventListener("click", nextQuestion);

clearRecordButton.addEventListener(
  "click",
  clearRecords
);


// 20. 처음 실행할 때 기록 표시하기
updateRecordDisplay();
