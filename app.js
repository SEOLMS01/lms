(function () {
  "use strict";

  var UI = {
    ja: {
      siteTitle: "仕事の日本語",
      homeTitle: "日本で働くための日本語",
      homeLead: "レッスンを読んで、音声を聞いて、小テストに挑戦しましょう。",
      progress: "学習の進み具合",
      lessonsDone: "{n} / {t} レッスン完了",
      lesson: "レッスン",
      notStarted: "未学習",
      done: "完了",
      best: "最高点",
      back: "← レッスン一覧へ",
      phrases: "覚えるフレーズ",
      point: "ポイント",
      listen: "音声を聞く",
      startQuiz: "小テストを始める",
      quiz: "小テスト",
      submit: "答え合わせ",
      answerAll: "すべての問題に答えてください。",
      score: "あなたの点数",
      perfect: "満点です！すばらしい！",
      good: "合格です！よくできました。",
      tryAgain: "もう一度レッスンを見直しましょう。",
      retry: "もう一度挑戦",
      next: "次のレッスンへ",
      home: "レッスン一覧へ",
      reset: "学習記録をリセット",
      resetConfirm: "学習記録を消しますか？",
      noVoice: "この端末では音声が使えません。",
      footer: "無料の日本語学習サイト ・ 学習記録はこの端末のブラウザに保存されます"
    },
    en: {
      siteTitle: "Japanese for Work",
      homeTitle: "Japanese for Working in Japan",
      homeLead: "Read each lesson, listen to the audio, and try the quiz.",
      progress: "Your progress",
      lessonsDone: "{n} / {t} lessons completed",
      lesson: "Lesson",
      notStarted: "Not started",
      done: "Completed",
      best: "Best",
      back: "← All lessons",
      phrases: "Phrases to learn",
      point: "Tip",
      listen: "Listen",
      startQuiz: "Start the quiz",
      quiz: "Quiz",
      submit: "Check answers",
      answerAll: "Please answer all questions.",
      score: "Your score",
      perfect: "Perfect score! Excellent!",
      good: "You passed! Well done.",
      tryAgain: "Let's review the lesson and try again.",
      retry: "Try again",
      next: "Next lesson",
      home: "All lessons",
      reset: "Reset my progress",
      resetConfirm: "Delete your progress?",
      noVoice: "Audio is not available on this device.",
      footer: "Free Japanese learning site · Your progress is saved in this browser"
    },
    hi: {
      siteTitle: "काम की जापानी",
      homeTitle: "जापान में काम करने के लिए जापानी",
      homeLead: "पाठ पढ़ें, आवाज़ सुनें और क्विज़ हल करें।",
      progress: "आपकी प्रगति",
      lessonsDone: "{t} में से {n} पाठ पूरे",
      lesson: "पाठ",
      notStarted: "शुरू नहीं किया",
      done: "पूरा हुआ",
      best: "सर्वश्रेष्ठ",
      back: "← सभी पाठ",
      phrases: "सीखने वाले वाक्य",
      point: "सुझाव",
      listen: "सुनें",
      startQuiz: "क्विज़ शुरू करें",
      quiz: "क्विज़",
      submit: "उत्तर जाँचें",
      answerAll: "कृपया सभी प्रश्नों के उत्तर दें।",
      score: "आपका स्कोर",
      perfect: "पूरे अंक! बहुत बढ़िया!",
      good: "आप पास हो गए! शाबाश।",
      tryAgain: "पाठ को फिर से देखें और दोबारा कोशिश करें।",
      retry: "फिर से कोशिश करें",
      next: "अगला पाठ",
      home: "सभी पाठ",
      reset: "प्रगति रीसेट करें",
      resetConfirm: "क्या आप अपनी प्रगति मिटाना चाहते हैं?",
      noVoice: "इस डिवाइस पर आवाज़ उपलब्ध नहीं है।",
      footer: "मुफ़्त जापानी सीखने की साइट · आपकी प्रगति इसी ब्राउज़र में सेव होती है"
    }
  };

  var STORE_KEY = "lms-japanese-v1";
  var PASS_RATE = 0.8;
  var LESSONS = window.LESSONS || [];
  var app = document.getElementById("app");

  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE_KEY));
      if (s && typeof s === "object") return { lang: s.lang || null, scores: s.scores || {} };
    } catch (e) { /* ignore */ }
    return { lang: null, scores: {} };
  }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  function detectLang() {
    var langs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      var l = String(langs[i]).toLowerCase();
      if (l.indexOf("ja") === 0) return "ja";
      if (l.indexOf("hi") === 0) return "hi";
      if (l.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  var state = load();
  if (!state.lang || !UI[state.lang]) state.lang = detectLang();

  function t(key, vars) {
    var s = UI[state.lang][key] || UI.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }

  function tx(obj) {
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.en || obj.ja;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function isDone(id) {
    var s = state.scores[id];
    return s && s.best / s.total >= PASS_RATE;
  }

  // ---------- Speech ----------
  var jaVoice = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    var vs = window.speechSynthesis.getVoices();
    for (var i = 0; i < vs.length; i++) {
      if (/^ja/i.test(vs[i].lang)) { jaVoice = vs[i]; return; }
    }
  }
  if ("speechSynthesis" in window) {
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) { alert(t("noVoice")); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "ja-JP";
    u.rate = 0.85;
    if (jaVoice) u.voice = jaVoice;
    window.speechSynthesis.speak(u);
  }

  // ---------- Views ----------
  function renderHome() {
    var doneCount = LESSONS.filter(function (l) { return isDone(l.id); }).length;
    var pct = LESSONS.length ? Math.round(doneCount / LESSONS.length * 100) : 0;

    var cards = LESSONS.map(function (l, i) {
      var s = state.scores[l.id];
      var badge = isDone(l.id)
        ? '<span class="badge done">✓ ' + esc(t("done")) + " (" + s.best + "/" + s.total + ")</span>"
        : s
          ? '<span class="badge">' + esc(t("best")) + ": " + s.best + "/" + s.total + "</span>"
          : '<span class="badge">' + esc(t("notStarted")) + "</span>";
      return '<a class="card" href="#/lesson/' + encodeURIComponent(l.id) + '">' +
        '<div class="num">' + esc(t("lesson")) + " " + (i + 1) + "</div>" +
        '<div class="title">' + esc(tx(l.title)) + "</div>" +
        (state.lang !== "ja" ? '<div class="jp">' + esc(l.title.ja) + "</div>" : "") +
        "<div>" + esc(tx(l.summary)) + "</div>" + badge + "</a>";
    }).join("");

    app.innerHTML =
      "<h1>" + esc(t("homeTitle")) + "</h1>" +
      '<p class="lead">' + esc(t("homeLead")) + "</p>" +
      '<div class="progress-box"><strong>' + esc(t("progress")) + "</strong> · " +
      esc(t("lessonsDone", { n: doneCount, t: LESSONS.length })) +
      '<div class="bar"><span style="width:' + pct + '%"></span></div></div>' +
      '<div class="grid">' + cards + "</div>" +
      '<div class="actions"><button class="btn secondary" id="resetBtn">' + esc(t("reset")) + "</button></div>";

    document.getElementById("resetBtn").onclick = function () {
      if (confirm(t("resetConfirm"))) { state.scores = {}; save(); render(); }
    };
  }

  function renderLesson(lesson, index) {
    var phrases = lesson.phrases.map(function (p, i) {
      return '<div class="phrase">' +
        '<button class="speak" data-i="' + i + '" aria-label="' + esc(t("listen")) + '" title="' + esc(t("listen")) + '">🔊</button>' +
        '<div class="body">' +
        '<div class="ja" lang="ja">' + esc(p.ja) + "</div>" +
        '<div class="romaji">' + esc(p.romaji) + "</div>" +
        '<div class="meaning">' + esc(state.lang === "ja" ? p.en + " / " + p.hi : p[state.lang]) + "</div>" +
        '<div class="scene">' + esc(tx(p.scene)) + "</div>" +
        "</div></div>";
    }).join("");

    app.innerHTML =
      '<a class="back" href="#/">' + esc(t("back")) + "</a>" +
      '<div class="num" style="color:var(--red);font-weight:700">' + esc(t("lesson")) + " " + (index + 1) + "</div>" +
      "<h1>" + esc(tx(lesson.title)) + "</h1>" +
      '<p class="lead">' + esc(tx(lesson.summary)) + "</p>" +
      "<h2>" + esc(t("phrases")) + "</h2>" + phrases +
      '<div class="tip"><strong>💡 ' + esc(t("point")) + ":</strong> " + esc(tx(lesson.tip)) + "</div>" +
      '<div class="actions"><a class="btn" href="#/quiz/' + encodeURIComponent(lesson.id) + '">' + esc(t("startQuiz")) + "</a></div>";

    Array.prototype.forEach.call(app.querySelectorAll(".speak"), function (b) {
      b.onclick = function () { speak(lesson.phrases[+b.getAttribute("data-i")].ja); };
    });
  }

  function renderQuiz(lesson, index) {
    var answers = new Array(lesson.quiz.length);

    var qs = lesson.quiz.map(function (q, qi) {
      var choices = q.choices.map(function (c, ci) {
        return '<button class="choice" data-q="' + qi + '" data-c="' + ci + '">' +
          String.fromCharCode(97 + ci) + ") " + esc(tx(c)) + "</button>";
      }).join("");
      return '<div class="question"><div class="q">Q' + (qi + 1) + ". " + esc(tx(q.q)) + "</div>" + choices + "</div>";
    }).join("");

    app.innerHTML =
      '<a class="back" href="#/lesson/' + encodeURIComponent(lesson.id) + '">← ' + esc(tx(lesson.title)) + "</a>" +
      "<h1>" + esc(t("quiz")) + ": " + esc(tx(lesson.title)) + "</h1>" +
      qs +
      '<p id="msg" style="color:var(--ng)"></p>' +
      '<div class="actions"><button class="btn" id="submitBtn">' + esc(t("submit")) + "</button></div>" +
      '<div id="result"></div>';

    var buttons = app.querySelectorAll(".choice");
    Array.prototype.forEach.call(buttons, function (b) {
      b.onclick = function () {
        var qi = +b.getAttribute("data-q");
        answers[qi] = +b.getAttribute("data-c");
        Array.prototype.forEach.call(app.querySelectorAll('.choice[data-q="' + qi + '"]'), function (x) {
          x.classList.toggle("selected", x === b);
        });
      };
    });

    document.getElementById("submitBtn").onclick = function () {
      for (var i = 0; i < answers.length; i++) {
        if (answers[i] === undefined) { document.getElementById("msg").textContent = t("answerAll"); return; }
      }
      document.getElementById("msg").textContent = "";
      var score = 0;
      lesson.quiz.forEach(function (q, qi) { if (answers[qi] === q.answer) score++; });
      Array.prototype.forEach.call(buttons, function (b) {
        var qi = +b.getAttribute("data-q"), ci = +b.getAttribute("data-c");
        b.disabled = true;
        b.classList.remove("selected");
        if (ci === lesson.quiz[qi].answer) b.classList.add("correct");
        else if (ci === answers[qi]) b.classList.add("wrong");
      });

      var total = lesson.quiz.length;
      var prev = state.scores[lesson.id];
      state.scores[lesson.id] = { best: Math.max(score, prev ? prev.best : 0), total: total };
      save();

      var passed = score / total >= PASS_RATE;
      var msg = score === total ? t("perfect") : passed ? t("good") : t("tryAgain");
      var next = LESSONS[index + 1];
      document.getElementById("submitBtn").style.display = "none";
      document.getElementById("result").innerHTML =
        '<div class="result"><div>' + esc(t("score")) + '</div><div class="score">' + score + " / " + total + "</div>" +
        "<p>" + esc(msg) + "</p>" +
        '<div class="actions" style="justify-content:center">' +
        '<a class="btn secondary" href="#/quiz/' + encodeURIComponent(lesson.id) + '" id="retryBtn">' + esc(t("retry")) + "</a>" +
        (next ? '<a class="btn" href="#/lesson/' + encodeURIComponent(next.id) + '">' + esc(t("next")) + "</a>"
              : '<a class="btn" href="#/">' + esc(t("home")) + "</a>") +
        "</div></div>";
      document.getElementById("retryBtn").onclick = function (e) { e.preventDefault(); render(); window.scrollTo(0, 0); };
      document.getElementById("result").scrollIntoView({ behavior: "smooth" });
    };
  }

  function findLesson(id) {
    for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return i;
    return -1;
  }

  function render() {
    document.documentElement.lang = state.lang;
    document.getElementById("siteTitle").textContent = t("siteTitle");
    document.getElementById("footerText").textContent = t("footer");
    document.title = t("siteTitle") + " | Japanese for Work";
    Array.prototype.forEach.call(document.querySelectorAll(".langs button"), function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === state.lang);
    });

    var parts = (location.hash.replace(/^#\/?/, "") || "").split("/");
    var idx = parts[1] ? findLesson(decodeURIComponent(parts[1])) : -1;
    if (parts[0] === "lesson" && idx >= 0) renderLesson(LESSONS[idx], idx);
    else if (parts[0] === "quiz" && idx >= 0) renderQuiz(LESSONS[idx], idx);
    else renderHome();
  }

  Array.prototype.forEach.call(document.querySelectorAll(".langs button"), function (b) {
    b.onclick = function () { state.lang = b.getAttribute("data-lang"); save(); render(); };
  });

  window.addEventListener("hashchange", function () { render(); window.scrollTo(0, 0); });
  render();
})();
