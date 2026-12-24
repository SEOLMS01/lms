(function () {
  "use strict";

  // ======================================================================
  // UI text
  // ======================================================================
  var UI = {
    ja: {
      navHome: "ホーム", navLessons: "レッスン", navVideos: "動画", navTest: "テスト", navGame: "ゲーム", navManga: "漫画", navMy: "マイページ", navAdmin: "管理",
      heroTitle: "「ナマステ」から「こんにちは」へ！",
      heroLead: "日本語ができれば、日本での仕事も、アニメも、旅も、もっと楽しくなる。1日5分、スマホで楽しく学んで、日本で働く夢をかなえよう！無料・日本語／English／हिन्दी 対応。",
      start: "学習をはじめる", login: "ログイン", logout: "ログアウト", continueLearning: "続きから学ぶ",
      fLessons: "レッスン", fLessonsD: "職場で使うフレーズを音声つきで", fVideos: "動画", fVideosD: "YouTubeの無料動画で学ぶ",
      fTest: "習熟度テスト", fTestD: "今の日本語レベルがわかる", fNews: "今日のニュース", fNewsD: "インドと日本の今日の話題", fManga: "一日一話 四コマ漫画", fMangaD: "忍者とインドで楽しく日本語", fGame: "ミニゲーム", fGameD: "60秒で楽しく覚える", fMy: "学習記録", fMyD: "レベルと進み具合を管理",
      howTitle: "使い方", how1: "Googleアカウントまたはメールアドレスでログイン", how2: "習熟度テストで今のレベルを確認", how3: "レッスンと動画で学習し、小テストに合格", how4: "もう一度テストを受けて、成長を確認",
      emOr: "または",
      emEmail: "メールアドレス",
      emPass: "パスワード",
      emPassHelp: "8文字以上。ほかのサービスとは別のパスワードにしてください。",
      emLogin: "メールアドレスでログイン",
      emRegister: "登録して確認メールを受け取る",
      emToRegister: "はじめての方：メールアドレスで新規登録",
      emToLogin: "登録済みの方：ログイン",
      emForgot: "パスワードを忘れた方",
      emReset: "再設定メールを送る",
      emResetSent: "登録があるアドレスの場合、パスワード再設定のメールが届きます。",
      emBadEmail: "メールアドレスを正しく入力してください。",
      emWeak: "パスワードは8文字以上にしてください。",
      emBadLogin: "メールアドレスまたはパスワードが違います。はじめての方は新規登録をしてください。",
      emInUse: "このメールアドレスは登録済みです。ログインするか、パスワードを再設定してください。",
      emTooMany: "試行回数が多すぎます。しばらく待ってからお試しください。",
      emOff: "メールアドレスでのログインは現在使えません。",
      emVerifyTitle: "メールをご確認ください",
      emVerifyLead: "{e} に確認メールを送りました。メールのリンクを押したあと、この画面に戻って下のボタンを押してください。届かない場合は迷惑メールフォルダもご確認ください。",
      emVerified: "リンクを押しました（続ける）",
      emResend: "確認メールを再送する",
      emSent: "確認メールを送りました。",
      emSendFail: "メールを送れませんでした。しばらく待ってから再送してください。",
      emNotYet: "まだ確認できていません。メールのリンクを押してください。",
      emOther: "別のアカウントでログイン",
      adLoginTitle: "管理者ログイン", adLoginLead: "管理者専用の入口です。会社から案内されたアカウントで登録・ログインしてください。",
      adToRegister: "はじめての方：管理者アカウントを登録", adLearner: "受講者の方はこちら",
      adNotTitle: "管理者として登録されていません", adNotLead: "{e} には管理画面を見る権限がありません。管理者の方は、担当者に権限の追加を依頼してください。",
      amTitle: "管理者一覧（追加・削除）", amLead: "この欄は人材紹介部の担当者だけに表示されます。追加した管理者は、受講者の記録とログイン・訪問の履歴を見られます。担当者は、ここからは削除できません。",
      amCount: "管理者 {n}名", amRole: "区分", amOwner: "担当者", amViewer: "管理者（見るだけ）", amState: "登録", amReg: "登録済み", amUnreg: "未登録", amFixed: "削除不可",
      amAdd: "追加", amDo: "追加する", amCancel: "やめる", amDel: "削除", amDelDo: "削除する", amNone: "追加された管理者はまだいません。",
      amAsk: "{e} を管理者に追加しますか？受講者の氏名・メールアドレス・IPアドレスなどが見られるようになります。", amDomain: "会社とは別のドメインのアドレスです。つづりをご確認ください。",
      amAskDel: "{e} を管理者から外しますか？受講者としてのアカウントと学習記録は残ります。",
      amAdded: "{e} を追加しました。ご本人に、次のページからの登録・ログインをご案内ください。", amDeleted: "{e} を管理者から外しました。",
      amDup: "このメールアドレスは追加済みです。", amErr: "変更できませんでした。もう一度お試しください。", amBy: "追加した人", amAt: "追加した日時",
      amLog: "変更の記録", amWho: "操作した人", amWhat: "内容", amLogAdd: "追加", amLogDel: "削除",
      loginTitle: "ログイン", loginLead: "学習記録を保存するためにログインしてください。",
      loginGoogle: "Googleでログイン", demoNotice: "お試しモードです。記録はこの端末のブラウザだけに保存されます。",
      yourName: "お名前", namePh: "例：Raj Kumar", enter: "はじめる", nameRequired: "お名前を入力してください。",
      loginFailed: "ログインできませんでした。もう一度お試しください。",
      lessonsTitle: "レッスン一覧", lessonsLead: "フレーズを読んで、音声を聞いて、小テストで80%以上取れば合格です。",
      lesson: "レッスン", notStarted: "未学習", done: "合格", best: "最高点",
      backLessons: "← レッスン一覧", phrases: "覚えるフレーズ", point: "ポイント", listen: "音声を聞く",
      relatedVideo: "関連動画", startQuiz: "小テストを始める", quiz: "小テスト",
      submit: "答え合わせ", answerAll: "すべての問題に答えてください。", answered: "{n} / {t} 問 回答済み",
      score: "あなたの点数", perfect: "満点です！すばらしい！", good: "合格です！よくできました。", tryAgain: "もう一度レッスンを見直しましょう。",
      retry: "もう一度挑戦", next: "次のレッスンへ", toLessons: "レッスン一覧へ",
      vc: "JFT-Basic A1 即効合格講座（全{n}講）", vo: "その他の動画", vNo: "第{n}講", vMin: "{n}分", vProg: "視聴 {n}%", vDone: "{n} / {t} 講 完了",
      vResume: "続きから再生", vRule: "動画の90%以上を見ると「視聴済み」になります。", vaTitle: "動画の視聴進捗", vaLead: "受講者ごと・動画ごとに、実際に再生した割合を表示します。90%以上で完了です。早送りで飛ばした部分は含みません。", vaBack: "← 管理画面", vaOpen: "動画の視聴進捗を見る",
      vaCourse: "A1講座（第1講〜第10講）", vaAll: "すべての動画", vaSearch: "名前・メールで検索", vaStAll: "全員", vaStNone: "未視聴", vaStPart: "視聴中",
      vaStDone: "全部完了", vaStarted: "視聴を始めた人", vaFinished: "全部完了した人", vaAvg: "平均の進捗", vaByVideo: "動画ごとの状況", vaByLearner: "受講者ごとの状況",
      vaVideo: "動画", vaStart: "開始", vaComp: "完了", vaTotal: "全体", vaLast: "最後に見た日時", vaFirst: "最初に見た日時",
      vaPos: "最後の位置", vaDetail: "名前を押すと、くわしい記録が開きます。", vaNone: "当てはまる受講者はいません。", vaOld: "✓は、割合の記録を始める前の「視聴済み」です。", vaCsv: "視聴進捗をCSVでダウンロード",
      videosTitle: "レッスン動画", videosLead: "サムネイルを押すと、このページで再生できます。",
      watched: "視聴済み", markWatched: "見終わった", by: "提供",
      testTitle: "習熟度テスト", testLead: "20問・約10分。あなたの今の日本語レベルを判定します。何度でも受けられます。",
      testStart: "テストを始める", testResult: "テスト結果", yourLevel: "あなたのレベル", bySection: "分野別の結果",
      advice: "おすすめの学習", toMy: "マイページで記録を見る", lastResult: "前回の結果",
      myTitle: "マイページ", level: "現在のレベル", noTest: "未受験", lessonsDone: "合格レッスン", videosDone: "視聴した動画",
      testHistory: "テストの履歴", noHistory: "まだテストを受けていません。", date: "日付", result: "結果",
      takeTest: "習熟度テストを受ける", nextStep: "次にやること",
      nextTest: "まず習熟度テストで今のレベルを確認しましょう。", nextLesson: "次は「{x}」を学びましょう。", nextRetest: "全レッスン合格です！もう一度テストを受けて成長を確認しましょう。",
      adminTitle: "管理画面（受講者の習熟度）", adminLead: "全受講者のレベルと進み具合を確認できます。",
      adminOnly: "この画面は管理者だけが見られます。", adminDemo: "お試しモードでは管理画面は使えません。Firebase を設定すると、全受講者の記録を一覧できます。",
      name: "名前", email: "メール", lastActive: "最終学習", tests: "受験回数", csv: "CSVでダウンロード", learners: "受講者数", avgLevel: "平均レベル",
      reload: "再読み込み", loading: "読み込み中…", saved: "保存しました", saveFailed: "保存に失敗しました（通信を確認してください）",
      noVoice: "この端末では音声が使えません。",
      footer: "SEO LMS ・ 無料の日本語学習サイト",
      visitsTotal: "累計アクセス", visitsToday: "今日", nickname: "ニックネーム", nicknamePh: "例：ラージ", saveNick: "保存", nickHelp: "サイトや管理画面には、この名前が表示されます。空欄にするとGoogleの名前になります。",
      privacy: "このサイトは、利用状況の把握と不正対策のため、アクセス時のIPアドレス・おおよその地域・端末の種類を記録します。ログイン中は、動画をどこまで見たかも記録します。記録は管理者だけが見られます。",
      vlTitle: "訪問履歴（個別のアクセス記録）", vlLead: "新しい順に最大{n}件を表示します。地域・プロバイダーはIPアドレスからの推定です。", vlNone: "まだ記録がありません。",
      vlErr: "訪問履歴を読み込めませんでした。Firebase のルールに visitLog の設定が入っているか確認してください。", vlCsv: "訪問履歴をCSVでダウンロード",
      vlTime: "日時", vlIp: "IPアドレス", vlPlace: "地域", vlIsp: "プロバイダー", vlDevice: "端末", vlPage: "最初のページ", vlUser: "ログイン", vlFrom: "参照元", vlGuest: "ゲスト", vlUnique: "IPの種類", vlShown: "表示件数",
      llTitle: "ログイン履歴（だれがログインしたか）", llLead: "Googleでログインしている人がサイトを開いたときの記録です。新しい順に最大{n}件を表示します。",
      llNone: "まだログインの記録がありません。", llErr: "ログイン履歴を読み込めませんでした。Firebase のルールに loginLog の設定が入っているか確認してください。",
      llCsv: "ログイン履歴をCSVでダウンロード", llKind: "種類", llNew: "新しくログイン", llCont: "ログイン中で来訪", llPeople: "ログインした人数", llToday: "今日ログインした人",
      lastLogin: "最終ログイン", loginCount: "ログイン回数"
    },
    en: {
      navHome: "Home", navLessons: "Lessons", navVideos: "Videos", navTest: "Test", navGame: "Games", navManga: "Comic", navMy: "My page", navAdmin: "Admin",
      heroTitle: "From \"Namaste\" to \"Konnichiwa\"!",
      heroLead: "Japanese makes everything more fun: work in Japan, anime, travel and new friends. Learn just 5 minutes a day on your phone and make your Japan dream come true! Free, in Japanese, English and Hindi.",
      start: "Start learning", login: "Log in", logout: "Log out", continueLearning: "Continue learning",
      fLessons: "Lessons", fLessonsD: "Work phrases with audio", fVideos: "Videos", fVideosD: "Learn with free YouTube videos",
      fTest: "Level test", fTestD: "Find your Japanese level", fNews: "Today's news", fNewsD: "Today in India and Japan", fManga: "Daily 4-panel comic", fMangaD: "Fun Japanese with a ninja in India", fGame: "Mini games", fGameD: "Learn fast in 60 seconds", fMy: "My progress", fMyD: "Track your level and progress",
      howTitle: "How it works", how1: "Log in with Google or your e-mail address", how2: "Take the level test to check your level", how3: "Study lessons and videos, then pass the quizzes", how4: "Take the test again to see your growth",
      emOr: "or",
      emEmail: "E-mail address",
      emPass: "Password",
      emPassHelp: "At least 8 characters. Do not reuse a password from another service.",
      emLogin: "Log in with e-mail",
      emRegister: "Register and get a confirmation e-mail",
      emToRegister: "New here? Register with e-mail",
      emToLogin: "Already registered? Log in",
      emForgot: "Forgot your password?",
      emReset: "Send reset e-mail",
      emResetSent: "If this address is registered, you will receive a password reset e-mail.",
      emBadEmail: "Please enter a valid e-mail address.",
      emWeak: "The password must be at least 8 characters.",
      emBadLogin: "Wrong e-mail or password. If you are new, please register first.",
      emInUse: "This e-mail is already registered. Log in or reset your password.",
      emTooMany: "Too many attempts. Please wait and try again.",
      emOff: "E-mail login is not available right now.",
      emVerifyTitle: "Check your e-mail",
      emVerifyLead: "We sent a confirmation e-mail to {e}. Open the link in it, then come back here and press the button below. If you cannot find it, check your spam folder.",
      emVerified: "I opened the link (continue)",
      emResend: "Resend the e-mail",
      emSent: "Confirmation e-mail sent.",
      emSendFail: "Could not send the e-mail. Please wait and resend it.",
      emNotYet: "Not confirmed yet. Please open the link in the e-mail.",
      emOther: "Use another account",
      adLoginTitle: "Administrator login", adLoginLead: "This entrance is for administrators only. Please register or log in with the account your company told you to use.",
      adToRegister: "First time? Register an administrator account", adLearner: "Learners: go here",
      adNotTitle: "Not registered as an administrator", adNotLead: "{e} does not have permission to view the admin page. If you are an administrator, please ask the person in charge to add your access.",
      amTitle: "Administrators (add / remove)", amLead: "Only the staff in charge can see this section. Administrators added here can view learner records and the login and visit logs. The staff in charge cannot be removed here.",
      amCount: "Administrators: {n}", amRole: "Role", amOwner: "Staff in charge", amViewer: "Administrator (view only)", amState: "Account", amReg: "Registered", amUnreg: "Not registered", amFixed: "Fixed",
      amAdd: "Add", amDo: "Yes, add", amCancel: "Cancel", amDel: "Remove", amDelDo: "Yes, remove", amNone: "No administrators have been added yet.",
      amAsk: "Add {e} as an administrator? They will be able to see learners' names, e-mail addresses, IP addresses and more.", amDomain: "This address is outside your company's domain. Please check the spelling.",
      amAskDel: "Remove {e} from the administrators? Their learner account and progress will remain.",
      amAdded: "{e} was added. Please ask them to register or log in on this page:", amDeleted: "{e} was removed from the administrators.",
      amDup: "This e-mail address has already been added.", amErr: "The change could not be made. Please try again.", amBy: "Added by", amAt: "Added on",
      amLog: "Change history", amWho: "Changed by", amWhat: "Action", amLogAdd: "Added", amLogDel: "Removed",
      loginTitle: "Log in", loginLead: "Please log in to save your progress.",
      loginGoogle: "Sign in with Google", demoNotice: "Demo mode: your progress is saved only in this browser.",
      yourName: "Your name", namePh: "e.g. Raj Kumar", enter: "Start", nameRequired: "Please enter your name.",
      loginFailed: "Could not log in. Please try again.",
      lessonsTitle: "Lessons", lessonsLead: "Read the phrases, listen to the audio, and score 80% or more on the quiz to pass.",
      lesson: "Lesson", notStarted: "Not started", done: "Passed", best: "Best",
      backLessons: "← All lessons", phrases: "Phrases to learn", point: "Tip", listen: "Listen",
      relatedVideo: "Related video", startQuiz: "Start the quiz", quiz: "Quiz",
      submit: "Check answers", answerAll: "Please answer all questions.", answered: "{n} / {t} answered",
      score: "Your score", perfect: "Perfect score! Excellent!", good: "You passed! Well done.", tryAgain: "Let's review the lesson and try again.",
      retry: "Try again", next: "Next lesson", toLessons: "All lessons",
      vc: "JFT-Basic A1 Fast-Pass Course ({n} lessons)", vo: "More videos", vNo: "Lesson {n}", vMin: "{n} min", vProg: "{n}% watched", vDone: "{n} / {t} lessons finished",
      vResume: "Continue watching", vRule: "A video counts as watched once you have played 90% of it.", vaTitle: "Video progress", vaLead: "How much of each video every learner has actually played. 90% or more counts as finished; skipped parts are not counted.", vaBack: "← Admin", vaOpen: "See video progress",
      vaCourse: "A1 course (lessons 1–10)", vaAll: "All videos", vaSearch: "Search by name or e-mail", vaStAll: "Everyone", vaStNone: "Not started", vaStPart: "In progress",
      vaStDone: "All finished", vaStarted: "Learners who started", vaFinished: "Learners who finished all", vaAvg: "Average progress", vaByVideo: "By video", vaByLearner: "By learner",
      vaVideo: "Video", vaStart: "Started", vaComp: "Finished", vaTotal: "Total", vaLast: "Last watched", vaFirst: "First watched",
      vaPos: "Last position", vaDetail: "Select a name to open the detailed record.", vaNone: "No learners match.", vaOld: "✓ means marked as watched before percentages were recorded.", vaCsv: "Download video progress (CSV)",
      videosTitle: "Lesson videos", videosLead: "Tap a thumbnail to play it on this page.",
      watched: "Watched", markWatched: "I watched it", by: "by",
      testTitle: "Proficiency test", testLead: "20 questions, about 10 minutes. Find out your current Japanese level. You can take it any time.",
      testStart: "Start the test", testResult: "Test result", yourLevel: "Your level", bySection: "Results by area",
      advice: "Recommended study", toMy: "See my records", lastResult: "Last result",
      myTitle: "My page", level: "Current level", noTest: "Not taken", lessonsDone: "Lessons passed", videosDone: "Videos watched",
      testHistory: "Test history", noHistory: "You haven't taken the test yet.", date: "Date", result: "Result",
      takeTest: "Take the level test", nextStep: "What to do next",
      nextTest: "First, take the level test to check your level.", nextLesson: "Next, study \"{x}\".", nextRetest: "All lessons passed! Take the test again to see your growth.",
      adminTitle: "Admin (learner proficiency)", adminLead: "See every learner's level and progress.",
      adminOnly: "Only administrators can see this page.", adminDemo: "The admin page is not available in demo mode. Set up Firebase to see all learners.",
      name: "Name", email: "Email", lastActive: "Last active", tests: "Tests", csv: "Download CSV", learners: "Learners", avgLevel: "Avg. level",
      reload: "Reload", loading: "Loading…", saved: "Saved", saveFailed: "Could not save (check your connection)",
      noVoice: "Audio is not available on this device.",
      footer: "SEO LMS · Free Japanese learning site",
      visitsTotal: "Total visits", visitsToday: "Today", nickname: "Nickname", nicknamePh: "e.g. Raj", saveNick: "Save", nickHelp: "This name is shown on the site and to admins. Leave it empty to use your Google name.",
      privacy: "To understand usage and prevent abuse, this site records your IP address, approximate region and device type when you visit. While you are logged in, it also records how much of each video you have watched. Only administrators can see these records.",
      vlTitle: "Visit log (individual visits)", vlLead: "Newest first, up to {n} records. Region and provider are estimated from the IP address.", vlNone: "No records yet.",
      vlErr: "Could not load the visit log. Check that the Firebase rules include the visitLog section.", vlCsv: "Download visit log (CSV)",
      vlTime: "Time", vlIp: "IP address", vlPlace: "Region", vlIsp: "Provider", vlDevice: "Device", vlPage: "First page", vlUser: "Login", vlFrom: "Referrer", vlGuest: "Guest", vlUnique: "Unique IPs", vlShown: "Shown",
      llTitle: "Login history (who signed in)", llLead: "Recorded when a Google-signed-in person opens the site. Newest first, up to {n} records.",
      llNone: "No login records yet.", llErr: "Could not load the login history. Check that the Firebase rules include the loginLog section.",
      llCsv: "Download login history (CSV)", llKind: "Type", llNew: "New sign-in", llCont: "Visit while signed in", llPeople: "People signed in", llToday: "Signed in today",
      lastLogin: "Last login", loginCount: "Logins"
    },
    hi: {
      navHome: "होम", navLessons: "पाठ", navVideos: "वीडियो", navTest: "टेस्ट", navGame: "गेम", navManga: "कॉमिक", navMy: "मेरा पेज", navAdmin: "एडमिन",
      heroTitle: "\"नमस्ते\" से \"कोन्निचिवा\" तक!",
      heroLead: "जापानी आती है तो सब कुछ और मज़ेदार हो जाता है: जापान में नौकरी, एनीमे, घूमना और नए दोस्त। रोज़ सिर्फ़ 5 मिनट मोबाइल पर मज़े से सीखें और जापान का सपना पूरा करें! मुफ़्त, जापानी / English / हिन्दी में।",
      start: "सीखना शुरू करें", login: "लॉग इन", logout: "लॉग आउट", continueLearning: "आगे सीखें",
      fLessons: "पाठ", fLessonsD: "आवाज़ के साथ काम के वाक्य", fVideos: "वीडियो", fVideosD: "मुफ़्त YouTube वीडियो से सीखें",
      fTest: "दक्षता टेस्ट", fTestD: "अपना जापानी स्तर जानें", fNews: "आज की ख़बरें", fNewsD: "आज भारत और जापान में", fManga: "रोज़ एक 4-पैनल कॉमिक", fMangaD: "भारत में निंजा के साथ मज़ेदार जापानी", fGame: "मिनी गेम", fGameD: "60 सेकंड में मज़े से सीखें", fMy: "मेरी प्रगति", fMyD: "स्तर और प्रगति देखें",
      howTitle: "कैसे इस्तेमाल करें", how1: "Google खाते या ईमेल से लॉग इन करें", how2: "दक्षता टेस्ट से अपना स्तर जानें", how3: "पाठ और वीडियो से सीखें, फिर क्विज़ पास करें", how4: "फिर से टेस्ट देकर अपनी प्रगति देखें",
      emOr: "या",
      emEmail: "ईमेल पता",
      emPass: "पासवर्ड",
      emPassHelp: "कम से कम 8 अक्षर। किसी दूसरी सेवा का पासवर्ड इस्तेमाल न करें।",
      emLogin: "ईमेल से लॉग इन करें",
      emRegister: "रजिस्टर करें और पुष्टि ईमेल पाएँ",
      emToRegister: "नए हैं? ईमेल से रजिस्टर करें",
      emToLogin: "पहले से रजिस्टर हैं? लॉग इन करें",
      emForgot: "पासवर्ड भूल गए?",
      emReset: "रीसेट ईमेल भेजें",
      emResetSent: "अगर यह पता रजिस्टर है, तो पासवर्ड रीसेट का ईमेल आएगा।",
      emBadEmail: "कृपया सही ईमेल पता लिखें।",
      emWeak: "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।",
      emBadLogin: "ईमेल या पासवर्ड गलत है। नए हैं तो पहले रजिस्टर करें।",
      emInUse: "यह ईमेल पहले से रजिस्टर है। लॉग इन करें या पासवर्ड रीसेट करें।",
      emTooMany: "बहुत ज़्यादा कोशिशें हुईं। थोड़ी देर बाद फिर कोशिश करें।",
      emOff: "ईमेल लॉग इन अभी उपलब्ध नहीं है।",
      emVerifyTitle: "अपना ईमेल देखें",
      emVerifyLead: "हमने {e} पर पुष्टि ईमेल भेजा है। उसका लिंक खोलें, फिर यहाँ वापस आकर नीचे का बटन दबाएँ। न मिले तो स्पैम फ़ोल्डर देखें।",
      emVerified: "मैंने लिंक खोल लिया (आगे बढ़ें)",
      emResend: "ईमेल फिर से भेजें",
      emSent: "पुष्टि ईमेल भेज दिया गया।",
      emSendFail: "ईमेल नहीं भेजा जा सका। थोड़ी देर बाद फिर भेजें।",
      emNotYet: "अभी पुष्टि नहीं हुई है। ईमेल का लिंक खोलें।",
      emOther: "दूसरे खाते से लॉग इन करें",
      adLoginTitle: "एडमिन लॉग इन", adLoginLead: "यह प्रवेश केवल एडमिन के लिए है। कंपनी द्वारा बताए गए खाते से रजिस्टर या लॉग इन करें।",
      adToRegister: "पहली बार? एडमिन खाता रजिस्टर करें", adLearner: "छात्र यहाँ जाएँ",
      adNotTitle: "एडमिन के रूप में पंजीकृत नहीं", adNotLead: "{e} को एडमिन पेज देखने की अनुमति नहीं है। अगर आप एडमिन हैं, तो ज़िम्मेदार व्यक्ति से अनुमति जोड़ने को कहें।",
      amTitle: "एडमिन सूची (जोड़ें / हटाएँ)", amLead: "यह भाग केवल ज़िम्मेदार कर्मचारियों को दिखता है। यहाँ जोड़े गए एडमिन छात्रों के रिकॉर्ड और लॉग इन व विज़िट का इतिहास देख सकते हैं। ज़िम्मेदार कर्मचारी यहाँ से हटाए नहीं जा सकते।",
      amCount: "एडमिन: {n}", amRole: "भूमिका", amOwner: "ज़िम्मेदार कर्मचारी", amViewer: "एडमिन (केवल देखना)", amState: "खाता", amReg: "रजिस्टर्ड", amUnreg: "रजिस्टर नहीं", amFixed: "स्थायी",
      amAdd: "जोड़ें", amDo: "हाँ, जोड़ें", amCancel: "रद्द करें", amDel: "हटाएँ", amDelDo: "हाँ, हटाएँ", amNone: "अभी तक कोई एडमिन नहीं जोड़ा गया है।",
      amAsk: "{e} को एडमिन बनाएँ? वे छात्रों के नाम, ई-मेल, IP पते आदि देख सकेंगे।", amDomain: "यह पता आपकी कंपनी के डोमेन का नहीं है। कृपया वर्तनी जाँचें।",
      amAskDel: "{e} को एडमिन से हटाएँ? उनका छात्र खाता और प्रगति बनी रहेगी।",
      amAdded: "{e} को जोड़ दिया गया। उनसे इस पेज पर रजिस्टर या लॉग इन करने को कहें:", amDeleted: "{e} को एडमिन से हटा दिया गया।",
      amDup: "यह ई-मेल पहले ही जोड़ा जा चुका है।", amErr: "बदलाव नहीं हो सका। कृपया फिर कोशिश करें।", amBy: "किसने जोड़ा", amAt: "कब जोड़ा",
      amLog: "बदलाव का इतिहास", amWho: "किसने बदला", amWhat: "कार्य", amLogAdd: "जोड़ा", amLogDel: "हटाया",
      loginTitle: "लॉग इन", loginLead: "अपनी प्रगति सेव करने के लिए लॉग इन करें।",
      loginGoogle: "Google से लॉग इन करें", demoNotice: "डेमो मोड: आपकी प्रगति सिर्फ़ इसी ब्राउज़र में सेव होती है।",
      yourName: "आपका नाम", namePh: "उदा. Raj Kumar", enter: "शुरू करें", nameRequired: "कृपया अपना नाम लिखें।",
      loginFailed: "लॉग इन नहीं हो सका। फिर से कोशिश करें।",
      lessonsTitle: "पाठ सूची", lessonsLead: "वाक्य पढ़ें, आवाज़ सुनें, और क्विज़ में 80% या ज़्यादा लाकर पास करें।",
      lesson: "पाठ", notStarted: "शुरू नहीं किया", done: "पास", best: "सर्वश्रेष्ठ",
      backLessons: "← सभी पाठ", phrases: "सीखने वाले वाक्य", point: "सुझाव", listen: "सुनें",
      relatedVideo: "संबंधित वीडियो", startQuiz: "क्विज़ शुरू करें", quiz: "क्विज़",
      submit: "उत्तर जाँचें", answerAll: "कृपया सभी प्रश्नों के उत्तर दें।", answered: "{t} में से {n} उत्तर दिए",
      score: "आपका स्कोर", perfect: "पूरे अंक! बहुत बढ़िया!", good: "आप पास हो गए! शाबाश।", tryAgain: "पाठ को फिर से देखें और दोबारा कोशिश करें।",
      retry: "फिर से कोशिश करें", next: "अगला पाठ", toLessons: "सभी पाठ",
      vc: "JFT-Basic A1 त्वरित सफलता कोर्स (कुल {n} पाठ)", vo: "अन्य वीडियो", vNo: "पाठ {n}", vMin: "{n} मिनट", vProg: "{n}% देखा", vDone: "{n} / {t} पाठ पूरे",
      vResume: "आगे से देखें", vRule: "वीडियो का 90% चलाने पर वह \"देख लिया\" माना जाता है।", vaTitle: "वीडियो देखने की प्रगति", vaLead: "हर छात्र ने हर वीडियो का कितना हिस्सा सच में चलाया। 90% या अधिक पर पूरा माना जाता है; छोड़े गए हिस्से नहीं गिने जाते।", vaBack: "← एडमिन", vaOpen: "वीडियो की प्रगति देखें",
      vaCourse: "A1 कोर्स (पाठ 1–10)", vaAll: "सभी वीडियो", vaSearch: "नाम या ईमेल से खोजें", vaStAll: "सभी", vaStNone: "शुरू नहीं किया", vaStPart: "देख रहे हैं",
      vaStDone: "सब पूरे", vaStarted: "शुरू करने वाले छात्र", vaFinished: "सब पूरा करने वाले छात्र", vaAvg: "औसत प्रगति", vaByVideo: "वीडियो के अनुसार", vaByLearner: "छात्र के अनुसार",
      vaVideo: "वीडियो", vaStart: "शुरू", vaComp: "पूरा", vaTotal: "कुल", vaLast: "आख़िरी बार देखा", vaFirst: "पहली बार देखा",
      vaPos: "आख़िरी स्थान", vaDetail: "विस्तृत रिकॉर्ड के लिए नाम दबाएँ।", vaNone: "कोई छात्र नहीं मिला।", vaOld: "✓ का मतलब है कि प्रतिशत रिकॉर्ड शुरू होने से पहले \"देख लिया\" चिह्नित था।", vaCsv: "वीडियो प्रगति डाउनलोड करें (CSV)",
      videosTitle: "पाठ वीडियो", videosLead: "थंबनेल दबाएँ, वीडियो इसी पेज पर चलेगा।",
      watched: "देख लिया", markWatched: "मैंने देख लिया", by: "द्वारा",
      testTitle: "दक्षता टेस्ट", testLead: "20 प्रश्न, लगभग 10 मिनट। अपना वर्तमान जापानी स्तर जानें। कभी भी दोबारा दे सकते हैं।",
      testStart: "टेस्ट शुरू करें", testResult: "टेस्ट परिणाम", yourLevel: "आपका स्तर", bySection: "क्षेत्र के अनुसार परिणाम",
      advice: "सुझाई गई पढ़ाई", toMy: "मेरा रिकॉर्ड देखें", lastResult: "पिछला परिणाम",
      myTitle: "मेरा पेज", level: "वर्तमान स्तर", noTest: "नहीं दिया", lessonsDone: "पास किए पाठ", videosDone: "देखे गए वीडियो",
      testHistory: "टेस्ट इतिहास", noHistory: "आपने अभी तक टेस्ट नहीं दिया है।", date: "तारीख", result: "परिणाम",
      takeTest: "दक्षता टेस्ट दें", nextStep: "आगे क्या करें",
      nextTest: "पहले दक्षता टेस्ट देकर अपना स्तर जानें।", nextLesson: "अब \"{x}\" पढ़ें।", nextRetest: "सभी पाठ पास! अपनी प्रगति देखने के लिए फिर से टेस्ट दें।",
      adminTitle: "एडमिन (छात्रों की दक्षता)", adminLead: "सभी छात्रों का स्तर और प्रगति देखें।",
      adminOnly: "यह पेज सिर्फ़ एडमिन देख सकते हैं।", adminDemo: "डेमो मोड में एडमिन पेज उपलब्ध नहीं है। सभी छात्रों को देखने के लिए Firebase सेट करें।",
      name: "नाम", email: "ईमेल", lastActive: "आख़िरी गतिविधि", tests: "टेस्ट", csv: "CSV डाउनलोड करें", learners: "छात्र", avgLevel: "औसत स्तर",
      reload: "रीलोड", loading: "लोड हो रहा है…", saved: "सेव हो गया", saveFailed: "सेव नहीं हुआ (इंटरनेट जाँचें)",
      noVoice: "इस डिवाइस पर आवाज़ उपलब्ध नहीं है।",
      footer: "SEO LMS · मुफ़्त जापानी सीखने की साइट",
      visitsTotal: "कुल विज़िट", visitsToday: "आज", nickname: "उपनाम (निकनेम)", nicknamePh: "उदा. राज", saveNick: "सेव करें", nickHelp: "साइट और एडमिन को यही नाम दिखेगा। खाली छोड़ने पर Google वाला नाम दिखेगा।",
      privacy: "उपयोग समझने और दुरुपयोग रोकने के लिए, यह साइट विज़िट के समय आपका IP पता, अनुमानित क्षेत्र और डिवाइस का प्रकार दर्ज करती है। लॉगिन रहने पर यह भी दर्ज होता है कि आपने हर वीडियो कितना देखा। ये रिकॉर्ड सिर्फ़ एडमिन देख सकते हैं।",
      vlTitle: "विज़िट लॉग (हर विज़िट का रिकॉर्ड)", vlLead: "नए पहले, अधिकतम {n} रिकॉर्ड। क्षेत्र और प्रोवाइडर IP पते से अनुमानित हैं।", vlNone: "अभी कोई रिकॉर्ड नहीं है।",
      vlErr: "विज़िट लॉग लोड नहीं हुआ। जाँचें कि Firebase नियमों में visitLog वाला हिस्सा है।", vlCsv: "विज़िट लॉग डाउनलोड (CSV)",
      vlTime: "समय", vlIp: "IP पता", vlPlace: "क्षेत्र", vlIsp: "प्रोवाइडर", vlDevice: "डिवाइस", vlPage: "पहला पेज", vlUser: "लॉगिन", vlFrom: "रेफ़रर", vlGuest: "मेहमान", vlUnique: "अलग IP", vlShown: "दिखाए गए",
      llTitle: "लॉगिन इतिहास (किसने लॉगिन किया)", llLead: "जब Google से लॉगिन किया हुआ व्यक्ति साइट खोलता है, तब रिकॉर्ड होता है। नए पहले, अधिकतम {n} रिकॉर्ड।",
      llNone: "अभी कोई लॉगिन रिकॉर्ड नहीं है।", llErr: "लॉगिन इतिहास लोड नहीं हुआ। जाँचें कि Firebase नियमों में loginLog वाला हिस्सा है।",
      llCsv: "लॉगिन इतिहास डाउनलोड (CSV)", llKind: "प्रकार", llNew: "नया लॉगिन", llCont: "लॉगिन रहते हुए विज़िट", llPeople: "लॉगिन करने वाले लोग", llToday: "आज लॉगिन किया",
      lastLogin: "आख़िरी लॉगिन", loginCount: "लॉगिन संख्या"
    }
  };

  var PASS_RATE = 0.8;
  var LESSONS = window.LESSONS || [];
  var VIDEOS = (window.VIDEOS || []).filter(function (v) { return v.youtubeId; });
  var TEST = window.PROFICIENCY_TEST;
  var CONFIG = window.SEO_LMS_CONFIG || { firebase: {}, adminEmails: [] };
  var USE_FIREBASE = !!(CONFIG.firebase && CONFIG.firebase.apiKey && window.firebase);
  var ADMIN_EMAILS = (CONFIG.adminEmails || []).map(function (e) { return String(e).toLowerCase(); });

  var app = document.getElementById("app");

  // ======================================================================
  // Helpers
  // ======================================================================
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel) { return app.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(app.querySelectorAll(sel)); }

  var lang = (function () {
    try { var l = localStorage.getItem("seo-lms-lang"); if (UI[l]) return l; } catch (e) {}
    var langs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      var x = String(langs[i]).toLowerCase();
      if (x.indexOf("ja") === 0) return "ja";
      if (x.indexOf("hi") === 0) return "hi";
      if (x.indexOf("en") === 0) return "en";
    }
    return "en";
  })();

  function t(key, vars) {
    var s = UI[lang][key] || UI.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }
  function tx(obj) { return typeof obj === "string" ? obj : (obj[lang] || obj.en || obj.ja); }

  function fmtDate(iso) {
    if (!iso) return "-";
    var d = new Date(iso);
    if (isNaN(d)) return "-";
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getFullYear() + "/" + p(d.getMonth() + 1) + "/" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  var toastTimer;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  // ======================================================================
  // Data store (Firebase or this device)
  // ======================================================================
  function emptyData() { return { scores: {}, watched: {}, tests: [], nickname: "", games: {}, videos: {} }; }

  var Store = {
    user: null,       // { uid, name, email, photo }
    data: emptyData(),
    ready: false,
    db: null,
    auth: null,

    init: function (onChange) {
      if (USE_FIREBASE) {
        firebase.initializeApp(CONFIG.firebase);
        Store.auth = firebase.auth();
        Store.db = firebase.firestore();
        Store.auth.getRedirectResult().catch(function () {});
        var onUser = function (u) {
          Store.unverified = null;
          if (u && !u.emailVerified) {
            // E-mail accounts must confirm their address before they can use the site.
            u.reload().catch(function () {}).then(function () {
              if (u.emailVerified) return u.getIdToken(true).then(function () { onUser(u); });
              Store.user = null; Store.admin = false; Store.data = emptyData();
              Store.unverified = u; Store.ready = true; onChange();
            }).catch(function () { Store.unverified = u; Store.ready = true; onChange(); });
            return;
          }
          if (!u) { Store.user = null; Store.admin = false; Store.data = emptyData(); Store.ready = true; onChange(); return; }
          // The sign-in token may have been issued before the address was confirmed. The Firestore rules read
          // the token, so refresh it before the first read; otherwise an administrator is not recognised.
          u.getIdTokenResult().then(function (r) {
            if (!r.claims.email_verified) return u.getIdToken(true);
          }).catch(function () {}).then(function () {
            var now = Store.auth.currentUser;
            if (now && now.uid === u.uid) loadUser(u);
          });
        };
        var loadUser = function (u) {
          Store.user = { uid: u.uid, name: u.displayName || u.email, email: u.email || "", photo: u.photoURL || "" };
          Store.db.collection("users").doc(u.uid).get().then(function (snap) {
            var d = snap.exists ? snap.data() : {};
            Store.data = { scores: d.scores || {}, watched: d.watched || {}, tests: d.tests || [], nickname: d.nickname || "", games: d.games || {}, videos: d.videos || {} };
          }).catch(function () {
            Store.data = emptyData();
          }).then(function () {
            return Store.checkAdmin();
          }).then(function () {
            Store.ready = true;
            Store.save(true);
            logLogin(u);
            onChange();
          });
        };
        Store.recheck = function () { onUser(Store.auth.currentUser); };
        Store.auth.onAuthStateChanged(onUser);
      } else {
        try {
          var u = JSON.parse(localStorage.getItem("seo-lms-user"));
          if (u && u.name) {
            Store.user = u;
            var d = JSON.parse(localStorage.getItem("seo-lms-data-" + u.uid)) || {};
            Store.data = { scores: d.scores || {}, watched: d.watched || {}, tests: d.tests || [], nickname: d.nickname || "", games: d.games || {}, videos: d.videos || {} };
          }
        } catch (e) {}
        Store.ready = true;
        onChange();
      }
    },

    loginGoogle: function () {
      var provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      try { sessionStorage.setItem("seo-lms-login-pending", "1"); } catch (e) {}
      return Store.auth.signInWithPopup(provider).catch(function (err) {
        if (err && (err.code === "auth/popup-blocked" || err.code === "auth/operation-not-supported-in-this-environment")) {
          return Store.auth.signInWithRedirect(provider);
        }
        try { sessionStorage.removeItem("seo-lms-login-pending"); } catch (e) {}
        if (err && err.code === "auth/popup-closed-by-user") return;
        throw err;
      });
    },

    unverified: null, // signed-in e-mail account whose address is not confirmed yet
    recheck: function () {},
    mailSettings: function () { return { url: location.origin + location.pathname }; },
    loginEmail: function (email, pass) {
      try { sessionStorage.setItem("seo-lms-login-pending", "1"); } catch (e) {}
      return Store.auth.signInWithEmailAndPassword(email, pass).catch(function (err) {
        try { sessionStorage.removeItem("seo-lms-login-pending"); } catch (e) {}
        throw err;
      });
    },
    registerEmail: function (name, email, pass) {
      return Store.auth.createUserWithEmailAndPassword(email, pass).then(function (c) {
        try { sessionStorage.setItem("seo-lms-login-pending", "1"); } catch (e) {}
        return c.user.updateProfile({ displayName: name }).catch(function () {}).then(function () { return Store.sendVerify(c.user); });
      });
    },
    sendVerify: function (u) {
      Store.auth.languageCode = lang;
      return u.sendEmailVerification(Store.mailSettings())
        .then(function () { toast(t("emSent")); }, function () { toast(t("emSendFail")); });
    },
    resetPassword: function (email) {
      Store.auth.languageCode = lang;
      return Store.auth.sendPasswordResetEmail(email, Store.mailSettings());
    },

    loginLocal: function (name) {
      var uid = "local-" + name.toLowerCase().replace(/\s+/g, "-");
      Store.user = { uid: uid, name: name, email: "", photo: "" };
      localStorage.setItem("seo-lms-user", JSON.stringify(Store.user));
      try {
        var d = JSON.parse(localStorage.getItem("seo-lms-data-" + uid)) || {};
        Store.data = { scores: d.scores || {}, watched: d.watched || {}, tests: d.tests || [], nickname: d.nickname || "", games: d.games || {}, videos: d.videos || {} };
      } catch (e) { Store.data = emptyData(); }
    },

    logout: function () {
      if (USE_FIREBASE) return Store.auth.signOut();
      localStorage.removeItem("seo-lms-user");
      Store.user = null;
      Store.data = emptyData();
      return Promise.resolve();
    },

    save: function (silent) {
      if (!Store.user) return Promise.resolve();
      var now = new Date().toISOString();
      if (!USE_FIREBASE) {
        try { localStorage.setItem("seo-lms-data-" + Store.user.uid, JSON.stringify(Store.data)); } catch (e) {}
        return Promise.resolve();
      }
      var latest = Store.data.tests.length ? Store.data.tests[Store.data.tests.length - 1] : null;
      var doc = {
        name: Store.user.name, nickname: Store.data.nickname || "", email: Store.user.email, photo: Store.user.photo,
        scores: Store.data.scores, watched: Store.data.watched, tests: Store.data.tests, games: Store.data.games || {}, videos: Store.data.videos || {},
        lessonsPassed: passedCount(), videosWatched: Object.keys(Store.data.watched).length,
        level: latest ? latest.level : 0, lastScore: latest ? latest.score : null,
        lang: lang, updatedAt: now
      };
      return Store.db.collection("users").doc(Store.user.uid).set(doc, { merge: true })
        .then(function () { if (!silent) toast(t("saved")); })
        .catch(function () { toast(t("saveFailed")); });
    },

    // Saves one video's progress without a message; it runs often while a video plays.
    saveVideo: function (key) {
      if (!Store.user) return;
      if (!USE_FIREBASE) { Store.save(true); return; }
      var videos = {};
      videos[key] = Store.data.videos[key];
      Store.db.collection("users").doc(Store.user.uid).set({
        videos: videos, watched: Store.data.watched, videosWatched: Object.keys(Store.data.watched).length, updatedAt: new Date().toISOString()
      }, { merge: true }).catch(function () {});
    },

    admin: false,
    // Admin = the Firestore rules allow this account to list all users.
    // (The admin e-mail lives only in the Firestore rules, not in this public code.)
    checkAdmin: function () {
      Store.admin = false;
      if (!USE_FIREBASE || !Store.user) return Promise.resolve(false);
      return Store.db.collection("users").limit(1).get()
        .then(function () { Store.admin = true; return true; })
        .catch(function () { return false; });
    },
    isAdmin: function () {
      return USE_FIREBASE && !!Store.user && (Store.admin || ADMIN_EMAILS.indexOf(String(Store.user.email).toLowerCase()) >= 0);
    },

    allUsers: function () {
      return Store.db.collection("users").get().then(function (qs) {
        var list = [];
        qs.forEach(function (d) { var x = d.data(); x.uid = d.id; list.push(x); });
        return list;
      });
    }
  };

  function displayName() { return (Store.data.nickname || (Store.user && Store.user.name) || "?"); }

  function isPassed(id, scores) {
    var s = (scores || Store.data.scores)[id];
    return !!(s && s.total && s.best / s.total >= PASS_RATE);
  }
  function passedCount(scores) { return LESSONS.filter(function (l) { return isPassed(l.id, scores); }).length; }
  function latestTest(tests) { tests = tests || Store.data.tests; return tests.length ? tests[tests.length - 1] : null; }
  function levelInfo(id) { for (var i = 0; i < TEST.levels.length; i++) if (TEST.levels[i].id === id) return TEST.levels[i]; return null; }
  function levelFor(score) { var lv = TEST.levels[0]; TEST.levels.forEach(function (l) { if (score >= l.min) lv = l; }); return lv; }

  // ======================================================================
  // Speech
  // ======================================================================
  var jaVoice = null;
  function pickVoice() {
    var vs = window.speechSynthesis.getVoices();
    for (var i = 0; i < vs.length; i++) if (/^ja/i.test(vs[i].lang)) { jaVoice = vs[i]; return; }
  }
  if ("speechSynthesis" in window) { pickVoice(); window.speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text) {
    if (!("speechSynthesis" in window)) { toast(t("noVoice")); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "ja-JP"; u.rate = 0.85;
    if (jaVoice) u.voice = jaVoice;
    window.speechSynthesis.speak(u);
  }

  // ======================================================================
  // Layout (nav, user box)
  // ======================================================================
  var NAV = [
    { r: "", ic: "🏠", k: "navHome" },
    { r: "lessons", ic: "📘", k: "navLessons" },
    { r: "videos", ic: "🎬", k: "navVideos" },
    { r: "test", ic: "📝", k: "navTest" },
    { r: "manga", ic: "🥷", k: "navManga" },
    { r: "game", ic: "🎮", k: "navGame" },
    { r: "my", ic: "👤", k: "navMy" }
  ];

  function renderChrome(route) {
    document.documentElement.lang = lang;
    document.getElementById("langSelect").value = lang;
    document.getElementById("footerText").textContent = t("footer");
    var pv = document.getElementById("privacyText"); if (pv) pv.textContent = t("privacy");
    renderVisits();

    var items = NAV.slice();
    if (Store.isAdmin()) items.push({ r: "admin", ic: "📊", k: "navAdmin" });
    var html = items.map(function (n) {
      var active = route === n.r || (n.r === "lessons" && (route === "lesson" || route === "quiz"));
      return '<a href="#/' + n.r + '" class="' + (active ? "active" : "") + '"><span class="ic">' + n.ic + "</span>" + esc(t(n.k)) + "</a>";
    }).join("");
    document.getElementById("tabbar").innerHTML = html;
    document.getElementById("mainnav").innerHTML = items.map(function (n) {
      var active = route === n.r || (n.r === "lessons" && (route === "lesson" || route === "quiz"));
      return '<a href="#/' + n.r + '" class="' + (active ? "active" : "") + '">' + esc(t(n.k)) + "</a>";
    }).join("");

    var ub = document.getElementById("userBox");
    if (Store.user) {
      var initial = esc(displayName().charAt(0).toUpperCase());
      ub.innerHTML = '<a class="avatar" href="#/my" title="' + esc(displayName()) + '">' +
        (Store.user.photo ? '<img src="' + esc(Store.user.photo) + '" alt="" referrerpolicy="no-referrer">' : initial) + "</a>";
    } else {
      ub.innerHTML = '<a class="top-login" href="#/login">' + esc(t("login")) + "</a>";
    }
  }

  // ======================================================================
  // Views
  // ======================================================================
  function viewHome() {
    var lt = latestTest();
    var primary = Store.user
      ? '<a class="btn" href="#/' + (lt ? "lessons" : "test") + '">' + esc(t("continueLearning")) + " →</a>"
      : '<a class="btn" href="#/login">' + esc(t("start")) + " →</a>";
    var second = Store.user ? "" : ' <a class="btn ghost" href="#/videos">🎬 ' + esc(t("navVideos")) + "</a>";

    var feats = [
      { h: "manga", ic: "🥷", t: "fManga", d: "fMangaD" },
      { h: "news", ic: "📰", t: "fNews", d: "fNewsD" },
      { h: "lessons", ic: "📘", t: "fLessons", d: "fLessonsD" },
      { h: "videos", ic: "🎬", t: "fVideos", d: "fVideosD" },
      { h: "test", ic: "📝", t: "fTest", d: "fTestD" },
      { h: "game", ic: "🎮", t: "fGame", d: "fGameD" },
      { h: "my", ic: "📈", t: "fMy", d: "fMyD" }
    ].map(function (f) {
      return '<a class="feature" href="#/' + f.h + '"><div class="ic">' + f.ic + '</div><div class="t">' + esc(t(f.t)) + '</div><div class="d">' + esc(t(f.d)) + "</div></a>";
    }).join("");

    var thumbs = VIDEOS.slice(0, 3).map(function (v) {
      return '<a class="video-card" href="#/videos" style="text-decoration:none;color:inherit">' +
        '<div class="thumb"><img loading="lazy" src="https://i.ytimg.com/vi/' + esc(v.youtubeId) + '/hqdefault.jpg" alt=""><div class="play"><span>▶</span></div></div>' +
        '<div class="body"><div class="title">' + esc(tx(v.title)) + "</div></div></a>";
    }).join("");

    var mine = "";
    if (Store.user) {
      var pct = LESSONS.length ? Math.round(passedCount() / LESSONS.length * 100) : 0;
      var lv = lt ? levelInfo(lt.level) : null;
      mine = '<div class="panel"><strong>👋 ' + esc(displayName()) + "</strong>" +
        '<div class="small muted">' + esc(t("level")) + ": " + esc(lv ? tx(lv.name) : t("noTest")) + " ・ " + esc(t("lessonsDone")) + " " + passedCount() + "/" + LESSONS.length + "</div>" +
        '<div class="bar"><span style="width:' + pct + '%"></span></div></div>';
    }

    app.innerHTML =
      '<section class="hero"><h1>' + esc(t("heroTitle")) + "</h1><p>" + esc(t("heroLead")) + "</p>" +
      '<div class="actions center">' + primary + second + "</div></section>" +
      mine + courseBanner() + mangaBanner() + newsBox() +
      '<div class="features">' + feats + "</div>" +
      "<h2>" + esc(t("howTitle")) + '</h2><ol class="steps">' +
      ["how1", "how2", "how3", "how4"].map(function (k) { return "<li>" + esc(t(k)) + "</li>"; }).join("") + "</ol>" +
      "<h2>🎬 " + esc(t("videosTitle")) + '</h2><div class="grid three">' + thumbs + "</div>";
  }

  function emailError(err) {
    var c = (err && err.code) || "";
    if (c === "auth/invalid-email" || c === "auth/missing-email") return t("emBadEmail");
    if (c === "auth/weak-password" || c === "auth/password-does-not-meet-requirements") return t("emWeak");
    if (c === "auth/email-already-in-use") return t("emInUse");
    if (c === "auth/too-many-requests") return t("emTooMany");
    if (c === "auth/operation-not-allowed") return t("emOff");
    if (/^auth\/(invalid-credential|invalid-login-credentials|wrong-password|user-not-found)$/.test(c)) return t("emBadLogin");
    return t("loginFailed");
  }

  function viewVerify() {
    var u = Store.unverified;
    app.innerHTML = '<div class="login-box panel"><div style="font-size:2.4rem">📩</div><h1>' + esc(t("emVerifyTitle")) + '</h1><p class="lead">' +
      esc(t("emVerifyLead")).replace("{e}", function () { return "<b>" + esc(u.email) + "</b>"; }) + "</p>" +
      '<p id="emMsg" class="small em-msg" role="alert"></p>' +
      '<button class="btn block" id="vfBtn">' + esc(t("emVerified")) + "</button>" +
      '<button class="linkbtn" id="rsBtn">' + esc(t("emResend")) + '</button><button class="linkbtn" id="otBtn">' + esc(t("emOther")) + "</button></div>";
    $("#vfBtn").onclick = function () {
      var btn = this; btn.disabled = true;
      u.reload().then(function () {
        if (u.emailVerified) { Store.recheck(); return; }
        btn.disabled = false; $("#emMsg").textContent = t("emNotYet");
      }).catch(function (e) { btn.disabled = false; $("#emMsg").textContent = emailError(e); });
    };
    $("#rsBtn").onclick = function () { var btn = this; btn.disabled = true; Store.sendVerify(u).then(function () { btn.disabled = false; }); };
    $("#otBtn").onclick = function () { Store.logout(); };
  }

  // E-mail form: mode is "login", "register" or "reset"
  function emailForm(mode, email, admin) {
    var box = $("#emBox");
    if (!box) return;
    var field = function (id, type, label, ac, extra) {
      return '<label for="' + id + '">' + esc(label) + '</label><input type="' + type + '" id="' + id + '" autocomplete="' + ac + '"' + (extra || "") + ">";
    };
    var link = function (m, k) { return '<button type="button" class="linkbtn" data-em="' + m + '">' + esc(t(k)) + "</button>"; };
    box.innerHTML = '<form id="emForm" class="em-form" novalidate>' +
      (mode === "register" ? field("emName", "text", t("yourName"), "name", ' maxlength="40" placeholder="' + esc(t("namePh")) + '"') : "") +
      field("emEmail", "email", t("emEmail"), "email", ' maxlength="200" inputmode="email"') +
      (mode !== "reset" ? field("emPass", "password", t("emPass"), mode === "register" ? "new-password" : "current-password") : "") +
      (mode === "register" ? '<p class="small muted">' + esc(t("emPassHelp")) + "</p>" : "") +
      '<p id="emMsg" class="small em-msg" role="alert"></p>' +
      '<button class="btn block" id="emBtn" type="submit">' + esc(t(mode === "login" ? "emLogin" : mode === "register" ? "emRegister" : "emReset")) + "</button></form>" +
      (mode === "login" ? link("register", admin ? "adToRegister" : "emToRegister") + link("reset", "emForgot") : link("login", "emToLogin"));
    $("#emEmail").value = email || "";
    $all("[data-em]").forEach(function (b) { b.onclick = function () { emailForm(b.getAttribute("data-em"), $("#emEmail").value, admin); }; });
    $("#emForm").onsubmit = function (ev) {
      ev.preventDefault();
      var msg = $("#emMsg"), btn = $("#emBtn");
      var fail = function (m) { btn.disabled = false; msg.textContent = m; };
      var name = mode === "register" ? $("#emName").value.trim() : "";
      var mail = $("#emEmail").value.trim();
      var pass = mode === "reset" ? "" : $("#emPass").value;
      msg.textContent = "";
      if (mode === "register" && !name) return fail(t("nameRequired"));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return fail(t("emBadEmail"));
      if (mode === "register" && pass.length < 8) return fail(t("emWeak"));
      if (mode === "login" && !pass) return fail(t("emBadLogin"));
      btn.disabled = true;
      if (mode === "reset") {
        Store.resetPassword(mail).then(function () { fail(t("emResetSent")); }, function (e) {
          fail(e && e.code === "auth/user-not-found" ? t("emResetSent") : emailError(e));
        });
        return;
      }
      // On success the auth listener re-renders the page.
      (mode === "register" ? Store.registerEmail(name, mail, pass) : Store.loginEmail(mail, pass)).catch(function (e) { fail(emailError(e)); });
    };
  }

  function viewLogin(next) {
    if (USE_FIREBASE && Store.unverified) { viewVerify(); return; }
    var body, admin = USE_FIREBASE && next === "admin"; // administrators have their own entrance (#/admin)
    if (USE_FIREBASE) {
      body = '<button class="btn google block" id="gBtn">' +
        '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>' +
        esc(t("loginGoogle")) + '</button><div class="or"><span>' + esc(t("emOr")) + '</span></div><div id="emBox"></div>';
    } else {
      body = '<div class="notice">' + esc(t("demoNotice")) + "</div>" +
        '<label for="nameIn" style="display:block;text-align:left;font-weight:700;margin-bottom:6px">' + esc(t("yourName")) + "</label>" +
        '<input type="text" id="nameIn" maxlength="40" placeholder="' + esc(t("namePh")) + '" autocomplete="name">' +
        '<p id="loginMsg" class="small" style="color:var(--ng)"></p>' +
        '<button class="btn block" id="localBtn">' + esc(t("enter")) + "</button>";
    }
    app.innerHTML = '<div class="login-box panel' + (admin ? " admin-login" : "") + '"><div style="font-size:2.4rem">' + (admin ? "🛡️" : "🔐") + "</div><h1>" + esc(t(admin ? "adLoginTitle" : "loginTitle")) +
      '</h1><p class="lead">' + esc(t(admin ? "adLoginLead" : "loginLead")) + "</p>" + body +
      (admin ? '<a class="linkbtn" href="#/login">' + esc(t("adLearner")) + "</a>" : "") + "</div>";

    var go = function () { var h = "#/" + (next || "my"); if (location.hash === h) render(); else location.hash = h; };
    if (USE_FIREBASE) {
      $("#gBtn").onclick = function () {
        this.disabled = true;
        var btn = this;
        Store.loginGoogle().then(function () { if (Store.user) go(); else btn.disabled = false; })
          .catch(function () { btn.disabled = false; toast(t("loginFailed")); });
      };
      pendingNext = next;
      emailForm("login", "", admin);
    } else {
      var submit = function () {
        var name = $("#nameIn").value.trim();
        if (!name) { $("#loginMsg").textContent = t("nameRequired"); return; }
        Store.loginLocal(name); go();
      };
      $("#localBtn").onclick = submit;
      $("#nameIn").onkeydown = function (e) { if (e.key === "Enter") submit(); };
    }
  }

  function viewLessons() {
    var cards = LESSONS.map(function (l, i) {
      var s = Store.data.scores[l.id];
      var badge = isPassed(l.id)
        ? '<span class="badge done">✓ ' + esc(t("done")) + " " + s.best + "/" + s.total + "</span>"
        : s ? '<span class="badge">' + esc(t("best")) + ": " + s.best + "/" + s.total + "</span>"
            : '<span class="badge">' + esc(t("notStarted")) + "</span>";
      return '<a class="card" href="#/lesson/' + encodeURIComponent(l.id) + '">' +
        '<div class="num">' + esc(t("lesson")) + " " + (i + 1) + "</div>" +
        '<div class="title">' + esc(tx(l.title)) + "</div>" +
        (lang !== "ja" ? '<div class="jp">' + esc(l.title.ja) + "</div>" : "") +
        "<div>" + esc(tx(l.summary)) + "</div>" + badge + "</a>";
    }).join("");
    var pct = LESSONS.length ? Math.round(passedCount() / LESSONS.length * 100) : 0;
    app.innerHTML = "<h1>📘 " + esc(t("lessonsTitle")) + '</h1><p class="lead">' + esc(t("lessonsLead")) + "</p>" + courseBanner() +
      '<div class="panel"><strong>' + esc(t("lessonsDone")) + "</strong> " + passedCount() + " / " + LESSONS.length +
      '<div class="bar"><span style="width:' + pct + '%"></span></div></div>' +
      '<div class="grid">' + cards + "</div>";
  }

  // ---------- Watch progress ----------
  // users/{uid}.videos[key] = { b, pct, pos, dur, first, last }
  // b is a string of 100 "0"/"1" flags, one per hundredth of the video, set only while that part is really playing.
  var VIDEO_DONE = 90;       // percent
  var VIDEO_SAVE_MS = 30000; // how often progress is saved while playing
  function videoKey(v) { return v.id || v.youtubeId; }

  // data is Store.data or a user document. old = marked as watched before percentages were recorded.
  function videoState(v, data) {
    var p = (data.videos || {})[videoKey(v)];
    var w = !!(data.watched || {})[v.youtubeId];
    if (p) return { pct: p.pct || 0, done: w || p.pct >= VIDEO_DONE, old: w && p.pct < VIDEO_DONE, rec: p };
    return { pct: w ? 100 : 0, done: w, old: w, rec: null };
  }
  function courseVideos() { return VIDEOS.filter(function (v) { return v.course; }); }
  function clock(sec) { sec = Math.floor(sec || 0); var x = sec % 60; return Math.floor(sec / 60) + ":" + (x < 10 ? "0" : "") + x; }

  // YouTube's player API; without it a video still plays, but only the "I watched it" button records it.
  var ytReady = null;
  function loadYT() {
    if (!ytReady) ytReady = new Promise(function (ok, ng) {
      if (window.YT && window.YT.Player) { ok(); return; }
      window.onYouTubeIframeAPIReady = function () { ok(); };
      var sc = document.createElement("script");
      sc.src = "https://www.youtube.com/iframe_api";
      sc.onerror = function () { ytReady = null; ng(); };
      document.head.appendChild(sc);
    });
    return ytReady;
  }

  var playing = {}; // key -> tracker
  function stopVideos() { Object.keys(playing).forEach(function (k) { playing[k].stop(); }); }

  function trackVideo(v, frame) {
    var key = videoKey(v), player = null, dirty = false, savedAt = Date.now(), timer = null;
    function flush() { if (dirty) { dirty = false; savedAt = Date.now(); Store.saveVideo(key); } }
    function mark() {
      if (!player || !player.getDuration || player.getPlayerState() !== 1) return;
      var dur = player.getDuration(), pos = player.getCurrentTime();
      if (!dur) return;
      var now = new Date().toISOString();
      var p = Store.data.videos[key] || { b: "", pct: 0, first: now };
      var bits = (p.b || new Array(101).join("0")).split("");
      bits[Math.min(99, Math.floor(pos / dur * 100))] = "1";
      p.b = bits.join("");
      p.pct = bits.filter(function (x) { return x === "1"; }).length;
      p.pos = Math.floor(pos); p.dur = Math.round(dur); p.last = now;
      Store.data.videos[key] = p;
      dirty = true;
      var finished = p.pct >= VIDEO_DONE && !Store.data.watched[v.youtubeId];
      if (finished) Store.data.watched[v.youtubeId] = now;
      showProgress(v);
      if (finished || Date.now() - savedAt >= VIDEO_SAVE_MS) flush();
    }
    var tr = {
      flush: flush,
      stop: function () { clearInterval(timer); flush(); if (playing[key] === tr) delete playing[key]; }
    };
    if (playing[key]) playing[key].stop();
    playing[key] = tr;
    loadYT().then(function () {
      if (playing[key] !== tr) return;
      player = new window.YT.Player(frame, { events: { onStateChange: function (e) {
        if (e.data === 1) { // only one video at a time
          Object.keys(playing).forEach(function (k) { if (k !== key && playing[k].pause) playing[k].pause(); });
        } else if (e.data === 0 || e.data === 2) flush();
      } } });
      tr.pause = function () { if (player.pauseVideo) player.pauseVideo(); };
      timer = setInterval(mark, 1000);
    }).catch(function () {
      var b = document.querySelector('#v-' + v.youtubeId + ' [data-watched]');
      if (b) b.hidden = false;
    });
  }
  function flushVideos() { Object.keys(playing).forEach(function (k) { playing[k].flush(); }); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) flushVideos(); });
  window.addEventListener("pagehide", flushVideos);

  // Way in to the course videos, shown on the home and lessons pages.
  function courseBanner() {
    var list = courseVideos();
    if (!list.length) return "";
    var done = list.filter(function (v) { return videoState(v, Store.data).done; }).length;
    return '<a class="card course-banner" href="#/videos"><img src="https://i.ytimg.com/vi/' + esc(list[0].youtubeId) + '/mqdefault.jpg" alt=""><div>' +
      '<div class="num">🎬 ' + esc(t("videosTitle")) + '</div><div class="title">' + esc(t("vc", { n: list.length })) + "</div>" +
      (Store.user ? '<div class="small muted">' + esc(t("vDone", { n: done, t: list.length })) + "</div>" : "") + "</div></a>";
  }

  function progressHtml(v) {
    var st = videoState(v, Store.data);
    if (st.done) return '<span class="badge done">✓ ' + esc(t("watched")) + "</span>";
    if (!st.rec) return "";
    return '<div class="bar"><span style="width:' + st.pct + '%"></span></div><div class="small muted">' + esc(t("vProg", { n: st.pct })) + "</div>";
  }
  function courseProgressHtml() {
    var list = courseVideos();
    var done = list.filter(function (v) { return videoState(v, Store.data).done; }).length;
    return "<strong>" + esc(t("vDone", { n: done, t: list.length })) + '</strong><div class="bar"><span style="width:' + (list.length ? Math.round(done / list.length * 100) : 0) + '%"></span></div>' +
      '<div class="small muted">' + esc(t("vRule")) + "</div>";
  }
  function showProgress(v) {
    var card = document.getElementById("v-" + v.youtubeId);
    if (card) card.querySelector(".vprog").innerHTML = progressHtml(v);
    var c = document.getElementById("courseProg");
    if (c) c.innerHTML = courseProgressHtml();
  }

  function videoCard(v, autoplay) {
    var st = videoState(v, Store.data);
    // Continue from the last position unless the video is finished or was left within its last seconds.
    var from = st.rec && !st.done && st.rec.pos > 5 && st.rec.pos < st.rec.dur - 10 ? st.rec.pos : 0;
    var player = autoplay
      ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.youtubeId) + "?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=" + encodeURIComponent(location.origin) + (from ? "&start=" + from : "") +
        '" title="' + esc(tx(v.title)) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
      : '<button class="thumb" data-play="' + esc(v.youtubeId) + '" aria-label="' + esc(tx(v.title)) + '">' +
        '<img loading="lazy" src="https://i.ytimg.com/vi/' + esc(v.youtubeId) + '/hqdefault.jpg" alt="">' +
        '<div class="play"><span>▶</span></div>' + (st.done ? '<span class="watched">✓ ' + esc(t("watched")) + "</span>" : from ? '<span class="watched">' + esc(t("vResume")) + " " + clock(from) + "</span>" : "") + "</button>";
    return '<div class="video-card" id="v-' + esc(v.youtubeId) + '">' + player +
      '<div class="body">' + (v.no ? '<div class="vno">' + esc(t("vNo", { n: v.no })) + (v.minutes ? " · " + esc(t("vMin", { n: v.minutes })) : "") + "</div>" : "") +
      '<div class="title">' + esc(tx(v.title)) + "</div>" +
      '<div class="ch">' + esc(t("by")) + " " + esc(v.channel) + "</div>" +
      '<div class="small" style="margin-top:4px">' + esc(tx(v.desc)) + "</div>" +
      (autoplay && !st.done ? '<button class="btn secondary" hidden style="margin-top:10px;min-height:40px;padding:8px 14px" data-watched="' + esc(v.youtubeId) + '">✓ ' + esc(t("markWatched")) + "</button>" : "") +
      '<div class="vprog">' + progressHtml(v) + "</div></div></div>";
  }

  function bindVideos(container) {
    Array.prototype.forEach.call(container.querySelectorAll("[data-play]"), function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-play");
        var v = VIDEOS.filter(function (x) { return x.youtubeId === id; })[0];
        var card = document.getElementById("v-" + id);
        var tmp = document.createElement("div");
        tmp.innerHTML = videoCard(v, true);
        var fresh = tmp.firstChild;
        card.parentNode.replaceChild(fresh, card);
        bindVideos(container);
        trackVideo(v, fresh.querySelector("iframe"));
      };
    });
    Array.prototype.forEach.call(container.querySelectorAll("[data-watched]"), function (b) {
      b.onclick = function () {
        Store.data.watched[b.getAttribute("data-watched")] = new Date().toISOString();
        Store.save();
        b.outerHTML = '<span class="badge done">✓ ' + esc(t("watched")) + "</span>";
      };
    });
  }

  function viewVideos() {
    var course = courseVideos();
    var others = VIDEOS.filter(function (v) { return !v.course; });
    var grid = function (list) { return '<div class="grid">' + list.map(function (v) { return videoCard(v, false); }).join("") + "</div>"; };
    app.innerHTML = "<h1>🎬 " + esc(t("videosTitle")) + '</h1><p class="lead">' + esc(t("videosLead")) + "</p>" +
      (course.length ? "<h2>📚 " + esc(t("vc", { n: course.length })) + '</h2><div class="panel" id="courseProg">' + courseProgressHtml() + "</div>" + grid(course) + "<h2>" + esc(t("vo")) + "</h2>" : "") + grid(others);
    bindVideos(app);
  }

  function viewLesson(lesson, index) {
    var phrases = lesson.phrases.map(function (p, i) {
      return '<div class="phrase"><button class="speak" data-i="' + i + '" aria-label="' + esc(t("listen")) + '">🔊</button><div class="body">' +
        '<div class="ja" lang="ja">' + esc(p.ja) + '</div><div class="romaji">' + esc(p.romaji) + "</div>" +
        '<div class="meaning">' + esc(lang === "ja" ? p.en + " / " + p.hi : p[lang]) + "</div>" +
        '<div class="scene">' + esc(tx(p.scene)) + "</div></div></div>";
    }).join("");
    var vids = VIDEOS.filter(function (v) { return v.lesson === lesson.id; });

    app.innerHTML = '<a class="back" href="#/lessons">' + esc(t("backLessons")) + "</a>" +
      '<div class="num" style="color:var(--red);font-weight:800">' + esc(t("lesson")) + " " + (index + 1) + "</div>" +
      "<h1>" + esc(tx(lesson.title)) + '</h1><p class="lead">' + esc(tx(lesson.summary)) + "</p>" +
      "<h2>" + esc(t("phrases")) + "</h2>" + phrases +
      '<div class="tip"><strong>💡 ' + esc(t("point")) + ":</strong> " + esc(tx(lesson.tip)) + "</div>" +
      (vids.length ? "<h2>🎬 " + esc(t("relatedVideo")) + '</h2><div class="grid" id="lv">' + vids.map(function (v) { return videoCard(v, false); }).join("") + "</div>" : "") +
      '<div class="actions"><a class="btn block" href="#/quiz/' + encodeURIComponent(lesson.id) + '">📝 ' + esc(t("startQuiz")) + "</a></div>";

    $all(".speak").forEach(function (b) { b.onclick = function () { speak(lesson.phrases[+b.getAttribute("data-i")].ja); }; });
    if (vids.length) bindVideos($("#lv"));
  }

  // Generic multiple-choice runner used by lesson quizzes and the level test
  function runQuiz(opts) {
    var qs = opts.questions;
    var answers = new Array(qs.length);
    var html = qs.map(function (q, qi) {
      return '<div class="question" id="q' + qi + '">' +
        (opts.sectionLabel ? '<div class="sec">' + esc(opts.sectionLabel(q)) + "</div>" : "") +
        '<div class="q">Q' + (qi + 1) + ". " + esc(tx(q.q)) + "</div>" +
        q.choices.map(function (c, ci) {
          return '<button class="choice" data-q="' + qi + '" data-c="' + ci + '">' + String.fromCharCode(97 + ci) + ") " + esc(tx(c)) + "</button>";
        }).join("") + "</div>";
    }).join("");

    app.innerHTML = opts.header +
      '<div class="qprogress"><div class="small muted" id="qcount"></div><div class="bar red"><span id="qbar" style="width:0"></span></div></div>' +
      html + '<p id="msg" style="color:var(--ng)"></p>' +
      '<div class="actions"><button class="btn block" id="submitBtn">' + esc(t("submit")) + '</button></div><div id="result"></div>';

    function updateCount() {
      var n = answers.filter(function (a) { return a !== undefined; }).length;
      $("#qcount").textContent = t("answered", { n: n, t: qs.length });
      $("#qbar").style.width = Math.round(n / qs.length * 100) + "%";
    }
    updateCount();

    var buttons = $all(".choice");
    buttons.forEach(function (b) {
      b.onclick = function () {
        var qi = +b.getAttribute("data-q");
        answers[qi] = +b.getAttribute("data-c");
        $all('.choice[data-q="' + qi + '"]').forEach(function (x) { x.classList.toggle("selected", x === b); });
        updateCount();
      };
    });

    $("#submitBtn").onclick = function () {
      for (var i = 0; i < answers.length; i++) {
        if (answers[i] === undefined) {
          $("#msg").textContent = t("answerAll");
          document.getElementById("q" + i).scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
      }
      $("#msg").textContent = "";
      var score = 0;
      qs.forEach(function (q, qi) { if (answers[qi] === q.answer) score++; });
      buttons.forEach(function (b) {
        var qi = +b.getAttribute("data-q"), ci = +b.getAttribute("data-c");
        b.disabled = true; b.classList.remove("selected");
        if (ci === qs[qi].answer) b.classList.add("correct");
        else if (ci === answers[qi]) b.classList.add("wrong");
      });
      $("#submitBtn").style.display = "none";
      $("#result").innerHTML = opts.onResult(score, answers);
      if (opts.afterResult) opts.afterResult();
      $("#result").scrollIntoView({ behavior: "smooth" });
    };
  }

  function viewQuiz(lesson, index) {
    runQuiz({
      questions: lesson.quiz,
      header: '<a class="back" href="#/lesson/' + encodeURIComponent(lesson.id) + '">← ' + esc(tx(lesson.title)) + "</a>" +
        "<h1>📝 " + esc(t("quiz")) + ": " + esc(tx(lesson.title)) + "</h1>",
      onResult: function (score) {
        var total = lesson.quiz.length;
        var prev = Store.data.scores[lesson.id];
        Store.data.scores[lesson.id] = { best: Math.max(score, prev ? prev.best : 0), total: total, last: score, at: new Date().toISOString() };
        Store.save(true);
        var passed = score / total >= PASS_RATE;
        var next = LESSONS[index + 1];
        return '<div class="result"><div>' + esc(t("score")) + '</div><div class="score">' + score + " / " + total + "</div>" +
          "<p>" + esc(score === total ? t("perfect") : passed ? t("good") : t("tryAgain")) + "</p>" +
          '<div class="actions center"><button class="btn secondary" id="retryBtn">' + esc(t("retry")) + "</button>" +
          (next ? '<a class="btn" href="#/lesson/' + encodeURIComponent(next.id) + '">' + esc(t("next")) + " →</a>"
                : '<a class="btn" href="#/test">📝 ' + esc(t("takeTest")) + "</a>") + "</div></div>";
      },
      afterResult: function () { $("#retryBtn").onclick = function () { render(); window.scrollTo(0, 0); }; }
    });
  }

  function sectionBars(sections) {
    return Object.keys(TEST.sections).map(function (k) {
      var s = sections[k] || [0, 0];
      var pct = s[1] ? Math.round(s[0] / s[1] * 100) : 0;
      return '<div class="secrow"><span>' + esc(tx(TEST.sections[k])) + '</span><div class="bar"><span style="width:' + pct + '%"></span></div><span class="small">' + s[0] + "/" + s[1] + "</span></div>";
    }).join("");
  }

  function viewTestIntro() {
    var lt = latestTest();
    var lv = lt ? levelInfo(lt.level) : null;
    app.innerHTML = "<h1>📝 " + esc(tx(TEST.title)) + '</h1><p class="lead">' + esc(t("testLead")) + "</p>" +
      '<div class="panel"><div class="grid">' + Object.keys(TEST.sections).map(function (k) {
        var n = TEST.questions.filter(function (q) { return q.s === k; }).length;
        return '<div>✅ ' + esc(tx(TEST.sections[k])) + ' <span class="muted small">(' + n + ")</span></div>";
      }).join("") + "</div></div>" +
      (lt ? '<div class="panel"><strong>' + esc(t("lastResult")) + "</strong> (" + esc(fmtDate(lt.date)) + ')<br><span class="level-pill">' + esc(tx(lv.name)) + "</span> " + lt.score + " / " + lt.total + "</div>" : "") +
      '<div class="actions"><a class="btn block" href="#/test/start">' + esc(t("testStart")) + " →</a></div>";
  }

  function viewTestRun() {
    runQuiz({
      questions: TEST.questions,
      sectionLabel: function (q) { return tx(TEST.sections[q.s]); },
      header: '<a class="back" href="#/test">← ' + esc(tx(TEST.title)) + "</a><h1>📝 " + esc(tx(TEST.title)) + "</h1>",
      onResult: function (score, answers) {
        var sections = {};
        TEST.questions.forEach(function (q, i) {
          sections[q.s] = sections[q.s] || [0, 0];
          sections[q.s][1]++;
          if (answers[i] === q.answer) sections[q.s][0]++;
        });
        var lv = levelFor(score);
        Store.data.tests.push({ testId: TEST.id, date: new Date().toISOString(), score: score, total: TEST.questions.length, level: lv.id, sections: sections });
        Store.save(true);
        return '<div class="result"><div>' + esc(t("testResult")) + '</div><div class="score">' + score + " / " + TEST.questions.length + "</div>" +
          "<div>" + esc(t("yourLevel")) + '</div><div class="level-pill">' + esc(tx(lv.name)) + "</div>" +
          '<div style="text-align:left;margin-top:14px"><strong>' + esc(t("bySection")) + "</strong>" + sectionBars(sections) +
          '<div class="tip"><strong>💡 ' + esc(t("advice")) + ":</strong> " + esc(tx(lv.advice)) + "</div></div>" +
          '<div class="actions center"><a class="btn secondary" href="#/my">' + esc(t("toMy")) + '</a><a class="btn" href="#/lessons">📘 ' + esc(t("navLessons")) + "</a></div></div>";
      }
    });
  }

  function viewMy() {
    var lt = latestTest();
    var lv = lt ? levelInfo(lt.level) : null;
    var pc = passedCount();
    var vw = VIDEOS.filter(function (v) { return videoState(v, Store.data).done; }).length;

    var nextLesson = LESSONS.filter(function (l) { return !isPassed(l.id); })[0];
    var nextHtml = !lt ? '<a class="btn" href="#/test">📝 ' + esc(t("takeTest")) + "</a><p>" + esc(t("nextTest")) + "</p>"
      : nextLesson ? "<p>" + esc(t("nextLesson", { x: tx(nextLesson.title) })) + '</p><a class="btn" href="#/lesson/' + encodeURIComponent(nextLesson.id) + '">📘 ' + esc(tx(nextLesson.title)) + "</a>"
      : "<p>" + esc(t("nextRetest")) + '</p><a class="btn" href="#/test">📝 ' + esc(t("takeTest")) + "</a>";

    var hist = Store.data.tests.slice().reverse().map(function (x) {
      var l = levelInfo(x.level);
      return "<tr><td>" + esc(fmtDate(x.date)) + "</td><td>" + x.score + " / " + x.total + "</td><td>" + esc(l ? tx(l.name) : "-") + "</td></tr>";
    }).join("");

    var lessonRows = LESSONS.map(function (l) {
      var s = Store.data.scores[l.id];
      var pct = s ? Math.round(s.best / s.total * 100) : 0;
      return '<div class="secrow" style="grid-template-columns:1fr 90px 48px"><span>' + esc(tx(l.title)) + '</span><div class="bar"><span style="width:' + pct + '%"></span></div><span class="small">' + (isPassed(l.id) ? "✓" : (s ? pct + "%" : "-")) + "</span></div>";
    }).join("");

    app.innerHTML = "<h1>👤 " + esc(t("myTitle")) + "</h1>" +
      '<div class="panel" style="display:flex;align-items:center;gap:12px">' +
      '<div class="avatar" style="width:48px;height:48px;background:var(--red);color:#fff;font-size:1.3rem">' +
      (Store.user.photo ? '<img src="' + esc(Store.user.photo) + '" alt="" referrerpolicy="no-referrer">' : esc(displayName().charAt(0).toUpperCase())) + "</div>" +
      '<div style="flex:1;min-width:0"><strong>' + esc(displayName()) + '</strong><div class="small muted" style="overflow:hidden;text-overflow:ellipsis">' + esc(Store.user.email || t("demoNotice")) + "</div></div>" +
      '<button class="btn secondary" id="logoutBtn" style="min-height:40px;padding:6px 14px">' + esc(t("logout")) + "</button></div>" +
      '<div class="panel"><label for="nickIn" style="font-weight:800">✏️ ' + esc(t("nickname")) + "</label>" +
      '<div style="display:flex;gap:8px;margin-top:6px"><input type="text" id="nickIn" maxlength="30" value="' + esc(Store.data.nickname || "") + '" placeholder="' + esc(t("nicknamePh")) + '">' +
      '<button class="btn" id="nickBtn" style="min-height:44px;padding:8px 16px;white-space:nowrap">' + esc(t("saveNick")) + "</button></div>" +
      '<div class="small muted" style="margin-top:4px">' + esc(t("nickHelp")) + "</div></div>" +
      '<div class="stats">' +
      '<div class="stat"><div class="v">' + (lv ? "Lv" + lv.id : "-") + '</div><div class="l">' + esc(t("level")) + "</div></div>" +
      '<div class="stat"><div class="v">' + pc + "/" + LESSONS.length + '</div><div class="l">' + esc(t("lessonsDone")) + "</div></div>" +
      '<div class="stat"><div class="v">' + vw + "/" + VIDEOS.length + '</div><div class="l">' + esc(t("videosDone")) + "</div></div></div>" +
      '<div class="panel"><strong>🎯 ' + esc(t("nextStep")) + "</strong>" + nextHtml + "</div>" +
      (lt ? '<div class="panel"><strong>' + esc(t("level")) + ': </strong><span class="level-pill">' + esc(tx(lv.name)) + "</span>" + sectionBars(lt.sections) +
        '<div class="small muted">' + esc(tx(lv.advice)) + "</div></div>" : "") +
      '<div class="panel"><strong>📘 ' + esc(t("navLessons")) + "</strong>" + lessonRows + "</div>" +
      '<div class="panel"><strong>🎮 ' + esc(g("title")) + "</strong>" + ["kana", "word"].map(function (m) {
        return '<div class="secrow" style="grid-template-columns:1fr auto"><span>' + esc(g(m)) + '</span><span class="badge red" style="margin:0">🏆 ' + gameBest(m) + "</span></div>";
      }).join("") + "</div>" +
      "<h2>📝 " + esc(t("testHistory")) + "</h2>" +
      (hist ? '<div class="table-wrap"><table><thead><tr><th>' + esc(t("date")) + "</th><th>" + esc(t("score")) + "</th><th>" + esc(t("level")) + "</th></tr></thead><tbody>" + hist + "</tbody></table></div>"
            : '<p class="muted">' + esc(t("noHistory")) + "</p>");

    var saveNick = function () {
      Store.data.nickname = $("#nickIn").value.trim().slice(0, 30);
      if (!USE_FIREBASE) { Store.save(); toast(t("saved")); } else { Store.save(); }
      render();
    };
    $("#nickBtn").onclick = saveNick;
    $("#nickIn").onkeydown = function (e) { if (e.key === "Enter") saveNick(); };
    $("#logoutBtn").onclick = function () { Store.logout().then(function () { location.hash = "#/"; render(); }); };
  }

  // ======================================================================
  // Mini game: 60-second challenge
  // ======================================================================
  var GAME_TEXT = {
    ja: { title: "日本語ミニゲーム", lead: "60秒で何問正解できるかな？連続正解でボーナス点！", kana: "ひらがなチャレンジ", kanaD: "ひらがなの読み方を当てよう", word: "ことばチャレンジ", wordD: "日本語のことばの意味を当てよう",
          play: "スタート", best: "ベスト", time: "残り", combo: "連続", again: "もう一度", back: "ゲーム一覧", newBest: "自己ベスト更新！", yourScore: "スコア", correct: "正解", howRead: "読み方は？", whatMean: "意味は？",
          ranks: ["たまご", "見習い", "いちにんまえ", "日本語マスター"] },
    en: { title: "Japanese Mini Games", lead: "How many can you answer in 60 seconds? Get a streak for bonus points!", kana: "Hiragana Challenge", kanaD: "Guess how to read the hiragana", word: "Word Challenge", wordD: "Guess the meaning of the Japanese word",
          play: "Start", best: "Best", time: "Time", combo: "Streak", again: "Play again", back: "All games", newBest: "New personal best!", yourScore: "Score", correct: "Correct", howRead: "How do you read it?", whatMean: "What does it mean?",
          ranks: ["Egg", "Apprentice", "Pro", "Japanese Master"] },
    hi: { title: "जापानी मिनी गेम", lead: "60 सेकंड में कितने सही जवाब दे सकते हैं? लगातार सही पर बोनस अंक!", kana: "हिरागाना चैलेंज", kanaD: "हिरागाना कैसे पढ़ते हैं, बताइए", word: "शब्द चैलेंज", wordD: "जापानी शब्द का अर्थ बताइए",
          play: "शुरू करें", best: "सर्वश्रेष्ठ", time: "समय", combo: "लगातार", again: "फिर से खेलें", back: "सभी गेम", newBest: "नया व्यक्तिगत रिकॉर्ड!", yourScore: "स्कोर", correct: "सही", howRead: "इसे कैसे पढ़ते हैं?", whatMean: "इसका अर्थ क्या है?",
          ranks: ["अंडा", "नौसिखिया", "माहिर", "जापानी मास्टर"] }
  };
  function g(k) { return (GAME_TEXT[lang] || GAME_TEXT.en)[k]; }
  // English + Hindi together (plus Japanese when the UI is Japanese)
  function bi(k) { return (lang === "ja" ? GAME_TEXT.ja[k] + " / " : "") + GAME_TEXT.en[k] + " / " + GAME_TEXT.hi[k]; }

  var audioCtx = null;
  function beep(ok) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator(), gn = audioCtx.createGain();
      o.type = "sine";
      o.frequency.value = ok ? 880 : 220;
      gn.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gn.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (ok ? 0.15 : 0.3));
      o.connect(gn); gn.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + 0.3);
    } catch (e) {}
  }

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  function gameBest(mode) { var gs = Store.data.games || {}; return gs[mode] ? gs[mode].best : 0; }

  function viewGameMenu() {
    var modes = [{ id: "kana", ic: "あ" }, { id: "word", ic: "🍎" }];
    app.innerHTML = "<h1>🎮 " + esc(g("title")) + '</h1><p class="lead">' + esc(g("lead")) + "</p>" +
      '<div class="grid">' + modes.map(function (m) {
        return '<a class="card" href="#/game/' + m.id + '" style="text-align:center">' +
          '<div style="font-size:3rem;line-height:1.2">' + m.ic + "</div>" +
          '<div class="title">' + esc(g(m.id)) + "</div><div class=\"muted small\">" + esc(g(m.id + "D")) + "</div>" +
          '<span class="badge red">🏆 ' + esc(g("best")) + ": " + gameBest(m.id) + "</span>" +
          '<div class="actions center" style="margin:12px 0 0"><span class="btn">▶ ' + esc(g("play")) + "</span></div></a>";
      }).join("") + "</div>";
  }

  var gameTimer = null;
  function stopGame() { if (gameTimer) { clearInterval(gameTimer); gameTimer = null; } }

  function viewGamePlay(mode) {
    var D = window.GAME_DATA;
    var TOTAL = 60;
    var left = TOTAL, score = 0, combo = 0, maxCombo = 0, right = 0, busy = false;

    app.innerHTML = '<a class="back" href="#/game">← ' + esc(g("back")) + "</a>" +
      '<div class="game-hud"><div><div class="small muted">' + esc(g("yourScore")) + '</div><div class="v" id="gScore">0</div></div>' +
      '<div><div class="small muted">' + esc(g("combo")) + '</div><div class="v" id="gCombo">0</div></div>' +
      '<div><div class="small muted">' + esc(g("time")) + '</div><div class="v" id="gTime">' + TOTAL + "</div></div></div>" +
      '<div class="bar red"><span id="gBar" style="width:100%"></span></div>' +
      '<div id="gArea"></div>';

    function next() {
      busy = false;
      var html;
      if (mode === "kana") {
        var pool = shuffle(D.hiragana), q = pool[0];
        var opts = shuffle([q].concat(pool.slice(1, 4)));
        html = '<div class="game-q"><div class="small muted">' + esc(bi("howRead")) + '</div><div class="game-big" lang="ja">' + esc(q[0]) + "</div></div>" +
          '<div class="game-opts">' + opts.map(function (o) { return '<button class="game-opt" data-ok="' + (o === q ? 1 : 0) + '">' + esc(o[1]) + "</button>"; }).join("") + "</div>";
        render2(html, q[0]);
      } else {
        var wp = shuffle(D.words), w = wp[0];
        var wo = shuffle([w].concat(wp.slice(1, 4)));
        html = '<div class="game-q"><div class="small muted">' + esc(bi("whatMean")) + '</div><div class="game-big word" lang="ja">' + esc(w[0]) + '</div><div class="romaji">' + esc(w[1]) + "</div></div>" +
          '<div class="game-opts">' + wo.map(function (o) { return '<button class="game-opt" data-ok="' + (o === w ? 1 : 0) + '"><span style="font-size:1.6rem">' + o[2] + '</span><span class="opt-en">' + esc(o[3]) + '</span><span class="opt-hi">' + esc(o[4]) + "</span></button>"; }).join("") + "</div>";
        render2(html, w[0]);
      }
    }

    function render2(html, ja) {
      var area = document.getElementById("gArea");
      if (!area) return;
      area.innerHTML = html;
      Array.prototype.forEach.call(area.querySelectorAll(".game-opt"), function (b) {
        b.onclick = function () {
          if (busy || left <= 0) return;
          busy = true;
          var ok = b.getAttribute("data-ok") === "1";
          beep(ok);
          if (ok) {
            combo++; right++; maxCombo = Math.max(maxCombo, combo);
            score += 10 + Math.min(combo - 1, 5) * 2;
            b.classList.add("correct");
            speak(ja);
          } else {
            combo = 0;
            b.classList.add("wrong");
            Array.prototype.forEach.call(area.querySelectorAll('.game-opt[data-ok="1"]'), function (x) { x.classList.add("correct"); });
          }
          document.getElementById("gScore").textContent = score;
          var c = document.getElementById("gCombo");
          c.textContent = combo + (combo >= 3 ? " 🔥" : "");
          setTimeout(next, ok ? 450 : 900);
        };
      });
    }

    function finish() {
      stopGame();
      var area = document.getElementById("gArea");
      if (!area) return;
      Store.data.games = Store.data.games || {};
      var prev = Store.data.games[mode] || { best: 0, plays: 0 };
      var isBest = score > prev.best;
      Store.data.games[mode] = { best: Math.max(prev.best, score), plays: (prev.plays || 0) + 1, last: score, at: new Date().toISOString() };
      Store.save(true);
      var ranks = g("ranks");
      var rank = ranks[score >= 200 ? 3 : score >= 120 ? 2 : score >= 60 ? 1 : 0];
      area.innerHTML = '<div class="result"><div>' + esc(g("yourScore")) + '</div><div class="score">' + score + "</div>" +
        '<div class="level-pill">' + esc(rank) + "</div>" +
        (isBest ? '<p style="font-weight:800;color:var(--ok)">🎉 ' + esc(g("newBest")) + "</p>" : '<p class="muted">🏆 ' + esc(g("best")) + ": " + Math.max(prev.best, score) + "</p>") +
        '<p class="small">' + esc(g("correct")) + ": " + right + " ・ " + esc(g("combo")) + ": " + maxCombo + "</p>" +
        '<div class="actions center"><a class="btn secondary" href="#/game">' + esc(g("back")) + '</a><button class="btn" id="againBtn">↻ ' + esc(g("again")) + "</button></div></div>";
      document.getElementById("againBtn").onclick = function () { viewGamePlay(mode); };
    }

    stopGame();
    next();
    gameTimer = setInterval(function () {
      if (!document.getElementById("gTime")) { stopGame(); return; }
      left--;
      document.getElementById("gTime").textContent = Math.max(left, 0);
      document.getElementById("gBar").style.width = Math.max(left, 0) / TOTAL * 100 + "%";
      if (left <= 0) finish();
    }, 1000);
  }

  function viewAdmin() {
    if (!USE_FIREBASE) { app.innerHTML = "<h1>📊 " + esc(t("adminTitle")) + '</h1><div class="notice">' + esc(t("adminDemo")) + "</div>"; return; }
    if (!Store.isAdmin()) {
      app.innerHTML = '<div class="login-box panel admin-login"><div style="font-size:2.4rem">🛡️</div><h1>' + esc(t("adNotTitle")) + '</h1><p class="lead">' +
        esc(t("adNotLead")).replace("{e}", function () { return "<b>" + esc(Store.user.email || Store.user.name) + "</b>"; }) + "</p>" +
        '<button class="btn block" id="otBtn">' + esc(t("emOther")) + '</button><a class="linkbtn" href="#/my">' + esc(t("adLearner")) + "</a></div>";
      $("#otBtn").onclick = function () { this.disabled = true; Store.logout(); };
      return;
    }
    app.innerHTML = "<h1>📊 " + esc(t("adminTitle")) + '</h1><p class="lead">' + esc(t("adminLead")) + '</p><div class="spinner">' + esc(t("loading")) + "</div>";

    Store.allUsers().then(function (list) {
      list.sort(function (a, b) { return String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")); });
      var tested = list.filter(function (u) { return u.level; });
      var avg = tested.length ? (tested.reduce(function (s, u) { return s + u.level; }, 0) / tested.length).toFixed(1) : "-";
      var rows = list.map(function (u) {
        var lv = levelInfo(u.level);
        var lt = latestTest(u.tests || []);
        return "<tr><td>" + esc(u.nickname || u.name) + (u.nickname ? '<div class="small muted">' + esc(u.name) + "</div>" : "") + '</td><td class="small">' + esc(u.email) + "</td><td>" + (lv ? '<span class="badge red">' + esc(tx(lv.name)) + "</span>" : '<span class="badge">' + esc(t("noTest")) + "</span>") +
          "</td><td>" + (lt ? lt.score + "/" + lt.total : "-") + "</td><td>" + (u.tests ? u.tests.length : 0) +
          "</td><td>" + passedCount(u.scores || {}) + "/" + LESSONS.length + "</td><td>" + VIDEOS.filter(function (v) { return videoState(v, u).done; }).length + "/" + VIDEOS.length +
          '</td><td class="small">' + esc(fmtDate(u.updatedAt)) + '</td><td class="small">' + esc(fmtDate(u.lastLoginAt)) + "</td><td>" + (u.loginCount || 0) + "</td></tr>";
      }).join("");
      app.innerHTML = "<h1>📊 " + esc(t("adminTitle")) + '</h1><p class="lead">' + esc(t("adminLead")) + "</p>" +
        '<div class="stats"><div class="stat"><div class="v">' + list.length + '</div><div class="l">' + esc(t("learners")) + '</div></div>' +
        '<div class="stat"><div class="v">' + tested.length + '</div><div class="l">' + esc(t("tests")) + '</div></div>' +
        '<div class="stat"><div class="v">' + avg + '</div><div class="l">' + esc(t("avgLevel")) + "</div></div></div>" +
        '<div class="actions"><button class="btn secondary" id="reloadBtn">↻ ' + esc(t("reload")) + '</button><button class="btn" id="csvBtn">⬇ ' + esc(t("csv")) + '</button><a class="btn" href="#/admin/videos">🎬 ' + esc(t("vaOpen")) + '</a><button class="btn secondary" id="amJump" hidden>🛡️ ' + esc(t("amTitle")) + "</button></div>" +
        '<div class="table-wrap"><table><thead><tr><th>' + [t("name"), t("email"), t("level"), t("score"), t("tests"), t("lessonsDone"), t("videosDone"), t("lastActive"), t("lastLogin"), t("loginCount")].map(esc).join("</th><th>") +
        "</th></tr></thead><tbody>" + rows + "</tbody></table></div>" +
        '<div id="adminMgr"></div>' +
        '<h2 id="loginLog">🔑 ' + esc(t("llTitle")) + '</h2><div id="loginLogBox"><div class="spinner">' + esc(t("loading")) + "</div></div>" +
        '<h2 id="visitLog">🌐 ' + esc(t("vlTitle")) + '</h2><div id="visitLogBox"><div class="spinner">' + esc(t("loading")) + "</div></div>";

      $("#reloadBtn").onclick = viewAdmin;
      adminUsers = list;
      loadAdminMgr();
      loadLoginLog();
      loadVisitLog();
      $("#csvBtn").onclick = function () {
        var head = ["nickname", "google_name", "email", "level", "last_score", "tests", "lessons_passed", "videos_watched", "last_active", "last_login", "login_count"];
        var lines = [head.join(",")].concat(list.map(function (u) {
          var lt = latestTest(u.tests || []);
          return [u.nickname || "", u.name, u.email, u.level || "", lt ? lt.score + "/" + lt.total : "", (u.tests || []).length, passedCount(u.scores || {}), VIDEOS.filter(function (v) { return videoState(v, u).done; }).length, u.updatedAt || "", u.lastLoginAt || "", u.loginCount || 0]
            .map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(",");
        }));
        var blob = new Blob(["﻿" + lines.join("\n")], { type: "text/csv" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "seo-lms-learners.csv";
        a.click();
      };
    }).catch(function (e) {
      app.innerHTML = "<h1>📊 " + esc(t("adminTitle")) + '</h1><div class="notice">' + esc(t("adminOnly")) + '<br><span class="small muted">' + esc(e && e.message) + "</span></div>";
    });
  }

  // Video progress for every learner (#/admin/videos). Reads the same user documents as the admin page.
  var vaFilter = { scope: "course", status: "all", q: "" };
  function viewAdminVideos() {
    if (!USE_FIREBASE || !Store.isAdmin()) { viewAdmin(); return; }
    var head = '<a class="back" href="#/admin">' + esc(t("vaBack")) + "</a><h1>🎬 " + esc(t("vaTitle")) + '</h1><p class="lead">' + esc(t("vaLead")) + "</p>";
    app.innerHTML = head + '<div class="spinner">' + esc(t("loading")) + "</div>";
    Store.allUsers().then(function (users) {
      if (location.hash !== "#/admin/videos") return;
      if (!courseVideos().length) vaFilter.scope = "all";
      var opt = function (k, list) { return list.map(function (o) { return '<option value="' + o[0] + '"' + (vaFilter[k] === o[0] ? " selected" : "") + ">" + esc(t(o[1])) + "</option>"; }).join(""); };
      app.innerHTML = head + '<div class="va-tools">' +
        '<select id="vaScope" aria-label="' + esc(t("vaVideo")) + '">' + opt("scope", (courseVideos().length ? [["course", "vaCourse"]] : []).concat([["all", "vaAll"]])) + "</select>" +
        '<select id="vaStatus" aria-label="' + esc(t("vaByLearner")) + '">' + opt("status", [["all", "vaStAll"], ["none", "vaStNone"], ["part", "vaStPart"], ["done", "vaStDone"]]) + "</select>" +
        '<input type="text" id="vaQ" placeholder="' + esc(t("vaSearch")) + '" aria-label="' + esc(t("vaSearch")) + '" value="' + esc(vaFilter.q) + '"></div>' +
        '<div id="vaBody"></div>';
      $("#vaScope").onchange = function () { vaFilter.scope = this.value; drawAdminVideos(users); };
      $("#vaStatus").onchange = function () { vaFilter.status = this.value; drawAdminVideos(users); };
      $("#vaQ").oninput = function () { vaFilter.q = this.value; drawAdminVideos(users); };
      drawAdminVideos(users);
    }).catch(function (e) {
      app.innerHTML = head + '<div class="notice">' + esc(t("adminOnly")) + '<br><span class="small muted">' + esc(e && e.message) + "</span></div>";
    });
  }

  function drawAdminVideos(users) {
    var vids = vaFilter.scope === "course" ? courseVideos() : VIDEOS;
    var label = function (v) { return v.no ? t("vNo", { n: v.no }) : tx(v.title); };
    var all = users.map(function (u) {
      var st = vids.map(function (v) { return videoState(v, u); });
      var done = st.filter(function (x) { return x.done; }).length;
      var started = st.some(function (x) { return x.done || x.rec; });
      var last = st.reduce(function (m, x) { return x.rec && x.rec.last > m ? x.rec.last : m; }, "");
      return { u: u, st: st, done: done, last: last, status: done === vids.length && done ? "done" : started ? "part" : "none",
               avg: st.length ? Math.round(st.reduce(function (n, x) { return n + (x.done ? 100 : x.pct); }, 0) / st.length) : 0 };
    });
    var q = vaFilter.q.trim().toLowerCase();
    var rows = all.filter(function (r) {
      return (vaFilter.status === "all" || r.status === vaFilter.status) &&
        (!q || [r.u.nickname, r.u.name, r.u.email].join(" ").toLowerCase().indexOf(q) >= 0);
    }).sort(function (a, b) { return b.last.localeCompare(a.last) || b.avg - a.avg; });
    var stat = function (v, l) { return '<div class="stat"><div class="v">' + v + '</div><div class="l">' + esc(t(l)) + "</div></div>"; };
    var count = function (f) { return all.filter(f).length; };
    var cell = function (x) {
      if (x.old) return '<td class="va-c done">✓</td>';
      return '<td class="va-c' + (x.done ? " done" : x.pct || x.rec ? " part" : "") + '">' + (x.done || x.rec ? x.pct + "%" : "–") + "</td>";
    };

    var byVideo = vids.map(function (v, i) {
      var c = all.filter(function (r) { return r.st[i].done || r.st[i].rec; }).length;
      var d = all.filter(function (r) { return r.st[i].done; }).length;
      var avg = all.length ? Math.round(all.reduce(function (n, r) { return n + (r.st[i].done ? 100 : r.st[i].pct); }, 0) / all.length) : 0;
      return "<tr><td>" + (v.no ? "<b>" + esc(label(v)) + "</b> " : "") + esc(tx(v.title)) + "</td><td>" + c + "</td><td>" + d + '</td><td><div class="va-bar"><div class="bar"><span style="width:' + avg + '%"></span></div>' + avg + "%</div></td></tr>";
    }).join("");
    var byUser = rows.map(function (r, n) {
      var u = r.u;
      var detail = vids.map(function (v, i) {
        var x = r.st[i], p = x.rec || {};
        return "<tr><td>" + (v.no ? "<b>" + esc(label(v)) + "</b> " : "") + esc(tx(v.title)) + "</td>" + cell(x) + "<td>" + (p.dur ? clock(p.pos) + " / " + clock(p.dur) : "-") +
          '</td><td class="small">' + esc(fmtDate(p.first)) + '</td><td class="small">' + esc(fmtDate(p.last)) + "</td></tr>";
      }).join("");
      return '<tr><td class="va-name"><button class="linkbtn" data-va="' + n + '" aria-expanded="false">' + esc(u.nickname || u.name || "-") + '</button><div class="small muted">' + esc(u.email) + "</div></td>" +
        "<td><b>" + r.done + "/" + vids.length + "</b> (" + r.avg + "%)</td>" + r.st.map(cell).join("") + '<td class="small">' + esc(fmtDate(r.last)) + "</td></tr>" +
        '<tr id="vaD' + n + '" hidden><td colspan="' + (vids.length + 3) + '"><table class="va-detail"><thead><tr><th>' + [t("vaVideo"), "%", t("vaPos"), t("vaFirst"), t("vaLast")].map(esc).join("</th><th>") + "</th></tr></thead><tbody>" + detail + "</tbody></table></td></tr>";
    }).join("");

    $("#vaBody").innerHTML = '<div class="stats">' + stat(count(function (r) { return r.status !== "none"; }) + "/" + all.length, "vaStarted") + stat(count(function (r) { return r.status === "done"; }), "vaFinished") +
      stat((all.length ? Math.round(all.reduce(function (n, r) { return n + r.avg; }, 0) / all.length) : 0) + "%", "vaAvg") + "</div>" +
      '<div class="actions"><button class="btn secondary" id="vaReload">↻ ' + esc(t("reload")) + '</button><button class="btn" id="vaCsv">⬇ ' + esc(t("vaCsv")) + "</button></div>" +
      "<h2>" + esc(t("vaByLearner")) + '</h2><p class="small muted">' + esc(t("vaDetail")) + " " + esc(t("vaOld")) + "</p>" +
      (rows.length ? '<div class="table-wrap"><table><thead><tr><th class="va-name">' + esc(t("name")) + "</th><th>" + esc(t("vaTotal")) + "</th>" +
        vids.map(function (v) { return '<th class="va-c" title="' + esc(tx(v.title)) + '">' + esc(v.no ? label(v) : label(v).slice(0, 8) + "…") + "</th>"; }).join("") + "<th>" + esc(t("vaLast")) + "</th></tr></thead><tbody>" + byUser + "</tbody></table></div>"
        : '<p class="muted">' + esc(t("vaNone")) + "</p>") +
      "<h2>" + esc(t("vaByVideo")) + '</h2><div class="table-wrap"><table><thead><tr><th>' + [t("vaVideo"), t("vaStart"), t("vaComp"), t("vaAvg")].map(esc).join("</th><th>") + "</th></tr></thead><tbody>" + byVideo + "</tbody></table></div>";

    $all("[data-va]").forEach(function (b) {
      b.onclick = function () {
        var d = document.getElementById("vaD" + b.getAttribute("data-va"));
        d.hidden = !d.hidden;
        b.setAttribute("aria-expanded", String(!d.hidden));
      };
    });
    $("#vaReload").onclick = viewAdminVideos;
    $("#vaCsv").onclick = function () {
      var lines = [["name", "nickname", "email", "video", "percent", "finished", "position_sec", "length_sec", "first_watched", "last_watched"].join(",")];
      rows.forEach(function (r) {
        vids.forEach(function (v, i) {
          var x = r.st[i], p = x.rec || {};
          lines.push([r.u.name, r.u.nickname, r.u.email, (v.no ? label(v) + " " : "") + tx(v.title), x.old ? "" : x.pct, x.done ? "yes" : "no", p.pos, p.dur, p.first, p.last]
            .map(function (c) { return '"' + String(c == null ? "" : c).replace(/"/g, '""') + '"'; }).join(","));
        });
      });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv" }));
      a.download = "seo-lms-video-progress.csv";
      a.click();
    };
  }

  // Administrator list (Firestore: admins/{e-mail}, history in adminLog).
  // Only the owners named in the Firestore rules can read or change it, so for everyone else this section stays hidden.
  // config/owners is a readable copy of the owner list in the rules; the rules only accept an exact copy.
  var adminUsers = [];
  function loadAdminMgr(msg) {
    if (!document.getElementById("adminMgr")) return;
    Promise.all([
      Store.db.collection("admins").get(),
      Store.db.collection("adminLog").orderBy("at", "desc").limit(50).get(),
      Store.db.collection("config").doc("owners").get().then(function (d) { return (d.exists && d.data().emails) || []; }).catch(function () { return []; })
    ]).then(function (r) {
      var box = document.getElementById("adminMgr");
      if (!box) return;
      var list = [], log = [], owners = r[2], names = {};
      adminUsers.forEach(function (u) { if (u.email) names[String(u.email).toLowerCase()] = u.name || u.nickname || "-"; });
      r[0].forEach(function (d) { var x = d.data(); x.id = d.id; list.push(x); });
      r[1].forEach(function (d) { log.push(d.data()); });
      list = list.filter(function (a) { return owners.indexOf(a.id) < 0; });
      var person = function (e, role, by, btn) {
        var reg = Object.prototype.hasOwnProperty.call(names, e);
        return "<tr><td>" + esc(reg ? names[e] : "-") + '</td><td class="small">' + esc(e) + '</td><td><span class="badge' + (role === "amOwner" ? " red" : "") + '">' + esc(t(role)) + "</span></td><td>" +
          (reg ? "✅ " : "⚠️ ") + esc(t(reg ? "amReg" : "amUnreg")) + '</td><td class="small">' + by + "</td><td>" + btn + "</td></tr>";
      };
      var when = function (v) { return v.at && v.at.toDate ? fmtDate(v.at.toDate().toISOString()) : "-"; };
      var fill = function (k, e) { return esc(t(k)).replace("{e}", function () { return "<b>" + esc(e) + "</b>"; }); };
      var head = function (ks) { return '<div class="table-wrap"><table><thead><tr>' + ks.map(function (k) { return "<th>" + (k ? esc(t(k)) : "") + "</th>"; }).join("") + "</tr></thead><tbody>"; };
      box.innerHTML = '<h2>🛡️ ' + esc(t("amTitle")) + '</h2><p class="small muted">' + esc(t("amLead")) + "</p>" +
        '<form id="amForm" class="am-form" novalidate><label for="amEmail">' + esc(t("emEmail")) + '</label><div class="am-row"><input type="email" id="amEmail" maxlength="200" autocomplete="off" inputmode="email"><button class="btn" type="submit">＋ ' + esc(t("amAdd")) + "</button></div></form>" +
        '<div id="amMsg" role="status" aria-live="polite">' + (msg ? '<div class="notice">' + msg(fill) + "</div>" : "") + "</div>" +
        "<h3>" + esc(t("amCount").replace("{n}", owners.length + list.length)) + "</h3>" +
        (owners.length + list.length ? head(["name", "email", "amRole", "amState", "amBy", ""]) +
          owners.map(function (e) { return person(e, "amOwner", "-", '<span class="small muted">' + esc(t("amFixed")) + "</span>"); }).join("") +
          list.map(function (a, i) {
            return person(a.id, "amViewer", esc(a.by) + '<div class="muted">' + esc(when(a)) + "</div>", '<button class="btn secondary am-del" data-i="' + i + '">' + esc(t("amDel")) + "</button>");
          }).join("") + "</tbody></table></div>" : '<p class="muted">' + esc(t("amNone")) + "</p>") +
        (log.length ? '<details class="am-log"><summary>' + esc(t("amLog")) + "</summary>" + head(["vlTime", "amWho", "amWhat", "email"]) + log.map(function (v) {
          return '<tr><td class="small">' + esc(when(v)) + '</td><td class="small">' + esc(v.by) + "</td><td>" + esc(t(v.action === "add" ? "amLogAdd" : "amLogDel")) + '</td><td class="small">' + esc(v.target) + "</td></tr>";
        }).join("") + "</tbody></table></div></details>" : "");
      var jump = document.getElementById("amJump");
      if (jump) { jump.hidden = false; jump.onclick = function () { box.scrollIntoView({ behavior: "smooth" }); }; }

      var say = function (html) { $("#amMsg").innerHTML = '<div class="notice">' + html + "</div>"; };
      var ask = function (html, yes, run) {
        say(html + '<div class="actions"><button class="btn" id="amYes">' + esc(t(yes)) + '</button><button class="btn secondary" id="amNo">' + esc(t("amCancel")) + "</button></div>");
        $("#amNo").onclick = function () { $("#amMsg").innerHTML = ""; };
        $("#amYes").onclick = function () { this.disabled = true; run(); };
        $("#amYes").focus();
      };
      var change = function (action, email, done) {
        var by = String(Store.user.email).toLowerCase(), now = firebase.firestore.FieldValue.serverTimestamp();
        var ref = Store.db.collection("admins").doc(email), b = Store.db.batch();
        if (action === "add") b.set(ref, { email: email, by: by, at: now }); else b.delete(ref);
        b.set(Store.db.collection("adminLog").doc(), { action: action, target: email, by: by, at: now });
        b.commit().then(function () { loadAdminMgr(done); }).catch(function () { say(esc(t("amErr"))); });
      };
      $("#amForm").onsubmit = function (ev) {
        ev.preventDefault();
        var e = $("#amEmail").value.trim().toLowerCase();
        if (!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(e)) { say(esc(t("emBadEmail"))); return; }
        if (owners.indexOf(e) >= 0 || list.some(function (a) { return a.id === e; })) { say(esc(t("amDup"))); return; }
        var other = e.split("@")[1] !== String(Store.user.email).toLowerCase().split("@")[1];
        ask(fill("amAsk", e) + (other ? "<br><b>⚠️ " + esc(t("amDomain")) + "</b>" : ""), "amDo", function () {
          var url = location.origin + location.pathname + "#/admin";
          change("add", e, function (f) { return f("amAdded", e) + "<br>" + esc(url); });
        });
      };
      $all(".am-del").forEach(function (b) {
        b.onclick = function () {
          var e = list[+b.getAttribute("data-i")].id;
          ask(fill("amAskDel", e), "amDelDo", function () { change("remove", e, function (f) { return f("amDeleted", e); }); });
          $("#amMsg").scrollIntoView({ block: "center" });
        };
      });
    }).catch(function () { /* not an owner: keep hidden */ });
  }

  // Visit log (Firestore: visitLog/{auto id}) - admin only
  var VISIT_LOG_LIMIT = 300;
  function deviceOf(ua) {
    ua = String(ua || "");
    var os = /iPhone|iPad|iPod/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS X|Macintosh/.test(ua) ? "Mac" : /CrOS/.test(ua) ? "ChromeOS" : /Linux/.test(ua) ? "Linux" : "?";
    var br = /Edg\//.test(ua) ? "Edge" : /OPR\/|Opera/.test(ua) ? "Opera" : /SamsungBrowser/.test(ua) ? "Samsung" : /Line\//.test(ua) ? "LINE" : /FBAN|FBAV|Instagram/.test(ua) ? "SNS" :
      /Chrome\/|CriOS/.test(ua) ? "Chrome" : /Firefox\/|FxiOS/.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "?";
    var kind = /Mobi|iPhone|Android.*Mobile/.test(ua) ? "📱" : /iPad|Tablet|Android/.test(ua) ? "📱" : "💻";
    return kind + " " + os + " / " + br;
  }
  function loadVisitLog() {
    var box = document.getElementById("visitLogBox");
    if (!box) return;
    Store.db.collection("visitLog").orderBy("at", "desc").limit(VISIT_LOG_LIMIT).get().then(function (qs) {
      var list = [];
      qs.forEach(function (d) { var x = d.data(); x.id = d.id; list.push(x); });
      box = document.getElementById("visitLogBox");
      if (!box) return;
      if (!list.length) { box.innerHTML = '<p class="muted">' + esc(t("vlNone")) + "</p>"; return; }
      var ips = {};
      list.forEach(function (v) { if (v.ip) ips[v.ip] = 1; });
      var timeOf = function (v) { return v.at && v.at.toDate ? v.at.toDate().toISOString() : (v.clientAt || ""); };
      var place = function (v) { return [v.city, v.region, v.country].filter(function (s) { return s; }).join(", "); };
      var rows = list.map(function (v) {
        return '<tr><td class="small">' + esc(fmtDate(timeOf(v))) + "</td><td><code>" + esc(v.ip || "-") + '</code></td><td class="small">' + esc(place(v) || "-") +
          '</td><td class="small">' + esc(v.isp || "-") + '</td><td class="small">' + esc(deviceOf(v.ua)) + '<div class="muted">' + esc(v.lang || "") + (v.screen ? " · " + esc(v.screen) : "") + "</div>" +
          '</td><td class="small">' + esc(v.page || "#/") + (v.ref ? '<div class="muted">' + esc(t("vlFrom")) + ": " + esc(v.ref) + "</div>" : "") +
          '</td><td class="small">' + (v.uid ? esc(v.name || "") + '<div class="muted">' + esc(v.email || "") + "</div>" : '<span class="muted">' + esc(t("vlGuest")) + "</span>") + "</td></tr>";
      }).join("");
      box.innerHTML = '<p class="small muted">' + esc(t("vlLead").replace("{n}", VISIT_LOG_LIMIT)) + "</p>" +
        '<div class="stats"><div class="stat"><div class="v">' + list.length + '</div><div class="l">' + esc(t("vlShown")) + '</div></div>' +
        '<div class="stat"><div class="v">' + Object.keys(ips).length + '</div><div class="l">' + esc(t("vlUnique")) + "</div></div></div>" +
        '<div class="actions"><button class="btn" id="vlCsvBtn">⬇ ' + esc(t("vlCsv")) + "</button></div>" +
        '<div class="table-wrap"><table><thead><tr><th>' + [t("vlTime"), t("vlIp"), t("vlPlace"), t("vlIsp"), t("vlDevice"), t("vlPage"), t("vlUser")].map(esc).join("</th><th>") +
        "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
      $("#vlCsvBtn").onclick = function () {
        var head = ["time", "ip", "country", "region", "city", "isp", "device", "user_agent", "language", "screen", "page", "referrer", "user_name", "user_email"];
        var lines = [head.join(",")].concat(list.map(function (v) {
          return [timeOf(v), v.ip, v.country, v.region, v.city, v.isp, deviceOf(v.ua), v.ua, v.lang, v.screen, v.page, v.ref, v.name, v.email]
            .map(function (x) { return '"' + String(x == null ? "" : x).replace(/"/g, '""') + '"'; }).join(",");
        }));
        var blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "seo-lms-visits.csv";
        a.click();
      };
    }).catch(function (e) {
      box = document.getElementById("visitLogBox");
      if (box) box.innerHTML = '<div class="notice">' + esc(t("vlErr")) + '<br><span class="small muted">' + esc(e && e.message) + "</span></div>";
    });
  }

  // Login log (Firestore: loginLog/{auto id}) - admin only
  var LOGIN_LOG_LIMIT = 300;
  function loadLoginLog() {
    var box = document.getElementById("loginLogBox");
    if (!box) return;
    Store.db.collection("loginLog").orderBy("at", "desc").limit(LOGIN_LOG_LIMIT).get().then(function (qs) {
      var list = [];
      qs.forEach(function (d) { list.push(d.data()); });
      box = document.getElementById("loginLogBox");
      if (!box) return;
      if (!list.length) { box.innerHTML = '<p class="muted">' + esc(t("llNone")) + "</p>"; return; }
      var timeOf = function (v) { return v.at && v.at.toDate ? v.at.toDate().toISOString() : (v.clientAt || ""); };
      var people = {}, today = {}, td = jstDate();
      list.forEach(function (v) {
        people[v.uid] = 1;
        var iso = timeOf(v);
        if (iso && new Date(new Date(iso).getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10) === td) today[v.uid] = 1;
      });
      var place = function (v) { return [v.city, v.country].filter(function (s) { return s; }).join(", "); };
      var rows = list.map(function (v) {
        return '<tr><td class="small">' + esc(fmtDate(timeOf(v))) + "</td><td>" + esc(v.nickname || v.name || "-") + ((v.nickname && v.name) ? '<div class="small muted">' + esc(v.name) + "</div>" : "") +
          '</td><td class="small">' + esc(v.email || "-") + "</td><td>" + (v.kind === "login" ? '<span class="badge red">' + esc(t("llNew")) + "</span>" : '<span class="badge">' + esc(t("llCont")) + "</span>") +
          '</td><td class="small">' + esc(deviceOf(v.ua)) + '</td><td class="small"><code>' + esc(v.ip || "-") + "</code>" + (place(v) ? '<div class="muted">' + esc(place(v)) + "</div>" : "") + "</td></tr>";
      }).join("");
      box.innerHTML = '<p class="small muted">' + esc(t("llLead").replace("{n}", LOGIN_LOG_LIMIT)) + "</p>" +
        '<div class="stats"><div class="stat"><div class="v">' + Object.keys(people).length + '</div><div class="l">' + esc(t("llPeople")) + '</div></div>' +
        '<div class="stat"><div class="v">' + Object.keys(today).length + '</div><div class="l">' + esc(t("llToday")) + "</div></div></div>" +
        '<div class="actions"><button class="btn" id="llCsvBtn">⬇ ' + esc(t("llCsv")) + "</button></div>" +
        '<div class="table-wrap"><table><thead><tr><th>' + [t("vlTime"), t("name"), t("email"), t("llKind"), t("vlDevice"), t("vlIp")].map(esc).join("</th><th>") +
        "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
      $("#llCsvBtn").onclick = function () {
        var head = ["time", "nickname", "google_name", "email", "type", "device", "user_agent", "ip", "country", "city"];
        var lines = [head.join(",")].concat(list.map(function (v) {
          return [timeOf(v), v.nickname, v.name, v.email, v.kind === "login" ? "new_sign_in" : "visit_signed_in", deviceOf(v.ua), v.ua, v.ip, v.country, v.city]
            .map(function (x) { return '"' + String(x == null ? "" : x).replace(/"/g, '""') + '"'; }).join(",");
        }));
        var blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "seo-lms-logins.csv";
        a.click();
      };
    }).catch(function (e) {
      box = document.getElementById("loginLogBox");
      if (box) box.innerHTML = '<div class="notice">' + esc(t("llErr")) + '<br><span class="small muted">' + esc(e && e.message) + "</span></div>";
    });
  }

  // Record a login: once per browser session per account, plus every fresh sign-in.
  function logLogin(u) {
    if (!USE_FIREBASE || !u) return;
    var fresh = false, key = "seo-lms-loginlog-" + u.uid;
    try {
      fresh = sessionStorage.getItem("seo-lms-login-pending") === "1";
      sessionStorage.removeItem("seo-lms-login-pending");
      if (!fresh && sessionStorage.getItem(key) === "1") return;
      sessionStorage.setItem(key, "1");
    } catch (e) {}
    var cut = function (x, n) { return String(x == null ? "" : x).slice(0, n); };
    Store.db.collection("users").doc(u.uid).set({
      lastLoginAt: new Date().toISOString(),
      loginCount: firebase.firestore.FieldValue.increment(1)
    }, { merge: true }).catch(function () {});
    lookupIpOnce().then(function (g) {
      return Store.db.collection("loginLog").add({
        at: firebase.firestore.FieldValue.serverTimestamp(),
        clientAt: new Date().toISOString(),
        uid: u.uid, kind: fresh ? "login" : "session",
        name: cut(u.displayName, 100), nickname: cut(Store.data && Store.data.nickname, 100), email: cut(u.email, 200),
        ua: cut(navigator.userAgent, 300), ip: g.ip, country: g.country, city: g.city
      });
    }).catch(function () {});
  }

  // Record one visit per browser session: IP + approximate place from a free lookup service.
  function getJSON(url) {
    var ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 5000) : null;
    return fetch(url, ctl ? { signal: ctl.signal } : {}).then(function (r) { if (timer) clearTimeout(timer); if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function lookupIp() {
    var cut = function (s, n) { return String(s == null ? "" : s).slice(0, n); };
    return getJSON("https://ipapi.co/json/").then(function (j) {
      if (!j || j.error || !j.ip) throw new Error("ipapi");
      return { ip: j.ip, country: j.country_name, region: j.region, city: j.city, isp: j.org };
    }).catch(function () {
      return getJSON("https://ipwho.is/").then(function (j) {
        if (!j || j.success === false || !j.ip) throw new Error("ipwho");
        return { ip: j.ip, country: j.country, region: j.region, city: j.city, isp: j.connection && (j.connection.isp || j.connection.org) };
      });
    }).catch(function () {
      return getJSON("https://api.ipify.org?format=json").then(function (j) { return { ip: j.ip }; });
    }).catch(function () { return { ip: "" }; }).then(function (g) {
      return { ip: cut(g.ip, 60), country: cut(g.country, 80), region: cut(g.region, 80), city: cut(g.city, 80), isp: cut(g.isp, 120) };
    });
  }
  var ipPromise = null;
  function lookupIpOnce() { if (!ipPromise) ipPromise = lookupIp(); return ipPromise; }
  function logVisit() {
    if (!USE_FIREBASE) return;
    try { if (sessionStorage.getItem("seo-lms-logged") === "1") return; sessionStorage.setItem("seo-lms-logged", "1"); } catch (e) {}
    var page = String(location.hash || "#/").slice(0, 100);
    var ref = String(document.referrer || "");
    if (ref.indexOf(location.origin) === 0) ref = "";
    // wait for the first login state so a signed-in visitor is linked to their account
    var authReady = new Promise(function (res) {
      var off = firebase.auth().onAuthStateChanged(function (u) { off(); res(u); });
    });
    Promise.all([lookupIpOnce(), authReady]).then(function (r) {
      var g = r[0], u = r[1];
      var rec = {
        at: firebase.firestore.FieldValue.serverTimestamp(),
        clientAt: new Date().toISOString(),
        ip: g.ip, country: g.country, region: g.region, city: g.city, isp: g.isp,
        ua: String(navigator.userAgent || "").slice(0, 300),
        lang: String(navigator.language || "").slice(0, 20),
        screen: (window.screen ? screen.width + "x" + screen.height : "").slice(0, 20),
        page: page, ref: ref.slice(0, 200),
        uid: u ? u.uid : "", name: u ? String(u.displayName || "").slice(0, 100) : "", email: u ? String(u.email || "").slice(0, 200) : ""
      };
      return firebase.firestore().collection("visitLog").add(rec);
    }).catch(function () {});
  }

  // ======================================================================
  // Access counter (Firestore: stats/visits {total, today, date})
  // ======================================================================
  var visits = null;
  function jstDate() { return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10); }
  function renderVisits() {
    var el = document.getElementById("visitCounter");
    if (!el || !visits) return;
    el.innerHTML = "👀 " + esc(t("visitsTotal")) + ": <strong>" + Number(visits.total || 0).toLocaleString() + "</strong>　" +
      esc(t("visitsToday")) + ": <strong>" + (visits.date === jstDate() ? Number(visits.today || 0).toLocaleString() : 0) + "</strong>";
  }
  function initCounter() {
    if (!USE_FIREBASE) return;
    var db = firebase.firestore();
    var ref = db.collection("stats").doc("visits");
    var counted = false;
    try { counted = sessionStorage.getItem("seo-lms-counted") === "1"; } catch (e) {}
    var p = counted ? ref.get().then(function (snap) { return snap.exists ? snap.data() : null; })
      : db.runTransaction(function (tr) {
          return tr.get(ref).then(function (snap) {
            var d = snap.exists ? snap.data() : { total: 0, today: 0, date: "" };
            var today = jstDate();
            var nd = { total: (d.total || 0) + 1, today: d.date === today ? (d.today || 0) + 1 : 1, date: today };
            tr.set(ref, nd);
            return nd;
          });
        }).then(function (nd) { try { sessionStorage.setItem("seo-lms-counted", "1"); } catch (e) {} return nd; });
    p.then(function (d) { if (d) { visits = d; renderVisits(); } }).catch(function () {});
  }


  // ======================================================================
  // 一日一話 四コマ漫画 / Daily 4-panel comic
  // ======================================================================
  var MANGA_TEXT = {
    ja: { lead: "毎日1話、新しいお話が公開されます。左が日本語、右が翻訳です。", ep: "第{n}話", today: "今日の四コマ", read: "読む", list: "これまでのお話", prev: "← 前の話", next: "次の話 →",
          key: "今日の日本語", words: "ことば", script: "セリフと読み方", soon: "次のお話は明日公開！", vsEn: "日本語 ⇄ English", vsHi: "日本語 ⇄ हिन्दी", jaCol: "日本語", newB: "NEW" },
    en: { lead: "A new story every day. Japanese on the left, translation on the right.", ep: "Episode {n}", today: "Today's comic", read: "Read", list: "All episodes", prev: "← Previous", next: "Next →",
          key: "Today's Japanese", words: "Words", script: "Lines and reading", soon: "Next episode comes out tomorrow!", vsEn: "日本語 ⇄ English", vsHi: "日本語 ⇄ हिन्दी", jaCol: "日本語 Japanese", newB: "NEW" },
    hi: { lead: "हर दिन एक नई कहानी। बाईं ओर जापानी, दाईं ओर अनुवाद।", ep: "एपिसोड {n}", today: "आज की कॉमिक", read: "पढ़ें", list: "सभी एपिसोड", prev: "← पिछला", next: "अगला →",
          key: "आज की जापानी", words: "शब्द", script: "संवाद और उच्चारण", soon: "अगला एपिसोड कल आएगा!", vsEn: "日本語 ⇄ English", vsHi: "日本語 ⇄ हिन्दी", jaCol: "日本語 जापानी", newB: "NEW" }
  };
  function mt(k, n) { var s = (MANGA_TEXT[lang] || MANGA_TEXT.en)[k]; return n != null ? s.replace("{n}", n) : s; }
  function jstToday() { return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10); }
  function releasedComics() {
    var today = jstToday();
    return (window.COMICS || []).filter(function (c) { return c.date <= today; }).sort(function (a, b) { return a.no - b.no; });
  }
  function mangaPair() {
    var p = null;
    try { p = localStorage.getItem("seo-lms-manga-pair"); } catch (e) {}
    if (p !== "en" && p !== "hi") p = lang === "hi" ? "hi" : "en";
    return p;
  }
  function cName(who) { var nm = (window.COMIC_SERIES.names || {})[who]; return nm ? tx(nm) : who; }

  function mangaBanner() {
    var list = releasedComics();
    if (!list.length) return "";
    var c = list[list.length - 1];
    var first = c.panels[0];
    return '<a class="manga-banner" href="#/manga/' + c.no + '">' +
      '<div class="mb-art">' + ComicArt.panel(first, "ja", 0) + "</div>" +
      '<div class="mb-body"><div class="small" style="font-weight:800;color:var(--red)">🥷 ' + esc(mt("today")) + ' <span class="badge red" style="margin:0 0 0 4px">' + esc(mt("newB")) + "</span></div>" +
      '<div class="mb-title">' + esc(mt("ep", c.no)) + "「" + esc(c.title.ja) + "」</div>" +
      (lang !== "ja" ? '<div class="small muted">' + esc(tx(c.title)) + "</div>" : "") +
      '<div class="small muted">' + esc(tx(window.COMIC_SERIES.title)) + '</div><span class="btn" style="margin-top:8px;padding:8px 16px">📖 ' + esc(mt("read")) + "</span></div></a>";
  }

  function viewManga(noStr) {
    var list = releasedComics();
    if (!list.length) { app.innerHTML = "<h1>🥷 " + esc(tx(window.COMIC_SERIES.title)) + '</h1><p class="lead">' + esc(mt("soon")) + "</p>"; return; }
    var no = parseInt(noStr, 10), idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].no === no) idx = i;
    if (idx < 0) idx = list.length - 1;
    var c = list[idx], pair = mangaPair();
    var otherLabel = pair === "hi" ? "हिन्दी" : "English";

    var rows = c.panels.map(function (p, k) {
      return '<div class="koma-row"><div>' + ComicArt.panel(p, "ja", k) + "</div><div>" + ComicArt.panel(p, pair, k) + "</div></div>";
    }).join("");

    var script = c.panels.map(function (p, k) {
      return (p.say || []).map(function (b) {
        var who = p.chars && p.chars[b.to] ? p.chars[b.to].who : "";
        var jaLine = String(b.ja).replace(/\n/g, "");
        return '<div class="phrase"><button class="speak" data-say="' + esc(jaLine) + '" aria-label="' + esc(t("listen")) + '">🔊</button><div class="body">' +
          '<div class="small muted">' + (k + 1) + " ・ " + esc(cName(who)) + "</div>" +
          '<div class="ja" lang="ja">' + esc(jaLine) + '</div><div class="romaji">' + esc(b.ro || "") + '</div><div class="meaning">' + esc(b[pair] || b.en) + "</div></div></div>";
      }).join("");
    }).join("");

    var words = (c.words || []).map(function (w) {
      return '<div class="secrow" style="grid-template-columns:auto 1fr 46px"><span><b lang="ja">' + esc(w[0]) + '</b> <span class="romaji" style="color:var(--red)">' + esc(w[1]) + '</span></span><span class="small">' + esc(pair === "hi" ? w[3] : w[2]) + '</span><button class="speak" style="width:36px;height:36px;font-size:1rem" data-say="' + esc(w[0]) + '">🔊</button></div>';
    }).join("");

    var nav = '<div class="actions center">' +
      (idx > 0 ? '<a class="btn secondary" href="#/manga/' + list[idx - 1].no + '">' + esc(mt("prev")) + "</a>" : "") +
      (idx < list.length - 1 ? '<a class="btn" href="#/manga/' + list[idx + 1].no + '">' + esc(mt("next")) + "</a>" : '<span class="small muted" style="align-self:center">' + esc(mt("soon")) + "</span>") + "</div>";

    var archive = list.slice().reverse().map(function (e) {
      return '<a class="manga-item' + (e.no === c.no ? " cur" : "") + '" href="#/manga/' + e.no + '"><span class="num">' + esc(mt("ep", e.no)) + '</span> <span lang="ja">' + esc(e.title.ja) + "</span>" +
        (lang !== "ja" ? ' <span class="small muted">' + esc(tx(e.title)) + "</span>" : "") + '<span class="small muted" style="margin-left:auto">' + esc(e.date) + "</span></a>";
    }).join("");

    app.innerHTML =
      "<h1>🥷 " + esc(tx(window.COMIC_SERIES.title)) + '</h1><p class="lead">' + esc(mt("lead")) + "</p>" +
      '<div class="seg" role="tablist"><button data-pair="en" class="' + (pair === "en" ? "on" : "") + '">' + esc(mt("vsEn")) + '</button><button data-pair="hi" class="' + (pair === "hi" ? "on" : "") + '">' + esc(mt("vsHi")) + "</button></div>" +
      '<div class="manga-head"><span class="level-pill">' + esc(mt("ep", c.no)) + '</span> <span class="small muted">' + esc(c.date) + "</span>" +
      '<h2 style="margin:6px 0 0" lang="ja">' + esc(c.title.ja) + "</h2>" + '<div class="muted">' + esc(pair === "hi" ? c.title.hi : c.title.en) + "</div></div>" +
      '<div class="koma-wrap"><div class="koma-row koma-label"><div>' + esc(mt("jaCol")) + "</div><div>" + otherLabel + "</div></div>" + rows + "</div>" +
      '<div class="panel manga-key"><div class="small" style="font-weight:800;color:var(--red)">💡 ' + esc(mt("key")) + "</div>" +
      '<div class="phrase" style="border:0;padding:8px 0;margin:0"><button class="speak" data-say="' + esc(c.key.ja) + '">🔊</button><div class="body"><div class="ja" lang="ja" style="font-size:1.6rem">' + esc(c.key.ja) + '</div><div class="romaji">' + esc(c.key.ro) + '</div><div class="meaning">' + esc(pair === "hi" ? c.key.hi : c.key.en) + "</div></div></div>" +
      '<div class="tip" style="margin:8px 0">' + (lang === "ja" ? esc(c.point.ja) : '<span lang="ja">' + esc(c.point.ja) + "</span><br>" + esc(pair === "hi" ? c.point.hi : c.point.en)) + "</div>" +
      (words ? '<div class="small" style="font-weight:800;margin-top:10px">📝 ' + esc(mt("words")) + "</div>" + words : "") + "</div>" +
      "<h2>🗣 " + esc(mt("script")) + "</h2>" + script + nav +
      "<h2>📚 " + esc(mt("list")) + '</h2><div class="manga-list">' + archive + "</div>";

    $all("[data-pair]").forEach(function (b) {
      b.onclick = function () { try { localStorage.setItem("seo-lms-manga-pair", b.getAttribute("data-pair")); } catch (e) {} viewManga(String(c.no)); };
    });
    $all("[data-say]").forEach(function (b) { b.onclick = function () { speak(b.getAttribute("data-say")); }; });
  }


  // ======================================================================
  // 今日のニュース / Today's news (news.json, updated by GitHub Actions)
  // ======================================================================
  var NEWS_TEXT = {
    ja: { title: "今日のニュース", lead: "インドと日本のニュースの見出しです。タイトルを押すと、ニュースのサイトで読めます。", japan: "今日の日本", india: "今日のインド",
          all: "すべて", updated: "更新", src: "出典", loading: "読み込み中…", none: "ニュースを読み込めませんでした。あとでもう一度見てください。", more: "もっと見る →",
          easy: "やさしい日本語のニュース（NHK NEWS WEB EASY）", note: "出典：BBC News。BBC News が無料で提供するRSSを利用し、見出しとリンクを自動で表示しています（営利サイトでも個別契約なしで利用できます）。記事の権利はBBCにあり、BBCのロゴや商標は使用していません。BBCはいつでも配信を停止できるため、表示されなくなることがあります。" },
    en: { title: "Today's news", lead: "Headlines from India and Japan. Tap a title to read it on the news site.", japan: "Today in Japan", india: "Today in India",
          all: "All", updated: "Updated", src: "Source", loading: "Loading…", none: "Could not load the news. Please try again later.", more: "See more →",
          easy: "News in easy Japanese (NHK NEWS WEB EASY)", note: "Source: BBC News. Headlines and links are shown automatically from the free RSS feeds provided by BBC News. Articles belong to the BBC; no BBC logos or trademarks are used. The BBC may stop the feeds at any time, so news may sometimes not appear." },
    hi: { title: "आज की ख़बरें", lead: "भारत और जापान की ख़बरों की सुर्ख़ियाँ। पूरी ख़बर पढ़ने के लिए शीर्षक दबाएँ।", japan: "आज का जापान", india: "आज का भारत",
          all: "सभी", updated: "अपडेट", src: "स्रोत", loading: "लोड हो रहा है…", none: "ख़बरें लोड नहीं हो सकीं। बाद में फिर देखें।", more: "और देखें →",
          easy: "आसान जापानी में ख़बरें (NHK NEWS WEB EASY)", note: "स्रोत: BBC News। सुर्ख़ियाँ और लिंक BBC News की मुफ़्त RSS फ़ीड से अपने-आप दिखाए जाते हैं। लेखों का अधिकार BBC का है; BBC का लोगो या ट्रेडमार्क इस्तेमाल नहीं किया गया है। BBC कभी भी फ़ीड बंद कर सकता है, इसलिए कभी-कभी ख़बरें न दिखें।" }
  };
  var LANG_TAG = { ja: "日本語", en: "English", hi: "हिन्दी" };
  function nt(k) { return (NEWS_TEXT[lang] || NEWS_TEXT.en)[k]; }

  var newsData = null, newsLoading = false, newsWaiters = [];
  function loadNews(cb) {
    if (newsData) return cb(newsData);
    newsWaiters.push(cb);
    if (newsLoading) return;
    newsLoading = true;
    var bust = "?t=" + Math.floor(Date.now() / 600000);
    var urls = ["https://raw.githubusercontent.com/seolms01/lms/main/news.json" + bust, "news.json" + bust];
    function done(d) { newsData = d; newsLoading = false; var w = newsWaiters; newsWaiters = []; w.forEach(function (f) { f(d); }); }
    function next(i) {
      if (i >= urls.length) return done({ japan: [], india: [], failed: true });
      fetch(urls[i], { cache: "no-store" }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (d) { if (!d || !d.updated) throw 0; done(d); })
        .catch(function () { next(i + 1); });
    }
    next(0);
  }
  function safeUrl(u) { return /^https:\/\//.test(u || "") ? u : "#"; }
  function newsTime(iso) { return iso ? iso.slice(5, 10).replace("-", "/") + " " + iso.slice(11, 16) : ""; }
  function newsItem(n) {
    return '<a class="news-item" href="' + esc(safeUrl(n.link)) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="news-title" lang="' + esc(n.lang) + '">' + esc(n.title) + "</span>" +
      '<span class="small muted"><span class="news-lang">' + esc(LANG_TAG[n.lang] || n.lang) + "</span> " + esc(n.source) +
      (n.date ? " ・ " + esc(newsTime(n.date)) : "") + "</span></a>";
  }
  // Show the reader's own language first, then Japanese, then the rest; newest first inside each.
  function sortNews(list, filter) {
    var order = [lang, "ja", "en", "hi"];
    return list.filter(function (n) { return !filter || filter === "all" || n.lang === filter; }).slice().sort(function (a, b) {
      var oa = order.indexOf(a.lang), ob = order.indexOf(b.lang);
      if (oa !== ob) return oa - ob;
      return (b.date || "").localeCompare(a.date || "");
    });
  }

  function newsBox() {
    var box = '<div class="panel news-box" id="newsBox"><div class="news-box-head"><strong>📰 ' + esc(nt("title")) + '</strong><a class="small" href="#/news">' + esc(nt("more")) + "</a></div>" +
      '<div class="news-cols"><div><div class="news-h">🇮🇳 ' + esc(nt("india")) + '</div><div data-news="india" class="small muted">' + esc(nt("loading")) + "</div></div>" +
      '<div><div class="news-h">🇯🇵 ' + esc(nt("japan")) + '</div><div data-news="japan" class="small muted">' + esc(nt("loading")) + "</div></div></div></div>";
    setTimeout(function () {
      loadNews(function (d) {
        ["india", "japan"].forEach(function (k) {
          var el = app.querySelector('#newsBox [data-news="' + k + '"]');
          if (!el) return;
          var list = sortNews(d[k] || []).slice(0, 3);
          el.className = "news-list";
          el.innerHTML = list.length ? list.map(newsItem).join("") : '<span class="small muted">' + esc(nt("none")) + "</span>";
        });
      });
    }, 0);
    return box;
  }

  var newsFilter = "all";
  function viewNews() {
    app.innerHTML = "<h1>📰 " + esc(nt("title")) + '</h1><p class="lead">' + esc(nt("lead")) + '</p><div class="spinner">' + esc(nt("loading")) + "</div>";
    loadNews(function (d) {
      if (location.hash.indexOf("#/news") !== 0) return;
      var langs = ["all", "ja", "en", "hi"];
      var seg = '<div class="seg" role="tablist">' + langs.map(function (l) {
        return '<button data-nf="' + l + '" class="' + (newsFilter === l ? "on" : "") + '">' + esc(l === "all" ? nt("all") : LANG_TAG[l]) + "</button>";
      }).join("") + "</div>";
      function section(k, flag) {
        var list = sortNews(d[k] || [], newsFilter);
        return "<h2>" + flag + " " + esc(nt(k)) + '</h2><div class="news-list">' +
          (list.length ? list.map(newsItem).join("") : '<p class="small muted">' + esc(nt("none")) + "</p>") + "</div>";
      }
      var sources = {};
      (d.india || []).concat(d.japan || []).forEach(function (n) { sources[n.source] = n.home; });
      var srcHtml = Object.keys(sources).map(function (s) { return '<a href="' + esc(safeUrl(sources[s])) + '" target="_blank" rel="noopener noreferrer">' + esc(s) + "</a>"; }).join(" ・ ");
      app.innerHTML = "<h1>📰 " + esc(nt("title")) + '</h1><p class="lead">' + esc(nt("lead")) + "</p>" +
        (d.updated ? '<p class="small muted">' + esc(nt("updated")) + ": " + esc(newsTime(d.updated)) + " (JST)</p>" : "") + seg +
        section("india", "🇮🇳") + section("japan", "🇯🇵") +
        '<a class="panel news-easy" href="https://www3.nhk.or.jp/news/easy/" target="_blank" rel="noopener noreferrer">🔰 ' + esc(nt("easy")) + " →</a>" +
        '<p class="small muted">' + esc(nt("src")) + ": " + srcHtml + "<br>" + esc(nt("note")) + "</p>";
      $all("[data-nf]").forEach(function (b) { b.onclick = function () { newsFilter = b.getAttribute("data-nf"); viewNews(); }; });
    });
  }

  // ======================================================================
  // Router
  // ======================================================================
  var pendingNext = null;
  var PUBLIC = { "": 1, login: 1, manga: 1, news: 1 };

  function findLesson(id) { for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return i; return -1; }

  function render() {
    var parts = location.hash.replace(/^#\/?/, "").split("/");
    var route = parts[0] || "";
    renderChrome(route);
    stopGame();
    stopVideos();

    if (!Store.ready) { app.innerHTML = '<div class="spinner">' + esc(t("loading")) + "</div>"; return; }

    if (!PUBLIC[route] && !Store.user) { viewLogin(parts.join("/")); return; }

    var idx = parts[1] ? findLesson(decodeURIComponent(parts[1])) : -1;
    switch (route) {
      case "login": if (Store.user) { location.hash = "#/my"; return; } viewLogin(parts[1] ? decodeURIComponent(parts.slice(1).join("/")) : "my"); break;
      case "lessons": viewLessons(); break;
      case "lesson": if (idx >= 0) viewLesson(LESSONS[idx], idx); else viewLessons(); break;
      case "quiz": if (idx >= 0) viewQuiz(LESSONS[idx], idx); else viewLessons(); break;
      case "videos": viewVideos(); break;
      case "test": if (parts[1] === "start") viewTestRun(); else viewTestIntro(); break;
      case "manga": viewManga(parts[1]); break;
      case "news": viewNews(); break;
      case "game": if (parts[1] === "kana" || parts[1] === "word") viewGamePlay(parts[1]); else viewGameMenu(); break;
      case "my": viewMy(); break;
      case "admin": if (parts[1] === "videos") viewAdminVideos(); else viewAdmin(); break;
      default: viewHome();
    }
  }

  document.getElementById("langSelect").onchange = function () {
    lang = this.value;
    try { localStorage.setItem("seo-lms-lang", lang); } catch (e) {}
    render();
  };
  // A page left open keeps running the old version after the site is updated. Compare the ?v= number in the
  // published index.html with the running one, and reload at the next page change if a newer one is out.
  var VERSION = ((document.querySelector('script[src*="app.js?v="]') || {}).src || "").split("?v=")[1] || "";
  var newVersion = "", checkedAt = Date.now();
  function checkVersion() {
    if (!VERSION || newVersion || Date.now() - checkedAt < 60000) return;
    checkedAt = Date.now();
    fetch(location.pathname, { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (html) {
      var m = html.match(/app\.js\?v=(\d+)/);
      if (m && +m[1] > +VERSION) newVersion = m[1];
    }).catch(function () {});
  }
  function reloadIfNew() {
    if (!newVersion || Object.keys(playing).length) return false; // a playing video saves its progress first
    try {
      if (sessionStorage.getItem("seo-lms-reloaded") === newVersion) return false; // never reload twice for one version
      sessionStorage.setItem("seo-lms-reloaded", newVersion);
    } catch (e) { return false; }
    location.reload();
    return true;
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) checkVersion(); });
  window.addEventListener("hashchange", function () {
    if (reloadIfNew()) return;
    render(); window.scrollTo(0, 0);
    checkVersion();
  });

  render();
  Store.init(function () {
    if (Store.user && pendingNext && /^#\/(login)?$/.test(location.hash || "#/")) { /* stay */ }
    render();
  });
  initCounter();
  logVisit();
})();
