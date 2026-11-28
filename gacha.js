
// ガチャに登場するキャラクター一覧
const gachaCharacters = [
  { id: "01", name: "逢坂 西成", image: "images/mini/01.png" },
  { id: "02", name: "柊居鶴", image: "images/mini/02.png" },
  { id: "03", name: "浦上 純羽", image: "images/mini/03.png" },
  { id: "04", name: "高原 多救", image: "images/mini/04.png" },
  { id: "05", name: "雨海 カカ", image: "images/mini/05.png" },
  { id: "06", name: "雨海 夢叶", image: "images/mini/06.png" },
  { id: "07", name: "白賀井 創明", image: "images/mini/07.png" },
  { id: "08", name: "乙樹 愛籠", image: "images/mini/08.png" },
  { id: "09", name: "恋空 麗乃", image: "images/mini/09.png" },
  { id: "10", name: "紅達 磨咲", image: "images/mini/10.png" },
  { id: "11", name: "心躍 愛音", image: "images/mini/11.png" },
  { id: "12", name: "沈暗 虚", image: "images/mini/12.png" },
  { id: "13", name: "橘 半助", image: "images/mini/13.png" },
  { id: "14", name: "桑原 百和", image: "images/mini/14.png" },
  { id: "15", name: "ロンド", image: "images/mini/15.png" },
  { id: "16", name: "蓮草", image: "images/mini/16.png" },
  { id: "17", name: "日廻 棘", image: "images/mini/17.png" },
  { id: "18", name: "愛月 輝夜", image: "images/mini/18.png" },
  { id: "19", name: "糸魚川 燕", image: "images/mini/19.png" },
  { id: "20", name: "華恋 愛姫", image: "images/mini/20.png" },
  { id: "21", name: "大浦獅子", image: "images/mini/21.png" },
  { id: "22", name: "陽巡 君匡", image: "images/mini/22.png" },
  { id: "23", name: "等育 安愛", image: "images/mini/23.png" },
  { id: "24", name: "鬼氣 永冥", image: "images/mini/24.png" },
  { id: "25", name: "泉妻 春霞", image: "images/mini/25.png" },
  { id: "26", name: "小夫家 来海", image: "images/mini/26.png" },
  { id: "27", name: "愛酔 藤麻", image: "images/mini/27.png" },
  { id: "28", name: "清生 愛純", image: "images/mini/28.png" }
];

// ガチャボタンと結果表示エリア
const gachaButton = document.getElementById("gacha-button");
const gachaResult = document.getElementById("gacha-result");

// ガチャを回したときの処理
gachaButton.addEventListener("click", () => {

  gachaButton.disabled = true;
  gachaButton.textContent = "NOW LOADING...";

  // 抽選中の表示
  gachaResult.innerHTML = `
    <p class="gacha-loading">CHARACTER SELECTING...</p>
  `;

  // 1.5秒後に結果を表示
  setTimeout(() => {

    const results = [];

    // 10人をランダムに抽選（重複あり）
    for (let i = 0; i < 10; i++) {
      const randomIndex = Math.floor(Math.random() * gachaCharacters.length);
      results.push(gachaCharacters[randomIndex]);
    }

    // 抽選結果を表示
    gachaResult.innerHTML = `
      <h2 class="gacha-result-title">RESULT</h2>
      <div class="gacha-grid">
        ${results.map(character => `
          <a href="profile.html?id=${character.id}" class="gacha-card">
            <img src="${character.image}" alt="${character.name}">
            <p>${character.name}</p>
            <span>PROFILE</span>
          </a>
        `).join("")}
      </div>
    `;

    gachaButton.disabled = false;
    gachaButton.textContent = "もう一度10連ガチャを回す";

  }, 1500);

});
