

// キャラクターの誕生日データ

const birthdays = [
  { id: "01", name: "逢坂 西成", month: 2, day: 16, image: "images/mini/01.png" },
  { id: "02", name: "柊居鶴", month: 1, day: 11, image: "images/mini/02.png" },
  { id: "03", name: "浦上 純羽", month: 3, day: 13, image: "images/mini/03.png" },
  { id: "04", name: "高原 多救", month: 6, day: 6, image: "images/mini/04.png" },
  { id: "05", name: "雨海 カカ", month: 6, day: 28, image: "images/mini/05.png" },
  { id: "06", name: "雨海 夢叶", month: 10, day: 10, image: "images/mini/06.png" },
  { id: "07", name: "白賀井 創明", month: 9, day: 29, image: "images/mini/07.png" },
  { id: "08", name: "乙樹 愛籠", month: 2, day: 1, image: "images/mini/08.png" },
  { id: "11", name: "心躍 愛音", month: 4, day: 17, image: "images/mini/11.png" },
  { id: "12", name: "沈暗 虚", month: 11, day: 11, image: "images/mini/12.png" },
  { id: "09", name: "恋空 麗乃", month: 12, day: 24, image: "images/mini/09.png" },
  { id: "10", name: "紅達 磨咲", month: 5, day: 21, image: "images/mini/10.png" },
  { id: "13", name: "橘 半助", month: 12, day: 3, image: "images/mini/13.png" },
  { id: "14", name: "桑原 百和", month: 3, day: 3, image: "images/mini/14.png" },
  { id: "17", name: "日廻 棘", month: 8, day: 30, image: "images/mini/17.png" },
  { id: "18", name: "愛月 輝夜", month: 9, day: 15, image: "images/mini/18.png" },
  { id: "19", name: "糸魚川 燕", month: 7, day: 26, image: "images/mini/19.png" },
  { id: "20", name: "華恋 愛姫", month: 3, day: 2, image: "images/mini/20.png" },
  { id: "21", name: "陽巡 君匡", month: 5, day: 3, image: "images/mini/21.png" },
  { id: "22", name: "大浦 獅子", month: 8, day: 5, image: "images/mini/22.png" },
  { id: "23", name: "等育 安愛", month: 4, day: 6, image: "images/mini/23.png" },
  { id: "24", name: "鬼氣 永冥", month: 7, day: 13, image: "images/mini/24.png" },
  { id: "25", name: "泉妻 春霞", month: 11, day: 3, image: "images/mini/25.png" },
  { id: "26", name: "小夫家 来海", month: 10, day: 31, image: "images/mini/26.png" },
  { id: "27", name: "愛酔 藤麻", month: 4, day: 29, image: "images/mini/27.png" },
  { id: "28", name: "清生 愛純", month: 5, day: 28, image: "images/mini/28.png" }  ,
  { id: "15", name: "ロンド", month: 1, day: 7, image: "images/mini/15.png" },
  { id: "16", name: "蓮草", month: 7, day: 7, image: "images/mini/16.png" }
];

// ペア・キャラクターの記念日データ
const anniversaries = [
  {
    title: "結婚記念日",
    type: "special",
    pair: "PAIR 01",
    month: 9,
    day: 7,
    description: "逢坂 西成と柊居鶴が結婚した日",
    characters: ["01", "02"]
  },
    {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 01",
    month: 1,
    day: 29,
    description: "二人の真ん中バースデー",
    characters: ["01", "02"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 01",
    month: 2,
    day: 18,
    description: "なりづるの最初の卓の日",
    characters: ["01", "02"]
  },
  {
  title: "恋人記念日",
  type: "special",
  pair: "PAIR 02",
  month: 1,
  day: 1,
  description: "二人が恋人になった日",
  characters: ["03", "04"]
},
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 02",
    month: 4,
    day: 25,
    description: "二人の真ん中バースデー",
    characters: ["03", "04"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 02",
    month: 5,
    day: 27,
    description: "純救の最初の卓の日",
    characters: ["03", "04"]
  },
  {
    title: "片鱗記念日",
    type: "special",
    pair: "PAIR 03",
    month: 6,
    day: 28,
    description: "二人の片鱗記念日",
    characters: ["05", "06"]
  },
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 03",
    month: 8,
    day: 19,
    description: "二人の真ん中バースデー",
    characters: ["05", "06"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 03",
    month: 9,
    day: 19,
    description: "雨海の最初の卓の日",
    characters: ["05", "06"]
  },
  {
    title: "恋人記念日",
    type: "special",
    pair: "PAIR 04",
    month: 5,
    day: 8,
    description: "二人が恋人になった日",
    characters: ["07", "08"]
  },
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 04",
    month: 6,
    day: 1,
    description: "二人の真ん中バースデー",
    characters: ["07", "08"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 04",
    month: 12,
    day: 10,
    description: "そうめるの最初の卓の日",
    characters: ["07", "08"]
  }
    ,
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 05",
    month: 9,
    day: 7,
    description: "芋虫。の真ん中バースデー",
    characters: ["09", "10"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 05",
    month: 4,
    day: 28,
    description: "芋虫。の最初の卓の日",
    characters: ["09", "10"]
  }
    ,
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 06",
    month: 7,
    day: 30,
    description: "くらここ の真ん中バースデー",
    characters: ["11", "12"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 06",
    month: 8,
    day: 2,
    description: "くらここ の最初の卓の日",
    characters: ["11", "12"]
  }
    ,
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 07",
    month: 7,
    day: 19,
    description: "████が消えた夏の真ん中バースデー",
    characters: ["13", "14"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 07",
    month: 10,
    day: 19,
    description: "████が消えた夏の最初の卓の日",
    characters: ["13", "14"]
  }
    ,
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 08",
    month: 4,
    day: 7,
    description: "ろれの真ん中バースデー",
    characters: ["15", "16"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 08",
    month: 2,
    day: 8,
    description: "ろれの最初の卓の日",
    characters: ["15", "16"]
  }
    ,
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 09",
    month: 9,
    day: 8,
    description: "いばかぐの真ん中バースデー",
    characters: ["17", "18"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 09",
    month: 2,
    day: 2,
    description: "いばかぐの最初の卓の日",
    characters: ["17", "18"]
  }
    ,
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 10",
    month: 5,
    day: 14,
    description: "胡桃炸裂症候群の真ん中バースデー",
    characters: ["19", "20"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 10",
    month: 5,
    day: 8,
    description: "胡桃炸裂症候群の最初の卓の日",
    characters: ["19", "20"]
  }
    ,
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 11",
    month: 6,
    day: 19,
    description: "うらひよの真ん中バースデー",
    characters: ["21", "22"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 11",
    month: 6,
    day: 12,
    description: "うらひよの最初の卓の日",
    characters: ["21", "22"]
  }
    ,
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 12",
    month: 5,
    day: 25,
    description: "やすめ～の真ん中バースデー",
    characters: ["23", "24"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 12",
    month: 8,
    day: 17,
    description: "やすめ～の最初の卓の日",
    characters: ["23", "24"]
  }
    ,
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 13",
    month: 11,
    day: 2,
    description: "終点はまだの真ん中バースデー",
    characters: ["25", "26"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 13",
    month: 9,
    day: 10,
    description: "終点はまだの最初の卓の日",
    characters: ["25", "26"]
  }
    ,
  {
    title: "真ん中バースデー",
    type: "middle",
    pair: "PAIR 14",
    month: 5,
    day: 14,
    description: "君がごみならわたしが拾うの真ん中バースデー",
    characters: ["27", "28"]
  },
  {
    title: "最初の卓の日",
    type: "first",
    pair: "PAIR 14",
    month: 10,
    day: 8,
    description: "君がごみならわたしが拾うの最初の卓の日",
    characters: ["27", "28"]
  }
];

// キャラクターIDから情報を取得する
function getCharacterById(id) {
  return birthdays.find(character => character.id === id);
}

const calendarMonth = document.getElementById("calendar-month");
const calendarDays = document.getElementById("calendar-days");

const prevMonthButton = document.getElementById("prev-month");
const nextMonthButton = document.getElementById("next-month");

// 現在の年月を取得
let currentDate = new Date();

function renderCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // 月の表示
  calendarMonth.textContent =
    `${year}年 ${month + 1}月`;

  // 月初の曜日
  const firstDay = new Date(year, month, 1).getDay();

  // その月の日数
  const lastDate = new Date(year, month + 1, 0).getDate();

  // カレンダーを空にする
  calendarDays.innerHTML = "";

  // 月初までの空白
  for (let i = 0; i < firstDay; i++) {
    const emptyDay = document.createElement("div");
    emptyDay.className = "calendar-day empty";
    calendarDays.appendChild(emptyDay);
  }

  

  // 日付を表示
  for (let day = 1; day <= lastDate; day++) {
    const dayElement = document.createElement("div");
    dayElement.className = "calendar-day";

    // 日付の数字
    const dateNumber = document.createElement("span");
    dateNumber.className = "calendar-date-number";
    dateNumber.textContent = day;
    dayElement.appendChild(dateNumber);

    // その日の誕生日キャラクターを探す
const birthdayCharacters = birthdays.filter(character =>
  character.month === month + 1 && character.day === day
);

// この日の記念日を探す
const dayAnniversaries = anniversaries.filter(anniversary =>
  anniversary.month === month + 1 && anniversary.day === day
);

// 記念日がある日は種類ごとのマークを表示
dayAnniversaries.forEach(anniversary => {
  const anniversaryMark = document.createElement("span");

  anniversaryMark.className = `anniversary-mark ${anniversary.type}`;

  if (anniversary.type === "middle") {
    anniversaryMark.textContent = "♡";
  } else if (anniversary.type === "first") {
    anniversaryMark.textContent = "✦";
  } else {
    anniversaryMark.textContent = "★";
  }

  dayElement.appendChild(anniversaryMark);
});

    // ミニキャラをプロフィールへのリンクにする
    birthdayCharacters.forEach(character => {
      const link = document.createElement("a");
      link.href = `profile.html?id=${character.id}`;
      link.className = "birthday-mini-link";
      link.title = `${character.name}のプロフィールを見る`;
      link.dataset.name = character.name;

      const image = document.createElement("img");
      image.src = character.image;
      image.alt = character.name;
      image.className = "birthday-mini";

      link.appendChild(image);
      dayElement.appendChild(link);
    });

    // 日付をクリックしたときの処理
    dayElement.addEventListener("click", () => {
      const birthdayInfo = document.getElementById("birthday-info");

    // 記念日がある場合は詳細を表示
    if (dayAnniversaries.length > 0) {
     birthdayInfo.innerHTML = `
     <p>${month + 1}月${day}日</p>
     ${dayAnniversaries.map(anniversary => `
      <div class="anniversary-info-item">

        <div class="anniversary-characters">
          ${anniversary.characters.map(id => {
            const character = getCharacterById(id);

            return character ? `
             <a href="profile.html?id=${character.id}" class="anniversary-character-link">
             <img src="${character.image}" alt="${character.name}">
             </a>
             ` : "";
          }).join("")}
        </div>

        <p>${anniversary.pair}</p>
        <h3>★ ${anniversary.title}</h3>
        <p>${anniversary.description}</p>

      </div>
    `).join("")}
    `;
    return;
   }

      birthdayInfo.innerHTML = `
        <p>${month + 1}月${day}日</p>
        ${birthdayCharacters.map(character => `
          <div class="birthday-info-item">
            <img src="${character.image}" alt="${character.name}">
            <span>${character.name}</span>
          </div>
        `).join("")}
      `;
    });

    calendarDays.appendChild(dayElement);
  }

}

// 前月へ
prevMonthButton.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
});

// 翌月へ
nextMonthButton.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
});

// 最初のカレンダーを表示
renderCalendar();
