// 習熟度テスト / Proficiency test / दक्षता परीक्षा
// section: kana（文字） / vocab（ことば） / grammar（文法） / work（職場の会話）
window.PROFICIENCY_TEST = {
  id: "level-check-1",
  title: { ja: "日本語 習熟度テスト", en: "Japanese Proficiency Test", hi: "जापानी दक्षता परीक्षा" },
  sections: {
    kana: { ja: "文字", en: "Kana", hi: "लिपि" },
    vocab: { ja: "ことば", en: "Vocabulary", hi: "शब्दावली" },
    grammar: { ja: "文法", en: "Grammar", hi: "व्याकरण" },
    work: { ja: "職場の会話", en: "Workplace talk", hi: "कार्यस्थल बातचीत" }
  },
  // 正解数による判定 / Level by number of correct answers
  levels: [
    { min: 0,  id: 1, name: { ja: "レベル1 入門", en: "Level 1 Starter", hi: "स्तर 1 शुरुआती" },
      advice: { ja: "ひらがなと「職場のあいさつ」から始めましょう。", en: "Start with hiragana and \"Workplace Greetings\".", hi: "हिरागाना और \"कार्यस्थल पर अभिवादन\" से शुरू करें।" } },
    { min: 6,  id: 2, name: { ja: "レベル2 初級", en: "Level 2 Beginner", hi: "स्तर 2 प्रारंभिक" },
      advice: { ja: "全レッスンを順番に学び、動画で発音を確認しましょう。", en: "Study all lessons in order and check pronunciation with the videos.", hi: "सभी पाठ क्रम से पढ़ें और वीडियो से उच्चारण जाँचें।" } },
    { min: 11, id: 3, name: { ja: "レベル3 初中級", en: "Level 3 Elementary", hi: "स्तर 3 प्राथमिक" },
      advice: { ja: "職場の会話を中心に、ていねいな言い方を練習しましょう。", en: "Focus on workplace talk and polite expressions.", hi: "कार्यस्थल की बातचीत और विनम्र भाषा का अभ्यास करें।" } },
    { min: 16, id: 4, name: { ja: "レベル4 中級", en: "Level 4 Intermediate", hi: "स्तर 4 मध्यम" },
      advice: { ja: "よくできています。敬語や JLPT N4〜N3 の学習に進みましょう。", en: "Great work. Move on to keigo and JLPT N4–N3 study.", hi: "बहुत बढ़िया। अब कीगो और JLPT N4–N3 की पढ़ाई करें।" } }
  ],
  questions: [
    // --- 文字 kana ---
    { s: "kana", q: { ja: "「あ」の読み方は？", en: "How do you read \"あ\"?", hi: "\"あ\" कैसे पढ़ते हैं?" }, choices: ["a", "o", "i"], answer: 0 },
    { s: "kana", q: { ja: "「し」の読み方は？", en: "How do you read \"し\"?", hi: "\"し\" कैसे पढ़ते हैं?" }, choices: ["tsu", "shi", "no"], answer: 1 },
    { s: "kana", q: { ja: "「ありがとう」をローマ字で書くと？", en: "\"ありがとう\" in romaji is…", hi: "\"ありがとう\" रोमाजी में…" }, choices: ["arigatō", "arimasu", "aisatsu"], answer: 0 },
    { s: "kana", q: { ja: "カタカナの「インド」はどれ？", en: "Which is \"India\" in katakana?", hi: "काताकाना में \"भारत (Indo)\" कौन सा है?" }, choices: ["インク", "インド", "イント"], answer: 1 },
    { s: "kana", q: { ja: "「おちゃ」の読み方は？", en: "How do you read \"おちゃ\"?", hi: "\"おちゃ\" कैसे पढ़ते हैं?" }, choices: ["ochiya", "ocha", "ochā"], answer: 1 },
    // --- ことば vocab ---
    { s: "vocab", q: { ja: "「しごと」の意味は？", en: "What does \"shigoto\" mean?", hi: "\"shigoto\" का अर्थ?" },
      choices: [{ ja: "仕事", en: "Work / job", hi: "काम / नौकरी" }, { ja: "休み", en: "Holiday", hi: "छुट्टी" }, { ja: "食事", en: "Meal", hi: "भोजन" }], answer: 0 },
    { s: "vocab", q: { ja: "「きゅうけい」の意味は？", en: "What does \"kyūkei\" mean?", hi: "\"kyūkei\" का अर्थ?" },
      choices: [{ ja: "残業", en: "Overtime", hi: "ओवरटाइम" }, { ja: "休憩", en: "Break", hi: "विश्राम" }, { ja: "会議", en: "Meeting", hi: "बैठक" }], answer: 1 },
    { s: "vocab", q: { ja: "「あぶない」の意味は？", en: "What does \"abunai\" mean?", hi: "\"abunai\" का अर्थ?" },
      choices: [{ ja: "おいしい", en: "Delicious", hi: "स्वादिष्ट" }, { ja: "うれしい", en: "Happy", hi: "खुश" }, { ja: "危険", en: "Dangerous", hi: "खतरनाक" }], answer: 2 },
    { s: "vocab", q: { ja: "「あした」の意味は？", en: "What does \"ashita\" mean?", hi: "\"ashita\" का अर्थ?" },
      choices: [{ ja: "昨日", en: "Yesterday", hi: "कल (बीता)" }, { ja: "明日", en: "Tomorrow", hi: "कल (आने वाला)" }, { ja: "今日", en: "Today", hi: "आज" }], answer: 1 },
    { s: "vocab", q: { ja: "「9じ」の読み方は？", en: "How do you say \"9:00\" (9ji)?", hi: "\"9 बजे\" (9ji) कैसे बोलते हैं?" }, choices: ["きゅうじ", "くじ", "ここのじ"], answer: 1 },
    // --- 文法 grammar ---
    { s: "grammar", q: { ja: "わたし ___ ラージです。", en: "Watashi ___ Rāji desu.", hi: "Watashi ___ Rāji desu." }, choices: ["を", "は", "に"], answer: 1 },
    { s: "grammar", q: { ja: "インド ___ きました。", en: "Indo ___ kimashita. (I came from India)", hi: "Indo ___ kimashita. (मैं भारत से आया)" }, choices: ["から", "を", "で"], answer: 0 },
    { s: "grammar", q: { ja: "にほんご ___ べんきょうします。", en: "Nihongo ___ benkyō shimasu.", hi: "Nihongo ___ benkyō shimasu." }, choices: ["が", "へ", "を"], answer: 2 },
    { s: "grammar", q: { ja: "「たべます」の過去形は？", en: "Past tense of \"tabemasu\"?", hi: "\"tabemasu\" का भूतकाल?" }, choices: ["たべません", "たべました", "たべましょう"], answer: 1 },
    { s: "grammar", q: { ja: "「ここで まって ___。」（ていねいなお願い）", en: "\"Koko de matte ___.\" (polite request)", hi: "\"Koko de matte ___.\" (विनम्र अनुरोध)" }, choices: ["ください", "ました", "です"], answer: 0 },
    // --- 職場の会話 work ---
    { s: "work", q: { ja: "朝、職場で最初に言う言葉は？", en: "What do you say first at work in the morning?", hi: "सुबह काम पर सबसे पहले क्या कहेंगे?" }, choices: ["こんばんは", "おはようございます", "おやすみなさい"], answer: 1 },
    { s: "work", q: { ja: "上司の話が聞き取れませんでした。", en: "You couldn't catch what your boss said.", hi: "बॉस की बात सुनाई नहीं दी।" }, choices: ["わかりました", "もう一度 おねがいします", "お疲れ様です"], answer: 1 },
    { s: "work", q: { ja: "仕事でミスをしました。まず何と言いますか？", en: "You made a mistake at work. What do you say first?", hi: "काम में गलती हो गई। पहले क्या कहेंगे?" }, choices: ["もうしわけ ありません", "よろしく おねがいします", "いただきます"], answer: 0 },
    { s: "work", q: { ja: "仕事が終わって、同僚より先に帰ります。", en: "You finish work and leave before your coworkers.", hi: "काम खत्म करके सहकर्मियों से पहले जा रहे हैं।" }, choices: ["いってきます", "お先に 失礼します", "ただいま"], answer: 1 },
    { s: "work", q: { ja: "「ほうれんそう」で大切なことは？", en: "What does \"hōrensō\" teach at work?", hi: "\"hōrensō\" काम पर क्या सिखाता है?" },
      choices: [{ ja: "報告・連絡・相談をする", en: "Report, contact and consult", hi: "रिपोर्ट, सूचना और सलाह देना" }, { ja: "野菜を食べる", en: "Eat vegetables", hi: "सब्ज़ियाँ खाना" }, { ja: "一人で決める", en: "Decide alone", hi: "अकेले फ़ैसला करना" }], answer: 0 }
  ]
};
