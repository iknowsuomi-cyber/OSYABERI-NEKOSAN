
// 占いに登場するキャラクター一覧
const fortuneCharacters = [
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
  { id: "21", name: "陽巡 君匡", image: "images/mini/21.png" },
  { id: "22", name: "大浦獅子", image: "images/mini/22.png" },
  { id: "23", name: "等育 安愛", image: "images/mini/23.png" },
  { id: "24", name: "鬼氣 永冥", image: "images/mini/24.png" },
  { id: "25", name: "泉妻 春霞", image: "images/mini/25.png" },
  { id: "26", name: "小夫家 来海", image: "images/mini/26.png" },
  { id: "27", name: "愛酔 藤麻", image: "images/mini/27.png" },
  { id: "28", name: "清生 愛純", image: "images/mini/28.png" }
];

// 運勢一覧
const fortunes = [
  { name: "大吉", message: "今日は最高の一日になりそう！思いきって行動してみて。" },
  { name: "中吉", message: "小さな幸せが見つかる日。身近なものに目を向けてみて。" },
  { name: "小吉", message: "焦らず自分のペースで。ゆっくり進めば大丈夫。" },
  { name: "吉", message: "誰かとの会話に幸運のヒントがありそう。" },
  { name: "末吉", message: "これから運気が上向く予感。今日の経験を大切に。" },
  { name: "凶", message: "無理は禁物。今日は自分をいたわる日にしよう。" }
];

// ラッキーカラー
const luckyColors = [
  "ミルキーピンク",
  "シャンパンゴールド",
  "ラベンダー",
  "スモーキーブルー",
  "ミントグリーン",
  "コーラル",
  "アイボリー",
  "ローズブラウン"
];

// ラッキーアイテム
const luckyItems = [
  "お気に入りのアクセサリー",
  "あたたかい飲み物",
  "小さなぬいぐるみ",
  "お気に入りのペン",
  "ハンカチ",
  "甘いお菓子",
  "お気に入りの本",
  "いい香りのハンドクリーム"
];

// ランダムに選ぶ関数
function pickRandom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// HTML要素
const fortuneButton = document.getElementById("fortune-button");
const fortuneResult = document.getElementById("fortune-result");

// 占いボタン
fortuneButton.addEventListener("click", () => {
  fortuneButton.disabled = true;
  fortuneButton.textContent = "占っています...";

  fortuneResult.innerHTML = `
    <p class="fortune-loading">TODAY'S FORTUNE...</p>
  `;

  setTimeout(() => {
    const character = pickRandom(fortuneCharacters);
    const fortune = pickRandom(fortunes);
    const color = pickRandom(luckyColors);
    const item = pickRandom(luckyItems);

    fortuneResult.innerHTML = `
      <div class="fortune-card">
        <p class="fortune-result-label">TODAY'S CHARACTER</p>
        <img
          src="${character.image}"
          alt="${character.name}"
          class="fortune-character-image"
        >
        <h2>${character.name}</h2>
        <a
          href="profile.html?id=${character.id}"
          class="fortune-profile-link"
        >プロフィールを見る</a>

        <div class="fortune-detail">
          <p class="fortune-result-label">TODAY'S LUCK</p>
          <h3>${fortune.name}</h3>
          <p>${fortune.message}</p>
        </div>

        <div class="fortune-detail">
          <p class="fortune-result-label">LUCKY COLOR</p>
          <h3>${color}</h3>
        </div>

        <div class="fortune-detail">
          <p class="fortune-result-label">LUCKY ITEM</p>
          <h3>${item}</h3>
        </div>

        <button
          type="button"
          id="fortune-save-button"
          class="fortune-button fortune-save-button"
        >結果を画像で保存</button>
      </div>
    `;

    // 画像保存ボタン
    const saveButton = document.getElementById("fortune-save-button");

    saveButton.addEventListener("click", async () => {
      saveButton.disabled = true;
      saveButton.textContent = "画像を作成中...";

      try {
       const characterImage = new Image();

characterImage.crossOrigin = "anonymous";

await new Promise((resolve, reject) => {
  characterImage.onload = resolve;
  characterImage.onerror = reject;

  characterImage.src = new URL(
    character.image,
    window.location.href
  ).href;
});
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = 900;
        canvas.height = 1150;

        // 背景
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, 900, 1150);

        // 枠
        ctx.strokeStyle = "#EAE3DF";
        ctx.lineWidth = 3;
        ctx.strokeRect(35, 35, 830, 1080);

        // 装飾
        ctx.textAlign = "center";
        ctx.fillStyle = "#D9B76E";
        ctx.font = "42px serif";
        ctx.fillText("✦", 100, 110);
        ctx.fillText("✧", 800, 170);

        // 見出し
        ctx.fillStyle = "#B99A8C";
        ctx.font = "24px serif";
        ctx.fillText("TODAY'S FORTUNE", 450, 110);

        // キャラクター画像
        const imageSize = 280;
        const ratio = Math.min(
          imageSize / characterImage.width,
          imageSize / characterImage.height
        );

        const drawWidth = characterImage.width * ratio;
        const drawHeight = characterImage.height * ratio;

        ctx.drawImage(
          characterImage,
          (900 - drawWidth) / 2,
          155 + (imageSize - drawHeight) / 2,
          drawWidth,
          drawHeight
        );

        // キャラクター名
        ctx.fillStyle = "#625A56";
        ctx.font = "36px sans-serif";
        ctx.fillText(character.name, 450, 490);

        // 運勢
        ctx.fillStyle = "#B99A8C";
        ctx.font = "23px serif";
        ctx.fillText("TODAY'S LUCK", 450, 565);

        ctx.fillStyle = "#8F7468";
        ctx.font = "38px sans-serif";
        ctx.fillText(fortune.name, 450, 625);

        ctx.fillStyle = "#766B65";
        ctx.font = "21px sans-serif";
        ctx.fillText(fortune.message, 450, 675);

        // ラッキーカラー
        ctx.fillStyle = "#B99A8C";
        ctx.font = "23px serif";
        ctx.fillText("LUCKY COLOR", 450, 775);

        ctx.fillStyle = "#8F7468";
        ctx.font = "32px sans-serif";
        ctx.fillText(color, 450, 825);

        // ラッキーアイテム
        ctx.fillStyle = "#B99A8C";
        ctx.font = "23px serif";
        ctx.fillText("LUCKY ITEM", 450, 925);

        ctx.fillStyle = "#8F7468";
        ctx.font = "32px sans-serif";
        ctx.fillText(item, 450, 975);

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
  "今日の推しキャラ占い.png",
  { type: "image/png" }
);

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
    title: "今日の推しキャラ占い",
    text: "今日の占い結果です！"
  });
} else {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "今日の推しキャラ占い.png";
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
    // 共有メニューを閉じた場合は何もしない
    console.log("画像の共有をキャンセルしました。");
  } else {
    console.error("画像保存エラー:", error);
    alert("画像を作成できませんでした。");
  }
      } finally {
        saveButton.disabled = false;
        saveButton.textContent = "結果を画像で保存";
      }
    });

    fortuneButton.disabled = false;
    fortuneButton.textContent = "もう一度占う";

  }, 1000);
});
