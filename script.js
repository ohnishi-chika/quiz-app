// 1回のクイズで出題する問題数
const QUESTIONS_PER_QUIZ = 5;

// 出題候補となる問題プール（ここからランダムに5問を抽出して出題する）
// answerIndex は choices 配列内の正解の位置（0始まり）
const questionPool = [
  {
    question: "日本の都道府県の数はいくつでしょう？",
    choices: ["43", "45", "47", "50"],
    answerIndex: 2
  },
  {
    question: "1年で最も日が短い日を何と呼ぶでしょう？",
    choices: ["夏至", "冬至", "春分", "秋分"],
    answerIndex: 1
  },
  {
    question: "次のうち、郵便物を送るときに必要なものはどれでしょう？",
    choices: ["切手", "印鑑", "通帳", "定規"],
    answerIndex: 0
  },
  {
    question: "「五里霧中」の意味として正しいものはどれでしょう？",
    choices: [
      "物事の見通しが立たず迷うこと",
      "とても急いでいる様子",
      "大いに喜ぶこと",
      "計画が順調に進むこと"
    ],
    answerIndex: 0
  },
  {
    question: "次のうち、一般的に「三大栄養素」に含まれないものはどれでしょう？",
    choices: ["炭水化物", "たんぱく質", "脂質", "ビタミン"],
    answerIndex: 3
  },
  {
    question: "1年は何週間でしょう？（最も近いものを選んでください）",
    choices: ["約42週間", "約48週間", "約52週間", "約58週間"],
    answerIndex: 2
  },
  {
    question: "次のうち、目上の人に対して使う敬語表現はどれでしょう？",
    choices: ["拝見する", "見てやる", "見てみろ", "見ておけ"],
    answerIndex: 0
  },
  {
    question: "「議論が活発に行われること」を表す四字熟語はどれでしょう？",
    choices: ["以心伝心", "百花繚乱", "侃々諤々", "一期一会"],
    answerIndex: 2
  },
  {
    question: "次のうち、一般的に冷蔵庫で保存すべき食品はどれでしょう？",
    choices: ["牛乳", "じゃがいも", "玉ねぎ", "米"],
    answerIndex: 0
  },
  {
    question: "手紙の宛名に使う敬称として正しいものはどれでしょう？",
    choices: ["様", "君", "ちゃん", "氏"],
    answerIndex: 0
  },
  {
    question: "次のうち、消費税が2024年時点で原則何%か正しいものはどれでしょう？",
    choices: ["5%", "8%", "10%", "12%"],
    answerIndex: 2
  },
  {
    question: "「親しき仲にも礼儀あり」の意味として正しいものはどれでしょう？",
    choices: [
      "親しい間柄でも礼儀を忘れてはいけないということ",
      "礼儀正しい人とだけ付き合うべきだということ",
      "親しくなるには礼儀が不要だということ",
      "礼儀を守れば誰とでも親しくなれるということ"
    ],
    answerIndex: 0
  },
  {
    question: "次のうち、一般的にビジネスメールの結びの言葉として適切なものはどれでしょう？",
    choices: [
      "よろしくお願いいたします",
      "じゃあね",
      "またな",
      "ばいばい"
    ],
    answerIndex: 0
  },
  {
    question: "1日の時間は何時間でしょう？",
    choices: ["12時間", "20時間", "24時間", "30時間"],
    answerIndex: 2
  },
  {
    question: "次のうち、地震が発生したときにまず取るべき行動として適切なものはどれでしょう？",
    choices: [
      "まず身の安全を確保する",
      "すぐに外へ走り出る",
      "エレベーターで避難する",
      "高い場所のものを片付ける"
    ],
    answerIndex: 0
  },
  {
    question: "和食の基本となる「一汁三菜」の「一汁」が指すものはどれでしょう？",
    choices: ["ご飯", "汁物", "漬物", "主菜"],
    answerIndex: 1
  }
];

// 画面切り替え用の3つのスクリーン要素
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

// 操作ボタン要素
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const retryBtn = document.getElementById("retry-btn");
const newSetBtn = document.getElementById("new-set-btn");

// クイズ画面内の表示要素
const questionNumberEl = document.getElementById("question-number");
const questionTextEl = document.getElementById("question-text");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");

// 結果画面の表示要素
const scoreTextEl = document.getElementById("score-text");
const commentTextEl = document.getElementById("comment-text");

// クイズの進行状態を保持する変数
let currentQuestions = []; // 今回出題する問題（プールから抽出した5問）
let currentIndex = 0;      // 現在何問目を表示しているか（0始まり）
let score = 0;             // 正解数

// 「スタート」ボタン：プールから新規に5問を抽出して開始
startBtn.addEventListener("click", () => beginQuiz({ pickNewQuestions: true }));
// 「次の問題へ／結果を見る」ボタン：次の問題か結果画面へ進む
nextBtn.addEventListener("click", goToNextQuestion);
// 「もう一度挑戦する」ボタン：直前と同じ5問でスコアをリセットして再挑戦
retryBtn.addEventListener("click", () => beginQuiz({ pickNewQuestions: false }));
// 「別の問題に挑戦する」ボタン：プールから新たに5問を抽出して再挑戦
newSetBtn.addEventListener("click", () => beginQuiz({ pickNewQuestions: true }));

// クイズを開始（または再開）する
// pickNewQuestions が true の場合、プールから新たに5問を抽出する
// false の場合は currentQuestions（直前の出題セット）をそのまま使い回す
function beginQuiz({ pickNewQuestions }) {
  if (pickNewQuestions || currentQuestions.length === 0) {
    currentQuestions = pickRandomQuestions(questionPool, QUESTIONS_PER_QUIZ);
  }
  currentIndex = 0;
  score = 0;
  showScreen(quizScreen);
  renderQuestion();
}

// 問題プールをシャッフルし、先頭から count 件を取り出す
function pickRandomQuestions(pool, count) {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// 現在の問題（currentIndex番目）を画面に描画する
function renderQuestion() {
  const current = currentQuestions[currentIndex];
  questionNumberEl.textContent = `第${currentIndex + 1}問 / 全${currentQuestions.length}問`;
  questionTextEl.textContent = current.question;

  // 前の問題の選択肢・フィードバック・「次へ」ボタンの表示状態をリセット
  choicesEl.innerHTML = "";
  feedbackEl.classList.add("hidden");
  feedbackEl.classList.remove("correct", "incorrect");
  nextBtn.classList.add("hidden");

  // 選択肢ボタンを動的に生成し、クリック時に selectAnswer を呼び出すよう設定
  current.choices.forEach((choiceText, index) => {
    const btn = document.createElement("button");
    btn.textContent = choiceText;
    btn.classList.add("choice-btn");
    btn.addEventListener("click", () => selectAnswer(index, btn));
    choicesEl.appendChild(btn);
  });
}

// 選択肢が選ばれたときの処理（正誤判定とフィードバック表示）
function selectAnswer(selectedIndex, selectedBtn) {
  const current = currentQuestions[currentIndex];
  const isCorrect = selectedIndex === current.answerIndex;

  // 全選択肢を操作不可にし、正解は緑、選んだ誤答は赤でハイライトする
  const allButtons = choicesEl.querySelectorAll(".choice-btn");
  allButtons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === current.answerIndex) {
      btn.classList.add("correct");
    } else if (index === selectedIndex) {
      btn.classList.add("incorrect");
    }
  });

  // 正解ならスコアを加算し、正誤に応じたフィードバックメッセージを表示
  if (isCorrect) {
    score++;
    feedbackEl.textContent = "正解！";
    feedbackEl.classList.add("correct");
  } else {
    feedbackEl.textContent = "不正解…";
    feedbackEl.classList.add("incorrect");
  }
  feedbackEl.classList.remove("hidden");

  // 最終問題なら「結果を見る」、それ以外は「次の問題へ」とボタンの文言を切り替えて表示
  nextBtn.textContent = currentIndex === currentQuestions.length - 1 ? "結果を見る" : "次の問題へ";
  nextBtn.classList.remove("hidden");
}

// 次の問題へ進む。最終問題の後であれば結果画面を表示する
function goToNextQuestion() {
  currentIndex++;
  if (currentIndex < currentQuestions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

// 結果画面にスコアと総評コメントを表示する
function showResult() {
  showScreen(resultScreen);
  scoreTextEl.textContent = `${currentQuestions.length}問中 ${score}問正解！`;
  commentTextEl.textContent = getComment(score, currentQuestions.length);
}

// 正解数に応じて表示する総評コメントを返す
// 全問正解／6割以上／1問以上正解／0問正解 の4段階で評価する
function getComment(score, total) {
  if (score === total) {
    return "すごい！この調子で一般常識マスターを目指そう！";
  } else if (score >= total * 0.6) {
    return "なかなかの実力です！もう少しで満点ですね。";
  } else if (score > 0) {
    return "惜しい！復習してもう一度挑戦してみよう。";
  } else {
    return "次はきっとうまくいく！何度でも挑戦してみよう。";
  }
}

// 指定したスクリーンだけを表示し、それ以外は非表示にする（画面切り替え）
function showScreen(screenToShow) {
  [startScreen, quizScreen, resultScreen].forEach((screen) => {
    screen.classList.toggle("hidden", screen !== screenToShow);
  });
}
