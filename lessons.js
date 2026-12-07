// 教材データ / Lesson data / पाठ डेटा
// 新しいレッスンはこの配列に追加してください。
// Add new lessons to this array.
window.LESSONS = [
  {
    id: "greetings",
    title: { ja: "職場のあいさつ", en: "Workplace Greetings", hi: "कार्यस्थल पर अभिवादन" },
    summary: {
      ja: "毎日の仕事で必ず使うあいさつを覚えます。",
      en: "Learn the greetings you will use every day at work.",
      hi: "काम पर हर दिन इस्तेमाल होने वाले अभिवादन सीखें।"
    },
    phrases: [
      { ja: "おはようございます", romaji: "ohayō gozaimasu", en: "Good morning", hi: "सुप्रभात",
        scene: { ja: "朝、最初に会ったとき", en: "When you first meet someone in the morning", hi: "सुबह किसी से पहली बार मिलने पर" } },
      { ja: "よろしくお願いします", romaji: "yoroshiku onegaishimasu", en: "I look forward to working with you", hi: "आपके साथ काम करने के लिए उत्सुक हूँ",
        scene: { ja: "自己紹介や、仕事を頼むとき", en: "After introducing yourself, or when asking for help", hi: "अपना परिचय देने के बाद या मदद माँगते समय" } },
      { ja: "お疲れ様です", romaji: "otsukaresama desu", en: "Thank you for your hard work", hi: "आपकी मेहनत के लिए धन्यवाद",
        scene: { ja: "職場で同僚に会ったとき", en: "When you see a coworker at work", hi: "काम पर सहकर्मी से मिलने पर" } },
      { ja: "すみません", romaji: "sumimasen", en: "Excuse me / I'm sorry", hi: "माफ़ कीजिए",
        scene: { ja: "呼びかけるとき、謝るとき", en: "To get attention, or to apologize", hi: "ध्यान खींचने या माफ़ी माँगने के लिए" } },
      { ja: "ありがとうございます", romaji: "arigatō gozaimasu", en: "Thank you very much", hi: "बहुत धन्यवाद",
        scene: { ja: "お礼を言うとき", en: "To say thank you", hi: "धन्यवाद कहने के लिए" } },
      { ja: "わかりました", romaji: "wakarimashita", en: "I understand", hi: "मैं समझ गया / समझ गई",
        scene: { ja: "指示を受けたとき", en: "When you receive instructions", hi: "निर्देश मिलने पर" } },
      { ja: "お先に失礼します", romaji: "osaki ni shitsurei shimasu", en: "Excuse me for leaving first", hi: "मैं पहले जा रहा / रही हूँ",
        scene: { ja: "自分が先に帰るとき", en: "When you leave work before others", hi: "जब आप दूसरों से पहले घर जाते हैं" } }
    ],
    tip: {
      ja: "「お疲れ様です」は仕事終わりだけでなく、一日中使えます。",
      en: "In Japan, \"otsukaresama desu\" is used all day at work, not only at the end of the day.",
      hi: "जापान में \"otsukaresama desu\" पूरे दिन काम पर इस्तेमाल होता है, सिर्फ़ शाम को नहीं।"
    },
    quiz: [
      { q: { ja: "朝、会社で上司に会いました。何と言いますか？", en: "You meet your boss in the morning. What do you say?", hi: "सुबह ऑफिस में बॉस से मिले। आप क्या कहेंगे?" },
        choices: ["おやすみなさい", "おはようございます", "さようなら"], answer: 1 },
      { q: { ja: "上司から指示を受けました。何と言いますか？", en: "Your boss gives you instructions. What do you say?", hi: "बॉस ने निर्देश दिए। आप क्या कहेंगे?" },
        choices: ["すみません", "お先に失礼します", "わかりました"], answer: 2 },
      { q: { ja: "自分が先に帰ります。何と言いますか？", en: "You leave work before others. What do you say?", hi: "आप सबसे पहले घर जा रहे हैं। आप क्या कहेंगे?" },
        choices: ["お先に失礼します", "よろしくお願いします", "おはようございます"], answer: 0 },
      { q: { ja: "初日の自己紹介の最後に言う言葉は？", en: "What do you say at the end of your self-introduction on the first day?", hi: "पहले दिन परिचय के अंत में क्या कहेंगे?" },
        choices: ["ありがとうございます", "よろしくお願いします", "わかりました"], answer: 1 },
      { q: { ja: "「すみません」の意味は？", en: "What does \"sumimasen\" mean?", hi: "\"sumimasen\" का अर्थ क्या है?" },
        choices: [
          { ja: "おはよう", en: "Good morning", hi: "सुप्रभात" },
          { ja: "失礼します・ごめんなさい", en: "Excuse me / I'm sorry", hi: "माफ़ कीजिए" },
          { ja: "わかりました", en: "I understand", hi: "मैं समझ गया" }
        ], answer: 1 }
    ]
  },
  {
    id: "self-intro",
    title: { ja: "自己紹介", en: "Self-Introduction", hi: "अपना परिचय" },
    summary: {
      ja: "名前・出身・仕事を日本語で言えるようにします。",
      en: "Say your name, where you are from, and your job in Japanese.",
      hi: "जापानी में अपना नाम, देश और काम बताना सीखें।"
    },
    phrases: [
      { ja: "はじめまして", romaji: "hajimemashite", en: "Nice to meet you", hi: "आपसे मिलकर खुशी हुई",
        scene: { ja: "初めて会った人に最初に言う", en: "The first thing you say to someone new", hi: "किसी नए व्यक्ति से पहली बार मिलने पर" } },
      { ja: "わたしは ラージ です", romaji: "watashi wa Rāji desu", en: "I am Raj", hi: "मैं राज हूँ",
        scene: { ja: "「ラージ」を自分の名前に変えて言う", en: "Replace \"Raj\" with your own name", hi: "\"राज\" की जगह अपना नाम बोलें" } },
      { ja: "インドから きました", romaji: "Indo kara kimashita", en: "I came from India", hi: "मैं भारत से आया / आई हूँ",
        scene: { ja: "出身の国を伝える", en: "To say which country you are from", hi: "अपना देश बताने के लिए" } },
      { ja: "かいごの しごとを します", romaji: "kaigo no shigoto o shimasu", en: "I work in caregiving", hi: "मैं देखभाल (केयरगिविंग) का काम करता / करती हूँ",
        scene: { ja: "「かいご」を自分の仕事に変えて言う", en: "Replace \"kaigo\" with your job", hi: "\"kaigo\" की जगह अपना काम बोलें" } },
      { ja: "にほんごを べんきょうしています", romaji: "nihongo o benkyō shite imasu", en: "I am studying Japanese", hi: "मैं जापानी सीख रहा / रही हूँ",
        scene: { ja: "日本語を勉強中だと伝える", en: "To say you are learning Japanese", hi: "यह बताने के लिए कि आप जापानी सीख रहे हैं" } },
      { ja: "どうぞ よろしく おねがいします", romaji: "dōzo yoroshiku onegaishimasu", en: "Pleased to work with you", hi: "कृपया मेरा साथ दें",
        scene: { ja: "自己紹介の最後に言う", en: "At the end of your introduction", hi: "परिचय के अंत में" } }
    ],
    tip: {
      ja: "自己紹介のときは、最初と最後に軽くおじぎをすると、とても良い印象になります。",
      en: "Bow slightly at the start and end of your introduction. It makes a very good impression.",
      hi: "परिचय की शुरुआत और अंत में हल्का सा झुकें (おじぎ)। इससे बहुत अच्छा प्रभाव पड़ता है।"
    },
    quiz: [
      { q: { ja: "初めて会った人に最初に言う言葉は？", en: "What do you say first when you meet someone new?", hi: "नए व्यक्ति से मिलने पर सबसे पहले क्या कहेंगे?" },
        choices: ["はじめまして", "お先に失礼します", "わかりました"], answer: 0 },
      { q: { ja: "「インドから きました」の意味は？", en: "What does \"Indo kara kimashita\" mean?", hi: "\"Indo kara kimashita\" का अर्थ क्या है?" },
        choices: [
          { ja: "インドへ行きます", en: "I will go to India", hi: "मैं भारत जाऊँगा" },
          { ja: "インドから来ました", en: "I came from India", hi: "मैं भारत से आया हूँ" },
          { ja: "インドが好きです", en: "I like India", hi: "मुझे भारत पसंद है" }
        ], answer: 1 },
      { q: { ja: "「わたしは ___ です」の ___ に入るのは？", en: "What goes in the blank: \"watashi wa ___ desu\"?", hi: "\"watashi wa ___ desu\" में खाली जगह में क्या आएगा?" },
        choices: [
          { ja: "自分の名前", en: "Your name", hi: "आपका नाम" },
          { ja: "今日の天気", en: "Today's weather", hi: "आज का मौसम" },
          { ja: "時間", en: "The time", hi: "समय" }
        ], answer: 0 },
      { q: { ja: "「にほんごを べんきょうしています」の意味は？", en: "What does \"nihongo o benkyō shite imasu\" mean?", hi: "\"nihongo o benkyō shite imasu\" का अर्थ क्या है?" },
        choices: [
          { ja: "日本語を教えています", en: "I teach Japanese", hi: "मैं जापानी पढ़ाता हूँ" },
          { ja: "日本語がわかりません", en: "I don't understand Japanese", hi: "मुझे जापानी नहीं आती" },
          { ja: "日本語を勉強しています", en: "I am studying Japanese", hi: "मैं जापानी सीख रहा हूँ" }
        ], answer: 2 }
    ]
  },
  {
    id: "work-phrases",
    title: { ja: "仕事でよく使う言葉", en: "Useful Phrases at Work", hi: "काम पर उपयोगी वाक्य" },
    summary: {
      ja: "わからないとき、確認したいとき、安全のための言葉を覚えます。",
      en: "Phrases for when you don't understand, need to check, or stay safe.",
      hi: "समझ न आने, पुष्टि करने और सुरक्षा के लिए वाक्य सीखें।"
    },
    phrases: [
      { ja: "もう一度 おねがいします", romaji: "mō ichido onegaishimasu", en: "One more time, please", hi: "कृपया एक बार फिर से बोलिए",
        scene: { ja: "聞き取れなかったとき", en: "When you didn't catch what was said", hi: "जब बात सुनाई या समझ न आए" } },
      { ja: "ゆっくり おねがいします", romaji: "yukkuri onegaishimasu", en: "Slowly, please", hi: "कृपया धीरे बोलिए",
        scene: { ja: "話すのが速いとき", en: "When someone speaks too fast", hi: "जब कोई बहुत तेज़ बोले" } },
      { ja: "これで いいですか", romaji: "kore de ii desu ka", en: "Is this OK?", hi: "क्या यह ठीक है?",
        scene: { ja: "やり方が正しいか確認するとき", en: "To check if you are doing it right", hi: "यह जाँचने के लिए कि काम सही है या नहीं" } },
      { ja: "おしえて ください", romaji: "oshiete kudasai", en: "Please teach me", hi: "कृपया मुझे सिखाइए",
        scene: { ja: "やり方がわからないとき", en: "When you don't know how to do something", hi: "जब कोई काम करना न आए" } },
      { ja: "あぶない！", romaji: "abunai!", en: "Danger! / Watch out!", hi: "खतरा! / सावधान!",
        scene: { ja: "危険を知らせるとき（大きな声で）", en: "To warn of danger (say it loudly)", hi: "खतरे की चेतावनी देने के लिए (ज़ोर से)" } },
      { ja: "きゅうけい", romaji: "kyūkei", en: "Break (rest time)", hi: "विश्राम / ब्रेक",
        scene: { ja: "休み時間のこと", en: "Rest time during work", hi: "काम के बीच आराम का समय" } },
      { ja: "ほうれんそう", romaji: "hōrensō", en: "Report, contact, consult", hi: "रिपोर्ट, सूचना, सलाह",
        scene: { ja: "報告・連絡・相談。日本の職場でとても大切", en: "Very important in Japanese workplaces", hi: "जापानी कार्यस्थल में बहुत ज़रूरी" } }
    ],
    tip: {
      ja: "わからないときは、そのままにせず「もう一度おねがいします」と聞きましょう。質問することは失礼ではありません。",
      en: "If you don't understand, don't stay silent. Say \"mō ichido onegaishimasu\". Asking questions is not rude in Japan.",
      hi: "अगर समझ न आए तो चुप न रहें। \"mō ichido onegaishimasu\" कहें। जापान में सवाल पूछना असभ्य नहीं है।"
    },
    quiz: [
      { q: { ja: "相手の話が聞き取れませんでした。何と言いますか？", en: "You didn't catch what someone said. What do you say?", hi: "आपको बात सुनाई नहीं दी। आप क्या कहेंगे?" },
        choices: ["もう一度 おねがいします", "お疲れ様です", "はじめまして"], answer: 0 },
      { q: { ja: "危険を見つけました。何と言いますか？", en: "You see danger. What do you say?", hi: "आपको खतरा दिखा। आप क्या कहेंगे?" },
        choices: ["きゅうけい", "あぶない！", "ありがとうございます"], answer: 1 },
      { q: { ja: "「これで いいですか」はいつ使いますか？", en: "When do you use \"kore de ii desu ka\"?", hi: "\"kore de ii desu ka\" कब इस्तेमाल करते हैं?" },
        choices: [
          { ja: "帰るとき", en: "When leaving work", hi: "घर जाते समय" },
          { ja: "やり方が正しいか確認するとき", en: "To check if you are doing it right", hi: "काम सही है या नहीं, यह जाँचने के लिए" },
          { ja: "朝のあいさつ", en: "As a morning greeting", hi: "सुबह के अभिवादन में" }
        ], answer: 1 },
      { q: { ja: "「ほうれんそう」とは何ですか？", en: "What is \"hōrensō\" at work?", hi: "काम पर \"hōrensō\" क्या है?" },
        choices: [
          { ja: "野菜の名前だけ", en: "Only a vegetable name", hi: "सिर्फ़ एक सब्ज़ी का नाम" },
          { ja: "休み時間", en: "Break time", hi: "ब्रेक का समय" },
          { ja: "報告・連絡・相談", en: "Report, contact, consult", hi: "रिपोर्ट, सूचना, सलाह" }
        ], answer: 2 }
    ]
  }
];
