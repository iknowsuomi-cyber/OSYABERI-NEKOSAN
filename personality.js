

// 性格診断の質問データ（全12問）
const personalityQuestions = [

  {
    question: "初めて会う人が多い場所。あなたは？",
    choices: [
      { text: "自分から話しかけてみる", axis: "EI", value: "E" },
      { text: "話しかけられたら楽しく話す", axis: "EI", value: "E" },
      { text: "気の合いそうな人を探す", axis: "EI", value: "I" },
      { text: "一人で落ち着ける場所を探す", axis: "EI", value: "I" }
    ]
  },

  {
    question: "休日の理想的な過ごし方は？",
    choices: [
      { text: "友人と出かけて刺激を楽しむ", axis: "EI", value: "E" },
      { text: "誰かと一緒に趣味を楽しむ", axis: "EI", value: "E" },
      { text: "一人で好きなことに没頭する", axis: "EI", value: "I" },
      { text: "静かな場所でゆっくり過ごす", axis: "EI", value: "I" }
    ]
  },

  {
    question: "何か新しいことを始めるときは？",
    choices: [
      { text: "具体的な手順や実例を調べる", axis: "SN", value: "S" },
      { text: "まず現実的にできるか考える", axis: "SN", value: "S" },
      { text: "可能性や面白い展開を想像する", axis: "SN", value: "N" },
      { text: "まだない新しい方法を考える", axis: "SN", value: "N" }
    ]
  },

  {
    question: "人の話を聞くとき、気になりやすいのは？",
    choices: [
      { text: "実際に何が起きたのか", axis: "SN", value: "S" },
      { text: "具体的にどうすればいいのか", axis: "SN", value: "S" },
      { text: "その人が何を考えているのか", axis: "SN", value: "N" },
      { text: "この先どうなっていくのか", axis: "SN", value: "N" }
    ]
  },

  {
    question: "友人から悩みを相談されたら？",
    choices: [
      { text: "解決策を一緒に考える", axis: "TF", value: "T" },
      { text: "何が問題なのか整理する", axis: "TF", value: "T" },
      { text: "まず気持ちに寄り添う", axis: "TF", value: "F" },
      { text: "相手が安心できる言葉をかける", axis: "TF", value: "F" }
    ]
  },

  {
    question: "何かを決めるとき、優先するのは？",
    choices: [
      { text: "筋が通っているかどうか", axis: "TF", value: "T" },
      { text: "公平で合理的かどうか", axis: "TF", value: "T" },
      { text: "自分や周囲が納得できるか", axis: "TF", value: "F" },
      { text: "誰かを傷つけないかどうか", axis: "TF", value: "F" }
    ]
  },

  {
    question: "旅行に行くなら、どちらが好き？",
    choices: [
      { text: "予定を細かく決めておきたい", axis: "JP", value: "J" },
      { text: "目的地や時間を決めておきたい", axis: "JP", value: "J" },
      { text: "その日の気分で行動したい", axis: "JP", value: "P" },
      { text: "予定外の出来事も楽しみたい", axis: "JP", value: "P" }
    ]
  },

  {
    question: "締め切りのある作業。あなたは？",
    choices: [
      { text: "早めに終わらせて安心したい", axis: "JP", value: "J" },
      { text: "計画を立てて進めたい", axis: "JP", value: "J" },
      { text: "集中できるタイミングで進めたい", axis: "JP", value: "P" },
      { text: "最後に一気に仕上げることが多い", axis: "JP", value: "P" }
    ]
  },

  {
    question: "大切な人と意見が食い違ったら？",
    choices: [
      { text: "納得できるまで話し合いたい", axis: "TF", value: "T" },
      { text: "お互いの考えを整理したい", axis: "TF", value: "T" },
      { text: "相手の気持ちを理解したい", axis: "TF", value: "F" },
      { text: "関係が悪くならないようにしたい", axis: "TF", value: "F" }
    ]
  },

  {
    question: "困難に直面したとき、あなたは？",
    choices: [
      { text: "現実的な方法を探して動く", axis: "SN", value: "S" },
      { text: "一つずつ確実に解決する", axis: "SN", value: "S" },
      { text: "別の可能性がないか考える", axis: "SN", value: "N" },
      { text: "今までにない方法を試してみる", axis: "SN", value: "N" }
    ]
  },

  {
    question: "人と一緒に過ごしたあと、どうなる？",
    choices: [
      { text: "楽しくてもっと誰かと話したくなる", axis: "EI", value: "E" },
      { text: "充実して元気になる", axis: "EI", value: "E" },
      { text: "楽しかったけれど一人の時間も欲しい", axis: "EI", value: "I" },
      { text: "静かな場所でエネルギーを回復したい", axis: "EI", value: "I" }
    ]
  },

  {
    question: "理想の生活に近いのは？",
    choices: [
      { text: "安定した日々を計画的に過ごす", axis: "JP", value: "J" },
      { text: "目標に向かって着実に進む", axis: "JP", value: "J" },
      { text: "自由に選択しながら暮らす", axis: "JP", value: "P" },
      { text: "変化や新しい発見を楽しむ", axis: "JP", value: "P" }
    ]
  }

];


// 診断で選んだ回答を保存する
let personalityAnswers = [];

// HTMLの要素を取得
const personalityStart = document.getElementById("personality-start");
const personalityIntro = document.querySelector(".personality-intro");
const personalityQuiz = document.getElementById("personality-quiz");
const questionNumber = document.getElementById("question-number");
const quizQuestion = document.getElementById("quiz-question");
const quizChoices = document.getElementById("quiz-choices");
const quizProgressFill = document.getElementById("quiz-progress-fill");
// 診断結果画面の要素を取得
const personalityResult = document.getElementById("personality-result");
const personalityResultContent = document.getElementById("personality-result-content");
const personalityRetry = document.getElementById("personality-retry");

// 現在の質問番号
let currentQuestion = 0;

// 質問を表示する
function showPersonalityQuestion() {
  const question = personalityQuestions[currentQuestion];

  questionNumber.textContent = String(currentQuestion + 1).padStart(2, "0");
  quizQuestion.textContent = question.question;

  quizProgressFill.style.width =
    `${(currentQuestion / personalityQuestions.length) * 100}%`;

  quizChoices.innerHTML = "";

  question.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "quiz-choice";
    button.textContent = choice.text;

    button.addEventListener("click", () => {
      personalityAnswers.push({
  axis: choice.axis,
  value: choice.value,
  traits: personalityAnswerTraits[currentQuestion][choiceIndex]
});
      currentQuestion++;

      if (currentQuestion < personalityQuestions.length) {
        showPersonalityQuestion();
      } else {
        finishPersonalityQuiz();
      }
    });

    quizChoices.appendChild(button);
  });
}

// 診断を開始する
personalityStart.addEventListener("click", () => {
  personalityAnswers = [];
  currentQuestion = 0;

  personalityIntro.style.display = "none";
  personalityQuiz.style.display = "block";

  showPersonalityQuestion();
});

// 12問回答したとき

function finishPersonalityQuiz() {

  // MBTIを計算する
  const mbti = calculatePersonalityMBTI();

  // MBTIに合うキャラクターを探す
  const character = findPersonalityCharacter(mbti);

  // 質問画面を隠して結果画面を表示
  personalityQuiz.style.display = "none";
  personalityResult.style.display = "block";

  if (character) {

  // キャラクターの個性データを取得
  const traits = personalityTraits[character.id] || [];

  personalityResultContent.innerHTML = `
    <div class="personality-result-card">

      <p class="result-label">YOUR PERSONALITY MATCH</p>

      <h3>${mbti}</h3>

      <p>あなたに似ているキャラクターは……</p>

      <img
        src="${character.image}"
        alt="${character.name}"
        class="personality-result-image"
      >

      <h2>${character.name}</h2>

      <p class="result-character-id">CHARACTER ID：${character.id}</p>

      <div class="result-traits">
        <p>このキャラクターの個性</p>

        <div class="result-trait-list">
          ${traits.map(trait => `
            <span class="result-trait">${trait}</span>
          `).join("")}
        </div>
      </div>

    </div>
  `;
} else {
    personalityResultContent.innerHTML = `
      <p>あなたの診断タイプ</p>
      <h3>${mbti}</h3>
      <p>今回は該当するキャラクターが見つかりませんでした。</p>
    `;
  }

  console.log("診断回答:", personalityAnswers);
  console.log("診断MBTI:", mbti);
}




// 28人のキャラクターMBTI・エニアグラムデータ
// 28人のキャラクターMBTI・エニアグラムデータ
const personalityCharacters = [
  { id: "01", name: "逢坂 西成", mbti: "ISTJ", enneagram: "6w5", image: "images/characters/01.png" },
  { id: "02", name: "柊居鶴", mbti: "INFP", enneagram: "3w2", image: "images/characters/02.png" },
  { id: "03", name: "浦上 純羽", mbti: "INTJ", enneagram: "8w9", image: "images/characters/03.png" },
  { id: "04", name: "高原 多救", mbti: "ENFJ", enneagram: "6w7", image: "images/characters/04.png" },
  { id: "05", name: "雨海 カカ", mbti: "ESTJ", enneagram: "1w2", image: "images/characters/05.png" },
  { id: "06", name: "雨海 夢叶", mbti: "INFJ", enneagram: "9w1", image: "images/characters/06.png" },
  { id: "07", name: "白賀井 創明", mbti: "INFP", enneagram: "7w6", image: "images/characters/07.png" },
  { id: "08", name: "乙樹 愛籠", mbti: "INTP", enneagram: "5w4", image: "images/characters/08.png" },
  { id: "09", name: "恋空 麗乃", mbti: "ISTJ", image: "images/characters/09.png" },
  { id: "10", name: "紅達 磨咲", mbti: "ESFJ", image: "images/characters/10.png" },
  { id: "11", name: "心躍 愛音", mbti: "ENFP", image: "images/characters/11.png" },
  { id: "12", name: "沈暗 虚", mbti: "INTP", image: "images/characters/12.png" },
  { id: "13", name: "橘 半助", mbti: "ESFP", image: "images/characters/13.png" },
  { id: "14", name: "桑原 百和", mbti: "ESFP", image: "images/characters/14.png" },
  { id: "15", name: "ロンド", mbti: "ENTP", image: "images/characters/15.png" },
  { id: "16", name: "蓮草（白鳥 湖遥）", mbti: "ISTP", image: "images/characters/16.png" },
  { id: "17", name: "日廻 棘", mbti: "ESTP", image: "images/characters/17.png" },
  { id: "18", name: "愛月 輝夜", mbti: "INFJ", image: "images/characters/18.png" },
  { id: "19", name: "糸魚川 燕", mbti: "ISTJ", image: "images/characters/19.png" },
  { id: "20", name: "華恋 愛姫", mbti: "ISFJ", image: "images/characters/20.png" },
  { id: "21", name: "陽巡 君匡", mbti: "ISFJ", image: "images/characters/21.png" },
  { id: "22", name: "大浦 獅子", mbti: "ISFP", image: "images/characters/22.png" },
  { id: "23", name: "等育 安愛", mbti: "ESFJ", image: "images/characters/23.png" },
  { id: "24", name: "鬼氣 永冥", mbti: "INFJ", image: "images/characters/24.png" },
  { id: "25", name: "泉妻 春霞", mbti: "ENTP", image: "images/characters/25.png" },
  { id: "26", name: "小夫家 来海", mbti: "ISTJ", image: "images/characters/26.png" },
  { id: "27", name: "愛酔 藤麻", mbti: "ENTJ", image: "images/characters/27.png" },
  { id: "28", name: "清生 愛純", mbti: "ESFJ", image: "images/characters/28.png" }
];



// 回答からMBTIを計算する
function calculatePersonalityMBTI() {
  const axes = ["EI", "SN", "TF", "JP"];

  const result = axes.map(axis => {
    const answers = personalityAnswers.filter(
      answer => answer.axis === axis
    );

    const firstLetter = axis[0];
    const secondLetter = axis[1];

    const firstCount = answers.filter(
      answer => answer.value === firstLetter
    ).length;

    const secondCount = answers.filter(
      answer => answer.value === secondLetter
    ).length;

    // 同数の場合は、その軸で最初に選んだ回答を採用
    if (firstCount === secondCount) {
      return answers[0].value;
    }

    return firstCount > secondCount
      ? firstLetter
      : secondLetter;
  });

  return result.join("");
}


// 診断結果に合うキャラクターを探す

// MBTIの近さを点数化してキャラクターを選ぶ
function findPersonalityCharacter(mbti) {

  // 回答で選ばれた性格タグの出現回数を集計
  const traitCounts = {};

  personalityAnswers.forEach(answer => {
    answer.traits.forEach(trait => {
      traitCounts[trait] = (traitCounts[trait] || 0) + 1;
    });
  });

  // 28人それぞれの相性を計算
  const scoredCharacters = personalityCharacters.map(character => {

    // MBTIの一致数
    let mbtiScore = 0;

    for (let i = 0; i < 4; i++) {
      if (character.mbti[i] === mbti[i]) {
        mbtiScore++;
      }
    }

    // 性格タグの一致数
    const traits = personalityTraits[character.id] || [];

    let traitScore = 0;

    traits.forEach(trait => {
      traitScore += traitCounts[trait] || 0;
    });

    // MBTIと性格タグを合わせた総合点
    const totalScore = mbtiScore * 2 + traitScore;

    return {
      ...character,
      mbtiScore,
      traitScore,
      totalScore
    };
  });

  // 最も総合点が高いキャラクターを探す
  const highestScore = Math.max(
    ...scoredCharacters.map(character => character.totalScore)
  );

  // 同点のキャラクターが複数いる場合はランダムで選ぶ
  const candidates = scoredCharacters.filter(
    character => character.totalScore === highestScore
  );

  return candidates[Math.floor(Math.random() * candidates.length)];
}



// もう一度診断するボタン
personalityRetry.addEventListener("click", () => {

  // 回答をリセット
  personalityAnswers = [];
  currentQuestion = 0;

  // 結果画面を隠す
  personalityResult.style.display = "none";

  // 最初の案内画面を表示
  personalityIntro.style.display = "block";

});

// キャラクターごとの個性データ
const personalityTraits = {
  "01": ["誠実", "責任感", "一途", "慎重"],
  "02": ["話術", "機転", "遊び心", "観察力"],
  "03": ["信念", "忠誠心", "冷静", "目的意識"],
  "04": ["親しみやすさ", "肯定", "好奇心", "面倒見"],
  "05": ["行動力", "現実主義", "問題解決", "仲間思い"],
  "06": ["繊細", "理想", "優しさ", "慎重"],
  "07": ["創造性", "好奇心", "前向き", "発想力"],
  "08": ["知的好奇心", "考察", "共存", "独自性"],
  "09": ["献身", "深い愛情", "保護", "一途"],
  "10": ["面倒見", "責任感", "家族思い", "献身"],
  "11": ["好奇心", "社交性", "世話好き", "前向き"],
  "12": ["観察力", "冷静", "慎重", "誠実"],
  "13": ["行動力", "明るさ", "家族思い", "体験重視"],
  "14": ["観察力", "好奇心", "優しさ", "信念"],
  "15": ["想像力", "機転", "話術", "繊細"],
  "16": ["自立心", "決断力", "行動力", "率直"],
  "17": ["表現力", "観察力", "柔軟性", "忠誠心"],
  "18": ["献身", "思い出", "繊細", "愛情"],
  "19": ["努力家", "規律", "責任感", "保護"],
  "20": ["共感", "思いやり", "慎重", "信念"],
  "21": ["控えめ", "努力家", "誠実", "安心感"],
  "22": ["親しみやすさ", "趣味", "共有", "自然体"],
  "23": ["肯定", "愛情", "親しみやすさ", "好奇心"],
  "24": ["警戒心", "信念", "愛情", "保護"],
  "25": ["適応力", "創作", "美的感覚", "居場所"],
  "26": ["責任感", "計画性", "自立心", "対等"],
  "27": ["戦略", "先読み", "実行力", "主導"],
  "28": ["社交性", "献身", "愛情", "つながり"]
};

// 各質問の選択肢に対応する性格タグ
const personalityAnswerTraits = [
  // Q1：初対面での行動
  [
    ["社交性", "行動力"],
    ["親しみやすさ", "適応力"],
    ["観察力", "慎重"],
    ["自立心", "控えめ"]
  ],

  // Q2：休日の過ごし方
  [
    ["社交性", "行動力"],
    ["共有", "趣味"],
    ["独自性", "好奇心"],
    ["慎重", "独自性"]
  ],

  // Q3：新しいことへの取り組み方
  [
    ["計画性", "努力家"],
    ["現実主義", "責任感"],
    ["想像力", "好奇心"],
    ["創造性", "機転"]
  ],

  // Q4：人の話を聞くとき
  [
    ["観察力", "現実主義"],
    ["問題解決", "行動力"],
    ["共感", "観察力"],
    ["思いやり", "想像力"]
  ],

  // Q5：友人から相談されたとき
  [
    ["問題解決", "行動力"],
    ["冷静", "観察力"],
    ["共感", "思いやり"],
    ["肯定", "愛情"]
  ],

  // Q6：何かを決めるとき
  [
    ["信念", "冷静"],
    ["信念", "現実主義"],
    ["思いやり", "共感"],
    ["献身", "愛情"]
  ],

  // Q7：旅行の計画
  [
    ["計画性", "慎重"],
    ["計画性", "現実主義"],
    ["柔軟性", "自立心"],
    ["好奇心", "創造性"]
  ],

  // Q8：締め切りのある作業
  [
    ["責任感", "計画性"],
    ["努力家", "計画性"],
    ["柔軟性", "自立心"],
    ["行動力", "努力家"]
  ],

  // Q9：大切な人との意見の違い
  [
    ["信念", "率直"],
    ["冷静", "観察力"],
    ["共感", "愛情"],
    ["思いやり", "献身"]
  ],

  // Q10：困難に直面したとき
  [
    ["現実主義", "行動力"],
    ["努力家", "責任感"],
    ["想像力", "柔軟性"],
    ["創造性", "好奇心"]
  ],

  // Q11：人と過ごしたあとの気分
  [
    ["社交性", "行動力"],
    ["親しみやすさ", "愛情"],
    ["自立心", "慎重"],
    ["控えめ", "独自性"]
  ],

  // Q12：理想の生活
  [
    ["計画性", "安心感"],
    ["努力家", "責任感"],
    ["自立心", "自立心"],
    ["好奇心", "柔軟性"]
  ]
];
