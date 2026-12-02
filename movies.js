
// 動画アーカイブの要素
const movieList = document.getElementById("movie-list");
const movieCount = document.getElementById("movie-count");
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
for (let i = 1; i <= 14; i++) {
  const number = String(i).padStart(2, "0");
  const option = document.createElement("option");

  option.value = `PAIR ${number}`;
  option.textContent = `PAIR ${number}`;

  pairFilter.appendChild(option);
}

// キャラクターの選択肢を作成
for (let i = 1; i <= 28; i++) {
  const number = String(i).padStart(2, "0");
  const option = document.createElement("option");

  option.value = number;
  option.textContent = `CHARACTER ${number}`;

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

  movieList.innerHTML = "";
  movieCount.textContent = `${filteredVideos.length} VIDEOS`;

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
    type.textContent = video.type === "session" ? "TRPG SESSION" : "GAME PLAY";

    const title = document.createElement("h3");
    title.textContent = video.title;

    const scenario = document.createElement("p");
    scenario.textContent = video.scenario || "";

    const characters = document.createElement("p");
    characters.textContent = "CHARACTERS： " + video.characters.join(" / ");

    const date = document.createElement("p");
date.className = "movie-date";
date.textContent = video.date ? `LIVE DATE　${video.date}` : "LIVE DATE　未設定";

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
