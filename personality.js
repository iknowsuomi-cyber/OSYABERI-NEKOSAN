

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

    // 以前選んだ回答を表示する
    if (personalityAnswers[currentQuestion]?.choiceIndex === choiceIndex) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      // 今の質問番号に回答を保存・更新する
      personalityAnswers[currentQuestion] = {
        axis: choice.axis,
        value: choice.value,
        traits: personalityAnswerTraits[currentQuestion][choiceIndex],
        choiceIndex: choiceIndex
      };

      currentQuestion++;

      if (currentQuestion < personalityQuestions.length) {
        showPersonalityQuestion();
      } else {
        finishPersonalityQuiz();
      }
    });

    quizChoices.appendChild(button);
  });

  // 2問目以降に「前の質問へ戻る」ボタンを表示
  if (currentQuestion > 0) {
    const backButton = document.createElement("button");

    backButton.type = "button";
    backButton.className = "quiz-back-button";
    backButton.textContent = "← 前の質問へ戻る";

    backButton.addEventListener("click", () => {
      currentQuestion--;
      showPersonalityQuestion();
    });

    quizChoices.appendChild(backButton);
  }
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

<div class="result-message">
  <p class="result-section-label">CHARACTER PROFILE</p>
  <h4>このキャラクターの魅力</h4>
  <p>${personalityMessages[character.id].charm}</p>
</div>

<div class="result-message result-message-quote">
  <p class="result-section-label">MESSAGE FOR YOU</p>
  <h4>あなたへのメッセージ</h4>
  <p>${personalityMessages[character.id].message}</p>
</div>
<button
  type="button"
  id="save-personality-image"
  class="save-personality-image"
>
  診断結果を画像で保存
</button>
    </div>
  `;

      // 診断結果画像の保存処理
const saveButton = document.getElementById("save-personality-image");

saveButton.addEventListener("click", async () => {

  saveButton.disabled = true;
  saveButton.textContent = "画像を作成中...";

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = 900;
  canvas.height = 1400;

  // 背景
  ctx.fillStyle = "#fffaf7";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 外枠
  ctx.strokeStyle = "#d9bda9";
  ctx.lineWidth = 3;
  ctx.strokeRect(30, 30, 840, 1340);

  // タイトル
  ctx.textAlign = "center";
  ctx.fillStyle = "#a77f70";
  ctx.font = "24px serif";
  ctx.fillText("YOUR PERSONALITY MATCH", 450, 95);

  // MBTI
  ctx.fillStyle = "#765d53";
  ctx.font = "bold 64px serif";
  ctx.fillText(mbti, 450, 180);

  // キャラクター画像
  const img = new Image();

  img.onload = async () => {

    const maxWidth = 430;
    const maxHeight = 580;

    const scale = Math.min(
      maxWidth / img.width,
      maxHeight / img.height
    );

    const width = img.width * scale;
    const height = img.height * scale;

    ctx.drawImage(
      img,
      (900 - width) / 2,
      220 + (580 - height) / 2,
      width,
      height
    );

    // キャラクター名
    ctx.fillStyle = "#51443f";
    ctx.font = "bold 38px sans-serif";
    ctx.fillText(character.name, 450, 865);

    // ID
    ctx.fillStyle = "#a58d83";
    ctx.font = "20px sans-serif";
    ctx.fillText("CHARACTER ID : " + character.id, 450, 910);

    // 個性
    ctx.fillStyle = "#9e7769";
    ctx.font = "bold 25px sans-serif";
    ctx.fillText("PERSONALITY", 450, 975);

    ctx.fillStyle = "#765d53";
    ctx.font = "22px sans-serif";
    ctx.fillText(
      traits.join(" ・ "),
      450,
      1020,
      780
    );

    // メッセージ
    ctx.fillStyle = "#9e7769";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("MESSAGE FOR YOU", 450, 1090);

    ctx.fillStyle = "#655750";
    ctx.font = "21px sans-serif";

    const message = personalityMessages[character.id].message;

    const maxChars = 32;
    for (let i = 0; i < message.length; i += maxChars) {
      ctx.fillText(
        message.slice(i, i + maxChars),
        450,
        1140 + (i / maxChars) * 38,
        780
      );
    }

    // PNG画像を作成
try {
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) {
        resolve(result);
      } else {
        reject(new Error("画像の作成に失敗しました"));
      }
    }, "image/png");
  });

  const file = new File(
    [blob],
    `personality-${character.id}.png`,
    { type: "image/png" }
  );

  // 画像共有に対応している場合
 // スマホは共有、PCは直接ダウンロード
const isMobile = window.matchMedia("(pointer: coarse)").matches;

if (
  isMobile &&
  navigator.canShare &&
  navigator.canShare({ files: [file] }) &&
  navigator.share
) {
  await navigator.share({
    files: [file],
    title: "性格診断結果",
    text: "私に似ているキャラクターはこの子でした！"
  });
} else {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `personality-${character.id}.png`;
  link.style.display = "none";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

} catch (error) {
  if (error.name === "AbortError") {
    console.log("画像の共有をキャンセルしました。");
  } else {
    console.error("画像保存エラー:", error);
    alert("画像を作成できませんでした。");
  }
} finally {
  saveButton.disabled = false;
  saveButton.textContent = "診断結果を画像で保存";
}
  };

  img.onerror = () => {
    alert("キャラクター画像を読み込めませんでした。");
    saveButton.disabled = false;
    saveButton.textContent = "診断結果を画像で保存";
  };

  img.src = character.image;

});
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

// MBTIと性格タグからキャラクターを選ぶ
function findPersonalityCharacter(mbti) {

  // 回答で選ばれた性格タグの出現回数を集計
  const traitCounts = {};

  personalityAnswers.forEach(answer => {
    answer.traits.forEach(trait => {
      traitCounts[trait] = (traitCounts[trait] || 0) + 1;
    });
  });

  // 診断MBTIと完全一致するキャラクターを探す
  let candidates = personalityCharacters.filter(
    character => character.mbti === mbti
  );

  // 完全一致するキャラクターがいない場合は、
  // MBTIの一致数が最も多いキャラクターを候補にする
  if (candidates.length === 0) {

    const scoredCharacters = personalityCharacters.map(character => {
      let mbtiScore = 0;

      for (let i = 0; i < 4; i++) {
        if (character.mbti[i] === mbti[i]) {
          mbtiScore++;
        }
      }

      return {
        ...character,
        mbtiScore
      };
    });

    const highestScore = Math.max(
      ...scoredCharacters.map(character => character.mbtiScore)
    );

    candidates = scoredCharacters.filter(
      character => character.mbtiScore === highestScore
    );
  }

  // 候補の中で性格タグの一致数を比較
  const scoredCandidates = candidates.map(character => {

    const traits = personalityTraits[character.id] || [];

    let traitScore = 0;

    traits.forEach(trait => {
      traitScore += traitCounts[trait] || 0;
    });

    return {
      ...character,
      traitScore
    };
  });

  // 最も性格タグの点数が高いキャラクターを選ぶ
  const highestTraitScore = Math.max(
    ...scoredCandidates.map(character => character.traitScore)
  );

  const finalCandidates = scoredCandidates.filter(
    character => character.traitScore === highestTraitScore
  );

  return finalCandidates[
    Math.floor(Math.random() * finalCandidates.length)
  ];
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

// 診断メニューに戻る
const personalityBack = document.getElementById("personality-back");

personalityBack.addEventListener("click", () => {
  window.location.href = "diagnosis.html";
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
// 28人分の診断コメント
const personalityMessages = {

  "01": {
    charm: "誠実で責任感が強く、大切な人への愛情を行動で示す人。",
    message: "焦らなくても大丈夫。あなたが積み重ねてきた努力は、きっと誰かに届いているよ。"
  },

  "02": {
    charm: "言葉選びが巧みで、観察力と機転を持ち合わせた人。",
    message: "あなたらしい言葉と遊び心を大切にして。誰かの心を動かす力が、あなたにはあるよ。"
  },

  "03": {
    charm: "冷静な判断力と揺るがない信念を持ち、大切なものを守ろうとする人。",
    message: "自分の信じた道を進んで。あなたの静かな強さは、きっと誰かの支えになる。"
  },

  "04": {
    charm: "親しみやすく、相手を肯定しながら支えられる面倒見のよい人。",
    message: "誰かを大切にするのと同じくらい、自分のことも大切にしてあげてね。"
  },

  "05": {
    charm: "行動力と現実的な判断力を備え、仲間のために動ける人。",
    message: "考えるだけでなく、動き出せるあなたは頼もしい存在。自分の力を信じて！"
  },

  "06": {
    charm: "繊細な感性と優しさを持ち、心の中に大切な理想を抱いている人。",
    message: "小さな幸せを見つけるあなたの感性を大切に。希望を持ち続けていいんだよ。"
  },

  "07": {
    charm: "好奇心と創造性にあふれ、好きなことにまっすぐ夢中になれる人。",
    message: "面白そう！と思った気持ちを大切に。あなたの発想が新しい世界を連れてきてくれるよ。"
  },

  "08": {
    charm: "知的好奇心が旺盛で、物事を深く考える独自の視点を持つ人。",
    message: "あなたの考え方は、あなたにしかないもの。無理に誰かと同じにならなくていいよ。"
  },

  "09": {
    charm: "自分よりも相手を大切にし、深い愛情を静かに注ぐ人。",
    message: "大切な人を守るように、自分自身のことも守ってあげてね。"
  },

  "10": {
    charm: "明るさと面倒見のよさを持ち、身近な人を笑顔にできる人。",
    message: "いつも誰かを支えているあなた。たまには誰かに甘えてもいいんだよ。"
  },

  "11": {
    charm: "好奇心旺盛で社交的。楽しいことを見つけ、人との距離を縮めるのが得意な人。",
    message: "あなたの『楽しい！』は周りにも伝染するよ。好奇心のままに、世界を楽しんで！"
  },

  "12": {
    charm: "冷静な観察力と分析力を持ち、本音を簡単には見せない慎重な人。",
    message: "無理に心を開かなくても大丈夫。あなたを理解してくれる人との時間を大切にしてね。"
  },

  "13": {
    charm: "明るく活動的で、実際に経験することから多くを学ぶ人。",
    message: "思い切って飛び込んでみよう。あなたの行動の先には、きっと素敵な出会いがあるよ。"
  },

  "14": {
    charm: "優しさと観察力を持ち、あらゆる命や存在を尊重できる人。",
    message: "あなたが大切にしている優しさを忘れないで。その眼差しは世界を少し温かくするよ。"
  },

  "15": {
    charm: "想像力と話術に優れ、物事を多角的に考える好奇心旺盛な人。",
    message: "何気ない冗談やアイデアにも、あなたらしさが詰まっているよ。自分の面白さを信じて！"
  },

  "16": {
    charm: "自立心と決断力があり、自分の目標に向かってまっすぐ進む人。",
    message: "自分で決めた道を進むあなたは強い人。でも、誰かを頼ることも忘れないでね。"
  },

  "17": {
    charm: "表現力と柔軟性に優れ、周囲をよく観察しながら立ち回れる人。",
    message: "いろいろな顔を持つあなたも、全部あなた自身。自分らしい表現を楽しんで！"
  },

  "18": {
    charm: "繊細で愛情深く、大切な人との思い出を何よりも大事にする人。",
    message: "誰かを想う気持ちは、形に残らなくても消えないよ。あなたの優しさを大切にしてね。"
  },

  "19": {
    charm: "努力家で規律を重んじ、責任感を持って大切な人を守ろうとする人。",
    message: "頑張り続けることだけが正解じゃないよ。休む時間も、あなたに必要な大切な時間。"
  },

  "20": {
    charm: "共感力と思いやりにあふれ、誰かを救いたいという強い意志を持つ人。",
    message: "誰かの痛みに気づけるあなたは素敵。でも、あなた自身の心の声も聞いてあげてね。"
  },

  "21": {
    charm: "控えめで慎重ながら、好きなことには努力を惜しまない誠実な人。",
    message: "少しずつで大丈夫。あなたが大切に育ててきたものは、きっとあなたの自信になるよ。"
  },

  "22": {
    charm: "自然体で人懐っこく、好きなものを誰かと共有することを楽しめる人。",
    message: "好きなものを好きと言えるあなたでいてね。その楽しそうな姿が、誰かを笑顔にするよ。"
  },

  "23": {
    charm: "肯定的で愛情深く、相手を包み込むような温かさを持つ人。",
    message: "あなたが誰かを受け入れるように、あなたもそのまま受け入れられていいんだよ。"
  },

  "24": {
    charm: "警戒心が強く慎重だけれど、大切な人を守ろうとする深い愛情を持つ人。",
    message: "不安になるのは、大切にしたいものがあるから。少しずつ安心できる場所を見つけてね。"
  },

  "25": {
    charm: "適応力と美的感覚に優れ、自分らしい表現を追求する創作肌の人。",
    message: "あなたの感性は、あなたにしか作れないものを生み出すよ。自分の好きを信じて。"
  },

  "26": {
    charm: "真面目で計画性があり、自分の人生を自分で選び取ろうとする人。",
    message: "誰かと比べなくていい。あなたの歩幅で、自分の選んだ人生を進んでいこう。"
  },

  "27": {
    charm: "先を読む力と戦略性に優れ、状況を冷静に判断して動ける人。",
    message: "自分の力を信じて進んで。時には計画を手放して、予想外の展開を楽しむのもいいかもね。"
  },

  "28": {
    charm: "社交的で献身的。人とのつながりや一緒に過ごす時間を大切にする人。",
    message: "誰かに必要とされるためだけじゃなく、あなた自身が幸せになることも忘れないでね。"
  }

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
