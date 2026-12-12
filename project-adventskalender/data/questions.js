window.Advent = window.Advent || {};

window.Advent.questions = [
  {
    day: 1,
    type: "mc",
    question: "Welche Pflanze küsst man sich traditionell unter?",
    options: ["Tanne", "Mistelzweig", "Stechpalme", "Efeu"],
    correctIndex: 1,
    reward: "Der erste Türchenzauber ist entfesselt!",
    rewardEmoji: "✨",
    rewardAnimation: "sparkle"
  },
  {
    day: 2,
    type: "mc",
    question: "An welchem Datum ist Heiligabend?",
    options: ["23. Dezember", "24. Dezember", "25. Dezember", "31. Dezember"],
    correctIndex: 1,
    reward: "Heiligabend rückt näher — ein Licht mehr im Kalender.",
    rewardEmoji: "🕯️",
    rewardAnimation: "twinkle"
  },
  {
    day: 3,
    type: "mc",
    question: "Welche Tiere ziehen traditionell den Schlitten des Weihnachtsmanns?",
    options: ["Elche", "Rentiere", "Pferde", "Hunde"],
    correctIndex: 1,
    reward: "Die Rentiere haben freie Bahn!",
    rewardEmoji: "🦌",
    rewardAnimation: "snow"
  },
  {
    day: 4,
    type: "mc",
    question: "Was hängt traditionell am Weihnachtsbaum?",
    options: ["Ostereier", "Christbaumkugeln", "Kürbisse", "Maiglöckchen"],
    correctIndex: 1,
    reward: "Eine Kugel für deinen Baum!",
    rewardEmoji: "🎄",
    rewardAnimation: "sparkle"
  },
  {
    day: 5,
    type: "text",
    question: "In welchem Land entstand der Brauch des Adventskranzes?",
    answers: ["Deutschland", "Deutschland 1839", "Deutschland (1839)"],
    placeholder: "Land",
    reward: "Der Adventskranz leuchtet ein Stück heller.",
    rewardEmoji: "🌿",
    rewardAnimation: "twinkle"
  },
  {
    day: 6,
    type: "mc",
    question: "Welche Farbe hat der klassische Mantel des Weihnachtsmanns?",
    options: ["Blau", "Grün", "Rot", "Lila"],
    correctIndex: 2,
    reward: "Rot steht dir — der Weihnachtsmann nickt.",
    rewardEmoji: "🎅",
    rewardAnimation: "sparkle"
  },
  {
    day: 7,
    type: "mc",
    question: "Was wird am 6. Dezember gefeiert?",
    options: ["Nikolaus", "Weihnachten", "Silvester", "Dreikönigstag"],
    correctIndex: 0,
    reward: "Der Nikolaus hat etwas in deinen Stiefel gelegt.",
    rewardEmoji: "🍬",
    rewardAnimation: "twinkle"
  },
  {
    day: 8,
    type: "mc",
    question: "Wie viele Kerzen hat ein klassischer Adventskranz?",
    options: ["Zwei", "Drei", "Vier", "Fünf"],
    correctIndex: 2,
    reward: "Vier Kerzen, vier Wochen, ein warmes Gefühl.",
    rewardEmoji: "🕯️",
    rewardAnimation: "sparkle"
  },
  {
    day: 9,
    type: "mc",
    question: "Welches Gewürz gehört typischerweise in Lebkuchen?",
    options: ["Pfeffer", "Zimt", "Curry", "Knoblauch"],
    correctIndex: 1,
    reward: "Es duftet nach Zimt und Lebkuchen.",
    rewardEmoji: "🍪",
    rewardAnimation: "twinkle"
  },
  {
    day: 10,
    type: "text",
    question: "Wie heißt der Abend vor dem ersten Weihnachtstag?",
    answers: ["Heiligabend", "Heiliger Abend", "24. Dezember", "24.12."],
    placeholder: "Abend oder Datum",
    reward: "Ein Geschenk weniger zum Verpacken!",
    rewardEmoji: "🎁",
    rewardAnimation: "sparkle"
  },
  {
    day: 11,
    type: "mc",
    question: "Welcher Baum ist der klassische Weihnachtsbaum?",
    options: ["Eiche", "Tanne", "Birke", "Palme"],
    correctIndex: 1,
    reward: "Dein Baum steht festlich geschmückt.",
    rewardEmoji: "🌲",
    rewardAnimation: "snow"
  },
  {
    day: 12,
    type: "speedclick",
    question: "Entzünde die Lichter in der richtigen Reihenfolge!",
    instruction: "Klicke die Symbole in der Reihenfolge an, die oben angezeigt wird.",
    symbols: [
      { id: "star", emoji: "⭐", label: "Stern" },
      { id: "bell", emoji: "🔔", label: "Glocke" },
      { id: "gift", emoji: "🎁", label: "Geschenk" },
      { id: "snowflake", emoji: "❄️", label: "Schneeflocke" },
      { id: "candle", emoji: "🕯️", label: "Kerze" },
      { id: "tree", emoji: "🎄", label: "Weihnachtsbaum" }
    ],
    sequence: ["candle", "star", "gift", "bell", "snowflake", "tree"],
    timeLimitSeconds: 60,
    reward: "Alle Lichter brennen in festlicher Reihenfolge!",
    rewardEmoji: "✨",
    rewardAnimation: "sparkle"
  },
  {
    day: 13,
    type: "mc",
    question: "In welcher Stadt findet der berühmte Christkindlesmarkt statt?",
    options: ["Nürnberg", "Hamburg", "Köln", "Dresden"],
    correctIndex: 0,
    reward: "Der Christkindlesmarkt leuchtet für dich.",
    rewardEmoji: "🏮",
    rewardAnimation: "sparkle"
  },
  {
    day: 14,
    type: "mc",
    question: "Welches Weihnachtslied beginnt mit den Worten „Stille Nacht“?",
    options: ["O Tannenbaum", "Stille Nacht, heilige Nacht", "Jingle Bells", "Ihr Kinderlein kommet"],
    correctIndex: 1,
    reward: "Stille Nacht erklingt leise im Hintergrund.",
    rewardEmoji: "🎶",
    rewardAnimation: "twinkle"
  },
  {
    day: 15,
    type: "mc",
    question: "Was ist ein Christstollen?",
    options: ["Ein Tanz", "Ein Weihnachtsgebäck", "Ein Lied", "Ein Baum"],
    correctIndex: 1,
    reward: "Ein Stück Stollen für dich!",
    rewardEmoji: "🍰",
    rewardAnimation: "snow"
  },
  {
    day: 16,
    type: "text",
    question: "Wie heißt der 25. Dezember im Weihnachtskalender?",
    answers: [
      "Erster Weihnachtstag",
      "1. Weihnachtstag",
      "Weihnachtstag",
      "Erster Weihnachtsfeiertag",
      "1. Weihnachtsfeiertag",
      "Erster Feiertag",
      "1. Feiertag",
      "25. Dezember",
      "25.12.",
      "Weihnachten"
    ],
    placeholder: "Tag oder Feiertag",
    reward: "Der erste Weihnachtstag ist zum Greifen nah.",
    rewardEmoji: "🎄",
    rewardAnimation: "sparkle"
  },
  {
    day: 17,
    type: "mc",
    question: "Nach welchem Heiligen ist der Nikolaustag benannt?",
    options: ["Nikolaus von Myra", "Franz von Assisi", "Martin von Tours", "Petrus"],
    correctIndex: 0,
    reward: "Der Heilige Nikolaus lächelt dir zu.",
    rewardEmoji: "😊",
    rewardAnimation: "twinkle"
  },
  {
    day: 18,
    type: "mc",
    question: "Welche Farbe hat ein traditioneller Adventskranz?",
    options: ["Rot", "Grün", "Blau", "Gelb"],
    correctIndex: 1,
    reward: "Grün wie der Tannenzweig — passt!",
    rewardEmoji: "🌿",
    rewardAnimation: "snow"
  },
  {
    day: 19,
    type: "mc",
    question: "Was ist Lametta?",
    options: ["Ein Kuchen", "Glitzernde Streifen für den Baum", "Ein Lied", "Ein Getränk"],
    correctIndex: 1,
    reward: "Lametta glitzert im Kerzenlicht.",
    rewardEmoji: "✨",
    rewardAnimation: "sparkle"
  },
  {
    day: 20,
    type: "mc",
    question: "Welches Getränk wärmt typischerweise an kalten Winterabenden?",
    options: ["Eistee", "Heiße Schokolade", "Limonade", "Milchshake"],
    correctIndex: 1,
    reward: "Warm um die Hände, warm ums Herz.",
    rewardEmoji: "☕",
    rewardAnimation: "twinkle"
  },
  {
    day: 21,
    type: "text",
    question: "Wie heißt das berühmteste Rentier mit der roten Nase?",
    answers: ["Rudolph", "Rudolf", "Rudolph the Red-Nosed Reindeer"],
    placeholder: "Name des Rentiers",
    reward: "Rudolph führt den Schlitten sicher nach Hause.",
    rewardEmoji: "🦌",
    rewardAnimation: "snow"
  },
  {
    day: 22,
    type: "mc",
    question: "Welcher Engel verkündet in der Weihnachtsgeschichte die Geburt Jesu?",
    options: ["Michael", "Gabriel", "Raphael", "Uriel"],
    correctIndex: 1,
    reward: "Der Engel Gabriel verkündet Freude.",
    rewardEmoji: "👼",
    rewardAnimation: "sparkle"
  },
  {
    day: 23,
    type: "speedclick",
    question: "Ordne die Gaben für das große Finale!",
    instruction: "Klicke die Symbole in der angezeigten Reihenfolge an.",
    symbols: [
      { id: "star", emoji: "⭐", label: "Stern" },
      { id: "bell", emoji: "🔔", label: "Glocke" },
      { id: "gift", emoji: "🎁", label: "Geschenk" },
      { id: "snowflake", emoji: "❄️", label: "Schneeflocke" },
      { id: "candle", emoji: "🕯️", label: "Kerze" },
      { id: "tree", emoji: "🎄", label: "Weihnachtsbaum" },
      { id: "candy", emoji: "🍬", label: "Bonbon" },
      { id: "reindeer", emoji: "🦌", label: "Rentier" }
    ],
    sequence: ["reindeer", "star", "bell", "candy", "tree", "gift", "snowflake", "candle"],
    timeLimitSeconds: 60,
    reward: "Alles ist bereit — das Finale kann beginnen!",
    rewardEmoji: "🌟",
    rewardAnimation: "twinkle"
  },
  {
    day: 24,
    type: "mc",
    question: "Was feiern Christinnen und Christen an Weihnachten?",
    options: [
      "Die Geburt Jesu Christi",
      "Den Jahreswechsel",
      "Die Ernte",
      "Den Frühlingsanfang"
    ],
    correctIndex: 0,
    reward: "Alle 24 Türchen sind gelöst — frohe Weihnachten!",
    rewardEmoji: "🎄",
    rewardAnimation: "sparkle"
  }
];