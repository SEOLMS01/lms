// 一日一話「にんじゃハヤテ in インド」四コマ漫画データ
// One-a-day 4-panel comic "Ninja Hayate in India" (data only; drawing is in comic-art.js)
//
// 1話 = 1オブジェクト。date（日本時間）になると自動で公開されます。
// 書き方 / format:
//   panels[].bg    : market | chai | street | station | park | home | night | japan | flash | plain
//   panels[].chars : { who: ninja|arjun|priya|uncle|cow, x, s(大きさ), face: "l"|"r", pose, mood, mark }
//       pose: stand wave point namaste bow jump shock hold think throw run cheer
//       mood: normal happy excited surprised angry sad sweat dizzy
//       mark: "!" "?" "!?" "♪" "♥" "…" "💦"
//   panels[].fx    : { t: smoke|speed|sparkle|hearts|steam|shuriken|cup|sign|rickshaw|lines, x, y, front }
//   panels[].sfx   : { text, x, y, size, rot, color }
//   panels[].say   : { to: chars index, x, y, ja, ro, en, hi, shout, think, maxEm }
//       x,y = ふきだしの中心。ja は「\n」で改行できます。
window.COMIC_SERIES = {
  title: { ja: "にんじゃハヤテ in インド", en: "Ninja Hayate in India", hi: "निंजा हयाते भारत में" },
  names: {
    ninja: { ja: "ハヤテ", en: "Hayate", hi: "हयाते" },
    arjun: { ja: "アルジュン", en: "Arjun", hi: "अर्जुन" },
    priya: { ja: "プリヤ", en: "Priya", hi: "प्रिया" },
    uncle: { ja: "おじさん", en: "Uncle", hi: "अंकल" },
    cow: { ja: "モーさん", en: "Mo-san the cow", hi: "मो-सान (गाय)" }
  }
};

window.COMICS = [
  {
    no: 1, date: "2026-12-08",
    title: { ja: "こんにちは と ナマステ", en: "Konnichiwa and Namaste", hi: "कोन्निचिवा और नमस्ते" },
    key: { ja: "こんにちは", ro: "konnichiwa", en: "Hello (daytime greeting)", hi: "नमस्ते (दिन में अभिवादन)" },
    point: {
      ja: "日本では あいさつの とき、かるく おじぎを します。朝は「おはようございます」、夜は「こんばんは」と言います。",
      en: "In Japan, people bow a little when they greet. In the morning say \"Ohayō gozaimasu\", and in the evening \"Konbanwa\".",
      hi: "जापान में अभिवादन करते समय लोग थोड़ा झुकते हैं। सुबह \"ओहायो गोज़ाइमास\" और शाम को \"कोनबानवा\" कहते हैं।"
    },
    words: [
      ["にんじゃ", "ninja", "ninja", "निंजा"],
      ["あいさつ", "aisatsu", "greeting", "अभिवादन"],
      ["うし", "ushi", "cow", "गाय"]
    ],
    panels: [
      {
        bg: "market",
        fx: [{ t: "smoke", x: 85, y: 150, front: true }],
        chars: [{ who: "ninja", x: 85, face: "r", mood: "normal" }, { who: "arjun", x: 225, face: "l", pose: "shock", mood: "surprised", mark: "!" }],
        sfx: [{ text: "ドロン！", x: 80, y: 70, size: 30, rot: -10 }],
        say: [{ to: 1, x: 220, y: 36, ja: "わっ！\nにんじゃ!?", ro: "Wa! Ninja!?", en: "Whoa! A ninja!?", hi: "अरे! निंजा!?", shout: true }]
      },
      {
        bg: "market",
        chars: [{ who: "ninja", x: 95, face: "r", pose: "bow", mood: "happy" }, { who: "arjun", x: 225, face: "l", mood: "surprised", mark: "?" }],
        say: [
          { to: 0, x: 80, y: 34, ja: "こんにちは！", ro: "Konnichiwa!", en: "Hello!", hi: "कोन्निचिवा! (नमस्ते!)" },
          { to: 1, x: 225, y: 50, ja: "コン…ニチ…ハ？", ro: "Kon... nichi... wa?", en: "Kon... nichi... wa?", hi: "कोन... निचि... वा?", think: true }
        ]
      },
      {
        bg: "market",
        chars: [{ who: "ninja", x: 80, face: "r", pose: "namaste", mood: "sweat" }, { who: "arjun", x: 220, face: "l", pose: "namaste", mood: "happy" }],
        say: [
          { to: 1, x: 220, y: 42, ja: "ナマステ！\nインドの\nあいさつだよ。", ro: "Namasute! Indo no aisatsu da yo.", en: "Namaste! That's our greeting in India.", hi: "नमस्ते! यह भारत का अभिवादन है।" },
          { to: 0, x: 70, y: 40, ja: "ナ、ナマステ！", ro: "Na, namasute!", en: "Na... Namaste!", hi: "न... नमस्ते!" }
        ]
      },
      {
        bg: "market",
        fx: [{ t: "sparkle", x: 160, y: 80 }],
        chars: [
          { who: "ninja", x: 40, face: "r", pose: "shock", mood: "surprised", s: 0.85 },
          { who: "cow", x: 110, face: "r", pose: "bow", mood: "happy", s: 0.85 },
          { who: "arjun", x: 260, face: "l", mood: "surprised", s: 0.85, mark: "!" }
        ],
        say: [
          { to: 1, x: 165, y: 30, ja: "モ〜ニチハ！", ro: "Mō-nichiwa!", en: "Moo-nichiwa!", hi: "मू-निचिवा!", shout: true },
          { to: 0, x: 70, y: 70, ja: "うしも あいさつ\nできる！", ro: "Ushi mo aisatsu dekiru!", en: "Even the cow can greet!", hi: "गाय भी अभिवादन कर सकती है!" }
        ]
      }
    ]
  },
  {
    no: 2, date: "2026-12-09",
    title: { ja: "チャイと ありがとう", en: "Chai and Arigatō", hi: "चाय और अरिगातो" },
    key: { ja: "ありがとうございます", ro: "arigatō gozaimasu", en: "Thank you very much (polite)", hi: "बहुत-बहुत धन्यवाद (विनम्र)" },
    point: {
      ja: "友だちには「ありがとう」。お店の人や目上の人には「ありがとうございます」と言うと、ていねいです。",
      en: "Say \"Arigatō\" to friends. To shop staff or older people, \"Arigatō gozaimasu\" is more polite.",
      hi: "दोस्तों से \"अरिगातो\" कहें। दुकानदार या बड़ों से \"अरिगातो गोज़ाइमास\" कहना ज़्यादा विनम्र है।"
    },
    words: [
      ["どうぞ", "dōzo", "here you are / please", "लीजिए"],
      ["あつい", "atsui", "hot", "गरम"],
      ["のむ", "nomu", "to drink", "पीना"]
    ],
    panels: [
      {
        bg: "chai",
        chars: [{ who: "arjun", x: 55, face: "r", mood: "happy" }, { who: "ninja", x: 130, face: "r", mood: "normal" }, { who: "uncle", x: 235, face: "l", pose: "hold", mood: "happy" }],
        say: [{ to: 2, x: 215, y: 92, ja: "チャイ どうぞ！", ro: "Chai, dōzo!", en: "Here's your chai!", hi: "लीजिए, चाय!" }]
      },
      {
        bg: "chai",
        chars: [{ who: "ninja", x: 120, face: "r", pose: "bow", mood: "happy" }, { who: "uncle", x: 235, face: "l", pose: "hold", mood: "surprised", mark: "!" }],
        say: [{ to: 0, x: 90, y: 40, ja: "ありがとう\nございます！", ro: "Arigatō gozaimasu!", en: "Thank you very much!", hi: "बहुत-बहुत धन्यवाद!" }]
      },
      {
        bg: "chai",
        chars: [{ who: "arjun", x: 110, face: "r", pose: "namaste", mood: "excited" }, { who: "uncle", x: 235, face: "l", mood: "happy", mark: "♪" }],
        say: [
          { to: 0, x: 75, y: 40, ja: "ありがとう！", ro: "Arigatō!", en: "Thanks!", hi: "धन्यवाद!" },
          { to: 1, x: 200, y: 92, ja: "おお、日本語！", ro: "Ō, nihongo!", en: "Oh, Japanese!", hi: "अरे वाह, जापानी!" }
        ]
      },
      {
        bg: "flash",
        fx: [{ t: "steam", x: 128, y: 130, front: true }],
        chars: [{ who: "ninja", x: 110, face: "r", pose: "shock", mood: "surprised" }, { who: "arjun", x: 240, face: "l", mood: "sweat", s: 0.9 }],
        sfx: [{ text: "アチッ！", x: 62, y: 128, size: 26, rot: -12 }],
        say: [
          { to: 0, x: 110, y: 30, ja: "あつい！！", ro: "Atsui!!", en: "Hot!!", hi: "गरम!!", shout: true },
          { to: 1, x: 235, y: 52, ja: "ふーふーして\nのんでね。", ro: "Fū-fū shite nonde ne.", en: "Blow on it before you drink.", hi: "फूँक मारकर पीना।" }
        ]
      }
    ]
  },
  {
    no: 3, date: "2026-12-10",
    title: { ja: "えきで すみません", en: "Sumimasen at the station", hi: "स्टेशन पर सुमिमासेन" },
    key: { ja: "すみません", ro: "sumimasen", en: "Excuse me / I'm sorry", hi: "माफ़ कीजिए / सुनिए" },
    point: {
      ja: "「すみません」は べんりな ことば。あやまる とき、人を よぶ とき、とおりたい ときに 使えます。お店で 店員さんを よぶ ときも「すみません！」",
      en: "\"Sumimasen\" is a handy word: to apologize, to call someone, or to get past people. Use it to call staff in a shop too!",
      hi: "\"सुमिमासेन\" बहुत काम का शब्द है: माफ़ी माँगने, किसी को बुलाने या रास्ता माँगने के लिए। दुकान में स्टाफ़ को बुलाने के लिए भी!"
    },
    words: [
      ["でんしゃ", "densha", "train", "ट्रेन"],
      ["えき", "eki", "station", "स्टेशन"],
      ["いたい", "itai", "it hurts / ouch", "दर्द होता है / आह"]
    ],
    panels: [
      {
        bg: "station",
        fx: [{ t: "speed", x: 150, y: 120 }],
        chars: [{ who: "ninja", x: 170, face: "r", pose: "run", mood: "excited" }, { who: "arjun", x: 50, face: "r", pose: "shock", mood: "surprised", s: 0.85 }],
        sfx: [{ text: "ダダダ", x: 245, y: 200, size: 22, rot: -8, color: "#2c3e50" }],
        say: [{ to: 0, x: 200, y: 32, ja: "でんしゃに\nのります！", ro: "Densha ni norimasu!", en: "I'm getting on the train!", hi: "मैं ट्रेन में चढ़ रहा हूँ!" }]
      },
      {
        bg: "station",
        fx: [{ t: "lines" }],
        chars: [{ who: "ninja", x: 95, face: "r", mood: "dizzy" }, { who: "uncle", x: 205, face: "l", mood: "angry" }],
        sfx: [{ text: "ドン！", x: 140, y: 80, size: 32 }],
        say: [{ to: 1, x: 225, y: 35, ja: "いたっ！", ro: "Ita!", en: "Ouch!", hi: "आह!", shout: true }]
      },
      {
        bg: "station",
        chars: [{ who: "ninja", x: 80, face: "r", mood: "sweat" }, { who: "arjun", x: 215, face: "l", pose: "point", mood: "normal" }],
        say: [{ to: 1, x: 175, y: 38, ja: "こういう ときは\n「すみません」だよ！", ro: "Kō iu toki wa \"sumimasen\" da yo!", en: "At times like this, say \"Sumimasen\"!", hi: "ऐसे समय \"सुमिमासेन\" कहते हैं!", maxEm: 10 }]
      },
      {
        bg: "station",
        fx: [{ t: "speed", x: 120, y: 110 }],
        chars: [{ who: "ninja", x: 95, face: "r", pose: "bow", mood: "sweat" }, { who: "uncle", x: 225, face: "l", mood: "sweat" }],
        sfx: [{ text: "ペコペコ", x: 60, y: 120, size: 20, rot: -15, color: "#2c3e50" }],
        say: [
          { to: 0, x: 95, y: 34, ja: "すみません！\nすみません！", ro: "Sumimasen! Sumimasen!", en: "Sorry! Sorry! Sorry!", hi: "माफ़ कीजिए! माफ़ कीजिए!" },
          { to: 1, x: 235, y: 60, ja: "もう いいよ…", ro: "Mō ii yo...", en: "OK, that's enough...", hi: "बस, ठीक है…" }
        ]
      }
    ]
  },
  {
    no: 4, date: "2026-12-11",
    title: { ja: "もういちど おねがいします", en: "One more time, please", hi: "एक बार और, प्लीज़" },
    key: { ja: "もう いちど おねがいします", ro: "mō ichido onegai shimasu", en: "Could you say that once more, please?", hi: "कृपया एक बार फिर से कहिए।" },
    point: {
      ja: "しごとで わからない ときは、だまらないで「もう いちど おねがいします」。「ゆっくり おねがいします」も べんりです。",
      en: "At work, don't stay quiet when you don't understand. Say \"Mō ichido onegai shimasu\". \"Yukkuri onegai shimasu\" (slowly, please) is handy too.",
      hi: "काम पर कुछ समझ न आए तो चुप मत रहिए। \"मो इचिदो ओनेगाई शिमास\" कहिए। \"युक्कुरी ओनेगाई शिमास\" (धीरे बोलिए, प्लीज़) भी बहुत काम आता है।"
    },
    words: [
      ["ゆっくり", "yukkuri", "slowly", "धीरे-धीरे"],
      ["みぎ", "migi", "right", "दाएँ"],
      ["ひだり", "hidari", "left", "बाएँ"]
    ],
    panels: [
      {
        bg: "street",
        fx: [{ t: "speed", x: 90, y: 120 }],
        chars: [{ who: "ninja", x: 80, face: "r", pose: "point", mood: "excited" }, { who: "arjun", x: 230, face: "l", mood: "dizzy", mark: "?" }],
        say: [{ to: 0, x: 95, y: 36, ja: "えきは まっすぐ\nみぎ ひだり みぎ！", ro: "Eki wa massugu, migi hidari migi!", en: "Station? Straight, right, left, right!", hi: "स्टेशन? सीधे, दाएँ, बाएँ, दाएँ!", maxEm: 9 }]
      },
      {
        bg: "street",
        chars: [{ who: "ninja", x: 80, face: "r", mood: "surprised", mark: "!" }, { who: "arjun", x: 220, face: "l", pose: "bow", mood: "sweat" }],
        say: [{ to: 1, x: 200, y: 38, ja: "もう いちど\nおねがいします！", ro: "Mō ichido onegai shimasu!", en: "Once more, please!", hi: "एक बार फिर से, प्लीज़!" }]
      },
      {
        bg: "street",
        fx: [{ t: "sparkle", x: 250, y: 60 }],
        chars: [{ who: "arjun", x: 75, face: "r", mood: "normal" }, { who: "priya", x: 215, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 170, y: 40, ja: "わからない ときの\nまほうの ことばね！", ro: "Wakaranai toki no mahō no kotoba ne!", en: "Magic words for when you don't understand!", hi: "समझ न आए तो यही जादुई शब्द हैं!", maxEm: 10 }]
      },
      {
        bg: "street",
        fx: [{ t: "speed", x: 110, y: 120 }, { t: "smoke", x: 35, y: 170, front: true }],
        chars: [{ who: "ninja", x: 100, face: "r", pose: "run", mood: "excited" }, { who: "arjun", x: 245, face: "l", mood: "dizzy", s: 0.8 }],
        sfx: [{ text: "ビュン！", x: 165, y: 200, size: 24, rot: -10 }],
        say: [
          { to: 0, x: 92, y: 30, ja: "もっと はやく\nいいます！", ro: "Motto hayaku iimasu!", en: "I'll say it even faster!", hi: "मैं और तेज़ बोलूँगा!", maxEm: 8 },
          { to: 1, x: 222, y: 56, ja: "ゆっくり\nおねがい\nします〜！", ro: "Yukkuri onegai shimasu~!", en: "Slowly, please~!", hi: "धीरे-धीरे, प्लीज़~!", shout: true, maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 5, date: "2026-12-12",
    title: { ja: "いくらですか？", en: "How much is it?", hi: "कितने का है?" },
    key: { ja: "いくらですか", ro: "ikura desu ka", en: "How much is it?", hi: "यह कितने का है?" },
    point: {
      ja: "ねだんを きく ときは「いくらですか？」。かう ときは「これ ください」。にほんの おみせでは ふつう ねびきは しません。",
      en: "To ask the price, say \"Ikura desu ka?\". To buy, say \"Kore kudasai\" (This one, please). In Japanese shops, people usually don't bargain.",
      hi: "दाम पूछने के लिए \"इकुरा देस का?\" कहिए। कुछ खरीदना हो तो \"कोरे कुदासाई\" (यह दीजिए)। जापान की दुकानों में आमतौर पर मोल-भाव नहीं होता।"
    },
    words: [
      ["いくら", "ikura", "how much", "कितना / कितने का"],
      ["ください", "kudasai", "please give me", "दीजिए"],
      ["やすい", "yasui", "cheap", "सस्ता"]
    ],
    panels: [
      {
        bg: "market",
        chars: [{ who: "arjun", x: 85, face: "r", pose: "point", mood: "excited", mark: "♥" }, { who: "ninja", x: 225, face: "l", mood: "normal" }],
        say: [{ to: 0, x: 95, y: 34, ja: "この マンゴー\nかいたい！", ro: "Kono mangō kaitai!", en: "I want to buy this mango!", hi: "मुझे यह आम खरीदना है!", maxEm: 8 }]
      },
      {
        bg: "market",
        fx: [{ t: "sparkle", x: 260, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "think", mood: "normal", mark: "?" }, { who: "ninja", x: 220, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 185, y: 38, ja: "「いくらですか？」\nって きくんだ！", ro: "\"Ikura desu ka?\" tte kikunda!", en: "Ask: \"Ikura desu ka?\"", hi: "पूछो: \"इकुरा देस का?\"", maxEm: 10 }]
      },
      {
        bg: "market",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "bow", mood: "sweat" }, { who: "uncle", x: 220, face: "l", mood: "happy" }],
        say: [
          { to: 0, x: 85, y: 34, ja: "いくらですか？", ro: "Ikura desu ka?", en: "How much is it?", hi: "यह कितने का है?", maxEm: 7 },
          { to: 1, x: 225, y: 62, ja: "ひゃく ルピー\nです。", ro: "Hyaku rupī desu.", en: "100 rupees.", hi: "सौ रुपये।", maxEm: 7 }
        ]
      },
      {
        bg: "market",
        fx: [{ t: "sparkle", x: 150, y: 70 }],
        chars: [{ who: "arjun", x: 85, face: "r", pose: "cheer", mood: "excited" }, { who: "uncle", x: 225, face: "l", pose: "wave", mood: "excited", mark: "♪" }],
        sfx: [{ text: "ドーン！", x: 150, y: 190, size: 24, rot: -8 }],
        say: [
          { to: 0, x: 82, y: 40, ja: "やすい！\nぜんぶ\nください！", ro: "Yasui! Zenbu kudasai!", en: "So cheap! I'll take them all!", hi: "कितना सस्ता! सब दे दीजिए!", shout: true, maxEm: 6 },
          { to: 1, x: 232, y: 34, ja: "まいど\nあり〜！", ro: "Maido ari~!", en: "Thank you very much~!", hi: "बहुत-बहुत शुक्रिया~!", maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 6, date: "2026-12-13",
    title: { ja: "おさきに しつれいします", en: "Leaving work first", hi: "काम से पहले निकलना" },
    key: { ja: "おさきに しつれいします", ro: "osaki ni shitsurei shimasu", en: "Excuse me for leaving before you", hi: "माफ़ कीजिए, मैं आपसे पहले जा रहा हूँ" },
    point: {
      ja: "しごとで みんなより さきに かえる ときの あいさつです。のこる ひとは「おつかれさまでした」と こたえます。だまって かえらないように しましょう。",
      en: "Say this when you leave work before others. People who stay reply \"Otsukaresama deshita\" (thanks for your hard work). Don't leave without saying anything.",
      hi: "जब आप काम से दूसरों से पहले घर जाएँ, तब यह कहिए। जो लोग रुकते हैं, वे जवाब देते हैं \"ओत्सुकारेसामा देशिता\" (आज की मेहनत के लिए धन्यवाद)। बिना कुछ कहे मत निकलिए।"
    },
    words: [
      ["さき", "saki", "before / ahead", "पहले"],
      ["かえる", "kaeru", "to go home", "घर जाना"],
      ["しごと", "shigoto", "work", "काम"]
    ],
    panels: [
      {
        bg: "night",
        chars: [{ who: "arjun", x: 85, face: "r", pose: "cheer", mood: "happy", mark: "♪" }, { who: "ninja", x: 225, face: "l", pose: "shock", mood: "surprised", mark: "!" }],
        say: [
          { to: 0, x: 92, y: 42, ja: "しごと\nおわった！\nかえろう♪", ro: "Shigoto owatta! Kaerō♪", en: "Work's done! Home time♪", hi: "काम ख़त्म! चलो घर चलें♪", maxEm: 6 },
          { to: 1, x: 235, y: 56, ja: "まって！", ro: "Matte!", en: "Wait!", hi: "रुको!", shout: true, maxEm: 5 }
        ]
      },
      {
        bg: "night",
        fx: [{ t: "sparkle", x: 260, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", mood: "surprised", mark: "?" }, { who: "ninja", x: 220, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 175, y: 40, ja: "かえる ときは\n「おさきに\nしつれいします」！", ro: "Kaeru toki wa \"Osaki ni shitsurei shimasu\"!", en: "When you leave, say \"Osaki ni shitsurei shimasu\"!", hi: "जाते समय कहो: \"ओसाकी नि शित्सुरेई शिमास\"!", maxEm: 10 }]
      },
      {
        bg: "night",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "bow", mood: "happy" }, { who: "priya", x: 220, face: "l", pose: "point", mood: "happy" }],
        say: [
          { to: 1, x: 205, y: 40, ja: "のこる ひとは\n「おつかれさま\nでした」って\nこたえるのよ。", ro: "Nokoru hito wa \"Otsukaresama deshita\" tte kotaeru no yo.", en: "People who stay answer \"Otsukaresama deshita\".", hi: "जो रुकते हैं, वे कहते हैं: \"ओत्सुकारेसामा देशिता\"।", maxEm: 8 },
          { to: 0, x: 62, y: 46, ja: "なるほど！", ro: "Naruhodo!", en: "I see!", hi: "अच्छा, समझ गया!", maxEm: 5 }
        ]
      },
      {
        bg: "night",
        fx: [{ t: "smoke", x: 230, y: 160, front: true }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "shock", mood: "surprised", mark: "!?" }, { who: "ninja", x: 230, face: "l", pose: "run", mood: "excited", s: 0.85 }],
        sfx: [{ text: "ドロン！", x: 235, y: 205, size: 24, rot: -8 }],
        say: [
          { to: 1, x: 222, y: 34, ja: "おさきに\nしつれい\nします〜！", ro: "Osaki ni shitsurei shimasu~!", en: "Excuse me for leaving first~!", hi: "मैं पहले चला~!", shout: true, maxEm: 6 },
          { to: 0, x: 80, y: 40, ja: "ハヤテが\nいちばんに\nかえった！", ro: "Hayate ga ichiban ni kaetta!", en: "Hayate left first of all!", hi: "हयाते तो सबसे पहले भाग गया!", maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 7, date: "2026-12-14",
    title: { ja: "いただきます！", en: "Itadakimasu!", hi: "इतादाकिमास!" },
    key: { ja: "いただきます", ro: "itadakimasu", en: "Let's eat (said before a meal)", hi: "खाने से पहले कहा जाने वाला शब्द" },
    point: {
      ja: "たべる まえに「いただきます」、たべた あとに「ごちそうさまでした」と 言います。しょくどうや おべんとうの ときも 言えます。つくった 人への ありがとうの きもちです。",
      en: "Say \"Itadakimasu\" before eating and \"Gochisōsama deshita\" after. You can say them at the canteen or with your lunch box too. They show thanks to the people who made the food.",
      hi: "खाने से पहले \"इतादाकिमास\" और खाने के बाद \"गोचिसोसामा देशिता\" कहते हैं। कैंटीन में या टिफ़िन खाते समय भी कह सकते हैं। इससे खाना बनाने वालों का शुक्रिया अदा होता है।"
    },
    words: [
      ["たべる", "taberu", "to eat", "खाना"],
      ["まえ", "mae", "before", "पहले"],
      ["あと", "ato", "after", "बाद में"]
    ],
    panels: [
      {
        bg: "home",
        fx: [{ t: "steam", x: 150, y: 150 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "cheer", mood: "excited", mark: "♥" }, { who: "ninja", x: 225, face: "l", pose: "shock", mood: "surprised", mark: "!" }],
        say: [{ to: 0, x: 92, y: 38, ja: "カレーだ！\nすぐ たべよう！", ro: "Karē da! Sugu tabeyō!", en: "Curry! Let's eat right now!", hi: "करी! चलो अभी खाते हैं!", maxEm: 8 }]
      },
      {
        bg: "home",
        fx: [{ t: "sparkle", x: 260, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", mood: "surprised", mark: "?" }, { who: "ninja", x: 220, face: "l", pose: "namaste", mood: "happy" }],
        say: [{ to: 1, x: 180, y: 40, ja: "たべる まえは\n「いただきます」！", ro: "Taberu mae wa \"itadakimasu\"!", en: "Before eating, say \"Itadakimasu\"!", hi: "खाने से पहले \"इतादाकिमास\" कहो!", maxEm: 10 }]
      },
      {
        bg: "home",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "namaste", mood: "happy" }, { who: "priya", x: 220, face: "l", pose: "point", mood: "happy" }],
        say: [
          { to: 1, x: 205, y: 40, ja: "たべた あとは\n「ごちそうさま\nでした」よ。", ro: "Tabeta ato wa \"gochisōsama deshita\" yo.", en: "After eating, say \"Gochisōsama deshita\".", hi: "खाने के बाद \"गोचिसोसामा देशिता\" कहते हैं।", maxEm: 8 },
          { to: 0, x: 62, y: 46, ja: "はーい！", ro: "Hāi!", en: "Got it!", hi: "ठीक है!", maxEm: 5 }
        ]
      },
      {
        bg: "home",
        fx: [{ t: "smoke", x: 230, y: 160, front: true }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "shock", mood: "surprised", mark: "!?" }, { who: "ninja", x: 230, face: "l", pose: "bow", mood: "happy", s: 0.85 }],
        sfx: [{ text: "ペロリ", x: 235, y: 205, size: 22, rot: -8 }],
        say: [
          { to: 1, x: 208, y: 40, ja: "ごちそうさま\nでした〜！", ro: "Gochisōsama deshita~!", en: "Thanks for the meal~!", hi: "खाना बहुत अच्छा था~!", shout: true, maxEm: 6 },
          { to: 0, x: 80, y: 40, ja: "ぼくの\nカレーが\nない！", ro: "Boku no karē ga nai!", en: "My curry is gone!", hi: "मेरी करी कहाँ गई?!", maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 8, date: "2026-12-15",
    title: { ja: "よろしく おねがいします", en: "Nice to meet you!", hi: "योरोशिकु ओनेगाई शिमास" },
    key: { ja: "よろしく おねがいします", ro: "yoroshiku onegai shimasu", en: "Nice to meet you / I look forward to working with you", hi: "आपसे मिलकर खुशी हुई / साथ काम करने के लिए उत्सुक हूँ" },
    point: {
      ja: "はじめての しごとの ひや、じこしょうかいの さいごに 言います。「〇〇です。よろしく おねがいします」と 言って、かるく おじぎを します。メールの さいごにも つかいます。",
      en: "Say it at the end of a self-introduction, for example on your first day at work: \"I'm ___. Yoroshiku onegai shimasu.\" Bow lightly as you say it. It's also used at the end of emails.",
      hi: "काम के पहले दिन या अपना परिचय देते समय अंत में यह कहते हैं: \"मैं ___ हूँ। योरोशिकु ओनेगाई शिमास।\" कहते समय हल्का-सा झुकें। ईमेल के अंत में भी इसका इस्तेमाल होता है।"
    },
    words: [
      ["しごと", "shigoto", "work / job", "काम"],
      ["じこしょうかい", "jikoshōkai", "self-introduction", "अपना परिचय"],
      ["おじぎ", "ojigi", "bow", "झुककर अभिवादन"]
    ],
    panels: [
      {
        bg: "street",
        chars: [{ who: "arjun", x: 90, face: "r", pose: "think", mood: "sweat", mark: "💦" }, { who: "ninja", x: 230, face: "l", pose: "stand", mood: "normal" }],
        fx: [{ t: "smoke", x: 262, y: 200 }],
        say: [{ to: 0, x: 95, y: 46, ja: "あしたから\nしごと！\nドキドキ…", ro: "Ashita kara shigoto! Dokidoki...", en: "Work starts tomorrow! So nervous...", hi: "कल से काम शुरू! बहुत घबराहट हो रही है…", maxEm: 6 }]
      },
      {
        bg: "street",
        fx: [{ t: "sparkle", x: 265, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", mood: "surprised", mark: "?" }, { who: "ninja", x: 220, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 170, y: 36, ja: "さいごに\n「よろしく\nおねがいします」！", ro: "Saigo ni \"yoroshiku onegai shimasu\"!", en: "End your self-intro with \"Yoroshiku onegai shimasu\"!", hi: "अपने परिचय के अंत में \"योरोशिकु ओनेगाई शिमास\" कहो!", maxEm: 10 }]
      },
      {
        bg: "japan",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "bow", mood: "happy" }, { who: "priya", x: 240, face: "l", pose: "point", mood: "happy" }],
        say: [
          { to: 1, x: 250, y: 40, ja: "おじぎ\nしてね。", ro: "Ojigi shite ne.", en: "Bow as you say it.", hi: "झुककर कहना।", maxEm: 5 },
          { to: 0, x: 105, y: 44, ja: "アルジュンです。\nよろしく\nおねがいします！", ro: "Arujun desu. Yoroshiku onegai shimasu!", en: "I'm Arjun. Nice to meet you!", hi: "मैं अर्जुन हूँ। आपसे मिलकर खुशी हुई!", maxEm: 8 }
        ]
      },
      {
        bg: "japan",
        chars: [{ who: "arjun", x: 92, face: "r", pose: "bow", mood: "dizzy" }, { who: "ninja", x: 212, face: "l", pose: "bow", mood: "dizzy" }],
        sfx: [{ text: "ゴツン！", x: 165, y: 98, size: 24, rot: -8 }],
        say: [
          { to: 0, x: 78, y: 48, ja: "よろしく\nおねがい\nします！", ro: "Yoroshiku onegai shimasu!", en: "Nice to meet you!", hi: "आपसे मिलकर खुशी हुई!", shout: true, maxEm: 6 },
          { to: 1, x: 228, y: 44, ja: "おじぎ\nふかすぎ…", ro: "Ojigi fukasugi...", en: "Your bow is too deep...", hi: "इतना ज़्यादा मत झुको…", maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 9, date: "2026-12-16",
    title: { ja: "コンビニで だいじょうぶです", en: "Daijōbu desu at the konbini", hi: "कोनबिनी में दाइजोबु देस" },
    key: { ja: "だいじょうぶです", ro: "daijōbu desu", en: "I'm fine / No, thank you (I don't need it)", hi: "मैं ठीक हूँ / नहीं, धन्यवाद (ज़रूरत नहीं)" },
    point: {
      ja: "「だいじょうぶです」は「いりません」を ていねいに いう ことばです。コンビニで「ふくろ いりますか？」と きかれたら、いらない ときは「だいじょうぶです」。「だいじょうぶ？」は「げんき？ けがは ない？」と いう いみにも なります。",
      en: "\"Daijōbu desu\" is a polite way to say \"I don't need it.\" When a convenience-store clerk asks \"Fukuro irimasu ka?\" (Do you need a bag?), answer \"Daijōbu desu\" if you don't. \"Daijōbu?\" also means \"Are you OK?\"",
      hi: "\"दाइजोबु देस\" का मतलब है विनम्रता से \"मुझे ज़रूरत नहीं\" कहना। कोनबिनी (सुविधा स्टोर) में जब पूछा जाए \"फ़ुकुरो इरिमास का?\" (थैली चाहिए?), और ज़रूरत न हो, तो \"दाइजोबु देस\" कहिए। \"दाइजोबु?\" का मतलब \"तुम ठीक हो?\" भी होता है।"
    },
    words: [
      ["ふくろ", "fukuro", "bag", "थैली"],
      ["いります", "irimasu", "need", "चाहिए"],
      ["いりません", "irimasen", "don't need", "नहीं चाहिए"]
    ],
    panels: [
      {
        bg: "japan",
        fx: [{ t: "sign", x: 150, y: 28, text: "コンビニ", w: 96 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "hold", mood: "surprised" }, { who: "priya", x: 232, face: "l", pose: "point", mood: "happy" }],
        say: [
          { to: 1, x: 236, y: 72, ja: "ふくろ\nいりますか？", ro: "Fukuro irimasu ka?", en: "Do you need a bag?", hi: "थैली चाहिए?", maxEm: 6 },
          { to: 0, x: 66, y: 72, ja: "ふくろ…？", ro: "Fukuro...?", en: "Fuku... ro?", hi: "फ़ुकुरो…?", think: true, maxEm: 5 }
        ]
      },
      {
        bg: "japan",
        fx: [{ t: "smoke", x: 228, y: 200 }, { t: "sparkle", x: 268, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "hold", mood: "surprised" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 175, y: 40, ja: "いらない ときは\n「だいじょうぶです」！", ro: "Iranai toki wa \"daijōbu desu\"!", en: "If you don't need one, say \"Daijōbu desu\"!", hi: "ज़रूरत न हो तो \"दाइजोबु देस\" कहो!", maxEm: 10 }]
      },
      {
        bg: "japan",
        fx: [{ t: "cup", x: 120, y: 120 }, { t: "cup", x: 132, y: 104 }, { t: "cup", x: 112, y: 96 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "cheer", mood: "excited", mark: "♪" }, { who: "priya", x: 236, face: "l", pose: "bow", mood: "happy" }],
        say: [
          { to: 0, x: 82, y: 40, ja: "だいじょうぶ\nです！", ro: "Daijōbu desu!", en: "No thanks, I'm fine!", hi: "नहीं, धन्यवाद, ठीक है!", maxEm: 6 },
          { to: 1, x: 238, y: 46, ja: "はーい、\nどうぞ。", ro: "Hāi, dōzo.", en: "Okay, here you go.", hi: "ठीक है, लीजिए।", maxEm: 5 }
        ]
      },
      {
        bg: "street",
        fx: [{ t: "cup", x: 40, y: 192 }, { t: "cup", x: 130, y: 196 }, { t: "cup", x: 150, y: 176 }, { t: "lines" }],
        chars: [{ who: "arjun", x: 88, face: "r", pose: "shock", mood: "dizzy", mark: "💦" }, { who: "ninja", x: 248, face: "l", pose: "stand", mood: "surprised", s: 0.85 }],
        sfx: [{ text: "ドサドサッ", x: 100, y: 205, size: 20, rot: -6 }],
        say: [
          { to: 1, x: 246, y: 74, ja: "え！\nだいじょうぶ？", ro: "E! Daijōbu?", en: "Whoa! Are you OK?", hi: "अरे! तुम ठीक हो?", maxEm: 7 },
          { to: 0, x: 84, y: 42, ja: "だいじょうぶ\nじゃない〜！", ro: "Daijōbu ja nai~!", en: "I'm NOT okay~!", hi: "बिल्कुल ठीक नहीं~!", shout: true, maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 10, date: "2026-12-17",
    title: { ja: "トイレは どこですか？", en: "Where is the toilet?", hi: "टॉयलेट कहाँ है?" },
    key: { ja: "〜は どこですか", ro: "~ wa doko desu ka", en: "Where is ~?", hi: "~ कहाँ है?" },
    point: {
      ja: "さがしている ものの あとに「は どこですか」を つけます。「トイレは どこですか」「えきは どこですか」。さいしょに「すみません」と 言うと もっと ていねいです。こたえの「あそこ」「こちら」も おぼえましょう。",
      en: "Put the place you are looking for before \"wa doko desu ka\": \"Toire wa doko desu ka?\" (Where is the toilet?), \"Eki wa doko desu ka?\" (Where is the station?). Start with \"Sumimasen\" to be more polite. Also learn the answers \"asoko\" (over there) and \"kochira\" (this way).",
      hi: "जो जगह ढूँढ रहे हैं, उसके बाद \"वा दोको देस का\" लगाइए: \"तोइरे वा दोको देस का?\" (टॉयलेट कहाँ है?), \"एकी वा दोको देस का?\" (स्टेशन कहाँ है?)। पहले \"सुमिमासेन\" कहें तो और विनम्र लगता है। जवाब में आने वाले शब्द \"असोको\" (वहाँ) और \"कोचिरा\" (इस तरफ़) भी याद कर लीजिए।"
    },
    words: [
      ["どこ", "doko", "where", "कहाँ"],
      ["あそこ", "asoko", "over there", "वहाँ"],
      ["そうじちゅう", "sōji-chū", "being cleaned", "सफ़ाई चल रही है"]
    ],
    panels: [
      {
        bg: "station",
        chars: [{ who: "arjun", x: 85, face: "r", pose: "shock", mood: "sweat", mark: "💦" }, { who: "ninja", x: 230, face: "l", pose: "stand", mood: "surprised" }],
        sfx: [{ text: "モジモジ", x: 70, y: 205, size: 18, rot: -6 }],
        say: [{ to: 0, x: 92, y: 40, ja: "トイレに\nいきたい！\nでも どこ…？", ro: "Toire ni ikitai! Demo doko...?", en: "I need the toilet! But where...?", hi: "मुझे टॉयलेट जाना है! पर कहाँ…?", maxEm: 7 }]
      },
      {
        bg: "station",
        fx: [{ t: "sparkle", x: 268, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "sweat", mark: "?" }, { who: "ninja", x: 222, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 188, y: 38, ja: "「トイレは\nどこですか？」\nって きこう！", ro: "\"Toire wa doko desu ka?\" tte kikō!", en: "Ask \"Toire wa doko desu ka?\"!", hi: "पूछो: \"तोइरे वा दोको देस का?\"", maxEm: 9 }]
      },
      {
        bg: "station",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "bow", mood: "sweat" }, { who: "uncle", x: 225, face: "l", pose: "point", mood: "happy" }],
        say: [
          { to: 0, x: 88, y: 38, ja: "すみません、\nトイレは\nどこですか？", ro: "Sumimasen, toire wa doko desu ka?", en: "Excuse me, where is the toilet?", hi: "माफ़ कीजिए, टॉयलेट कहाँ है?", maxEm: 7 },
          { to: 1, x: 240, y: 44, ja: "あそこ\nですよ。", ro: "Asoko desu yo.", en: "It's over there.", hi: "वहाँ है।", maxEm: 5 }
        ]
      },
      {
        bg: "japan",
        fx: [{ t: "sign", x: 226, y: 28, text: "そうじちゅう", w: 110 }, { t: "lines" }],
        chars: [{ who: "arjun", x: 82, face: "r", pose: "shock", mood: "dizzy", mark: "💦" }, { who: "uncle", x: 232, face: "l", pose: "bow", mood: "sweat", s: 0.9 }],
        sfx: [{ text: "ガーン！", x: 150, y: 205, size: 22, rot: -8 }],
        say: [
          { to: 1, x: 240, y: 92, ja: "いま\nそうじ\nちゅう…", ro: "Ima sōji-chū...", en: "We're cleaning it now...", hi: "अभी सफ़ाई चल रही है…", maxEm: 6 },
          { to: 0, x: 82, y: 50, ja: "つぎの\nトイレは\nどこ〜！？", ro: "Tsugi no toire wa doko~!?", en: "Where's the NEXT toilet~!?", hi: "अगला टॉयलेट कहाँ है~!?", shout: true, maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 11, date: "2026-12-18",
    title: { ja: "おつかれさまです", en: "Otsukaresama desu", hi: "ओत्सुकारेसामा देस" },
    key: { ja: "おつかれさまです", ro: "otsukaresama desu", en: "Thanks for your hard work (greeting at work)", hi: "आपकी मेहनत के लिए शुक्रिया (काम पर अभिवादन)" },
    point: {
      ja: "「おつかれさまです」は しごとの あいさつです。「つかれましたか？」と きいて いるのでは ありません。しごとの あと、ろうかで あった とき、メールの さいしょにも つかいます。うえの ひとにも つかえます。",
      en: "\"Otsukaresama desu\" is a greeting at work. It does not ask \"Are you tired?\" Use it after work, when you pass a coworker in the hallway, and even at the start of an email. It is fine to say it to your boss too.",
      hi: "\"ओत्सुकारेसामा देस\" काम की जगह का अभिवादन है। इसका मतलब \"क्या तुम थक गए?\" पूछना नहीं है। काम के बाद, गलियारे में किसी सहकर्मी से मिलने पर, और ईमेल की शुरुआत में भी इसे बोलते हैं। अपने बॉस से भी कह सकते हैं।"
    },
    words: [
      ["しごと", "shigoto", "work / job", "काम"],
      ["つかれた", "tsukareta", "tired", "थक गया"],
      ["ねる", "neru", "to sleep", "सोना"]
    ],
    panels: [
      {
        bg: "street",
        chars: [{ who: "uncle", x: 225, face: "l", pose: "bow", mood: "happy" }, { who: "arjun", x: 80, face: "r", pose: "stand", mood: "surprised", mark: "?" }],
        say: [
          { to: 0, x: 232, y: 44, ja: "おつかれさま\nです！", ro: "Otsukaresama desu!", en: "Otsukaresama desu!", hi: "ओत्सुकारेसामा देस!", maxEm: 6 },
          { to: 1, x: 76, y: 44, ja: "つかれて\nないよ…？", ro: "Tsukarete nai yo...?", en: "But I'm not tired...?", hi: "पर मैं थका नहीं हूँ…?", think: true, maxEm: 5 }
        ]
      },
      {
        bg: "street",
        fx: [{ t: "smoke", x: 228, y: 200 }, { t: "sparkle", x: 268, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "surprised" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 178, y: 40, ja: "それは しごとの\nあいさつ だよ！", ro: "Sore wa shigoto no aisatsu da yo!", en: "That's a greeting at work!", hi: "यह काम का अभिवादन है!", maxEm: 9 }]
      },
      {
        bg: "street",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "bow", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "bow", mood: "happy" }],
        say: [
          { to: 0, x: 84, y: 40, ja: "おつかれさま\nでした！", ro: "Otsukaresama deshita!", en: "Thanks for today's work!", hi: "आज की मेहनत के लिए शुक्रिया!", maxEm: 6 },
          { to: 1, x: 236, y: 46, ja: "おつかれ\nさま！", ro: "Otsukaresama!", en: "Good work!", hi: "शाबाश!", maxEm: 5 }
        ]
      },
      {
        bg: "park",
        fx: [{ t: "lines" }],
        chars: [{ who: "arjun", x: 70, face: "r", pose: "bow", mood: "excited", mark: "♪" }, { who: "cow", x: 200, face: "l", pose: "stand", mood: "happy", s: 0.85 }, { who: "ninja", x: 272, face: "l", pose: "stand", mood: "sweat", s: 0.75 }],
        sfx: [{ text: "Zzz", x: 196, y: 98, size: 18, rot: -8, color: "#2e86c1" }],
        say: [
          { to: 0, x: 84, y: 38, ja: "モーさんも\nおつかれさま\nです！", ro: "Mō-san mo otsukaresama desu!", en: "Good work today, Mo-san!", hi: "मो-सान, आपकी मेहनत के लिए शुक्रिया!", maxEm: 6 },
          { to: 2, x: 234, y: 40, ja: "きょうは\nずっと\nねてた だけ…", ro: "Kyō wa zutto neteta dake...", en: "Mo-san just slept all day...", hi: "मो-सान तो आज बस सोती रही…", maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 12, date: "2026-12-19",
    title: { ja: "ちょっと まって ください", en: "Wait a moment, please!", hi: "चोत्तो मात्ते कुदासाई" },
    key: { ja: "ちょっと まって ください", ro: "chotto matte kudasai", en: "Please wait a moment", hi: "कृपया एक मिनट रुकिए" },
    point: {
      ja: "「ちょっと まって ください」は ていねいな 言い方です。友だちには「ちょっと まって！」で OK。おみせや しごとでは「しょうしょう おまち ください」という もっと ていねいな 言い方も よく 聞きます。",
      en: "\"Chotto matte kudasai\" is the polite way to ask someone to wait. With friends, \"Chotto matte!\" is fine. In shops and at work you will also often hear the very polite \"Shōshō omachi kudasai\".",
      hi: "\"चोत्तो मात्ते कुदासाई\" किसी से रुकने को कहने का विनम्र तरीका है। दोस्तों से सिर्फ़ \"चोत्तो मात्ते!\" कहना ठीक है। दुकानों और काम पर आप और भी विनम्र \"शोशो ओमाचि कुदासाई\" भी अक्सर सुनेंगे।"
    },
    words: [
      ["まつ", "matsu", "to wait", "इंतज़ार करना"],
      ["はやい", "hayai", "fast", "तेज़"],
      ["おかね", "okane", "money", "पैसे"]
    ],
    panels: [
      {
        bg: "street",
        fx: [{ t: "speed" }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "run", mood: "sweat" }, { who: "ninja", x: 250, face: "r", pose: "run", mood: "happy", s: 0.8 }],
        say: [{ to: 0, x: 100, y: 46, ja: "ハヤテ、\nはやすぎ〜！", ro: "Hayate, hayasugi~!", en: "Hayate, you're too fast!", hi: "हयाते, तुम बहुत तेज़ हो!", shout: true, maxEm: 6 }]
      },
      {
        bg: "street",
        fx: [{ t: "smoke", x: 226, y: 200 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "sweat", mark: "💦" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [
          { to: 1, x: 200, y: 42, ja: "そんな ときは\n「ちょっと まって\nください」！", ro: "Sonna toki wa \"chotto matte kudasai\"!", en: "Then say \"Chotto matte kudasai!\"", hi: "ऐसे में कहो \"चोत्तो मात्ते कुदासाई!\"", maxEm: 9 }
        ]
      },
      {
        bg: "chai",
        chars: [{ who: "arjun", x: 74, face: "r", pose: "think", mood: "sweat" }, { who: "uncle", x: 232, face: "l", pose: "hold", mood: "happy" }],
        say: [
          { to: 1, x: 232, y: 40, ja: "チャイ\nどうぞ！", ro: "Chai, dōzo!", en: "Here's your chai!", hi: "लीजिए, चाय!", maxEm: 5 },
          { to: 0, x: 98, y: 36, ja: "ちょっと まって\nください！\nおかねが…", ro: "Chotto matte kudasai! Okane ga...", en: "One moment, please! My money...", hi: "एक मिनट रुकिए! मेरे पैसे…", maxEm: 8 }
        ]
      },
      {
        bg: "chai",
        fx: [{ t: "cup", x: 150, y: 176, front: true }],
        chars: [{ who: "arjun", x: 66, face: "r", pose: "shock", mood: "surprised", mark: "!" }, { who: "cow", x: 196, face: "l", pose: "stand", mood: "happy", s: 0.85 }, { who: "ninja", x: 276, face: "l", pose: "stand", mood: "sweat", s: 0.75 }],
        sfx: [{ text: "ゴクゴク", x: 200, y: 104, size: 18, rot: -8, color: "#c0392b" }],
        say: [
          { to: 0, x: 82, y: 40, ja: "モーさん！\nまって〜！", ro: "Mō-san! Matte~!", en: "Mo-san! Wait!", hi: "मो-सान! रुको!", shout: true, maxEm: 6 },
          { to: 2, x: 242, y: 40, ja: "もう\nのんじゃった…", ro: "Mō nonjatta...", en: "She already drank it...", hi: "वो तो पी भी चुकी…", maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 13, date: "2026-12-20",
    title: { ja: "わかりました！", en: "Wakarimashita! (Got it!)", hi: "वाकारिमाशिता!" },
    key: { ja: "わかりました", ro: "wakarimashita", en: "I understand / Got it (polite)", hi: "मैं समझ गया / जी, ठीक है (विनम्र)" },
    point: {
      ja: "「わかりました」は「りかい しました」の いみです。しごとで なにか たのまれたら、こう こたえます。わからない ときは「わかりません。もう いちど おねがいします」と いいましょう。わからないのに「わかりました」と いうのは きけん！ おきゃくさんや うえの ひとには「かしこまりました」も つかいます。",
      en: "\"Wakarimashita\" means \"I understand / Got it.\" Use it to answer when someone asks you to do something at work. If you don't understand, say \"Wakarimasen. Mō ichido onegai shimasu\" (I don't understand. Once more, please). Saying \"wakarimashita\" when you didn't understand is dangerous! With customers and bosses you will also hear the very polite \"Kashikomarimashita\".",
      hi: "\"वाकारिमाशिता\" का मतलब है \"मैं समझ गया\"। काम पर कोई आपसे कुछ करने को कहे तो ऐसे जवाब दें। अगर समझ न आए तो कहें \"वाकारिमासेन। मो इचिदो ओनेगाई शिमास\" (समझ नहीं आया, कृपया एक बार फिर कहिए)। बिना समझे \"वाकारिमाशिता\" कहना ख़तरनाक है! ग्राहकों और बॉस से और भी विनम्र \"काशिकोमारिमाशिता\" भी बोला जाता है।"
    },
    words: [
      ["わかる", "wakaru", "to understand", "समझना"],
      ["あした", "ashita", "tomorrow", "कल (आने वाला)"],
      ["〜じ", "~ji", "~ o'clock", "~ बजे"]
    ],
    panels: [
      {
        bg: "market",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "think", mood: "sweat", mark: "?" }, { who: "uncle", x: 228, face: "l", pose: "point", mood: "happy" }],
        say: [
          { to: 1, x: 232, y: 42, ja: "あした 8じに\nきてね！", ro: "Ashita hachi-ji ni kite ne!", en: "Come at 8 tomorrow!", hi: "कल 8 बजे आना!", maxEm: 7 },
          { to: 0, x: 78, y: 46, ja: "8じ…？\nなんて\nいえば…", ro: "Hachi-ji...? Nante ieba...", en: "8...? What do I say...?", hi: "8 बजे…? अब क्या बोलूँ…?", think: true, maxEm: 6 }
        ]
      },
      {
        bg: "market",
        fx: [{ t: "smoke", x: 226, y: 200 }, { t: "sparkle", x: 268, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "surprised" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 190, y: 42, ja: "わかったら\n「わかりました」\nだよ！", ro: "Wakattara \"wakarimashita\" da yo!", en: "Got it? Then say \"Wakarimashita!\"", hi: "समझ गए? तो कहो \"वाकारिमाशिता!\"", maxEm: 8 }]
      },
      {
        bg: "market",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "bow", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "happy" }],
        say: [
          { to: 0, x: 88, y: 40, ja: "わかりました！\n8じ ですね！", ro: "Wakarimashita! Hachi-ji desu ne!", en: "Got it! 8 o'clock, right?", hi: "जी, समझ गया! 8 बजे, ठीक है?", maxEm: 7 },
          { to: 1, x: 240, y: 46, ja: "そう！\nたのむよ！", ro: "Sō! Tanomu yo!", en: "Yes! Count on you!", hi: "हाँ! तुम पर भरोसा है!", maxEm: 5 }
        ]
      },
      {
        bg: "park",
        fx: [{ t: "lines" }],
        chars: [{ who: "arjun", x: 70, face: "r", pose: "cheer", mood: "excited" }, { who: "cow", x: 200, face: "l", pose: "stand", mood: "happy", s: 0.85 }, { who: "ninja", x: 272, face: "l", pose: "stand", mood: "sweat", s: 0.75 }],
        sfx: [{ text: "モ〜", x: 196, y: 100, size: 20, rot: -8, color: "#8e44ad" }],
        say: [
          { to: 0, x: 74, y: 40, ja: "はい！\nわかり\nました！", ro: "Hai! Wakarimashita!", en: "Yes! Got it!", hi: "जी! समझ गया!", maxEm: 7 },
          { to: 2, x: 240, y: 40, ja: "なにが\nわかった\nの…？", ro: "Nani ga wakatta no...?", en: "Got WHAT, exactly...?", hi: "आख़िर समझा क्या…?", maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 14, date: "2026-12-21",
    title: { ja: "これは からいですか？", en: "Is this spicy?", hi: "क्या यह तीखा है?" },
    key: { ja: "これは からいですか", ro: "kore wa karai desu ka", en: "Is this spicy?", hi: "क्या यह तीखा है?" },
    point: {
      ja: "「からい」は「スパイシー」の いみです。たべる まえに「これは からいですか？」と きけます。からい ものが にがてな ときは「からく ない もの は ありますか？」。にほんの カレーには「あまくち・ちゅうから・からくち」が あります。インドの 人には「からくち」でも あまいかも！",
      en: "\"Karai\" means \"spicy\". Before eating, you can ask \"Kore wa karai desu ka?\" (Is this spicy?). If you can't handle spicy food, ask \"Karakunai mono wa arimasu ka?\" (Do you have something not spicy?). Japanese curry comes in \"amakuchi\" (mild), \"chūkara\" (medium) and \"karakuchi\" (hot). For many Indians, even \"karakuchi\" may taste mild!",
      hi: "\"कराई\" का मतलब है \"तीखा\"। खाने से पहले आप पूछ सकते हैं \"कोरे वा कराई देस का?\" (क्या यह तीखा है?)। अगर आपको तीखा पसंद नहीं, तो पूछें \"कराकुनाई मोनो वा अरिमास का?\" (कुछ ऐसा है जो तीखा न हो?)। जापानी करी तीन तरह की होती है: \"अमाकुचि\" (हल्की), \"चूकारा\" (मध्यम) और \"कराकुचि\" (तीखी)। बहुत से भारतीयों को \"कराकुचि\" भी हल्की लग सकती है!"
    },
    words: [
      ["からい", "karai", "spicy", "तीखा"],
      ["あまい", "amai", "sweet / mild", "मीठा / हल्का"],
      ["みず", "mizu", "water", "पानी"]
    ],
    panels: [
      {
        bg: "home",
        fx: [{ t: "steam", x: 262, y: 110 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "think", mood: "sweat", mark: "?" }, { who: "priya", x: 228, face: "l", pose: "hold", mood: "happy" }],
        say: [
          { to: 1, x: 232, y: 40, ja: "にほんの\nカレー\nどうぞ！", ro: "Nihon no karē, dōzo!", en: "Try Japanese curry!", hi: "लो, जापानी करी खाओ!", maxEm: 6 },
          { to: 0, x: 80, y: 46, ja: "からい\nかな…？", ro: "Karai kana...?", en: "Is it spicy...?", hi: "तीखी होगी क्या…?", think: true, maxEm: 6 }
        ]
      },
      {
        bg: "home",
        fx: [{ t: "smoke", x: 226, y: 200 }, { t: "sparkle", x: 268, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "surprised" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 190, y: 42, ja: "そんな ときは\n「これは\nからいですか？」", ro: "Sonna toki wa \"Kore wa karai desu ka?\"", en: "Ask \"Kore wa karai desu ka?\"", hi: "तो पूछो \"कोरे वा कराई देस का?\"", maxEm: 9 }]
      },
      {
        bg: "home",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "point", mood: "happy" }, { who: "priya", x: 228, face: "l", pose: "hold", mood: "excited" }],
        say: [
          { to: 0, x: 84, y: 40, ja: "これは\nからいですか？", ro: "Kore wa karai desu ka?", en: "Is this spicy?", hi: "क्या यह तीखी है?", maxEm: 7 },
          { to: 1, x: 236, y: 42, ja: "うん！\nとっても\nからいよ！", ro: "Un! Tottemo karai yo!", en: "Yes! Super spicy!", hi: "हाँ! बहुत तीखी!", maxEm: 7 }
        ]
      },
      {
        bg: "home",
        fx: [{ t: "lines" }, { t: "steam", x: 236, y: 96 }],
        chars: [{ who: "arjun", x: 74, face: "r", pose: "cheer", mood: "excited" }, { who: "ninja", x: 236, face: "l", pose: "shock", mood: "dizzy", mark: "💦" }],
        sfx: [{ text: "ヒ〜ッ!!", x: 170, y: 120, size: 20, rot: -10, color: "#c0392b" }],
        say: [
          { to: 0, x: 80, y: 40, ja: "ぜんぜん\nからくない！\nおかわり！", ro: "Zenzen karakunai! Okawari!", en: "Not spicy at all! More, please!", hi: "ज़रा भी तीखी नहीं! और दो!", maxEm: 7 },
          { to: 1, x: 224, y: 40, ja: "からい〜！\nみず〜！", ro: "Karai~! Mizu~!", en: "Too spicy! Water!", hi: "बहुत तीखी! पानी!", shout: true, maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 15, date: "2026-12-22",
    title: { ja: "よるでも おはようございます？", en: "Ohayō gozaimasu at night?", hi: "रात में भी ओहायो गोज़ाइमास?" },
    key: { ja: "おはようございます", ro: "ohayō gozaimasu", en: "Good morning (also used at the start of a work shift)", hi: "सुप्रभात (काम की शिफ़्ट शुरू होने पर भी)" },
    point: {
      ja: "「おはようございます」は あさの あいさつです。でも にほんの しごとばでは、その日 はじめて あう とき、ひるでも よるでも「おはようございます」と いう ことが あります（よるの シフト、おみせ、テレビの しごとなど）。しごとが おわったら「おつかれさまです」。いえでは よる「こんばんは」「おやすみなさい」です。",
      en: "\"Ohayō gozaimasu\" is the morning greeting. But at many Japanese workplaces, people say it when they first meet that day, even in the afternoon or at night (night shifts, shops, TV work, etc.). When work ends, say \"Otsukaresama desu\". At home in the evening, use \"Konbanwa\" (good evening) and \"Oyasumi nasai\" (good night).",
      hi: "\"ओहायो गोज़ाइमास\" सुबह का अभिवादन है। लेकिन जापान में कई कामकाजी जगहों पर उस दिन पहली बार मिलने पर दोपहर या रात में भी यही कहा जाता है (रात की शिफ़्ट, दुकानें, टीवी का काम वगैरह)। काम ख़त्म होने पर कहें \"ओत्सुकारेसामा देस\"। घर पर शाम को \"कोनबानवा\" (शुभ संध्या) और सोते समय \"ओयासुमी नासाई\" (शुभ रात्रि) कहें।"
    },
    words: [
      ["あさ", "asa", "morning", "सुबह"],
      ["よる", "yoru", "night", "रात"],
      ["シフト", "shifuto", "work shift", "शिफ़्ट"]
    ],
    panels: [
      {
        bg: "night",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "wave", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "wave", mood: "happy" }],
        say: [
          { to: 0, x: 86, y: 40, ja: "こんばんは！\nシフトに\nきました！", ro: "Konbanwa! Shifuto ni kimashita!", en: "Good evening! I'm here for my shift!", hi: "नमस्ते! शिफ़्ट के लिए आ गया!", maxEm: 7 },
          { to: 1, x: 236, y: 44, ja: "おはよう！", ro: "Ohayō!", en: "Good morning!", hi: "गुड मॉर्निंग!", maxEm: 6 }
        ]
      },
      {
        bg: "night",
        fx: [{ t: "smoke", x: 226, y: 200 }, { t: "sparkle", x: 268, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "think", mood: "sweat", mark: "?" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [
          { to: 0, x: 72, y: 40, ja: "よる\nなのに…？", ro: "Yoru na noni...?", en: "But it's night...?", hi: "पर रात है ना…?", think: true, maxEm: 5 },
          { to: 1, x: 206, y: 42, ja: "しごとの\nはじめは\n「おはよう\nございます」！", ro: "Shigoto no hajime wa \"ohayō gozaimasu\"!", en: "Start of work? Say \"Ohayō gozaimasu\"!", hi: "काम की शुरुआत में कहो \"ओहायो गोज़ाइमास\"!", maxEm: 7 }
        ]
      },
      {
        bg: "night",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "bow", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "excited" }],
        say: [
          { to: 0, x: 88, y: 40, ja: "おはよう\nございます！", ro: "Ohayō gozaimasu!", en: "Good morning!", hi: "ओहायो गोज़ाइमास!", maxEm: 7 },
          { to: 1, x: 236, y: 44, ja: "いいね！\nきょうも\nよろしく！", ro: "Ii ne! Kyō mo yoroshiku!", en: "Great! Let's work hard today!", hi: "बढ़िया! आज भी अच्छे से काम करना!", maxEm: 6 }
        ]
      },
      {
        bg: "home",
        fx: [{ t: "lines" }],
        chars: [{ who: "arjun", x: 70, face: "r", pose: "cheer", mood: "excited" }, { who: "priya", x: 196, face: "l", pose: "stand", mood: "sweat" }, { who: "cow", x: 268, face: "l", pose: "stand", mood: "normal", s: 0.7 }],
        sfx: [{ text: "Zzz…", x: 268, y: 112, size: 18, rot: -8, color: "#5b6abf" }],
        say: [
          { to: 0, x: 76, y: 40, ja: "おはよう\nございます！", ro: "Ohayō gozaimasu!", en: "Good morning!", hi: "ओहायो गोज़ाइमास!", maxEm: 7 },
          { to: 1, x: 220, y: 38, ja: "いまから\nねるの！\nおやすみ！", ro: "Ima kara neru no! Oyasumi!", en: "Going to bed! Good night!", hi: "मैं सोने जा रही हूँ! शुभ रात्रि!", shout: true, maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 16, date: "2026-12-23",
    title: { ja: "すみません、おくれます", en: "Sorry, I'll be late", hi: "माफ़ कीजिए, देर हो जाएगी" },
    key: { ja: "すみません、おくれます", ro: "sumimasen, okuremasu", en: "Sorry, I'll be late", hi: "माफ़ कीजिए, मुझे देर हो जाएगी" },
    point: {
      ja: "「おくれます」は「じかんに まにあいません」の いみです。しごとや やくそくに おくれそうな ときは、はじまる まえに でんわか メッセージで「すみません、10ぷん おくれます」と つたえましょう。にほんでは じかんを まもる ことが とても だいじです。でんしゃが おくれた ときは、えきで「ちえん しょうめいしょ」（おくれた しょうめい）が もらえます。",
      en: "\"Okuremasu\" means \"I'll be late\". If you might be late for work or an appointment, call or message before it starts: \"Sumimasen, juppun okuremasu\" (Sorry, I'll be 10 minutes late). Being on time is very important in Japan. When a train is delayed, stations give out a \"chien shōmeisho\" (delay certificate) you can show at work.",
      hi: "\"ओकुरेमास\" का मतलब है \"मुझे देर हो जाएगी\"। अगर काम या मुलाक़ात पर देर होने वाली हो, तो शुरू होने से पहले फ़ोन या मैसेज करके बताएँ: \"सुमिमासेन, जुप्पुन ओकुरेमास\" (माफ़ कीजिए, मैं 10 मिनट देर से आऊँगा)। जापान में समय पर पहुँचना बहुत ज़रूरी है। ट्रेन लेट होने पर स्टेशन से \"चिएन शोमेइशो\" (देरी का प्रमाणपत्र) मिलता है, जिसे आप काम पर दिखा सकते हैं।"
    },
    words: [
      ["おくれます", "okuremasu", "I'll be late", "देर हो जाएगी"],
      ["でんしゃ", "densha", "train", "ट्रेन"],
      ["でんわ", "denwa", "phone call", "फ़ोन"]
    ],
    panels: [
      {
        bg: "station",
        chars: [{ who: "arjun", x: 76, face: "r", pose: "shock", mood: "sweat", mark: "!?" }],
        sfx: [{ text: "ストップ…", x: 236, y: 150, size: 18, rot: -8, color: "#5b6abf" }],
        say: [{ to: 0, x: 206, y: 46, ja: "でんしゃが\nとまった！\nちこくだ〜！", ro: "Densha ga tomatta! Chikoku da~!", en: "The train stopped! I'll be late!", hi: "ट्रेन रुक गई! मुझे देर हो जाएगी!", shout: true, maxEm: 7 }]
      },
      {
        bg: "station",
        fx: [{ t: "smoke", x: 226, y: 200 }, { t: "sparkle", x: 268, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "think", mood: "sweat", mark: "?" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 190, y: 44, ja: "すぐ でんわ！\n「すみません、\nおくれます」", ro: "Sugu denwa! \"Sumimasen, okuremasu\"", en: "Call now! Say \"Sumimasen, okuremasu\"!", hi: "अभी फ़ोन करो! कहो \"सुमिमासेन, ओकुरेमास\"!", maxEm: 8 }]
      },
      {
        bg: "plain",
        fx: [{ t: "lines" }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "bow", mood: "sweat" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "happy" }],
        say: [
          { to: 0, x: 82, y: 42, ja: "すみません、\n10ぷん\nおくれます！", ro: "Sumimasen, juppun okuremasu!", en: "Sorry, I'll be 10 minutes late!", hi: "माफ़ कीजिए, मैं 10 मिनट देर से आऊँगा!", maxEm: 7 },
          { to: 1, x: 234, y: 44, ja: "わかった！\nきを つけて！", ro: "Wakatta! Ki o tsukete!", en: "Got it! Take care!", hi: "ठीक है! ध्यान से आना!", maxEm: 6 }
        ]
      },
      {
        bg: "japan",
        fx: [{ t: "speed", x: 80, y: 170 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "run", mood: "excited" }, { who: "uncle", x: 232, face: "l", pose: "shock", mood: "surprised" }],
        sfx: [{ text: "ダダダッ!!", x: 150, y: 128, size: 18, rot: -10, color: "#c0392b" }],
        say: [
          { to: 0, x: 78, y: 40, ja: "おくれて\nすみません！", ro: "Okurete sumimasen!", en: "Sorry I'm late!", hi: "देर के लिए माफ़ कीजिए!", shout: true, maxEm: 6 },
          { to: 1, x: 228, y: 42, ja: "え？\nまだ 5ふん\nまえだよ！", ro: "E? Mada gofun mae da yo!", en: "Huh? You're 5 minutes early!", hi: "अरे? तुम तो 5 मिनट पहले आ गए!", maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 17, date: "2026-12-24",
    title: { ja: "くつを ぬいで ください", en: "Please take off your shoes", hi: "कृपया जूते उतारिए" },
    key: { ja: "くつを ぬいで ください", ro: "kutsu o nuide kudasai", en: "Please take off your shoes", hi: "कृपया जूते उतारिए" },
    point: {
      ja: "「ぬいで ください」は「ぬぐ」の ていねいな おねがいです。にほんの いえでは、げんかんで くつを ぬいでから はいります。りょかんや びょういん、いざかやでも ぬぐ ことが あります。ぬいだ くつは、つまさきを ドアの ほうに むけて そろえると とても ていねいです。ひとの いえに はいる ときは「おじゃまします」と いいましょう。",
      en: "\"Nuide kudasai\" is a polite request from \"nugu\" (to take off). In Japanese homes, you take off your shoes at the entrance (\"genkan\") before going in. Some inns, clinics and izakaya pubs ask you to do this too. It is very polite to line your shoes up with the toes facing the door. When you enter someone's home, say \"Ojama shimasu\".",
      hi: "\"नुइदे कुदासाई\" क्रिया \"नुगु\" (उतारना) से बना विनम्र अनुरोध है। जापानी घरों में प्रवेश-द्वार (\"गेनकान\") पर जूते उतारकर ही अंदर जाते हैं। कुछ पारंपरिक होटलों, क्लिनिकों और इज़ाकाया (जापानी पब) में भी जूते उतारने होते हैं। उतारे हुए जूतों को दरवाज़े की ओर मुँह करके सीधा रखना बहुत शिष्ट माना जाता है। किसी के घर में जाते समय कहें \"ओजामा शिमास\"।"
    },
    words: [
      ["くつ", "kutsu", "shoes", "जूते"],
      ["げんかん", "genkan", "entrance (of a home)", "घर का प्रवेश-द्वार"],
      ["あし", "ashi", "foot / leg", "पैर"]
    ],
    panels: [
      {
        bg: "home",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "wave", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "shock", mood: "surprised" }],
        say: [
          { to: 0, x: 82, y: 42, ja: "おじゃま\nします！", ro: "Ojama shimasu!", en: "Thanks for having me!", hi: "नमस्ते! अंदर आ रहा हूँ!", maxEm: 7 },
          { to: 1, x: 230, y: 44, ja: "あっ！\nくつ！", ro: "A! Kutsu!", en: "Ah! Shoes!", hi: "अरे! जूते!", shout: true, maxEm: 6 }
        ]
      },
      {
        bg: "home",
        fx: [{ t: "smoke", x: 226, y: 200 }, { t: "sparkle", x: 268, y: 60 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "think", mood: "sweat" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [
          { to: 0, x: 58, y: 44, ja: "くつ…？", ro: "Kutsu...?", en: "Shoes...?", hi: "जूते…?", think: true, maxEm: 5 },
          { to: 1, x: 206, y: 42, ja: "「くつを\nぬいで ください」\nの いみだよ！", ro: "\"Kutsu o nuide kudasai\" no imi da yo!", en: "He means \"Please take off your shoes\"!", hi: "मतलब है \"कृपया जूते उतारिए\"!", maxEm: 9 }
        ]
      },
      {
        bg: "home",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "bow", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "excited" }],
        say: [
          { to: 0, x: 95, y: 42, ja: "ぬぎました！\nインドと\nおなじ！", ro: "Nugimashita! Indo to onaji!", en: "Shoes off! Same as in India!", hi: "उतार दिए! भारत जैसा ही है!", maxEm: 7 },
          { to: 1, x: 232, y: 42, ja: "ありがとう！\nさあ、\nどうぞ！", ro: "Arigatō! Sā, dōzo!", en: "Thank you! Come on in!", hi: "शुक्रिया! आओ, अंदर आओ!", maxEm: 7 }
        ]
      },
      {
        bg: "home",
        fx: [{ t: "lines" }],
        chars: [{ who: "uncle", x: 66, face: "r", pose: "point", mood: "happy" }, { who: "cow", x: 238, face: "l", pose: "stand", mood: "surprised" }],
        say: [
          { to: 0, x: 98, y: 44, ja: "モーさんも\nくつを ぬいで\nください！", ro: "Mō-san mo kutsu o nuide kudasai!", en: "Mo-san, shoes off too, please!", hi: "मो-सान, आप भी जूते उतारिए!", maxEm: 7 },
          { to: 1, x: 236, y: 42, ja: "モ〜！\nこれは\nあしです！", ro: "Mō! Kore wa ashi desu!", en: "Moo! These are my feet!", hi: "मूँ! ये तो मेरे पैर हैं!", maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 18, date: "2026-12-25",
    title: { ja: "しゃしんを とって もらえますか？", en: "Could you take a photo?", hi: "क्या आप फ़ोटो खींच देंगे?" },
    key: { ja: "しゃしんを とって もらえますか", ro: "shashin o totte moraemasu ka", en: "Could you take a photo for me?", hi: "क्या आप मेरी फ़ोटो खींच देंगे?" },
    point: {
      ja: "「〜て もらえますか」は、ていねいに おねがいする ときの いいかたです。しらない ひとには、さいしょに「すみません」と いいましょう。しごとでも「おしえて もらえますか」「てつだって もらえますか」のように つかえます。しゃしんを とる ときの あいずは「はい、チーズ！」。おてらや おみせでは、とる まえに「しゃしんを とっても いいですか？」と ききましょう。",
      en: "\"~te moraemasu ka\" is a polite way to ask someone to do something for you. With strangers, start with \"Sumimasen\" (Excuse me). It is useful at work too: \"Oshiete moraemasu ka\" (Could you tell me?) and \"Tetsudatte moraemasu ka\" (Could you help me?). When taking a photo, Japanese people say \"Hai, chīzu!\" (Say cheese!). In temples and shops, first ask \"Shashin o totte mo ii desu ka?\" (May I take a photo?).",
      hi: "\"~ते मोराएमास का\" किसी से विनम्रता से कोई काम करने का अनुरोध करने का तरीका है। अनजान व्यक्ति से बात करते समय पहले \"सुमिमासेन\" (सुनिए) कहें। यह काम पर भी उपयोगी है: \"ओशिएते मोराएमास का\" (क्या आप मुझे बता देंगे?) और \"तेत्सुदात्ते मोराएमास का\" (क्या आप मेरी मदद कर देंगे?)। फ़ोटो खींचते समय जापानी लोग \"हाई, चीज़ु!\" (से चीज़!) कहते हैं। मंदिरों और दुकानों में पहले पूछें \"शाशिन ओ तोत्ते मो ई देस का?\" (क्या मैं फ़ोटो खींच सकता/सकती हूँ?)।"
    },
    words: [
      ["しゃしん", "shashin", "photo", "फ़ोटो"],
      ["とります", "torimasu", "to take (a photo)", "(फ़ोटो) खींचना"],
      ["きれい", "kirei", "beautiful", "सुंदर"]
    ],
    panels: [
      {
        bg: "japan",
        fx: [{ t: "sparkle", x: 262, y: 100 }],
        chars: [{ who: "arjun", x: 90, face: "r", pose: "think", mood: "happy" }],
        say: [{ to: 0, x: 200, y: 46, ja: "きれい！\nしゃしんが\nほしいなあ…", ro: "Kirei! Shashin ga hoshii nā...", en: "Beautiful! I want a photo here...", hi: "कितना सुंदर! यहाँ मेरी एक फ़ोटो हो जाए…", think: true, maxEm: 8 }]
      },
      {
        bg: "japan",
        fx: [{ t: "smoke", x: 226, y: 200 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "surprised" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 190, y: 44, ja: "「しゃしんを\nとって\nもらえますか？」", ro: "\"Shashin o totte moraemasu ka?\"", en: "Ask \"Shashin o totte moraemasu ka?\"", hi: "कहो \"शाशिन ओ तोत्ते मोराएमास का?\"", maxEm: 9 }]
      },
      {
        bg: "japan",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "bow", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "excited" }],
        say: [
          { to: 0, x: 104, y: 42, ja: "しゃしんを\nとって\nもらえますか？", ro: "Shashin o totte moraemasu ka?", en: "Could you take a photo for me?", hi: "क्या आप मेरी फ़ोटो खींच देंगे?", maxEm: 7 },
          { to: 1, x: 240, y: 42, ja: "いいよ！\nはい、\nチーズ！", ro: "Ii yo! Hai, chīzu!", en: "Sure! Say cheese!", hi: "ज़रूर! से चीज़!", maxEm: 6 }
        ]
      },
      {
        bg: "japan",
        fx: [{ t: "lines" }],
        chars: [{ who: "arjun", x: 122, face: "r", pose: "shock", mood: "surprised" }, { who: "cow", x: 146, face: "r", pose: "stand", mood: "happy", s: 1.2 }],
        sfx: [{ text: "カシャッ!!", x: 240, y: 200, size: 20, rot: -8 }],
        say: [
          { to: 0, x: 94, y: 38, ja: "ぼくが\nみえない！", ro: "Boku ga mienai!", en: "You can't see me!", hi: "मैं तो दिख ही नहीं रहा!", maxEm: 7 },
          { to: 1, x: 226, y: 32, ja: "はい、\nモ〜ズ！", ro: "Hai, mōzu!", en: "Say moo-eese!", hi: "से मूँ-ज़!", maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 19, date: "2026-12-26",
    title: { ja: "にくは はいって いますか？", en: "Does it have meat in it?", hi: "क्या इसमें मांस है?" },
    key: { ja: "にくは はいって いますか", ro: "niku wa haitte imasu ka", en: "Does it have meat in it?", hi: "क्या इसमें मांस है?" },
    point: {
      ja: "「〜は はいって いますか」は、たべものの なかみを きく ときに つかいます。「たまごは はいって いますか」「ぶたにくは はいって いますか」のように、ことばを かえて つかえます。にほんでは「にく」に さかなを いれない ことが おおいです。みそしるや うどんには、さかなの「だし」が よく はいって います。きに なる ひとは「さかなの だしは はいって いますか」とも ききましょう。",
      en: "Use \"~ wa haitte imasu ka\" to ask what is in a dish. Just change the word: \"Tamago wa haitte imasu ka\" (Does it have egg?), \"Butaniku wa haitte imasu ka\" (Does it have pork?). In Japan, \"niku\" (meat) usually does not include fish, and miso soup and udon often contain fish stock (\"dashi\"). If you avoid fish, also ask \"Sakana no dashi wa haitte imasu ka\" (Does it have fish stock?).",
      hi: "खाने में क्या-क्या मिला है, यह पूछने के लिए \"~ वा हाइत्ते इमास का\" कहें। बस शब्द बदल दीजिए: \"तामागो वा हाइत्ते इमास का\" (क्या इसमें अंडा है?), \"बुतानिकु वा हाइत्ते इमास का\" (क्या इसमें सूअर का मांस है?)। जापान में \"निकु\" (मांस) कहने पर आम तौर पर मछली उसमें नहीं गिनी जाती, और मिसो सूप व उदोन में अक्सर मछली का शोरबा (\"दाशी\") होता है। अगर आप मछली नहीं खाते, तो यह भी पूछें: \"साकाना नो दाशी वा हाइत्ते इमास का\" (क्या इसमें मछली का शोरबा है?)।"
    },
    words: [
      ["にく", "niku", "meat", "मांस"],
      ["やさい", "yasai", "vegetables", "सब्ज़ियाँ"],
      ["さかな", "sakana", "fish", "मछली"]
    ],
    panels: [
      {
        bg: "market",
        chars: [{ who: "priya", x: 80, face: "r", pose: "think", mood: "sweat" }, { who: "uncle", x: 228, face: "l", pose: "wave", mood: "happy" }],
        say: [
          { to: 0, x: 86, y: 42, ja: "にくは\nたべない…", ro: "Niku wa tabenai...", en: "I don't eat meat...", hi: "मैं मांस नहीं खाती…", think: true, maxEm: 7 },
          { to: 1, x: 232, y: 42, ja: "おべんとう、\nおいしいよ！", ro: "Obentō, oishii yo!", en: "Tasty lunch boxes!", hi: "बेंतो लो, बहुत स्वादिष्ट है!", maxEm: 6 }
        ]
      },
      {
        bg: "market",
        fx: [{ t: "smoke", x: 226, y: 200 }],
        chars: [{ who: "priya", x: 80, face: "r", pose: "stand", mood: "surprised" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 190, y: 44, ja: "「にくは\nはいって\nいますか？」", ro: "\"Niku wa haitte imasu ka?\"", en: "Ask \"Niku wa haitte imasu ka?\"", hi: "पूछो \"निकु वा हाइत्ते इमास का?\"", maxEm: 9 }]
      },
      {
        bg: "market",
        chars: [{ who: "priya", x: 80, face: "r", pose: "point", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "excited" }],
        say: [
          { to: 0, x: 84, y: 42, ja: "にくは\nはいって\nいますか？", ro: "Niku wa haitte imasu ka?", en: "Does it have meat in it?", hi: "क्या इसमें मांस है?", maxEm: 7 },
          { to: 1, x: 232, y: 42, ja: "いいえ！\nやさい\nだけだよ！", ro: "Iie! Yasai dake da yo!", en: "No! Only vegetables!", hi: "नहीं! सिर्फ़ सब्ज़ियाँ हैं!", maxEm: 6 }
        ]
      },
      {
        bg: "market",
        fx: [{ t: "lines" }],
        chars: [{ who: "priya", x: 66, face: "r", pose: "shock", mood: "surprised" }, { who: "cow", x: 238, face: "l", pose: "stand", mood: "happy" }],
        sfx: [{ text: "モグモグ", x: 244, y: 118, size: 18, rot: -8, color: "#27ae60" }],
        say: [
          { to: 0, x: 88, y: 42, ja: "わたしの\nごはん！", ro: "Watashi no gohan!", en: "My lunch!", hi: "मेरा खाना!", shout: true, maxEm: 6 },
          { to: 1, x: 226, y: 42, ja: "やさいだけ？\nモ〜、\nさいこう！", ro: "Yasai dake? Mō, saikō!", en: "Only veggies? Moo, the best!", hi: "सिर्फ़ सब्ज़ियाँ? मूँ, मज़ा आ गया!", maxEm: 6 }
        ]
      }
    ]
  },
  {
    no: 20, date: "2026-12-27",
    title: { ja: "おなかが いたいです", en: "My stomach hurts", hi: "मेरे पेट में दर्द है" },
    key: { ja: "おなかが いたいです", ro: "onaka ga itai desu", en: "My stomach hurts", hi: "मेरे पेट में दर्द है" },
    point: {
      ja: "「〜が いたいです」は、からだの どこが いたいかを つたえる いいかたです。「あたまが いたいです」「はが いたいです」のように、ことばを かえて つかえます。しごとの ときに いたく なったら、がまんしないで すぐ まわりの ひとに いいましょう。びょういんでは「いつから いたいですか？」と よく きかれます。きゅうきゅうしゃを よぶ でんわは 119 です。",
      en: "Use \"~ ga itai desu\" to say which part of your body hurts. Just change the word: \"Atama ga itai desu\" (My head hurts), \"Ha ga itai desu\" (My tooth hurts). If you feel pain at work, don't just put up with it; tell someone right away. At the hospital you will often be asked \"Itsu kara itai desu ka?\" (Since when has it hurt?). To call an ambulance in Japan, dial 119.",
      hi: "शरीर में कहाँ दर्द है, यह बताने के लिए \"~ गा इताई देस\" कहें। बस शब्द बदल दीजिए: \"आतामा गा इताई देस\" (सिर में दर्द है), \"हा गा इताई देस\" (दाँत में दर्द है)। काम के समय दर्द हो तो सहते न रहें, तुरंत आसपास के लोगों को बताएँ। अस्पताल में अक्सर पूछा जाता है \"इत्सु कारा इताई देस का?\" (दर्द कब से है?)। जापान में एम्बुलेंस बुलाने का नंबर 119 है।"
    },
    words: [
      ["おなか", "onaka", "stomach / belly", "पेट"],
      ["あたま", "atama", "head", "सिर"],
      ["びょういん", "byōin", "hospital", "अस्पताल"]
    ],
    panels: [
      {
        bg: "street",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "sad" }, { who: "priya", x: 228, face: "l", pose: "shock", mood: "surprised" }],
        say: [
          { to: 0, x: 80, y: 40, ja: "うう…\nおなかが…", ro: "Uu... onaka ga...", en: "Ugh... my stomach...", hi: "उफ़… मेरा पेट…", maxEm: 6 },
          { to: 1, x: 228, y: 42, ja: "どう\nしたの？", ro: "Dō shita no?", en: "What's wrong?", hi: "क्या हुआ?", maxEm: 6 }
        ]
      },
      {
        bg: "street",
        fx: [{ t: "smoke", x: 226, y: 200 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "sad" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 190, y: 44, ja: "そんな ときは\n「おなかが\nいたいです」！", ro: "Sonna toki wa \"onaka ga itai desu\"!", en: "Then say \"Onaka ga itai desu\"!", hi: "ऐसे में कहो \"ओनाका गा इताई देस\"!", maxEm: 9 }]
      },
      {
        bg: "japan",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "bow", mood: "sad" }, { who: "uncle", x: 228, face: "l", pose: "point", mood: "surprised" }],
        say: [
          { to: 0, x: 84, y: 42, ja: "おなかが\nいたいです…", ro: "Onaka ga itai desu...", en: "My stomach hurts...", hi: "मेरे पेट में दर्द है…", maxEm: 7 },
          { to: 1, x: 230, y: 42, ja: "たいへん！\nびょういんに\nいこう！", ro: "Taihen! Byōin ni ikō!", en: "Oh no! Let's go to the hospital!", hi: "अरे! चलो, अस्पताल चलते हैं!", maxEm: 7 }
        ]
      },
      {
        bg: "park",
        fx: [{ t: "lines" }],
        chars: [{ who: "arjun", x: 66, face: "r", pose: "shock", mood: "surprised" }, { who: "cow", x: 238, face: "l", pose: "stand", mood: "surprised" }],
        say: [
          { to: 0, x: 84, y: 42, ja: "モーさんも\nいたいの？", ro: "Mō-san mo itai no?", en: "Does yours hurt too, Mo-san?", hi: "मो-सान, आपको भी दर्द है?", maxEm: 6 },
          { to: 1, x: 226, y: 42, ja: "おなか 4つ！\nモ〜っと\nいたい！", ro: "Onaka yottsu! Mō-tto itai!", en: "4 stomachs! It hurts MOO-re!", hi: "मेरे तो चार पेट हैं! मूँ… चार गुना दर्द!", maxEm: 7 }
        ]
      }
    ]
  },
  {
    no: 21, date: "2026-12-28",
    title: { ja: "よい おとしを！", en: "Have a happy New Year!", hi: "आपका नया साल अच्छा हो!" },
    key: { ja: "よい おとしを", ro: "yoi otoshi o", en: "Have a happy New Year (said before the year ends)", hi: "आपका नया साल अच्छा हो (साल ख़त्म होने से पहले कहते हैं)" },
    point: {
      ja: "「よい おとしを」は、12がつの おわりに、ことし もう あわない ひとに わかれる ときの あいさつです。「よい おとしを おむかえ ください」の みじかい いいかたで、めうえの ひとには ながい ほうが ていねいです。1がつ 1にちに なったら、「あけまして おめでとう ございます」に かわります。あしたも あう ひとには、いつもの「おつかれさまです」や「また あした」で だいじょうぶです。",
      en: "\"Yoi otoshi o\" is a goodbye greeting for late December, said to people you won't see again this year. It is short for \"Yoi otoshi o omukae kudasai\"; the long form is more polite, so use it with your boss or customers. From January 1, the greeting changes to \"Akemashite omedetō gozaimasu\" (Happy New Year). If you will see the person tomorrow, just say \"Otsukaresama desu\" or \"Mata ashita\" (See you tomorrow) as usual.",
      hi: "\"योइ ओतोशि ओ\" दिसंबर के आख़िर में विदा लेते समय उन लोगों से कहते हैं जिनसे इस साल फिर मुलाक़ात नहीं होगी। यह \"योइ ओतोशि ओ ओमुकाए कुदासाई\" का छोटा रूप है; लंबा रूप ज़्यादा विनम्र है, इसलिए बॉस या ग्राहकों से वही कहें। 1 जनवरी से अभिवादन बदलकर \"आकेमाशिते ओमेदेतो गोज़ाइमास\" (नया साल मुबारक) हो जाता है। जिनसे कल फिर मिलना है, उनसे हमेशा की तरह \"ओत्सुकारेसामा देस\" या \"माता आशिता\" (कल मिलते हैं) कहना ही काफ़ी है।"
    },
    words: [
      ["ことし", "kotoshi", "this year", "इस साल"],
      ["らいねん", "rainen", "next year", "अगले साल"],
      ["おしょうがつ", "oshōgatsu", "New Year holidays", "नए साल की छुट्टियाँ"]
    ],
    panels: [
      {
        bg: "street",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "think", mood: "sweat" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "happy" }],
        say: [
          { to: 0, x: 84, y: 42, ja: "なんて\nあいさつ\nする？", ro: "Nante aisatsu suru?", en: "What should I say?", hi: "क्या कहकर विदा लूँ?", think: true, maxEm: 7 },
          { to: 1, x: 230, y: 42, ja: "ことしも\nもう\nおわりだね", ro: "Kotoshi mo mō owari da ne", en: "The year is almost over!", hi: "यह साल भी ख़त्म होने को है!", maxEm: 7 }
        ]
      },
      {
        bg: "street",
        fx: [{ t: "smoke", x: 226, y: 200 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "surprised" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 190, y: 44, ja: "12がつの おわりは\n「よい おとしを！」", ro: "Jūnigatsu no owari wa \"yoi otoshi o!\"", en: "In late December, say \"Yoi otoshi o!\"", hi: "दिसंबर के आख़िर में कहो \"योइ ओतोशि ओ!\"", maxEm: 10 }]
      },
      {
        bg: "japan",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "wave", mood: "happy" }, { who: "priya", x: 228, face: "l", pose: "wave", mood: "happy" }],
        say: [
          { to: 0, x: 80, y: 36, ja: "よい\nおとしを！", ro: "Yoi otoshi o!", en: "Happy New Year!", hi: "नया साल अच्छा हो!", maxEm: 7 },
          { to: 1, x: 226, y: 36, ja: "よい おとしを！\nまた らいねん！", ro: "Yoi otoshi o! Mata rainen!", en: "You too! See you next year!", hi: "आपका भी! अगले साल मिलेंगे!", maxEm: 8 }
        ]
      },
      {
        bg: "street",
        fx: [{ t: "lines" }],
        chars: [{ who: "arjun", x: 72, face: "r", pose: "shock", mood: "surprised" }, { who: "uncle", x: 232, face: "l", pose: "point", mood: "angry" }],
        say: [
          { to: 0, x: 95, y: 40, ja: "てんちょう！\nまた\nらいねん！", ro: "Tenchō! Mata rainen!", en: "Boss! See you next year!", hi: "बॉस! अगले साल मिलेंगे!", maxEm: 7 },
          { to: 1, x: 228, y: 40, ja: "あしたも\nしごと\nだよ！", ro: "Ashita mo shigoto da yo!", en: "You work tomorrow!", hi: "कल भी काम है!", maxEm: 7 }
        ]
      }
    ]
  },
  {
    no: 22, date: "2026-12-29",
    title: { ja: "てつだいましょうか？", en: "Shall I help you?", hi: "क्या मैं मदद करूँ?" },
    key: { ja: "てつだいましょうか", ro: "tetsudaimashō ka", en: "Shall I help you?", hi: "क्या मैं मदद करूँ?" },
    point: {
      ja: "「〜ましょうか」は、じぶんから「します」と もうしでる ときの いいかたです。「もちましょうか」「まどを あけましょうか」のように、ことばを かえて つかえます。しごとで いそがしそうな ひとを みたら、「てつだいましょうか」と いって みましょう。たのむ ときの へんじは「おねがいします」、ことわる ときは「だいじょうぶです。ありがとうございます」です。にほんでは 12がつの おわりに、いえや かいしゃで「おおそうじ」を します。",
      en: "Use \"~mashō ka\" to offer to do something for someone. Just change the verb: \"Mochimashō ka\" (Shall I carry it?), \"Mado o akemashō ka\" (Shall I open the window?). If someone looks busy at work, try saying \"Tetsudaimashō ka\". To accept an offer, say \"Onegai shimasu\"; to decline, say \"Daijōbu desu. Arigatō gozaimasu\". At the end of December, Japanese homes and offices do a big year-end clean called \"ōsōji\".",
      hi: "जब आप ख़ुद किसी के लिए कुछ करने की पेशकश करें, तो \"~माशो का\" कहें। बस क्रिया बदल दीजिए: \"मोचिमाशो का\" (क्या मैं उठा लूँ?), \"मादो ओ आकेमाशो का\" (क्या मैं खिड़की खोल दूँ?)। काम पर कोई व्यस्त दिखे, तो \"तेत्सुदाइमाशो का\" कहकर देखिए। मदद चाहिए हो तो जवाब है \"ओनेगाई शिमास\", और नहीं चाहिए हो तो \"दाइजोबु देस। अरिगातो गोज़ाइमास\"। जापान में दिसंबर के आख़िर में घरों और दफ़्तरों में साल की बड़ी सफ़ाई होती है, जिसे \"ओसोजि\" कहते हैं।"
    },
    words: [
      ["てつだいます", "tetsudaimasu", "to help", "मदद करना"],
      ["おおそうじ", "ōsōji", "big year-end cleaning", "साल के अंत की बड़ी सफ़ाई"],
      ["ゆか", "yuka", "floor", "फ़र्श"]
    ],
    panels: [
      {
        bg: "home",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "think", mood: "normal" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "sweat" }],
        say: [
          { to: 0, x: 72, y: 42, ja: "いそがし\nそう…", ro: "Isogashisō...", en: "He looks busy...", hi: "अंकल व्यस्त लग रहे हैं…", think: true, maxEm: 6 },
          { to: 1, x: 224, y: 42, ja: "おおそうじ、\nたいへんだ〜", ro: "Ōsōji, taihen da~", en: "Year-end cleaning is hard work!", hi: "साल की बड़ी सफ़ाई… उफ़!", maxEm: 7 }
        ]
      },
      {
        bg: "home",
        fx: [{ t: "smoke", x: 226, y: 200 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "surprised" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 190, y: 44, ja: "そんな ときは\n「てつだい\nましょうか？」", ro: "Sonna toki wa \"tetsudaimashō ka?\"", en: "Then say \"Tetsudaimashō ka?\"", hi: "ऐसे में कहो \"तेत्सुदाइमाशो का?\"", maxEm: 9 }]
      },
      {
        bg: "home",
        fx: [{ t: "sparkle", x: 152, y: 140 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "point", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "excited" }],
        say: [
          { to: 0, x: 84, y: 42, ja: "てつだい\nましょうか？", ro: "Tetsudaimashō ka?", en: "Shall I help you?", hi: "क्या मैं मदद करूँ?", maxEm: 7 },
          { to: 1, x: 232, y: 38, ja: "ありがとう！\nおねがい！", ro: "Arigatō! Onegai!", en: "Thank you! Yes, please!", hi: "शुक्रिया! हाँ, ज़रूर!", maxEm: 7 }
        ]
      },
      {
        bg: "home",
        fx: [{ t: "lines" }],
        chars: [{ who: "uncle", x: 66, face: "r", pose: "shock", mood: "surprised" }, { who: "cow", x: 234, face: "l", pose: "bow", mood: "happy" }],
        sfx: [{ text: "ペロペロ", x: 150, y: 206, size: 18, rot: -8, color: "#2e86c1" }],
        say: [
          { to: 0, x: 78, y: 42, ja: "ゆかが\nベタベタ！", ro: "Yuka ga betabeta!", en: "The floor is all sticky!", hi: "फ़र्श चिपचिपा हो गया!", maxEm: 6 },
          { to: 1, x: 228, y: 42, ja: "モ〜っと\nてつだい\nましょうか？", ro: "Mō-tto tetsudaimashō ka?", en: "Shall I help MOO-re?", hi: "मूँ… और मदद करूँ?", maxEm: 7 }
        ]
      }
    ]
  },
  {
    no: 23, date: "2026-12-30",
    title: { ja: "もえる ゴミですか？", en: "Is this burnable trash?", hi: "क्या यह जलने वाला कचरा है?" },
    key: { ja: "これは もえる ゴミですか？", ro: "kore wa moeru gomi desu ka?", en: "Is this burnable trash?", hi: "क्या यह जलने वाला कचरा है?" },
    point: {
      ja: "にほんでは、ゴミを しゅるいで わけて、きまった ひの あさに、きまった ばしょへ だします。わけかたと ようびは、まちに よって ちがいます。やさいの かわや つかった ティッシュは、たいてい「もえる ゴミ」です。わからない ときは「これは もえる ゴミですか？」と きいて みましょう。「もえる」を かえて、「これは プラスチックですか？」とも いえます。ねんまつねんしは ゴミの しゅうしゅうが やすみに なる ことが おおいので、よていひょうを みて おきましょう。",
      en: "In Japan you sort your trash by type and put it out at a set place on the morning of a set day. The sorting rules and days differ from town to town. Vegetable peels and used tissues are usually \"moeru gomi\" (burnable trash). If you're not sure, ask \"Kore wa moeru gomi desu ka?\" You can also change the word: \"Kore wa purasuchikku desu ka?\" (Is this plastic?). Trash collection often stops over the New Year holidays, so check your local schedule.",
      hi: "जापान में कचरे को उसके प्रकार के हिसाब से अलग करते हैं और तय दिन की सुबह तय जगह पर रखते हैं। अलग करने के नियम और दिन हर शहर में अलग होते हैं। सब्ज़ी के छिलके और इस्तेमाल किए हुए टिशू आम तौर पर \"मोएरु गोमि\" (जलने वाला कचरा) होते हैं। समझ न आए, तो पूछिए \"कोरे वा मोएरु गोमि देस का?\"। शब्द बदलकर \"कोरे वा पुरासुचिक्कु देस का?\" (क्या यह प्लास्टिक है?) भी कह सकते हैं। नए साल की छुट्टियों में अक्सर कचरा नहीं उठाया जाता, इसलिए अपने इलाक़े की समय-सारणी देख लीजिए।"
    },
    words: [
      ["ゴミ", "gomi", "trash", "कचरा"],
      ["わけます", "wakemasu", "to sort, to separate", "अलग-अलग करना"],
      ["かようび", "kayōbi", "Tuesday", "मंगलवार"]
    ],
    panels: [
      {
        bg: "home",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "think", mood: "sweat" }, { who: "priya", x: 228, face: "l", pose: "stand", mood: "normal" }],
        say: [
          { to: 0, x: 94, y: 42, ja: "やさいの\nかわ、どこに\nすてる？", ro: "Yasai no kawa, doko ni suteru?", en: "Where do I put veggie peels?", hi: "सब्ज़ी के छिलके कहाँ फेंकूँ?", think: true, maxEm: 7 },
          { to: 1, x: 228, y: 42, ja: "ゴミは\nわけてね！", ro: "Gomi wa wakete ne!", en: "Sort your trash!", hi: "कचरा अलग-अलग करना!", maxEm: 7 }
        ]
      },
      {
        bg: "home",
        fx: [{ t: "smoke", x: 226, y: 200 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "surprised" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 190, y: 44, ja: "こう きこう！\n「もえる\nゴミですか？」", ro: "Kō kikō! \"Moeru gomi desu ka?\"", en: "Ask: \"Moeru gomi desu ka?\"", hi: "ऐसे पूछो: \"मोएरु गोमि देस का?\"", maxEm: 9 }]
      },
      {
        bg: "street",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "point", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "happy" }],
        say: [
          { to: 0, x: 92, y: 42, ja: "これは\nもえる\nゴミですか？", ro: "Kore wa moeru gomi desu ka?", en: "Is this burnable trash?", hi: "क्या यह जलने वाला कचरा है?", maxEm: 7 },
          { to: 1, x: 228, y: 42, ja: "うん！\nかようびに\nだしてね", ro: "Un! Kayōbi ni dashite ne", en: "Yes! Put it out on Tuesday.", hi: "हाँ! मंगलवार को रखना।", maxEm: 7 }
        ]
      },
      {
        bg: "street",
        fx: [{ t: "lines" }],
        chars: [{ who: "arjun", x: 66, face: "r", pose: "shock", mood: "surprised" }, { who: "cow", x: 238, face: "l", pose: "stand", mood: "happy" }],
        sfx: [{ text: "モグモグ", x: 150, y: 206, size: 18, rot: -8, color: "#27ae60" }],
        say: [
          { to: 0, x: 78, y: 42, ja: "あれ？\nゴミが\nない！", ro: "Are? Gomi ga nai!", en: "Huh? The trash is gone!", hi: "अरे! कचरा कहाँ गया?", maxEm: 6 },
          { to: 1, x: 226, y: 42, ja: "モ〜 たべた！\nごちそうさま！", ro: "Mō tabeta! Gochisōsama!", en: "MOO late! I ate it. Yum!", hi: "मूँ… मैंने खा लिया! मज़ा आ गया!", maxEm: 8 }
        ]
      }
    ]
  },
  {
    no: 24, date: "2026-12-31",
    title: { ja: "おすすめは なんですか？", en: "What do you recommend?", hi: "आप क्या सुझाएँगे?" },
    key: { ja: "おすすめは なんですか", ro: "osusume wa nan desu ka", en: "What do you recommend?", hi: "आप क्या सुझाएँगे?" },
    point: {
      ja: "みせで なにを えらべば いいか わからない ときは、「おすすめは なんですか？」と きいて みましょう。レストランでも、かいものでも つかえます。きまったら「じゃあ、それを おねがいします」と いいます。12がつ 31にちには「としこしそば」を たべる ひとが おおいです。ほそくて ながい そばに、ながいきの ねがいを こめると いわれて います。そばの つゆには さかなの だしが よく はいって いるので、ベジタリアンの ひとは さきに きいて ください。そばアレルギーの ひとも ちゅういして ください。",
      en: "When you don't know what to choose, ask \"Osusume wa nan desu ka?\" It works in restaurants and in shops. Once you decide, say \"Jā, sore o onegai shimasu\" (Then I'll have that, please). On December 31, many people in Japan eat \"toshikoshi soba\" (year-end buckwheat noodles). The long, thin noodles are said to stand for a wish for a long life. Soba broth often contains fish stock, so ask first if you are vegetarian. Take care too if you are allergic to buckwheat.",
      hi: "समझ न आए कि क्या चुनें, तो पूछिए \"ओसुसुमे वा नान देस का?\"। यह रेस्टोरेंट में भी काम आता है और ख़रीदारी में भी। तय हो जाए तो कहिए \"जा, सोरे ओ ओनेगाई शिमास\" (तो फिर वही दीजिए)। 31 दिसंबर को जापान में बहुत से लोग \"तोशिकोशि सोबा\" (साल के आख़िरी दिन के कुट्टू के नूडल्स) खाते हैं। कहते हैं कि इसके लंबे, पतले नूडल्स लंबी उम्र की कामना के प्रतीक हैं। सोबा के शोरबे में अक्सर मछली का स्टॉक होता है, इसलिए शाकाहारी हों तो पहले पूछ लें। जिन्हें कुट्टू से एलर्जी है, वे भी ध्यान रखें।"
    },
    words: [
      ["おすすめ", "osusume", "recommendation", "सुझाव, सिफ़ारिश"],
      ["そば", "soba", "buckwheat noodles", "कुट्टू के नूडल्स"],
      ["ながいき", "nagaiki", "long life", "लंबी उम्र"]
    ],
    panels: [
      {
        bg: "street",
        fx: [{ t: "sign", x: 154, y: 150, w: 64, text: "そば" }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "think", mood: "sweat" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "happy" }],
        say: [
          { to: 0, x: 87, y: 42, ja: "メニューが\nおおい！", ro: "Menyū ga ōi!", en: "So many things on the menu!", hi: "मेन्यू में कितना कुछ है!", think: true, maxEm: 7 },
          { to: 1, x: 228, y: 42, ja: "いらっしゃい！\nなんに する？", ro: "Irasshai! Nan ni suru?", en: "Welcome! What'll it be?", hi: "आइए! क्या लेंगे?", maxEm: 7 }
        ]
      },
      {
        bg: "home",
        fx: [{ t: "smoke", x: 226, y: 200 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "stand", mood: "surprised" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 190, y: 44, ja: "まよったら\n「おすすめは\nなんですか？」", ro: "Mayottara \"osusume wa nan desu ka?\"", en: "Can't decide?\n\"Osusume wa\nnan desu ka?\"", hi: "समझ न आए तो:\n\"ओसुसुमे वा\nनान देस का?\"", maxEm: 10 }]
      },
      {
        bg: "home",
        fx: [{ t: "sparkle", x: 152, y: 140 }],
        chars: [{ who: "arjun", x: 80, face: "r", pose: "point", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "hold", mood: "excited" }],
        say: [
          { to: 0, x: 80, y: 42, ja: "おすすめは\nなんですか？", ro: "Osusume wa nan desu ka?", en: "What do you recommend?", hi: "आप क्या सुझाएँगे?", maxEm: 7 },
          { to: 1, x: 228, y: 42, ja: "としこし\nそば！\nながいき！", ro: "Toshikoshi soba! Nagaiki!", en: "Year-end soba, for long life!", hi: "तोशिकोशि\nसोबा! लंबी\nउम्र के लिए!", maxEm: 7 }
        ]
      },
      {
        bg: "home",
        fx: [{ t: "lines" }],
        chars: [{ who: "arjun", x: 66, face: "r", pose: "shock", mood: "surprised" }, { who: "cow", x: 238, face: "l", pose: "stand", mood: "happy" }],
        say: [
          { to: 0, x: 76, y: 42, ja: "モーさんの\nおすすめは？", ro: "Mō-san no osusume wa?", en: "And your pick, Mō-san?", hi: "मो-सान, आपका सुझाव?", maxEm: 7 },
          { to: 1, x: 228, y: 42, ja: "ぎゅうにゅう！\nしぼりたて\nだモ〜！", ro: "Gyūnyū! Shiboritate da mō!", en: "Milk! MOO-st fresh!", hi: "दूध! मूँ… एकदम ताज़ा!", maxEm: 7 }
        ]
      }
    ]
  },
  {
    no: 25, date: "2027-01-01",
    title: { ja: "あけまして おめでとう！", en: "Happy New Year 2027!", hi: "नया साल मुबारक हो!" },
    key: { ja: "あけまして おめでとう ございます", ro: "akemashite omedetō gozaimasu", en: "Happy New Year (said after the year begins)", hi: "नया साल मुबारक हो (नया साल शुरू होने के बाद कहते हैं)" },
    point: {
      ja: "「あけまして おめでとう ございます」は、1がつ 1にちに なってから いう あいさつです。そのあとに「ことしも よろしく おねがいします」と つづけます。ともだちには「あけまして おめでとう！ことしも よろしくね」で だいじょうぶです。やすみの あと、はじめて しごとに いく ひにも、しょくばの ひとに いいましょう。1がつ 7にちごろまで つかう ひとが おおいです。にほんでは、としに どうぶつの なまえが あります。2027ねんは「ひつじどし」です。",
      en: "\"Akemashite omedetō gozaimasu\" is said only once January 1 has arrived. Follow it with \"Kotoshi mo yoroshiku onegai shimasu\" (I look forward to another good year with you). With friends, \"Akemashite omedetō! Kotoshi mo yoroshiku ne\" is fine. Say it to your coworkers on your first day back at work, too. Many people use it until around January 7. In Japan, each year is also named after an animal: 2027 is the Year of the Sheep.",
      hi: "\"आकेमाशिते ओमेदेतो गोज़ाइमास\" 1 जनवरी आने के बाद ही कहते हैं। इसके बाद कहिए \"कोतोशि मो योरोशिकु ओनेगाई शिमास\" (इस साल भी आपका साथ बना रहे)। दोस्तों से \"आकेमाशिते ओमेदेतो! कोतोशि मो योरोशिकु ने\" कहना काफ़ी है। छुट्टियों के बाद काम के पहले दिन सहकर्मियों से भी यह ज़रूर कहें। बहुत से लोग इसे लगभग 7 जनवरी तक कहते हैं। जापान में हर साल का नाम एक जानवर पर भी होता है: 2027 भेड़ का साल है।"
    },
    words: [
      ["ことしも よろしく", "kotoshi mo yoroshiku", "I look forward to this year with you too", "इस साल भी साथ बना रहे"],
      ["がんじつ", "ganjitsu", "New Year's Day (January 1)", "नए साल का पहला दिन (1 जनवरी)"],
      ["ひつじどし", "hitsujidoshi", "Year of the Sheep", "भेड़ का साल"]
    ],
    panels: [
      {
        bg: "night",
        chars: [{ who: "arjun", x: 80, face: "r", pose: "wave", mood: "happy" }, { who: "ninja", x: 226, face: "l", pose: "shock", mood: "surprised" }],
        sfx: [{ text: "ゴーン", x: 152, y: 128, size: 22, rot: -8, color: "#f4d03f" }],
        say: [
          { to: 0, x: 78, y: 40, ja: "0じだ！\nよい\nおとしを！", ro: "Reiji da! Yoi otoshi o!", en: "Midnight! Yoi otoshi o!", hi: "12 बज गए! योइ ओतोशि ओ!", maxEm: 7 },
          { to: 1, x: 226, y: 40, ja: "それは\nきのう\nまで！", ro: "Sore wa kinō made!", en: "That was until yesterday!", hi: "वह तो कल तक था!", maxEm: 7 }
        ]
      },
      {
        bg: "japan",
        chars: [{ who: "arjun", x: 74, face: "r", pose: "stand", mood: "surprised" }, { who: "ninja", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 170, y: 42, ja: "きょうからは\n「あけまして\nおめでとう ございます」", ro: "Kyō kara wa \"akemashite omedetō gozaimasu\"", en: "From today, say:\n\"Akemashite\nomedetō gozaimasu\"", hi: "आज से कहो:\n\"आकेमाशिते\nओमेदेतो गोज़ाइमास\"", maxEm: 12 }]
      },
      {
        bg: "japan",
        fx: [{ t: "sparkle", x: 152, y: 140 }],
        chars: [{ who: "arjun", x: 78, face: "r", pose: "namaste", mood: "happy" }, { who: "priya", x: 228, face: "l", pose: "namaste", mood: "happy" }],
        say: [
          { to: 0, x: 78, y: 42, ja: "あけまして\nおめでとう\nございます！", ro: "Akemashite omedetō gozaimasu!", en: "Happy New Year!", hi: "नया साल मुबारक हो!", maxEm: 7 },
          { to: 1, x: 228, y: 42, ja: "ことしも\nよろしくね！", ro: "Kotoshi mo yoroshiku ne!", en: "To another good year!", hi: "इस साल भी साथ बना रहे!", maxEm: 7 }
        ]
      },
      {
        bg: "japan",
        fx: [{ t: "lines" }],
        chars: [{ who: "arjun", x: 66, face: "r", pose: "shock", mood: "surprised" }, { who: "cow", x: 238, face: "l", pose: "stand", mood: "happy" }],
        say: [
          { to: 0, x: 76, y: 42, ja: "ことしは\nひつじどし\nです！", ro: "Kotoshi wa hitsujidoshi desu!", en: "It's the Year of the Sheep!", hi: "यह भेड़ का साल है!", maxEm: 7 },
          { to: 1, x: 226, y: 42, ja: "じゃあ\nわたしも\nメェ〜！", ro: "Jā, watashi mo mē!", en: "Then I'm a sheep too! Baaa!", hi: "तो मैं भी भेड़ हूँ! में-में!", maxEm: 7 }
        ]
      }
    ]
  },
  {
    no: 26, date: "2027-01-02",
    title: { ja: "しちゃくしても いいですか？", en: "May I try this on?", hi: "क्या मैं इसे पहनकर देख सकता हूँ?" },
    key: { ja: "しちゃくしても いいですか", ro: "shichaku shite mo ii desu ka", en: "May I try this on? (clothes)", hi: "क्या मैं इसे पहनकर देख सकता/सकती हूँ? (कपड़े)" },
    point: {
      ja: "「しちゃく」は、かう まえに ふくを きて みる ことです。みせの ひとに「しちゃくしても いいですか」と きくと、しちゃくしつに あんないして くれます。くつを ぬいで はいる みせが おおいです。サイズが あわない ときは「もっと おおきいのは ありますか」と いいましょう。「〜ても いいですか」は、しごとでも つかえる べんりな いいかたです。れい：「ここに すわっても いいですか」。おしょうがつは「はつうり」で、やすく なる みせが おおいです。",
      en: "\"Shichaku\" means trying clothes on before you buy them. Ask the staff \"Shichaku shite mo ii desu ka?\" and they will show you to a fitting room. In many shops you take your shoes off before stepping in. If the size is wrong, say \"Motto ōkii no wa arimasu ka?\" (Do you have a bigger one?). \"~te mo ii desu ka\" (May I ~?) is handy at work too, for example \"Koko ni suwatte mo ii desu ka?\" (May I sit here?). Many shops have New Year sales called \"hatsu-uri\".",
      hi: "\"शिचाकु\" का मतलब है कपड़े ख़रीदने से पहले पहनकर देखना। दुकान के कर्मचारी से पूछिए \"शिचाकु शिते मो ई देस का?\" और वे आपको ट्रायल रूम तक ले जाएँगे। कई दुकानों में जूते उतारकर अंदर जाते हैं। साइज़ ठीक न हो तो कहिए \"मोत्तो ओकिई नो वा आरिमास का?\" (क्या इससे बड़ा है?)। \"~ते मो ई देस का\" (क्या मैं ~ सकता/सकती हूँ?) काम पर भी बहुत उपयोगी है, जैसे \"कोको नि सुवात्ते मो ई देस का?\" (क्या मैं यहाँ बैठ सकता/सकती हूँ?)। नए साल पर कई दुकानों में \"हात्सु-उरि\" नाम की सेल लगती है।"
    },
    words: [
      ["しちゃくしつ", "shichakushitsu", "fitting room", "ट्रायल रूम"],
      ["ぴったり", "pittari", "a perfect fit", "एकदम सही नाप"],
      ["はつうり", "hatsu-uri", "first sale of the New Year", "नए साल की पहली सेल"]
    ],
    panels: [
      {
        bg: "market",
        fx: [{ t: "sign", x: 154, y: 128, w: 78, text: "はつうり" }],
        chars: [{ who: "arjun", x: 76, face: "r", pose: "think", mood: "sweat" }, { who: "priya", x: 230, face: "l", pose: "point", mood: "happy" }],
        say: [
          { to: 0, x: 90, y: 42, ja: "この ふく、\nサイズは\nあうかな？", ro: "Kono fuku, saizu wa au kana?", en: "Will these clothes fit me?", hi: "क्या यह कपड़ा मुझे आएगा?", think: true, maxEm: 7 },
          { to: 1, x: 228, y: 42, ja: "きて\nみたら？", ro: "Kite mitara?", en: "Why not try them on?", hi: "पहनकर देख लो!", maxEm: 7 }
        ]
      },
      {
        bg: "market",
        chars: [{ who: "arjun", x: 74, face: "r", pose: "stand", mood: "surprised" }, { who: "priya", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 170, y: 42, ja: "みせの ひとに\n「しちゃくしても\nいいですか？」", ro: "Mise no hito ni \"shichaku shite mo ii desu ka?\"", en: "Ask the staff:\n\"Shichaku shite\nmo ii desu ka?\"", hi: "दुकानदार से पूछो:\n\"शिचाकु शिते\nमो ई देस का?\"", maxEm: 12 }]
      },
      {
        bg: "market",
        fx: [{ t: "sparkle", x: 152, y: 140 }],
        chars: [{ who: "arjun", x: 78, face: "r", pose: "point", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "happy" }],
        say: [
          { to: 0, x: 90, y: 42, ja: "しちゃく\nしても\nいいですか？", ro: "Shichaku shite mo ii desu ka?", en: "May I try this on?", hi: "क्या मैं इसे पहनकर देखूँ?", maxEm: 7 },
          { to: 1, x: 228, y: 42, ja: "はい、\nどうぞ！", ro: "Hai, dōzo!", en: "Yes, go ahead!", hi: "जी हाँ, ज़रूर!", maxEm: 7 }
        ]
      },
      {
        bg: "market",
        fx: [{ t: "lines" }],
        chars: [{ who: "ninja", x: 76, face: "r", pose: "stand", mood: "happy" }, { who: "ninja", x: 228, face: "l", pose: "shock", mood: "surprised" }],
        say: [
          { to: 0, x: 86, y: 42, ja: "アルジュン\nです！\nぴったり！", ro: "Arujun desu! Pittari!", en: "It's me, Arjun! Perfect fit!", hi: "मैं अर्जुन! एकदम फ़िट!", maxEm: 7 },
          { to: 1, x: 228, y: 42, ja: "それは\nわたしの\nふく！", ro: "Sore wa watashi no fuku!", en: "Those are MY clothes!", hi: "वे तो मेरे\nकपड़े हैं!", maxEm: 7 }
        ]
      }
    ]
  },
  {
    no: 27, date: "2027-01-03",
    title: { ja: "わすれものを しました", en: "I left something behind", hi: "मेरा सामान छूट गया" },
    key: { ja: "わすれものを しました", ro: "wasuremono o shimashita", en: "I left something behind.", hi: "मेरा सामान छूट गया है।" },
    point: {
      ja: "でんしゃや みせに ものを おいて きて しまった ときは、えきいんさんや みせの ひとに「わすれものを しました」と いいましょう。つぎに「でんしゃに かばんを わすれました」のように、「ばしょ＋に、もの＋を わすれました」と つたえます。いろ、おおきさ、のった じかんも いえると、さがしやすく なります。みちで なくした ときは、こうばん（ちかくの けいさつ）に いって ください。",
      en: "If you leave something on a train or in a shop, tell the staff \"Wasuremono o shimashita.\" Then say where and what: place + ni, thing + o wasuremashita, as in \"Densha ni kaban o wasuremashita\" (I left my bag on the train). It is easier to find if you can also say the color, the size and what time you got on. If you lost something on the street, go to a \"kōban\" (a small neighborhood police station).",
      hi: "ट्रेन या दुकान में कोई चीज़ छूट जाए, तो वहाँ के कर्मचारी से कहिए \"वासुरेमोनो ओ शिमाशिता\"। फिर बताइए कि कहाँ और क्या छूटा: जगह + नि, चीज़ + ओ वासुरेमाशिता। जैसे \"देंशा नि काबान ओ वासुरेमाशिता\" (मैं ट्रेन में बैग भूल गया/गई)। रंग, आकार और ट्रेन में चढ़ने का समय भी बता सकें, तो ढूँढना आसान हो जाता है। रास्ते में कुछ खो जाए, तो \"कोबान\" (पास की छोटी पुलिस चौकी) जाइए।"
    },
    words: [
      ["わすれもの", "wasuremono", "something left behind", "छूटा हुआ सामान"],
      ["かばん", "kaban", "bag", "बैग"],
      ["こうばん", "kōban", "neighborhood police station", "पुलिस चौकी"]
    ],
    panels: [
      {
        bg: "station",
        chars: [{ who: "arjun", x: 76, face: "r", pose: "shock", mood: "surprised" }, { who: "priya", x: 230, face: "l", pose: "stand", mood: "surprised" }],
        say: [
          { to: 0, x: 86, y: 42, ja: "でんしゃに\nかばんを\nわすれた！", ro: "Densha ni kaban o wasureta!", en: "I left my bag on the train!", hi: "मेरा बैग ट्रेन में छूट गया!", maxEm: 7 },
          { to: 1, x: 230, y: 42, ja: "えきいんさんに\nいおう！", ro: "Ekiin-san ni iō!", en: "Let's tell the staff!", hi: "स्टेशन स्टाफ़ को बताओ!", maxEm: 7 }
        ]
      },
      {
        bg: "station",
        chars: [{ who: "arjun", x: 74, face: "r", pose: "stand", mood: "sweat" }, { who: "priya", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 180, y: 42, ja: "こう いってね！\n「わすれものを\nしました」", ro: "Kō itte ne! \"Wasuremono o shimashita\"", en: "Say this:\n\"Wasuremono o\nshimashita\"", hi: "ऐसे कहो:\n\"वासुरेमोनो ओ\nशिमाशिता\"", maxEm: 11 }]
      },
      {
        bg: "station",
        fx: [{ t: "sign", x: 152, y: 188, w: 66, text: "かばん", front: true }],
        chars: [{ who: "arjun", x: 78, face: "r", pose: "stand", mood: "sweat" }, { who: "uncle", x: 228, face: "l", pose: "point", mood: "happy" }],
        say: [
          { to: 0, x: 96, y: 42, ja: "わすれものを\nしました！", ro: "Wasuremono o shimashita!", en: "I left something behind!", hi: "मेरा सामान छूट गया है!", maxEm: 7 },
          { to: 1, x: 228, y: 42, ja: "この\nかばん\nですか？", ro: "Kono kaban desu ka?", en: "Is it this bag?", hi: "क्या यही बैग है?", maxEm: 7 }
        ]
      },
      {
        bg: "station",
        fx: [{ t: "lines" }, { t: "sign", x: 228, y: 196, w: 96, text: "わすれもの", front: true }],
        chars: [{ who: "uncle", x: 74, face: "r", pose: "point", mood: "happy" }, { who: "ninja", x: 228, face: "l", pose: "stand", mood: "sweat" }],
        say: [
          { to: 0, x: 84, y: 42, ja: "この\nにんじゃも\nあなたの？", ro: "Kono ninja mo anata no?", en: "Is this ninja yours too?", hi: "यह निंजा भी आपका है?", maxEm: 7 },
          { to: 1, x: 228, y: 42, ja: "でんしゃで\nねて\nいました…", ro: "Densha de nete imashita...", en: "I fell asleep on the train...", hi: "मैं ट्रेन में सो गया था…", maxEm: 7 }
        ]
      }
    ]
  },
  {
    no: 28, date: "2027-01-04",
    title: { ja: "この でんしゃは とうきょうに いきますか？", en: "Does this train go to Tokyo?", hi: "क्या यह ट्रेन टोक्यो जाती है?" },
    key: { ja: "この でんしゃは とうきょうに いきますか", ro: "kono densha wa Tōkyō ni ikimasu ka", en: "Does this train go to Tokyo?", hi: "क्या यह ट्रेन टोक्यो जाती है?" },
    point: {
      ja: "のる まえに、えきいんさんや ちかくの ひとに「この でんしゃは ＋ えきの なまえ ＋ に いきますか」と ききましょう。バスでも「この バスは ○○に いきますか」と つかえます。はやい でんしゃ（きゅうこう、かいそくなど）は、ちいさい えきに とまらない ことが あります。しんぱいな ときは「○○に とまりますか」と きくと あんしんです。とちゅうで でんしゃを かえる ことは「のりかえ」と いいます。",
      en: "Before you get on, ask the station staff or someone nearby: \"Kono densha wa\" + station name + \"ni ikimasu ka?\" It works for buses too: \"Kono basu wa ... ni ikimasu ka?\" Fast trains (such as \"kyūkō\" and \"kaisoku\") may skip small stations, so to be safe you can ask \"... ni tomarimasu ka?\" (Does it stop at ...?). Changing trains on the way is called \"norikae\".",
      hi: "ट्रेन में चढ़ने से पहले स्टेशन के कर्मचारी या पास के किसी व्यक्ति से पूछिए: \"कोनो देंशा वा\" + स्टेशन का नाम + \"नि इकिमास का?\"। बस के लिए भी यही तरीका है: \"कोनो बासु वा ... नि इकिमास का?\"। तेज़ ट्रेनें (जैसे \"क्यूको\" और \"काइसोकु\") कई बार छोटे स्टेशनों पर नहीं रुकतीं। इसलिए पक्का करने के लिए पूछिए \"... नि तोमारिमास का?\" (क्या यह ... पर रुकती है?)। रास्ते में ट्रेन बदलने को \"नोरिकाए\" कहते हैं।"
    },
    words: [
      ["でんしゃ", "densha", "train", "ट्रेन"],
      ["とまります", "tomarimasu", "to stop", "रुकना"],
      ["のりかえ", "norikae", "changing trains", "ट्रेन बदलना"]
    ],
    panels: [
      {
        bg: "station",
        chars: [{ who: "arjun", x: 76, face: "r", pose: "think", mood: "sweat" }, { who: "priya", x: 230, face: "l", pose: "stand", mood: "happy" }],
        say: [
          { to: 0, x: 86, y: 42, ja: "とうきょうは\nどの\nでんしゃ？", ro: "Tōkyō wa dono densha?", en: "Which train goes to Tokyo?", hi: "टोक्यो वाली ट्रेन कौन सी है?", think: true, maxEm: 7 },
          { to: 1, x: 230, y: 42, ja: "きいて\nみよう！", ro: "Kiite miyō!", en: "Let's ask!", hi: "चलो, पूछते हैं!", maxEm: 7 }
        ]
      },
      {
        bg: "station",
        chars: [{ who: "arjun", x: 74, face: "r", pose: "stand", mood: "surprised" }, { who: "priya", x: 226, face: "l", pose: "point", mood: "happy" }],
        say: [{ to: 1, x: 170, y: 42, ja: "「この でんしゃは\nとうきょうに\nいきますか？」", ro: "\"Kono densha wa Tōkyō ni ikimasu ka?\"", en: "Say: \"Kono densha\nwa Tōkyō ni\nikimasu ka?\"", hi: "कहो: \"कोनो देंशा\nवा तोक्यो नि\nइकिमास का?\"", maxEm: 12 }]
      },
      {
        bg: "station",
        fx: [{ t: "sparkle", x: 152, y: 140 }],
        chars: [{ who: "arjun", x: 78, face: "r", pose: "point", mood: "happy" }, { who: "uncle", x: 228, face: "l", pose: "stand", mood: "happy" }],
        say: [
          { to: 0, x: 104, y: 42, fs: 15.5, ja: "この でんしゃは\nとうきょうに\nいきますか？", ro: "Kono densha wa Tōkyō ni ikimasu ka?", en: "Does this train go to Tokyo?", hi: "क्या यह ट्रेन टोक्यो जाती है?", maxEm: 8 },
          { to: 1, x: 244, y: 42, ja: "はい、\nいきます！", ro: "Hai, ikimasu!", en: "Yes, it does!", hi: "जी हाँ,\nजाती है!", maxEm: 6 }
        ]
      },
      {
        bg: "park",
        fx: [{ t: "lines" }],
        chars: [{ who: "ninja", x: 66, face: "r", pose: "point", mood: "happy" }, { who: "cow", x: 238, face: "l", pose: "stand", mood: "happy" }],
        say: [
          { to: 0, x: 84, y: 42, ja: "この うしは\nとうきょうに\nいきますか？", ro: "Kono ushi wa Tōkyō ni ikimasu ka?", en: "Does this cow go to Tokyo?", hi: "क्या यह गाय टोक्यो जाती है?", maxEm: 7 },
          { to: 1, x: 230, y: 42, ja: "いいえ、\nくさを たべに\nいきます！", ro: "Iie, kusa o tabe ni ikimasu!", en: "No, I'm going to eat grass!", hi: "नहीं, मैं घास खाने जा रही हूँ!", maxEm: 7 }
        ]
      }
    ]
  }
];
