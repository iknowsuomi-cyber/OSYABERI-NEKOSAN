
// ポップアップの各要素
const spoilerModal = document.getElementById("spoiler-modal");
const spoilerMessage = document.getElementById("spoiler-message");
const spoilerScenarios = document.getElementById("spoiler-scenarios");
const spoilerProceed = document.getElementById("spoiler-proceed");
const spoilerBack = document.getElementById("spoiler-back");


// ペアごとのシナリオ情報
const pairScenarios = {
  "01": {
    name: "なりづる",
    scenarios: ["ロトカ・ヴォルテラの愛堕討ち"]
  },
  "02": {
    name: "純救",
    scenarios: ["鰯と柊"]
  },
  "03": {
    name: "雨海",
    scenarios: ["片鱗"]
  },
  "04": {
    name: "そうめる",
    scenarios: ["魔法少女の翔ぶ先は"]
  },
  "05": {
    name: "芋虫。",
    scenarios: ["芋虫。"]
  },
  "06": {
    name: "くらここ",
    scenarios: ["エンジェル・デビル・インプロパー"]
  },
  "07": {
    name: "████が消えた夏",
    scenarios: ["████が消えた夏"]
  },
  "08": {
    name: "ろれ",
    scenarios: ["レプリカントの葬列"]
  },
  "09": {
    name: "いばかぐ",
    scenarios: ["同じ空には昇れない。"]
  },
  "10": {
    name: "胡桃炸裂症候群",
    scenarios: ["胡桃炸裂症候群 -Drosselmeyer Syndrome-"]
  },
  "11": {
    name: "うらひよ",
    scenarios: ["初恋性 ストックホルム症候群"]
  },
  "12": {
    name: "やすめ～",
    scenarios: ["彁（かせい）"]
  },
  "13": {
    name: "終点はまだ",
    scenarios: ["終点はまだ"]
  },
  "14": {
    name: "君がゴミならわたしが拾う",
    scenarios: ["君がゴミならわたしが拾う"]
  }
};



// ポップアップを開く
function openSpoiler(message, scenarios, link) {
  spoilerMessage.textContent = message;
  spoilerScenarios.innerHTML = "";

  scenarios.forEach(scenario => {
    const p = document.createElement("p");
    p.textContent = "・" + scenario;
    spoilerScenarios.appendChild(p);
  });

  if (link) {
    spoilerProceed.href = link;
    spoilerProceed.style.display = "inline-block";
  } else {
    spoilerProceed.style.display = "none";
  }

  spoilerModal.style.display = "flex";
}



// キャラクターカードをクリックしたとき
const characterCards = document.querySelectorAll(".character-card");

characterCards.forEach(card => {
  card.addEventListener("click", event => {
    event.preventDefault();

    const characterId = card.href.split("id=")[1];

    const pairNumber = String(
      Math.ceil(Number(characterId) / 2)
    ).padStart(2, "0");

    const pairInfo = pairScenarios[pairNumber];

    openSpoiler(
      `PAIR ${pairNumber}「${pairInfo.name}」に関する注意です。\nこの先にはシナリオのネタバレが含まれます。`,
      pairInfo.scenarios,
      card.href
    );
  });
});



// ペア名をクリックしたとき
const pairButtons = document.querySelectorAll(".pair-spoiler-button");

pairButtons.forEach(button => {
  button.addEventListener("click", () => {
    const pairNumber = button.dataset.pair;
    const pairInfo = pairScenarios[pairNumber];

    openSpoiler(
      `PAIR ${pairNumber}「${pairInfo.name}」に関する注意です。\nこの先にはシナリオのネタバレが含まれます。`,
      pairInfo.scenarios,
      null
    );
  });
});

// 戻るボタン
spoilerBack.addEventListener("click", () => {
  spoilerModal.style.display = "none";
});

// 背景をクリックして閉じる
spoilerModal.addEventListener("click", event => {
  if (event.target === spoilerModal) {
    spoilerModal.style.display = "none";
  }
});
