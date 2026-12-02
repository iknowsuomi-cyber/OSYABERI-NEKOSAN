
// 今のあなたにおすすめのキャラ診断

const moodQuestions = [
  {
  question: "今のあなたが、一番ほしいものは何ですか？",
  choices: [
    { text: "安心できる居場所", type: "comfort" },
    { text: "新しい一歩を踏み出す勇気", type: "encourage" },
    { text: "心と身体を休める時間", type: "rest" },
    { text: "自分を理解してくれる誰か", type: "company" },
    { text: "心が弾むような楽しい出来事", type: "fun" }
  ]
},
  {
    question: "今のあなたが一番求めている時間は？",
    choices: [
      { text: "穏やかで、安心できる時間", type: "comfort" },
      { text: "新しいことに挑戦する時間", type: "encourage" },
      { text: "何も考えずに休める時間", type: "rest" },
      { text: "大切な人と一緒に過ごす時間", type: "company" },
      { text: "好きなことに夢中になれる時間", type: "fun" }
    ]
  },
  {
    question: "今の自分に足りないと感じるものは？",
    choices: [
      { text: "自分を認めてくれる存在", type: "comfort" },
      { text: "前に進むための勇気", type: "encourage" },
      { text: "心と身体の余裕", type: "rest" },
      { text: "誰かとのつながり", type: "company" },
      { text: "日常を忘れられる楽しさ", type: "fun" }
    ]
  },
  {
    question: "誰かと一緒にいるなら、どんな関係が心地よい？",
    choices: [
      { text: "お互いを大切にできる、穏やかな関係", type: "comfort" },
      { text: "一緒に成長し、刺激し合える関係", type: "encourage" },
      { text: "気を遣わず、自然体でいられる関係", type: "rest" },
      { text: "言葉がなくても通じ合える関係", type: "company" },
      { text: "一緒にふざけて笑い合える関係", type: "fun" }
    ]
  },
  {
    question: "最近のあなたの心に近いものは？",
    choices: [
      { text: "少し不安で、誰かに寄りかかりたい", type: "comfort" },
      { text: "変わりたい、何かを始めたい", type: "encourage" },
      { text: "疲れていて、少し立ち止まりたい", type: "rest" },
      { text: "寂しさを感じることがある", type: "company" },
      { text: "刺激や楽しさがほしい", type: "fun" }
    ]
  },
  {
    question: "今のあなたにとって、理想の休日は？",
    choices: [
      { text: "好きな場所でゆっくり過ごす", type: "comfort" },
      { text: "行ったことのない場所へ出かける", type: "encourage" },
      { text: "一日中寝たり、のんびりしたりする", type: "rest" },
      { text: "気の置けない誰かと過ごす", type: "company" },
      { text: "趣味や遊びを思いきり楽しむ", type: "fun" }
    ]
  }
];

// 進捗バー
const moodProgressBar = document.getElementById("mood-progress-bar");

// 画像保存用
let currentMoodCharacter = null;
const saveMoodImageButton = document.getElementById("save-mood-image");

// 診断の進行管理

let moodCurrentQuestion = 0;
let moodAnswers = [];
let moodScores = {
  comfort: 0,
  encourage: 0,
  rest: 0,
  company: 0,
  fun: 0
};

// 診断結果に登場するキャラクター
const moodCharacters = {
  comfort: [
    {
      id: "04",
      name: "高原 多救",
      reason: "誰かと一緒に過ごすことを大切にする彼なら、あなたを家族のように迎え入れ、温かな時間を分けてくれそうです。",
      message: "あっ、よかったら一緒にご飯食べませんか？ おいしいものを食べて、たくさんお話ししましょう！"
    },
    {
      id: "06",
      name: "雨海 夢叶",
      reason: "小さな幸せや優しさを大切にする彼なら、あなたの心にそっと寄り添ってくれそうです。",
      message: "……あなたに、いいことがありますように。小さなことでも、嬉しいって思える日が来たらいいですね。"
    },
    {
      id: "08",
      name: "乙樹 愛籠",
      reason: "人それぞれの考え方を面白がり、簡単には否定しない彼なら、あなたも自分らしい考えを大切にできそうです。",
      message: "へえ、あなたはそう考えるんですね。僕はそういう考え方も、ひとつの素敵な答えだと思いますよ。"
    },
    {
  id: "14",
      name: "桑原 百和",
      reason: "生き物や身近なものを大切にする穏やかな彼女と過ごせば、慌ただしい気持ちも少しずつ落ち着いていきそうです。",
      message: "急がなくても大丈夫じゃない？今日は、外でも眺めて過ごそうよ～。"
    },
    {
      id: "20",
      name: "華恋 愛姫",
      reason: "相手の気持ちを決して切り捨てず、どんな思いにも真剣に向き合う彼女なら、言葉にできない気持ちも受け止めてくれそうです。",
      message: "無理にきれいな言葉にしなくても大丈夫ですよ。どんなお気持ちでも、僕に聞かせていただけたら嬉しいです。"
    },
    {
  id: "23",
      name: "等育 安愛",
      reason: "不安や弱さを否定せず、人それぞれの気持ちをそのまま受け入れようとする彼なら、安心して心を開けそうです。",
      message: "大丈夫、大丈夫。無理して笑わなくてもいいんだよ。ほら、手をつないでみようか。あったかいでしょ？"
    }
  ],

  encourage: [
    {
      id: "01",
      name: "逢坂 西成",
      reason: "真面目で一途な彼は、あなたの努力を決して軽んじません。焦らず進めるよう、誠実に支えてくれそうです。",
      message: "頑張ってきたことは、俺がちゃんと分かってる。無理に急ぐ必要はないと思うぞ。"
    },
    {
      id: "05",
      name: "雨海 カカ",
      reason: "現実を見据えて物事を考えられる彼なら、悩みを整理しながら、できることを一緒に探してくれそうです。",
      message: "いきなり全部どうにかしようとしなくていいだろ。まずは一個ずつ片付けていこうぜ！"
    },
    {
      id: "07",
      name: "白賀井 創明",
      reason: "失敗さえも次の物語の一部にしてしまうような彼の前向きさが、あなたの新しい一歩を後押ししてくれそうです。",
      message: "やばい日だってあるけど大丈夫！多分何とかなるからさ！"
   },
    {
      id: "10",
      name: "紅達 磨咲",
      reason: "大切な人のために頑張り続ける彼女の姿は、あなたがもう一度前を向くきっかけになってくれそうです。",
      message: "頑張ってるの、ちゃんと伝わってんで！ せやから、自分のことも大事にしてな。"
    },
    {
      id: "13",
     name: "橘 半助",
      reason: "明るく行動的で、身近な楽しみを見つけるのが得意な彼となら、新しい一歩も気負わず踏み出せそうです。",
      message: "なあなあ、ちょっと外に出てみねえ？ 面白いもん、意外とそこらへんに転がってるかもしれないぜ！"
    },
    {
      id: "19",
      name: "糸魚川 燕",
      reason: "誠実で努力を惜しまない彼は、目に見える結果だけでなく、そこに至るまでの積み重ねも大切にしてくれそうです。",
      message: "これまで努力してきたことを、どうかご自身で否定しないでください。あなたが積み重ねてきたものは、確かにここにあります。"
    },
    {
      id: "26",
      name: "小夫家 来海",
      reason: "周囲に決められるのではなく、自分で考えて未来を選び取ってきた彼。その姿勢が、あなた自身の選択を後押ししてくれそうです。",
      message: "自分で選んだ選択の方が、きっと後悔が無いと思うんだ。"
    },
  ],

  rest: [
    {
      id: "12",
      name: "沈暗 虚",
      reason: "無理に元気を出さなくても、何かを話さなくてもいい。そんな気楽な時間を共有できそうです。",
      message: "……別に、元気なふりしなくていいんじゃないっすか。僕も何もしないし、なんか適当にここにいれば。"
    },
    {
      id: "16",
      name: "蓮草",
      reason: "取り繕った言葉を並べず、必要以上に踏み込んでもこない彼なら、気を張らずに過ごせるかもしれません。",
      message: "……あんた、ちょっと休んだら。別に今すぐどうこうしなきゃいけねぇわけでもねぇだろ。"
    },
    {
      id: "18",
      name: "愛月 輝夜",
      reason: "柔らかく穏やかな彼は、大切な人と過ごす何気ない時間を愛おしんでいます。そっと寄り添う優しさを感じられそうです。",
      message: "……あの、もしよかったら……今日は一緒にゆっくり過ごしませんか？ 何もしなくても、僕は嬉しいです。"
    },
    {
      id: "21",
          name: "陽巡 君匡",
          reason: "相手の気持ちや選択を尊重する彼なら、あなたのペースを大切にしながら、無理のない形で支えてくれそうです。",
          message: "無理に頑張らなくても大丈夫ですよ。よければ、今日は僕と一緒にのんびり過ごしませんか？"
    }
  ],

  company: [
    {
      id: "03",
      name: "浦上 純羽",
      reason: "大切な人を守ることに真剣な彼なら、あなたの不安を受け止め、静かにそばにいてくれそうです。",
      message: "大丈夫です。同じ失敗を繰り返さないためにも、きちんと対策さえ練っておけば。",
   },
    {
      id: "09",
      name: "恋空 麗乃",
      reason: "誰かを深く想い、強く結びつこうとする彼女。そのまっすぐで情熱的な愛情に、心を揺さぶられるかもしれません。",
      message: "ふふ、もっとあなたのことを知りたいな。好きなものも、嫌いなものも……あなたのことなら、何でも。"
    },
    {
      id: "15",
      name: "ロンド",
      reason: "何気ない会話や誰かと過ごす時間を大切にする彼なら、取り留めのないお話にも喜んで付き合ってくれそうです。",
      message: "僕でよければ、いくらでもお話しするよ♪まずはやっぱり家族の話からかな🎶"
    },
    {
      id: "24",
      name: "鬼氣 永冥",
      reason: "不安を抱えながらも、大切な人を守りたいと願う彼。その不器用な優しさに、心細さを和らげてもらえるかもしれません。",
      message: "不安だよね、怖いよね…でも、一人じゃないよ…！"
    },
    {
      id: "25",
      name: "泉妻 春霞",
      reason: "人とのつながりを望みながらも、少しずつ距離を縮めていく彼。そんな彼となら、お互いの居場所について考えられるかもしれません。",
      message: "……君と一緒にいられる場所って、いいですね。ボクも、そんな場所を大切にできたらいいな。"
    },
    {
      id: "27",
      name: "愛酔 藤麻",
      reason: "穏やかな物腰と鋭い観察力を持つ彼は、相手の心の動きをよく見ています。人との距離や関係について、考えさせられる存在かもしれません。",
      message: "おや、何か気になることでも？ ……大丈夫だよ。君のお話、ゆっくり聞かせて？"
    },
  ],

  fun: [
    {
      id: "02",
      name: "柊居鶴",
      reason: "機転の利いた会話といたずら心を持つ彼なら、思いがけない楽しさで、あなたの日常に笑顔を運んでくれそうです。",
      message: "おやおや、そんなお顔をなさって。では、ひとつ小噺でも披露いたしましょうか。笑う門には福来たる、なんて申しますからねぇ！"
   },
    {
      id: "11",
      name: "心躍 愛音",
      reason: "新しいものへの好奇心が旺盛な彼女となら、何気ない毎日の中にも、わくわくする発見を見つけられそうです。",
      message: "ねえねえ、これ見て！ すっごく面白そうじゃない？ 君も一緒にやってみよー！"
    },
    {
      id: "17",
      name: "日廻 棘",
      reason: "可愛いものや楽しいことが大好きな彼となら、いつもの自分から少し離れて、心が弾む時間を過ごせそうです。",
      message: "ねえねえ、ボクと一緒に可愛いもの探しに行こ！ きっとキミにぴったりのが見つかるよ♡"
    },
    {
      id: "22",
      name: "大浦 獅子",
      reason: "好きなものを誰かと共有することが大好きな彼。夢中になれるものを一緒に楽しめば、自然と気持ちも弾みそうです。",
      message: "なあなあ、これ知ってるか！？ すっげー面白いんだ！ 今度一緒に遊ぼうぜ！"
    },
    {
      id: "28",
      name: "清生 愛純",
      reason: "明るく人懐っこく、誰かと過ごす時間を大切にする彼。何気ないお誘いから、楽しい時間が始まりそうです。",
      message: "なあ、今度一緒に飯食いに行こうぜ！ オレ、うまい店知ってるんだ！"
    },
  ]
};

// HTML要素を取得
const moodStartButton = document.getElementById("mood-start-button");
const moodIntro = document.getElementById("mood-intro");
const moodQuestionArea = document.getElementById("mood-question-area");
const moodQuestionNumber = document.getElementById("mood-question-number");
const moodQuestion = document.getElementById("mood-question");
const moodChoices = document.getElementById("mood-choices");
const moodResult = document.getElementById("mood-result");
const moodResultContent = document.getElementById("mood-result-content");
const moodRetryButton = document.getElementById("mood-retry-button");

// 質問を表示する
function showMoodQuestion() {
  const questionData = moodQuestions[moodCurrentQuestion];

  moodQuestionNumber.textContent =
    `QUESTION ${String(moodCurrentQuestion + 1).padStart(2, "0")} / ${moodQuestions.length}`;

  // 進捗バーを更新
  const progress =
    ((moodCurrentQuestion + 1) / moodQuestions.length) * 100;

  moodProgressBar.style.width = `${progress}%`;

  moodQuestion.textContent = questionData.question;

  moodChoices.innerHTML = "";

  questionData.choices.forEach((choice) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "mood-choice";
    button.textContent = choice.text;

    // 以前選んだ回答を表示する
    if (moodAnswers[moodCurrentQuestion] === choice.type) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      // 今の質問の回答を保存・更新する
      moodAnswers[moodCurrentQuestion] = choice.type;

      // 保存されている回答から得点を再集計する
      Object.keys(moodScores).forEach((key) => {
        moodScores[key] = 0;
      });

      moodAnswers.forEach((type) => {
        if (type && moodScores[type] !== undefined) {
          moodScores[type]++;
        }
      });

      moodCurrentQuestion++;

      if (moodCurrentQuestion < moodQuestions.length) {
        showMoodQuestion();
      } else {
        finishMoodDiagnosis();
      }
    });

    moodChoices.appendChild(button);
  });

  // 2問目以降に「前の質問へ戻る」ボタンを表示
  if (moodCurrentQuestion > 0) {
    const backButton = document.createElement("button");

    backButton.type = "button";
    backButton.className = "quiz-back-button";
    backButton.textContent = "← 前の質問へ戻る";

    backButton.addEventListener("click", () => {
      moodCurrentQuestion--;
      showMoodQuestion();
    });

    moodChoices.appendChild(backButton);
  }
}

// 診断を開始する
moodStartButton.addEventListener("click", () => {
  moodCurrentQuestion = 0;
  moodAnswers = [];

  Object.keys(moodScores).forEach((key) => {
    moodScores[key] = 0;
  });

  moodIntro.style.display = "none";
  moodResult.style.display = "none";
  moodQuestionArea.style.display = "block";

  showMoodQuestion();
});

// 診断終了
function finishMoodDiagnosis() {
  moodQuestionArea.style.display = "none";
  moodResult.style.display = "block";

  // 最も得点の高いタイプを取得
  const maxScore = Math.max(...Object.values(moodScores));

  const topTypes = Object.keys(moodScores).filter((type) => {
    return moodScores[type] === maxScore;
  });

  // 同点の場合はランダムにタイプを選ぶ
  const selectedType =
    topTypes[Math.floor(Math.random() * topTypes.length)];

  // 選ばれたタイプのキャラクターからランダムに1人選ぶ
  const candidates = moodCharacters[selectedType];

  const character =
    candidates[Math.floor(Math.random() * candidates.length)];

    currentMoodCharacter = character;

  // 診断結果を表示
  moodResultContent.innerHTML = `
    <p class="mood-result-label">DIAGNOSIS COMPLETE</p>

    <p>今のあなたにおすすめのキャラクターは……</p>

    <div class="mood-character-result">
      <img
        src="images/mini/${character.id}.png"
        alt="${character.name}"
        class="mood-character-image"
      >

      <h2>${character.name}</h2>

      <p class="mood-character-reason">
        ${character.reason}
      </p>

      <div class="mood-character-message">
        <p>MESSAGE FOR YOU</p>
        <blockquote>
          ${character.message}
        </blockquote>
      </div>

      <a
        href="profile.html?id=${character.id}"
        class="mood-profile-link"
      >
        プロフィールを見る
      </a>
    </div>
  `;
}

// もう一度診断する
moodRetryButton.addEventListener("click", () => {
  moodResult.style.display = "none";
  moodIntro.style.display = "block";
});

// 診断結果の画像保存・共有
saveMoodImageButton.addEventListener("click", async () => {
  if (!currentMoodCharacter) {
    alert("診断結果が見つかりません。");
    return;
  }

  saveMoodImageButton.disabled = true;
  saveMoodImageButton.textContent = "画像を作成しています...";

  try {
    const character = currentMoodCharacter;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = 900;
    canvas.height = 1200;

    // 背景
    ctx.fillStyle = "#f8f3f1";
    ctx.fillRect(0, 0, 900, 1200);

    // カード
    ctx.fillStyle = "#fffdfb";
    ctx.fillRect(55, 55, 790, 1090);

    ctx.strokeStyle = "#d8c1bd";
    ctx.lineWidth = 2;
    ctx.strokeRect(55, 55, 790, 1090);

    // タイトル
    ctx.textAlign = "center";
    ctx.fillStyle = "#ad8b91";
    ctx.font = "24px serif";
    ctx.fillText("MOOD & MESSAGE", 450, 130);

    ctx.fillStyle = "#65575a";
    ctx.font = "bold 34px sans-serif";
    ctx.fillText("今のあなたにおすすめのキャラ診断", 450, 195);

    // 装飾線
    ctx.strokeStyle = "#d8c1bd";
    ctx.beginPath();
    ctx.moveTo(250, 225);
    ctx.lineTo(650, 225);
    ctx.stroke();

    // キャラクター画像
    const characterImage = new Image();

// Canvasで画像を書き出せるようにする
characterImage.crossOrigin = "anonymous";

await new Promise((resolve, reject) => {
  characterImage.onload = resolve;
  characterImage.onerror = () => {
    reject(new Error("キャラクター画像を読み込めませんでした"));
  };

  characterImage.src = `images/mini/${character.id}.png`;
});

    ctx.drawImage(characterImage, 325, 250, 250, 250);

    // キャラクター名
    ctx.fillStyle = "#51464a";
    ctx.font = "bold 42px sans-serif";
    ctx.fillText(character.name, 450, 555);

    // 紹介文
    ctx.fillStyle = "#ad8b91";
    ctx.font = "24px sans-serif";
    ctx.fillText("RECOMMENDED CHARACTER", 450, 625);

    ctx.fillStyle = "#65575a";
    ctx.font = "25px sans-serif";

    function drawWrappedText(text, x, y, maxWidth, lineHeight) {
      let line = "";
      let currentY = y;

      for (const character of text) {
        const testLine = line + character;

        if (ctx.measureText(testLine).width > maxWidth && line) {
          ctx.fillText(line, x, currentY);
          line = character;
          currentY += lineHeight;
        } else {
          line = testLine;
        }
      }

      if (line) {
        ctx.fillText(line, x, currentY);
        currentY += lineHeight;
      }

      return currentY;
    }

    let currentY = drawWrappedText(
      character.reason,
      450,
      685,
      680,
      42
    );

    // メッセージ欄
    currentY += 45;

    ctx.fillStyle = "#f8eeee";
    ctx.fillRect(110, currentY - 35, 680, 240);

    ctx.fillStyle = "#ad8b91";
    ctx.font = "24px serif";
    ctx.fillText("MESSAGE FOR YOU", 450, currentY + 10);

    ctx.fillStyle = "#65575a";
    ctx.font = "26px sans-serif";

    drawWrappedText(
      character.message,
      450,
      currentY + 75,
      600,
      44
    );

    // フッター
    ctx.fillStyle = "#ad8b91";
    ctx.font = "20px serif";
    ctx.fillText("OSHANEKO CHARACTER ARCHIVE", 450, 1090);

    // PNG画像を作成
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
      `mood-${character.id}.png`,
      { type: "image/png" }
    );

    // スマホでは共有メニューを優先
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
    title: "今のあなたにおすすめのキャラ診断",
    text: `${character.name}からのメッセージ`
  });
} else {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `mood-${character.id}.png`;
  link.style.display = "none";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

  } catch (error) {
    if (error.name !== "AbortError") {
      console.error(error);
      alert("画像の保存に失敗しました。もう一度お試しください。");
    }
  } finally {
    saveMoodImageButton.disabled = false;
    saveMoodImageButton.textContent = "診断結果を画像で保存";
  }
});