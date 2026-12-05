
// 動画アーカイブの要素
const movieList = document.getElementById("movie-list");
const movieCount = document.getElementById("movie-count");
const movieSort = document.getElementById("movie-sort");
const categoryButtons = document.querySelectorAll(".movie-category");

const pairFilter = document.getElementById("pair-filter");
const characterFilter = document.getElementById("character-filter");
const pairFilterGroup = document.getElementById("pair-filter-group");
const characterFilterGroup = document.getElementById("character-filter-group");

// 動画再生ポップアップ
const movieModal = document.getElementById("movie-modal");
const moviePlayer = document.getElementById("movie-player");
const movieModalTitle = document.getElementById("movie-modal-title");
let currentCategory = "all";

// ペアの選択肢を作成
const pairNames = [
  "なりづる",
  "純救",
  "雨海",
  "そうめる",
  "芋虫。",
  "くらここ",
  "████が消えた夏",
  "ろれ",
  "いばかぐ",
  "胡桃炸裂症候群",
  "うらひよ",
  "やすめ～",
  "くるはる",
  "君がゴミならわたしが拾う"
];

for (let i = 1; i <= 14; i++) {
  const number = String(i).padStart(2, "0");
  const option = document.createElement("option");

  option.value = `PAIR ${number}`;
  option.textContent = `${pairNames[i - 1]}（PAIR ${number}）`;

  pairFilter.appendChild(option);
}

// キャラクターの選択肢を作成
const characterNames = [
  "逢坂 西成",
  "柊居鶴",
  "浦上 純羽",
  "高原 多救",
  "雨海 カカ",
  "雨海 夢叶",
  "白賀井 創明",
  "乙樹 愛籠",
  "恋空 麗乃",
  "紅達 磨咲",
  "心躍 愛音",
  "沈暗 虚",
  "橘 半助",
  "桑原 百和",
  "ロンド",
  "蓮草（白鳥 湖遥）",
  "日廻 棘",
  "愛月 輝夜",
  "糸魚川 燕",
  "華恋 愛姫",
  "陽巡 君匡",
  "大浦 獅子",
  "等育 安愛",
  "鬼氣 永冥",
  "泉妻 春霞",
  "小夫家 来海",
  "愛酔 藤麻",
  "清生 愛純"
];

for (let i = 1; i <= 28; i++) {
  const number = String(i).padStart(2, "0");
  const option = document.createElement("option");

  option.value = number;
  option.textContent = `${characterNames[i - 1]}（${number}）`;

  characterFilter.appendChild(option);
}
// 動画を表示する
function displayMovies() {
  let filteredVideos = videos;

  // 動画の種類で絞り込む
  if (currentCategory === "session" || currentCategory === "game") {
    filteredVideos = filteredVideos.filter(
      video => video.type === currentCategory
    );
  }

  // ペアで絞り込む
  if (currentCategory === "pair" && pairFilter.value) {
    filteredVideos = filteredVideos.filter(
      video => video.pair === pairFilter.value
    );
  }

  // キャラクターで絞り込む
  if (currentCategory === "character" && characterFilter.value) {
    filteredVideos = filteredVideos.filter(
      video => video.characters.includes(characterFilter.value)
    );
  }

    // 日付順に並び替える
  filteredVideos = [...filteredVideos].sort((a, b) => {
    const dateA = (a.date || "").replaceAll("/", "");
    const dateB = (b.date || "").replaceAll("/", "");

    if (movieSort.value === "oldest") {
      return dateA.localeCompare(dateB);
    }

    return dateB.localeCompare(dateA);
  });
  movieList.innerHTML = "";
 movieCount.textContent = `全${filteredVideos.length}件`;

  // 該当する動画がない場合
  if (filteredVideos.length === 0) {
    movieList.innerHTML = "<p>該当する動画はありません。</p>";
    return;
  }

  // 動画カードを作成
  filteredVideos.forEach(video => {
    const card = document.createElement("article");
    card.className = "movie-card";

    const link = document.createElement("a");
    link.href = "#";
link.className = "movie-thumbnail";

link.addEventListener("click", event => {
  event.preventDefault();

  movieModalTitle.textContent = video.title;

  moviePlayer.src =
    `https://www.youtube.com/embed/${encodeURIComponent(video.youtubeId)}?autoplay=1&rel=0`;

  movieModal.classList.add("active");
});

    const img = document.createElement("img");
    img.src = `https://img.youtube.com/vi/${encodeURIComponent(video.youtubeId)}/hqdefault.jpg`;
    img.alt = video.title;

    const play = document.createElement("span");
    play.className = "movie-play";
    play.textContent = "▶";

    link.append(img, play);

    const info = document.createElement("div");
    info.className = "movie-card-info";

    const type = document.createElement("p");
    type.className = "movie-type";
    type.textContent = video.type === "session" ? "TRPGセッション" : "ゲーム実況";

    const title = document.createElement("h3");
    title.textContent = video.title;

    const scenario = document.createElement("p");
    scenario.textContent = video.scenario || "";

    const characters = document.createElement("p");
characters.textContent = "出演キャラクター： " +
  video.characters.map(id => {
    const index = Number(id) - 1;
    return characterNames[index] || `CHARACTER ${id}`;
  }).join(" / ");

    const date = document.createElement("p");
date.className = "movie-date";
date.textContent = video.date ? `配信日　${video.date}` : "配信日　未設定";

info.append(type, title, date, scenario, characters);
    card.append(link, info);
    movieList.appendChild(card);
  });
}

// カテゴリーボタンの動作
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    categoryButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    // 必要な選択欄だけ表示
    pairFilterGroup.style.display =
      currentCategory === "pair" ? "flex" : "none";

    characterFilterGroup.style.display =
      currentCategory === "character" ? "flex" : "none";

    pairFilter.value = "";
    characterFilter.value = "";

    displayMovies();
  });
});

// 選択欄の動作
pairFilter.addEventListener("change", displayMovies);
characterFilter.addEventListener("change", displayMovies);
movieSort.addEventListener("change", displayMovies);

// 最初の表示
pairFilterGroup.style.display = "none";
characterFilterGroup.style.display = "none";

displayMovies();


// ポップアップを閉じる
function closeMovieModal() {
  movieModal.classList.remove("active");

  // 動画を停止する
  moviePlayer.src = "";
}

// ×ボタンで閉じる
document.getElementById("movie-modal-close").addEventListener("click", closeMovieModal);

// 背景をクリックして閉じる
movieModal.addEventListener("click", event => {
  if (event.target === movieModal) {
    closeMovieModal();
  }
});

// Escキーで閉じる
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && movieModal.classList.contains("active")) {
    closeMovieModal();
  }
});
