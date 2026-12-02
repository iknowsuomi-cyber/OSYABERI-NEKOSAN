
const pairQuestions = [
  {
    question: "どんな距離感の二人が好き？",
    choices: [
      "遠慮なく言い合える、気心の知れた二人",
      "お互いを特別視している、唯一無二の二人",
      "足りない部分を補い合う、支え合う二人",
      "正反対なのに、なぜか惹かれ合う二人"
    ]
  },
  {
    question: "どんな愛情表現に惹かれる？",
    choices: [
      "照れながらも、素直に気持ちを伝える",
      "言葉にしなくても、行動で愛情を示す",
      "相手のためなら、どんな犠牲も惜しまない",
      "からかい合いながらも、誰より大切にしている"
    ]
  },
  {
    question: "どんなきっかけで始まる関係が好き？",
    choices: [
      "幼い頃から一緒に過ごしてきた幼馴染",
      "偶然の出会いから、少しずつ距離が縮まる",
      "敵同士・対立関係から、特別な存在になる",
      "孤独だった者同士が、互いを見つける"
    ]
  },
  {
    question: "二人の間にあると惹かれるものは？",
    choices: [
      "長い時間をかけて築いた信頼",
      "他の誰にも向けない、強い執着",
      "互いの欠点や弱さを受け入れる優しさ",
      "秘密や過去を共有している特別感"
    ]
  },
  {
    question: "どんなやり取りを見ていたい？",
    choices: [
      "軽口を叩き合う、賑やかな日常",
      "何気ない会話の中に滲む深い愛情",
      "相手のために無茶をして、心配される姿",
      "静かな時間の中で、そっと寄り添う姿"
    ]
  },
  {
    question: "二人の関係に変化が訪れるなら？",
    choices: [
      "友人から恋人へ、少しずつ関係が進展する",
      "一度離れた二人が、再び巡り会う",
      "片方がもう片方を救い、かけがえのない存在になる",
      "互いの知らなかった一面を知り、関係が深まる"
    ]
  },
  {
    question: "どんな困難を乗り越える二人が好き？",
    choices: [
      "周囲からの反対や、立場の違い",
      "過去の傷や、心のすれ違い",
      "運命や避けられない別れ",
      "互いへの想いが強すぎるがゆえの葛藤"
    ]
  },
  {
    question: "最終的に、どんな二人であってほしい？",
    choices: [
      "いつまでも笑い合える、変わらない二人",
      "世界中を敵に回しても、互いを選ぶ二人",
      "一緒にいることで、少しずつ幸せになれる二人",
      "どんな形であっても、互いにとって忘れられない二人"
    ]
  }
];


const pairData = [
 
{
  id: "01",
  name: "逢坂 西成 ＆ 柊居鶴",
  characters: ["01", "02"],
  images: [
    "images/characters/01.png",
    "images/characters/02.png"
  ],
  scores: [
  [3, 1, 1, 2],
  [1, 2, 1, 3],
  [3, 1, 0, 1],
  [3, 1, 2, 1],
  [3, 2, 1, 1],
  [2, 1, 1, 2],
  [1, 1, 1, 1],
  [3, 1, 2, 1]
],
  relationship: "幼馴染から夫婦になった二人。長い時間をかけて築いた信頼と、気兼ねのないやり取りが魅力。"
},

  {
    id: "02",
    name: "浦上 純羽 ＆ 高原 多救",
    characters: ["03", "04"],
     images: [
    "images/characters/03.png",
    "images/characters/04.png"
  ],
  scores: [
  [0, 3, 1, 1],
  [1, 2, 3, 1],
  [0, 2, 1, 3],
  [1, 3, 1, 3],
  [0, 2, 2, 1],
  [0, 2, 3, 1],
  [1, 3, 2, 3],
  [0, 3, 1, 2]
],
    relationship: "深い信仰と献身で結ばれた二人。特別視する想いと、家族として大切にする気持ちが交差する関係。"
  },
  {
    id: "03",
    name: "雨海 カカ ＆ 雨海 夢叶",
    characters: ["05", "06"],
     images: [
    "images/characters/05.png",
    "images/characters/06.png"
  ],
  scores: [
  [1, 1, 3, 1],
  [1, 2, 3, 1],
  [1, 1, 2, 1],
  [1, 1, 3, 1],
  [2, 1, 3, 1],
  [1, 1, 3, 1],
  [1, 2, 3, 1],
  [1, 1, 3, 1]
],
    relationship: "兄弟として一緒に暮らす二人。守る側と守られる側、それぞれの信頼と温かな日常が魅力。"
  },
  {
    id: "04",
    name: "白賀井 創明 ＆ 乙樹 愛籠",
    characters: ["07", "08"],
     images: [
    "images/characters/07.png",
    "images/characters/08.png"
  ],
  scores: [
  [2, 2, 1, 3],
  [2, 2, 1, 3],
  [1, 3, 1, 1],
  [2, 1, 2, 2],
  [3, 2, 1, 2],
  [1, 1, 1, 3],
  [1, 2, 1, 2],
  [2, 1, 2, 3]
],
    relationship: "物語を愛する恋人同士。互いの才能や個性を認め合い、新しい世界を見せ合う関係。"
  },
  {
    id: "05",
    name: "恋空 麗乃 ＆ 紅達 磨咲",
    characters: ["09", "10"],
     images: [
    "images/characters/09.png",
    "images/characters/10.png"
  ],
  scores: [
  [1, 3, 1, 1],
  [1, 3, 3, 2],
  [1, 1, 1, 2],
  [1, 3, 1, 2],
  [1, 2, 3, 1],
  [1, 1, 2, 2],
  [1, 2, 1, 3],
  [1, 3, 1, 3]
],
    relationship: "一方の強い愛情と、もう一方の明るく穏やかな受容が印象的な恋人同士。愛情の深さと向き合う関係。"
  },
  {
    id: "06",
    name: "心躍 愛音 ＆ 沈暗 虚",
    characters: ["11", "12"],
     images: [
    "images/characters/11.png",
    "images/characters/12.png"
  ],
  scores: [
  [3, 2, 2, 1],
  [2, 3, 2, 1],
  [3, 1, 1, 1],
  [3, 2, 2, 3],
  [2, 2, 3, 1],
  [1, 3, 3, 2],
  [2, 2, 3, 3],
  [2, 3, 2, 3]
],
    relationship: "幼馴染であり、互いにかけがえのない存在。大切な人を取り戻すための選択と、深い絆がある関係。"
  },
  {
    id: "07",
    name: "橘 半助 ＆ 桑原 百和",
    characters: ["13", "14"],
     images: [
    "images/characters/13.png",
    "images/characters/14.png"
  ],
  scores: [
  [2, 1, 2, 2],
  [2, 2, 2, 1],
  [2, 1, 2, 1],
  [3, 1, 2, 1],
  [3, 1, 2, 2],
  [1, 1, 1, 2],
  [2, 1, 2, 1],
  [3, 1, 2, 1]
],
    relationship: "自然や生き物を愛する高校生同士。一緒に過ごす時間や、同じものを大切にする気持ちが魅力。"
  },
  {
    id: "08",
    name: "ロンド ＆ 蓮草",
    characters: ["15", "16"],
     images: [
    "images/characters/15.png",
    "images/characters/16.png"
  ],
  scores: [
  [1, 2, 2, 3],
  [1, 2, 2, 3],
  [1, 2, 1, 3],
  [1, 2, 2, 3],
  [3, 2, 1, 2],
  [1, 2, 3, 2],
  [1, 2, 2, 3],
  [1, 2, 3, 3]
],
    relationship: "孤独を抱えた二人が、少しずつ居場所を見つけていく関係。軽やかなやり取りの奥にある信頼が魅力。"
  },
  {
    id: "09",
    name: "日廻 棘 ＆ 愛月 輝夜",
    characters: ["17", "18"],
     images: [
    "images/characters/17.png",
    "images/characters/18.png"
  ],
  scores: [
  [1, 3, 2, 2],
  [2, 3, 2, 1],
  [1, 2, 2, 2],
  [1, 3, 2, 3],
  [1, 3, 2, 2],
  [2, 3, 3, 2],
  [2, 3, 3, 2],
  [1, 3, 2, 3]
],
    relationship: "喪失を経験した二人が、互いを一人の存在として見つめ直していく。過去を越えて育つ深い想いが魅力。"
  },
  {
    id: "10",
    name: "糸魚川 燕 ＆ 華恋 愛姫",
    characters: ["19", "20"],
     images: [
    "images/characters/19.png",
    "images/characters/20.png"
  ],
  scores: [
  [3, 2, 2, 1],
  [2, 2, 3, 1],
  [3, 2, 2, 1],
  [3, 1, 2, 2],
  [2, 2, 3, 1],
  [2, 3, 2, 1],
  [3, 3, 2, 2],
  [2, 2, 2, 1]
],
    relationship: "幼馴染であり、互いを深く想う警察官同士。大切に思うからこその葛藤や、異なる願いを抱える関係。"
  },
  {
    id: "11",
    name: "陽巡 君匡 ＆ 大浦 獅子",
    characters: ["21", "22"],
     images: [
    "images/characters/21.png",
    "images/characters/22.png"
  ],
  scores: [
  [2, 2, 2, 3],
  [2, 2, 2, 1],
  [1, 2, 2, 2],
  [2, 1, 3, 2],
  [3, 2, 2, 2],
  [1, 2, 1, 3],
  [2, 2, 2, 1],
  [3, 2, 2, 2]
],
    relationship: "内向的な一面と社交的な一面を持つ二人。互いの好きなものを分かち合い、違いを補い合う関係。"
  },
 
{
  id: "12",
  name: "等育 安愛 ＆ 鬼氣 永冥",
  characters: ["23", "24"],
   images: [
    "images/characters/23.png",
    "images/characters/24.png"
  ],
  scores: [
  [2, 3, 3, 1],
  [2, 2, 3, 1],
  [1, 2, 2, 1],
  [2, 3, 3, 2],
  [1, 3, 2, 2],
  [1, 3, 2, 2],
  [1, 3, 2, 2],
  [2, 3, 3, 2]
],
  relationship: "永冥の過去の出来事から生まれた安愛と、永冥の二人。高校時代から約10年にわたり、別々の学校や職場で過ごしながらも、setlogを通じて互いの安否を気にかけてきた関係。安心と安否を確かめ合う、独特なつながりが魅力。"
},

  {
    id: "13",
    name: "泉妻 春霞 ＆ 小夫家 来海",
    characters: ["25", "26"],
     images: [
    "images/characters/25.png",
    "images/characters/26.png"
  ],
  scores: [
  [2, 1, 3, 2],
  [2, 2, 3, 1],
  [1, 2, 3, 2],
  [2, 1, 3, 2],
  [2, 2, 3, 1],
  [3, 1, 3, 2],
  [2, 3, 2, 1],
  [2, 1, 3, 2]
],
    relationship: "互いを選び、自分たちの未来を築いていく二人。少しずつ信頼を深め、共に歩む関係。"
  },
  {
    id: "14",
    name: "愛酔 藤麻 ＆ 清生 愛純",
    characters: ["27", "28"],
     images: [
    "images/characters/27.png",
    "images/characters/28.png"
  ],
  scores: [
  [1, 3, 1, 2],
  [1, 3, 2, 1],
  [1, 2, 1, 3],
  [1, 3, 1, 3],
  [1, 3, 1, 2],
  [1, 2, 2, 3],
  [1, 3, 2, 3],
  [1, 3, 1, 3]
],
    relationship: "強い愛情と執着、支配と依存が複雑に絡み合う二人。穏やかさの裏にある危うさも含めて特徴的な関係。"
  }
];


// ===================================
// ペア診断の進行処理
// ===================================

let currentQuestion = 0;
let pairAnswers = [];
let pairScores = {};

// HTML要素を取得
const pairStartButton = document.getElementById("pair-start");
const pairIntro = document.querySelector(".personality-intro");
const pairQuiz = document.getElementById("pair-quiz");
const pairResult = document.getElementById("pair-result");

const pairQuestionNumber = document.getElementById("pair-question-number");
const pairQuestionText = document.getElementById("pair-quiz-question");
const pairChoices = document.getElementById("pair-quiz-choices");
const pairProgressFill = document.getElementById("pair-quiz-progress-fill");

// 診断開始
pairStartButton.addEventListener("click", () => {
  currentQuestion = 0;
  pairAnswers = [];

  pairScores = {};

  pairData.forEach(pair => {
    pairScores[pair.id] = 0;
  });

  pairIntro.style.display = "none";
  pairResult.style.display = "none";
  pairQuiz.style.display = "block";

  showPairQuestion();
});


// 質問を表示
function showPairQuestion() {

  const question = pairQuestions[currentQuestion];

  pairQuestionNumber.textContent =
    String(currentQuestion + 1).padStart(2, "0");

  pairQuestionText.textContent = question.question;

  pairChoices.innerHTML = "";

  const progress =
    (currentQuestion / pairQuestions.length) * 100;

  pairProgressFill.style.width = progress + "%";

  question.choices.forEach((choice, index) => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "quiz-choice";
    button.textContent = choice;

    // 以前選んだ回答を表示する
    if (pairAnswers[currentQuestion] === index) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      selectPairAnswer(index);
    });

    pairChoices.appendChild(button);

  });

  // 2問目以降に「前の質問へ戻る」ボタンを表示
  if (currentQuestion > 0) {

    const backButton = document.createElement("button");

    backButton.type = "button";
    backButton.className = "quiz-back-button";
    backButton.textContent = "← 前の質問へ戻る";

    backButton.addEventListener("click", () => {
      currentQuestion--;
      showPairQuestion();
    });

    pairChoices.appendChild(backButton);
  }
}

// 回答を選択
function selectPairAnswer(choiceIndex) {

  // 今の質問の回答を保存・更新する
  pairAnswers[currentQuestion] = choiceIndex;

  // 全ペアの得点をリセット
  pairData.forEach(pair => {
    pairScores[pair.id] = 0;
  });

  // 保存されている回答から得点を再計算
  pairAnswers.forEach((answer, questionIndex) => {

    if (answer === undefined) return;

    pairData.forEach(pair => {

      const points =
        pair.scores[questionIndex][answer];

      pairScores[pair.id] += points;

    });

  });

  currentQuestion++;

  if (currentQuestion < pairQuestions.length) {

    showPairQuestion();

  } else {

    pairProgressFill.style.width = "100%";

    showPairResult();

  }

}


// 診断結果を表示
function showPairResult() {

  pairQuiz.style.display = "none";
  pairResult.style.display = "block";

  const ranking = [...pairData].sort((a, b) => {
    return pairScores[b.id] - pairScores[a.id];
  });

  const topThree = ranking.slice(0, 3);

  const resultContent =
    document.getElementById("pair-result-content");

  resultContent.innerHTML = topThree.map((pair, index) => {

    return `
      <div class="pair-result-card">

        <p class="pair-result-rank">
          ${["1ST MATCH", "2ND MATCH", "3RD MATCH"][index]}
        </p>

        <h3>${pair.name}</h3>

        <div class="pair-result-images">
          ${pair.images.map((image, imageIndex) => `
            <img
              src="${image}"
              alt="${pair.characters[imageIndex]}"
            >
          `).join("")
        }
        </div>

        <p class="pair-result-reason">
          ${pair.relationship}
        </p>

      </div>
    `;

  }).join("");


  // 画像保存専用の結果を作成
  const pairImageContent =
    document.getElementById("pair-image-content");

  pairImageContent.innerHTML = `
    <div class="pair-image-header">
      <p>OSHANEKO CHARACTER ARCHIVE</p>
      <h2>YOUR RECOMMENDED PAIRS</h2>
      <p>あなた好みの関係性 TOP 3</p>
    </div>

    ${topThree.map((pair, index) => `
      <div class="pair-image-card">

        <p class="pair-image-rank">
          ${["01", "02", "03"][index]}
        </p>

        <h3>${pair.name}</h3>

        <div class="pair-image-characters">
          ${pair.images.map((image, imageIndex) => `
            <img
              src="${image}"
              alt="${pair.characters[imageIndex]}"
              crossorigin="anonymous"
            >
          `).join("")}
        </div>

        <p class="pair-image-reason">
          ${pair.relationship}
        </p>

      </div>
    `).join("")}

    <div class="pair-image-footer">
      OSHANEKO
    </div>
  `;


}


// もう一度診断
document.getElementById("pair-retry")
  .addEventListener("click", () => {

    pairResult.style.display = "none";
    pairIntro.style.display = "block";

  });


// 診断メニューに戻る
document.getElementById("pair-back")
  .addEventListener("click", () => {

    window.location.href = "diagnosis.html";

  });


// ===================================
// ペア診断結果を画像で保存
// ===================================

const savePairImageButton =
  document.getElementById("save-pair-image");

savePairImageButton.addEventListener("click", async () => {

  savePairImageButton.disabled = true;
  savePairImageButton.textContent = "画像を作成しています...";

  try {

    const imageContent =
      document.getElementById("pair-image-content");

    // 画像の読み込みを待つ
    const images = imageContent.querySelectorAll("img");

    await Promise.all(
      Array.from(images).map(img => {
        if (img.complete) {
          return Promise.resolve();
        }

        return new Promise(resolve => {
          img.onload = resolve;
          img.onerror = resolve;
        });
      })
    );

    // PNG画像を作成
    const canvas = await html2canvas(imageContent, {
      scale: 2,
      backgroundColor: "#fffdfb",
      useCORS: true
    });

    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob(result => {
        if (result) {
          resolve(result);
        } else {
          reject(new Error("画像の作成に失敗しました"));
        }
      }, "image/png");
    });

    // iPhoneでは共有メニューから画像を保存
    const file = new File(
      [blob],
      "oshaneko-recommended-pairs.png",
      { type: "image/png" }
    );

        const isIOS =
      /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    if (
      isIOS &&
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        files: [file],
        title: "おすすめペア診断"
      });

    } else {

      // 共有機能が使えない環境ではダウンロード
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "oshaneko-recommended-pairs.png";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);

    }

  } catch (error) {

  console.error("画像保存エラー:", error);

  alert(
    "画像を保存できませんでした。\n\nエラー内容："
    + (error.message || error.name || "不明なエラー")
  );

} finally {

    savePairImageButton.disabled = false;
    savePairImageButton.textContent = "結果を画像で保存";

  }

});
