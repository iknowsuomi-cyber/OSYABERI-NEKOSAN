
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
},


"02": {
  name: "柊居鶴",
  pair: "PAIR 01",
  image: "images/characters/02.png",
  mini: "images/mini/02.png",

  age: "23歳",
  birthday: "1月11日",
  height: "169cm",

  occupation: "落語家",
  gender: "男性",
  bloodType: "B型",
  color: "#a52a2a",

  personality: "話術に長け、頭の回転も速い。人当たりがよく、周囲からの好感度も高い、人に愛されて生きるタイプ。人をからかったり、いたずらやサプライズを仕掛けたりすることが好きで、相手の感情の変化を楽しんでいる。要領がよく、物覚えも早い。ぶりっこも得意で、相手に合わせて愛嬌を振りまくことができる。",

  story: "母子家庭で育ち、現在は母・兄・妹と暮らしている。幼い頃に父親と離婚しており、その原因は父親による暴力だった。幼少期の経験から、愚かで暴力的な人間を嫌悪している。幼い頃に何気なく目にした落語をきっかけに興味を持ち、中学生の頃から本格的に聴き始めた。現在は落語家として活動しており、尊敬する師匠の公演を何度も見返すほど熱心。妹に付き合って女装をすることもある。",

  relationship: "幼馴染の逢坂西成に対しては、思いどおりにならないところや極道という存在に嫌悪感を抱きつつも、からかったときに顔を赤くする姿を可愛らしく思っている。交際後は西成から向けられる重い愛情を受け入れ、彼の人生を自分という存在で支配できていることに満足している。とらやは真っ直ぐで真面目なところがお気に入りで、いたずらへの反応も楽しんでいる。ひつじま師匠は心から尊敬しており、かわいがってもらいたくて甘えることもある。",

  video: "https://youtube.com/playlist?list=PLC1-m38iuQWdLWEbfjR0Af84w-jfvito2&si=5T_EUToP7mJH7BY3"
},


"03": {
  name: "浦上 純羽",
  pair: "PAIR 02",
  image: "images/characters/03.png",
  mini: "images/mini/03.png",

  age: "24歳",
  birthday: "3月13日",
  height: "167cm",

  personality: "物静かで丁寧な青年。基本的に礼儀正しく、人と接するときは丁寧な口調を使い、相手を「さん」付けで呼ぶ。新興宗教の信者であり、教祖である高原多救を神格化している。多救の安全を何よりも優先し、そのためであれば手段を選ばず行動する。一方で、虐待を受けている子供たちには強い共感を抱いており、DQNを嫌悪している。",

  story: "幼少期に両親から虐待を受け、12歳のときに孤児院へ保護される。そこで教祖・高原多救と出会い、彼の「祈り」による力に魅了された。以降、多救を支え続けてきたが、彼の負担を減らすため、自ら暗殺を行うようになる。その後、神の暴走と退散によって多救の力は消失し、教団は崩壊。現在は多救、教団で保護されていた少女、そしてネコと共に逃亡生活を送っている。",

  relationship: "12歳のときに出会って以来、神格化し、支え続けている存在。多救の「祈り」による力に魅了されており、信仰だけでなく、個人的な愛着や執着も抱いている。多救の安全を何よりも優先しており、彼の負担を減らすためなら自ら暗殺を行うことも厭わない。多救にはGPSを渡しており、常に居場所を把握している。",

  video: ""
},


"04": {
  name: "高原 多救（たかはら たすく）",
  pair: "PAIR 02",
  image: "images/characters/04.png",
  mini: "images/mini/04.png",
  age: "24歳",
  birthday: "6月6日",
  height: "173cm",
  personality: "穏やかで人懐っこく、基本的には誰に対しても親しみやすい性格。無邪気な一面もあり、めんこやべーごま、鬼ごっこなど、みんなで遊ぶことが好き。一度会った人の顔や名前をよく覚えており、記憶力が良い。ルールや決まりごとは守るべきだと考えており、守れていない人にはきちんと注意する。自分が大切にしたいと思う人には優しく、何事も肯定的に受け止める。一方で、大切な人に害を及ぼす相手や敵とみなした相手には、はっきりと嫌悪感を示す。食べ物への感謝が非常に強く、食べられるものなら何でもありがたく食べる。まずいものは存在しないという考えで、食べ物を粗末にすることもない。特に、みんなで一緒に食事をする時間が好き。",
  story: "ネグレクトを受ける家庭で育ち、8歳のときに両親と死別。その後、孤児院に引き取られる。12歳のとき、孤児院で浦上純羽と出会う。18歳で教祖となり、宗教を率いる立場になる。家庭で良い思い出がなかったこともあり、宗教に集う人々を本当の家族だと考えている。現在の状況について、皆に離れてほしくないという気持ちはあるものの、人々が自分にすがっていること自体には、あまり疑問を抱いていない。神の存在を信じており、多くの人々を救いたいと願っている。小学校には通っていたが、孤児院に引き取られてからは学校に通わず、孤児院の手伝いをして過ごしていた。そのため学はあまりないが、知識欲は旺盛。学舎によく顔を出し、分からないことは純羽や周囲の人々に尋ねている。幼少期のネグレクトによってひもじい生活を送っていたため、食べ物への感謝を忘れない。",
  relationship: "浦上純羽：12歳のときに孤児院で出会った青年。自分を支えてくれる大切な家族の一人。純羽から深く信頼されており、多救自身も純羽を家族として大切に思っている。",
  video: ""
},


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

      
    <h2>VIDEOS</h2>
     ${
      character.video
       ? `<a href="${character.video}" target="_blank" rel="noopener noreferrer">出演動画を見る ↗</a>`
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
