
// URLからキャラクター番号を取得
const params = new URLSearchParams(window.location.search);
const characterId = params.get("id");

// キャラクターデータ
const characters = {

"01": {
  name: "逢坂 西成",
  pair: "PAIR 01",
  image: "images/characters/01.png",
  mini: "images/mini/01.png",

  age: "23歳",
  birthday: "2月16日",
  height: "180cm",

  personality: "真面目で誠実な性格。頭はあまり良くないものの、その人柄を評価され、組織のナンバーツーにまで上り詰めた。恋愛には一途で、非常に純情な一面を持つ。",

  story: "暴力団の若頭を務める青年。極道一家に生まれ、父親のようなかっこいい極道を目指して育った。地毛の暗い茶髪にタレ目、黄色の瞳が特徴。体術に優れ、特にキックを得意とするタフな肉体派。学生時代は皆勤賞を取り続けるほど健康で勤勉だった。",

  relationship: "幼馴染の柊居鶴への恋心に23年間気づかず、長らくツンケンしていた。想いを自覚した後にプロポーズし、ダズンローズを贈る。交際を経て小さな式場で結婚式を挙げ、現在は同棲生活を送っている。",

  video: "https://youtube.com/playlist?list=PLC1-m38iuQWdLWEbfjR0Af84w-jfvito2&si=5T_EUToP7mJH7BY3"
}

}; // ← この行を追加！


// 表示する場所
const profileContent = document.getElementById("profile-content");

// 該当するキャラクターがいるか確認
const character = characters[characterId];

if (character) {
  profileContent.innerHTML = `
    <section class="profile-heading">
      <p>${character.pair}</p>
      <h1>${character.name}</h1>
    </section>

    <section class="profile-main">
      <img src="${character.image}" alt="${character.name}">
      <div class="profile-info">
        <img src="${character.mini}" alt="">
        <h2>BASIC PROFILE</h2>
        <p>年齢：${character.age}</p>
        <p>誕生日：${character.birthday}</p>
        <p>身長：${character.height}</p>
      </div>
    </section>

    <section class="profile-detail">
      <h2>PERSONALITY</h2>
      <p>${character.personality}</p>

      <h2>STORY & SETTING</h2>
      <p>${character.story}</p>

      <h2>RELATIONSHIP</h2>
      <p>${character.relationship}</p>

      <h2>FIRST APPEARANCE</h2>
      ${
        character.video
          ? `<a href="${character.video}" target="_blank" rel="noopener noreferrer">初登場動画を見る ↗</a>`
          : `<p>動画リンク未登録</p>`
      }
    </section>
  `;
} else {
  profileContent.innerHTML = `
    <p>キャラクターが見つかりませんでした。</p>
    <a href="characters.html">キャラクター一覧に戻る</a>
  `;
}
