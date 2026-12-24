// レッスン動画（YouTube で無料公開されている動画を埋め込み表示）
// Lesson videos (embedded from free public YouTube videos)
// 自作動画に差し替えるときは youtubeId を変えるだけです。
// To use your own video, just change youtubeId.
window.VIDEOS = [
  // ===== JFT-Basic A1 即効合格講座（第1講〜第10講） / A1 course, shown first and in this order =====
  // youtubeId が空の動画はサイトに表示されません。id は視聴進捗の記録に使うので変えないでください。
  // Videos with an empty youtubeId are hidden. Keep id unchanged: watch progress is stored under it.
  {
    id: "a1-01", course: "a1", no: 1, minutes: 31,
    youtubeId: "-b06BiCdgKg",
    channel: "SEO LMS オリジナル",
    lesson: "greetings",
    title: { ja: "日本で最初の友達を作ろう（あいさつ・自己紹介）", en: "Make your first friend in Japan (greetings and self-introduction)", hi: "जापान में अपना पहला दोस्त बनाइए (अभिवादन और परिचय)" },
    desc: {
      ja: "「おはようございます」「はじめまして」などのあいさつと、名前・国・仕事を伝える自己紹介を学びます。",
      en: "Greetings such as \"ohayō gozaimasu\" and \"hajimemashite\", and how to give your name, country and job.",
      hi: "\"ohayō gozaimasu\", \"hajimemashite\" जैसे अभिवादन और अपना नाम, देश व काम बताना सीखें।"
    }
  },
  {
    id: "a1-02", course: "a1", no: 2, minutes: 28,
    youtubeId: "V9CpKvQkS2c",
    channel: "SEO LMS オリジナル",
    lesson: null,
    title: { ja: "数字・時間・日付", en: "Numbers, time and dates", hi: "संख्या, समय और तारीख" },
    desc: {
      ja: "0〜100の数字、何時何分、午前・午後、曜日と日付の言い方を学びます。",
      en: "Numbers 0–100, telling the time, a.m./p.m., days of the week and dates.",
      hi: "0 से 100 तक की संख्या, समय, सुबह-शाम, सप्ताह के दिन और तारीख बोलना सीखें।"
    }
  },
  {
    id: "a1-03", course: "a1", no: 3, minutes: 24,
    youtubeId: "fOn9Q5__H1k",
    channel: "SEO LMS オリジナル",
    lesson: null,
    title: { ja: "買い物・お金・数量", en: "Shopping, money and quantities", hi: "खरीदारी, पैसे और मात्रा" },
    desc: {
      ja: "「これは いくらですか」、円の読み方、ひとつ・ふたつの数え方、レジでの会話を学びます。",
      en: "Asking \"kore wa ikura desu ka\", reading yen prices, counting items and talking at the checkout.",
      hi: "\"kore wa ikura desu ka\" पूछना, येन में कीमत, चीज़ें गिनना और काउंटर पर बातचीत सीखें।"
    }
  },
  {
    id: "a1-04", course: "a1", no: 4, minutes: 22,
    youtubeId: "-Rfaax_NseI",
    channel: "SEO LMS オリジナル",
    lesson: null,
    title: { ja: "場所・交通", en: "Places and transport", hi: "स्थान और यातायात" },
    desc: {
      ja: "「駅は どこですか」、右・左の道案内、電車やバスの乗り方、切符の買い方を学びます。",
      en: "Asking where the station is, directions, taking trains and buses, and buying tickets.",
      hi: "स्टेशन कहाँ है पूछना, दाएँ-बाएँ रास्ता बताना, ट्रेन-बस से जाना और टिकट खरीदना सीखें।"
    }
  },
  {
    id: "a1-05", course: "a1", no: 5, minutes: 23,
    youtubeId: "To0mOhPnDs4",
    channel: "SEO LMS オリジナル",
    lesson: null,
    title: { ja: "住まい・生活", en: "Home and daily life", hi: "घर और दैनिक जीवन" },
    desc: {
      ja: "部屋や家具の名前、毎日の生活の動詞、ゴミの分け方など生活のルールを学びます。",
      en: "Rooms and appliances, everyday actions, and house rules such as sorting rubbish.",
      hi: "कमरों और सामान के नाम, रोज़ के काम और कचरा अलग करने जैसे नियम सीखें।"
    }
  },
  {
    id: "a1-06", course: "a1", no: 6, minutes: 27,
    youtubeId: "y83ll10NF40",
    channel: "SEO LMS オリジナル",
    lesson: null,
    title: { ja: "病院・体調", en: "Hospital and health", hi: "अस्पताल और स्वास्थ्य" },
    desc: {
      ja: "「頭が 痛いです」などの症状、病院や薬局での会話、休むときの電話を学びます。",
      en: "Describing symptoms, talking at a hospital or pharmacy, and calling in sick.",
      hi: "लक्षण बताना, अस्पताल और दवा की दुकान में बातचीत, और छुट्टी के लिए फ़ोन करना सीखें।"
    }
  },
  {
    id: "a1-07", course: "a1", no: 7, minutes: 31,
    youtubeId: "v-lvEuIPoFc",
    channel: "SEO LMS オリジナル",
    lesson: "work-phrases",
    title: { ja: "職場・仕事", en: "Workplace and work", hi: "कार्यस्थल और काम" },
    desc: {
      ja: "職場のあいさつ、仕事の指示の聞き方、報告・連絡・相談（ほうれんそう）を学びます。",
      en: "Workplace greetings, following instructions, and reporting, informing and consulting (hō-ren-sō).",
      hi: "कार्यस्थल के अभिवादन, निर्देश समझना और रिपोर्ट, सूचना व सलाह (hō-ren-sō) सीखें।"
    }
  },
  {
    id: "a1-08", course: "a1", no: 8, minutes: 31,
    youtubeId: "oWhJhEIet_I",
    channel: "SEO LMS オリジナル",
    lesson: null,
    title: { ja: "人間関係・コミュニケーション", en: "Relationships and communication", hi: "आपसी संबंध और बातचीत" },
    desc: {
      ja: "趣味の話、食事への誘い方と答え方、お礼とおわびの言い方を学びます。",
      en: "Talking about hobbies, inviting people and replying, and saying thank you and sorry.",
      hi: "शौक की बातें, निमंत्रण देना और जवाब देना, धन्यवाद और माफ़ी कहना सीखें।"
    }
  },
  {
    id: "a1-09", course: "a1", no: 9, minutes: 35,
    youtubeId: "yYEo02NZdeM",
    channel: "SEO LMS オリジナル",
    lesson: null,
    title: { ja: "日本のルール・マナー", en: "Rules and manners in Japan", hi: "जापान के नियम और शिष्टाचार" },
    desc: {
      ja: "順番や時間を守ること、禁止の表示、「〜てはいけません」「〜てもいいですか」を学びます。",
      en: "Queuing, being on time, prohibition signs, \"-te wa ikemasen\" and \"-te mo ii desu ka\".",
      hi: "कतार और समय का पालन, मनाही के संकेत, \"-te wa ikemasen\" और \"-te mo ii desu ka\" सीखें।"
    }
  },
  {
    id: "a1-10", course: "a1", no: 10, minutes: 43,
    youtubeId: "2-g-rKYRBWo",
    channel: "SEO LMS オリジナル",
    lesson: null,
    title: { ja: "総復習・試験対策", en: "Full review and exam practice", hi: "पूरी पुनरावृत्ति और परीक्षा की तैयारी" },
    desc: {
      ja: "第1講〜第9講の復習、重要語彙50語、会話の穴埋め、ミニ模擬試験に挑戦します。",
      en: "Review of lessons 1–9, 50 key words, fill-in-the-blank conversations and a mini mock exam.",
      hi: "पाठ 1–9 की पुनरावृत्ति, 50 ज़रूरी शब्द, बातचीत के रिक्त स्थान और छोटी मॉक परीक्षा।"
    }
  },
  {
    youtubeId: "hNF9y2fsbXI",
    channel: "SEO LMS オリジナル",
    lesson: null,
    title: { ja: "N4への道 第1話：ひらがな あ〜こ", en: "Road to N4 Ep.1: Hiragana a–ko", hi: "N4 की राह भाग 1: हिरागाना अ से को" },
    desc: {
      ja: "ヒンディー語の説明で、ひらがな あ行・か行と、かんたんな単語を学びます。",
      en: "Learn hiragana a-row and ka-row with easy words, explained in Hindi.",
      hi: "हिंदी में समझाकर हिरागाना あ और か वर्ग तथा आसान शब्द सीखें।"
    }
  },
  {
    youtubeId: "3K7lBvqDm5o",
    channel: "Alice's Story",
    lesson: "greetings",
    title: { ja: "基本のあいさつ", en: "Basic Greetings", hi: "बुनियादी अभिवादन" },
    desc: {
      ja: "「おはようございます」など、毎日使うあいさつを動画で学びます。",
      en: "Learn everyday greetings such as \"ohayō gozaimasu\".",
      hi: "\"ohayō gozaimasu\" जैसे रोज़ के अभिवादन वीडियो से सीखें।"
    }
  },
  {
    youtubeId: "qRyzOuhumAM",
    channel: "Learn Japanese with Yuki Sensei",
    lesson: "greetings",
    title: { ja: "ヒンディー語で学ぶあいさつ", en: "Greetings explained in Hindi", hi: "हिंदी में जापानी अभिवादन" },
    desc: {
      ja: "ヒンディー語の説明で、日本語のあいさつを学べます。",
      en: "Japanese greetings explained in Hindi.",
      hi: "हिंदी में समझाए गए जापानी अभिवादन।"
    }
  },
  {
    youtubeId: "5dM1GyYm5aE",
    channel: "Learn Japanese with LJTC",
    lesson: "self-intro",
    title: { ja: "かんたんな自己紹介", en: "Easy Self-Introduction", hi: "आसान आत्म-परिचय" },
    desc: {
      ja: "名前や出身を伝える自己紹介（じこしょうかい）の言い方です。",
      en: "How to introduce yourself (jikoshōkai): name, country and more.",
      hi: "अपना परिचय (jikoshōkai) देना: नाम, देश आदि।"
    }
  },
  {
    youtubeId: "RE7e6fmNsgM",
    channel: "あつこせんせい",
    lesson: "work-phrases",
    title: { ja: "職場で使うていねいなフレーズ", en: "Polite Phrases for the Workplace", hi: "कार्यस्थल के विनम्र वाक्य" },
    desc: {
      ja: "職場で必ず役立つ、ていねいな日本語のフレーズを学びます。",
      en: "Essential polite Japanese phrases for work.",
      hi: "काम पर ज़रूरी विनम्र जापानी वाक्य।"
    }
  },
  {
    youtubeId: "6p9Il_j0zjc",
    channel: "JapanesePod101.com",
    lesson: null,
    title: { ja: "ひらがなを1時間で覚える", en: "Learn All Hiragana in 1 Hour", hi: "1 घंटे में सारे हिरागाना" },
    desc: {
      ja: "ひらがなの読み方と書き方をまとめて学べます。",
      en: "How to read and write all hiragana.",
      hi: "सभी हिरागाना पढ़ना और लिखना सीखें।"
    }
  }
];
