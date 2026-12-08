// 四コマ漫画の絵（SVG）/ Comic art engine (SVG)
// 漫画のデータは comics.js。ここは描画だけ。
// Characters: ninja (ハヤテ), arjun (アルジュン), priya (プリヤ), uncle (チャイ屋のおじさん), cow (モーさん)
(function () {
  "use strict";
  var W = 300, H = 220, GROUND = 210;
  var FONT = "'Hiragino Sans','Hiragino Kaku Gothic ProN','Noto Sans JP','Noto Sans Devanagari','Yu Gothic',Meiryo,sans-serif";
  var INK = "#222";

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function n(v) { return Math.round(v * 10) / 10; }

  // ------------------------------------------------------------------ backgrounds
  var BG = {
    market: function () {
      return '<rect width="300" height="220" fill="#ffe8b0"/>' +
        '<rect x="0" y="40" width="70" height="120" fill="#e9a66b"/><rect x="70" y="60" width="60" height="100" fill="#f3c77a"/><rect x="200" y="50" width="100" height="110" fill="#e48f6a"/>' +
        '<rect x="12" y="60" width="14" height="18" fill="#7a4a2a"/><rect x="40" y="60" width="14" height="18" fill="#7a4a2a"/><rect x="220" y="70" width="14" height="18" fill="#7a4a2a"/><rect x="260" y="70" width="14" height="18" fill="#7a4a2a"/>' +
        awning(0, 120, 110, "#e74c3c", "#fff") + awning(190, 115, 110, "#27ae60", "#f1c40f") +
        '<rect x="5" y="140" width="100" height="22" fill="#a0522d"/><circle cx="20" cy="138" r="7" fill="#e67e22"/><circle cx="35" cy="138" r="7" fill="#f1c40f"/><circle cx="50" cy="138" r="7" fill="#c0392b"/><circle cx="65" cy="138" r="7" fill="#27ae60"/><circle cx="80" cy="138" r="7" fill="#e67e22"/>' +
        '<rect x="195" y="140" width="100" height="22" fill="#8e5a2b"/><path d="M200 140 q10 -14 20 0 M225 140 q10 -14 20 0 M250 140 q10 -14 20 0 M275 140 q10 -14 18 0" fill="#d35400" stroke="#a04000"/>' +
        '<rect x="0" y="160" width="300" height="60" fill="#e8c88f"/>';
    },
    chai: function () {
      return '<rect width="300" height="220" fill="#fdebd0"/>' +
        '<rect x="150" y="30" width="150" height="26" fill="#c0392b"/><text x="225" y="49" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="' + FONT + '">CHAI チャイ</text>' +
        '<rect x="150" y="56" width="8" height="90" fill="#7f4f24"/><rect x="292" y="56" width="8" height="90" fill="#7f4f24"/>' +
        '<rect x="150" y="140" width="150" height="40" fill="#9c6b3c" stroke="' + INK + '" stroke-width="2"/>' +
        '<path d="M235 140 h34 l-4 -26 h-26 z" fill="#7f8c8d" stroke="' + INK + '" stroke-width="2"/><path d="M269 122 q14 -4 12 10" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M244 108 q-6 -10 0 -18 q6 -8 0 -16 M256 108 q-6 -10 0 -18 q6 -8 0 -16" fill="none" stroke="#bbb" stroke-width="2.5"/>' +
        '<path d="M170 140 l3 -14 h10 l3 14 z M195 140 l3 -14 h10 l3 14 z" fill="#c8794a" stroke="' + INK + '" stroke-width="1.5"/>' +
        '<rect x="0" y="180" width="300" height="40" fill="#e5c391"/>';
    },
    street: function () {
      return '<rect width="300" height="220" fill="#bfe6ff"/>' +
        '<rect x="0" y="60" width="80" height="110" fill="#f5b7b1"/><rect x="80" y="80" width="70" height="90" fill="#fad7a0"/><rect x="150" y="50" width="70" height="120" fill="#aed6f1"/><rect x="220" y="75" width="80" height="95" fill="#d2b4de"/>' +
        windows(10, 75, 3, 2) + windows(160, 65, 3, 3) + windows(230, 90, 3, 2) +
        '<rect x="0" y="165" width="300" height="55" fill="#7f8c8d"/><rect x="0" y="165" width="300" height="8" fill="#bdc3c7"/>' +
        '<path d="M20 195 h30 M90 195 h30 M160 195 h30 M230 195 h30" stroke="#fff" stroke-width="4"/>';
    },
    station: function () {
      return '<rect width="300" height="220" fill="#d6eaf8"/>' +
        '<rect x="-10" y="50" width="320" height="110" rx="12" fill="#2e5c9a" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="-10" y="118" width="320" height="10" fill="#f4d03f"/>' +
        [10, 70, 130, 190, 250].map(function (x) { return '<rect x="' + x + '" y="68" width="40" height="34" rx="4" fill="#aed6f1" stroke="' + INK + '" stroke-width="2"/><path d="M' + (x + 8) + ' 68 v34 M' + (x + 16) + ' 68 v34 M' + (x + 24) + ' 68 v34 M' + (x + 32) + ' 68 v34" stroke="#555" stroke-width="1.5"/>'; }).join("") +
        '<rect x="0" y="160" width="300" height="60" fill="#c9b79c"/><rect x="0" y="160" width="300" height="6" fill="#f1c40f"/>';
    },
    park: function () {
      return '<rect width="300" height="220" fill="#d4f1ff"/>' +
        '<circle cx="250" cy="40" r="20" fill="#f9e79f"/>' +
        '<rect x="110" y="50" width="80" height="110" fill="#e0c097" stroke="#9c7a4e" stroke-width="2"/><rect x="130" y="85" width="40" height="75" rx="20" fill="#d4f1ff"/><rect x="104" y="44" width="92" height="12" fill="#cfa974"/>' +
        tree(30, 165, 1) + tree(270, 165, 0.9) +
        '<rect x="0" y="160" width="300" height="60" fill="#7dcea0"/>';
    },
    home: function () {
      return '<rect width="300" height="220" fill="#fef5e7"/>' +
        '<rect x="0" y="0" width="300" height="12" fill="#e59866"/>' +
        '<rect x="190" y="30" width="80" height="70" fill="#aed6f1" stroke="#8d6e63" stroke-width="5"/><path d="M230 30 v70 M190 65 h80" stroke="#8d6e63" stroke-width="4"/>' +
        '<rect x="20" y="40" width="50" height="60" fill="#fff" stroke="#c39b6a" stroke-width="3"/><text x="45" y="80" text-anchor="middle" font-size="30" font-family="' + FONT + '" fill="#c0392b" font-weight="900">日</text>' +
        '<rect x="0" y="165" width="300" height="55" fill="#d7b98e"/><ellipse cx="150" cy="195" rx="110" ry="14" fill="#c0392b" opacity=".75"/>';
    },
    night: function () {
      return '<rect width="300" height="220" fill="#1b2a49"/><circle cx="240" cy="45" r="22" fill="#fdf2c4"/><circle cx="232" cy="40" r="22" fill="#1b2a49"/>' +
        [[30, 30], [80, 60], [130, 25], [180, 70], [60, 100], [280, 110], [150, 90]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.8" fill="#fff"/>'; }).join("") +
        '<rect x="0" y="150" width="300" height="70" fill="#3d3d5c"/><rect x="0" y="150" width="300" height="6" fill="#55557a"/>';
    },
    japan: function () {
      return '<rect width="300" height="220" fill="#fdeef4"/>' +
        '<path d="M40 60 h120 M50 74 h100 M62 60 v110 M138 60 v110" stroke="#c0392b" stroke-width="9" stroke-linecap="round"/>' +
        '<circle cx="230" cy="60" r="28" fill="#f8c8dc"/><circle cx="255" cy="80" r="20" fill="#f8c8dc"/><rect x="236" y="80" width="8" height="85" fill="#8d6e63"/>' +
        '<rect x="0" y="165" width="300" height="55" fill="#d5d8dc"/>';
    },
    flash: function () {
      var s = '<rect width="300" height="220" fill="#fff6d5"/>';
      for (var i = 0; i < 36; i++) {
        var a = i / 36 * Math.PI * 2, a2 = a + 0.06;
        s += '<path d="M150 110 L' + n(150 + Math.cos(a) * 260) + " " + n(110 + Math.sin(a) * 260) + " L" + n(150 + Math.cos(a2) * 260) + " " + n(110 + Math.sin(a2) * 260) + 'Z" fill="' + (i % 2 ? "#ffe08a" : "#fff6d5") + '"/>';
      }
      return s;
    },
    plain: function () { return '<rect width="300" height="220" fill="#eaf4ea"/>'; }
  };
  function awning(x, y, w, c1, c2) {
    var s = "", k = 6, sw = w / k;
    for (var i = 0; i < k; i++) s += '<path d="M' + n(x + i * sw) + " " + (y - 24) + " h" + n(sw) + " v24 q" + n(-sw / 2) + " 10 " + n(-sw) + ' 0z" fill="' + (i % 2 ? c2 : c1) + '" stroke="' + INK + '" stroke-width="1"/>';
    return s;
  }
  function windows(x, y, cols, rows) {
    var s = "";
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) s += '<rect x="' + (x + c * 20) + '" y="' + (y + r * 28) + '" width="12" height="16" fill="#fff" opacity=".8"/>';
    return s;
  }
  function tree(x, y, s) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><rect x="-6" y="-50" width="12" height="50" fill="#8d6e63"/><circle cx="0" cy="-70" r="32" fill="#58d68d"/><circle cx="-18" cy="-55" r="20" fill="#52be80"/><circle cx="18" cy="-55" r="20" fill="#52be80"/></g>';
  }

  // ------------------------------------------------------------------ characters
  // local coords: feet at (0,0), facing right (+x). head center (0,-88) r=30
  var LOOK = {
    ninja: { skin: "#f5cba7", top: "#2c3e50", bottom: "#2c3e50", arm: "#2c3e50", belt: "#e74c3c" },
    arjun: { skin: "#c68642", top: "#f39c12", bottom: "#ecf0f1", arm: "#f39c12" },
    priya: { skin: "#b9774d", top: "#16a085", bottom: "#e91e63", arm: "#16a085" },
    uncle: { skin: "#a0673a", top: "#fdfefe", bottom: "#5d6d7e", arm: "#fdfefe" }
  };

  function arm(x1, y1, x2, y2, color, skin, mid) {
    var d = mid ? "M" + x1 + " " + y1 + " Q" + mid[0] + " " + mid[1] + " " + x2 + " " + y2 : "M" + x1 + " " + y1 + " L" + x2 + " " + y2;
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="7.5" stroke-linecap="round"/>' +
      '<circle cx="' + x2 + '" cy="' + y2 + '" r="5.5" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.8"/>';
  }

  // arm end points per pose: [backArm, frontArm] each [x2,y2,(midx,midy)]
  var POSE_ARMS = {
    stand: [[-20, -26], [20, -26]],
    wave: [[-20, -26], [28, -112, 32, -70]],
    point: [[-20, -26], [44, -62]],
    namaste: [[6, -56, -8, -40], [8, -58, 20, -44]],
    bow: [[-6, -20], [14, -20]],
    jump: [[-30, -98], [30, -98]],
    shock: [[-34, -100], [34, -100]],
    hold: [[-20, -26], [30, -50, 26, -32]],
    think: [[-20, -26], [14, -76, 26, -46]],
    throw: [[-32, -48], [46, -76]],
    run: [[-30, -40], [32, -66]],
    cheer: [[-20, -26], [24, -120, 26, -84]]
  };

  function face(who, mood) {
    var s = "", ninja = who === "ninja";
    var ey = -88, ex1 = 0, ex2 = 18; // eyes shifted towards facing side
    if (ninja) {
      s += '<rect x="-22" y="-100" width="52" height="22" rx="10" fill="#f5cba7"/>';
    }
    var eyeColor = INK;
    switch (mood) {
      case "happy": case "excited":
        s += '<path d="M' + (ex1 - 5) + " " + ey + " q5 -7 10 0 M" + (ex2 - 5) + " " + ey + ' q5 -7 10 0" fill="none" stroke="' + eyeColor + '" stroke-width="2.6" stroke-linecap="round"/>';
        break;
      case "surprised":
        s += '<circle cx="' + ex1 + '" cy="' + ey + '" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="' + ex2 + '" cy="' + ey + '" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
          '<circle cx="' + ex1 + '" cy="' + ey + '" r="2" fill="' + INK + '"/><circle cx="' + ex2 + '" cy="' + ey + '" r="2" fill="' + INK + '"/>';
        break;
      case "angry":
        s += '<path d="M' + (ex1 - 6) + " " + (ey - 10) + " l11 5 M" + (ex2 + 6) + " " + (ey - 10) + ' l-11 5" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
          '<ellipse cx="' + ex1 + '" cy="' + ey + '" rx="2.6" ry="3.6" fill="' + INK + '"/><ellipse cx="' + ex2 + '" cy="' + ey + '" rx="2.6" ry="3.6" fill="' + INK + '"/>';
        break;
      case "sad":
        s += '<path d="M' + (ex1 - 6) + " " + (ey - 6) + " l10 -4 M" + (ex2 + 6) + " " + (ey - 6) + ' l-10 -4" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
          '<ellipse cx="' + ex1 + '" cy="' + (ey + 1) + '" rx="2.6" ry="3.4" fill="' + INK + '"/><ellipse cx="' + ex2 + '" cy="' + (ey + 1) + '" rx="2.6" ry="3.4" fill="' + INK + '"/>';
        break;
      case "dizzy":
        s += '<path d="M' + (ex1 - 4) + " " + (ey - 4) + " l8 8 M" + (ex1 + 4) + " " + (ey - 4) + " l-8 8 M" + (ex2 - 4) + " " + (ey - 4) + " l8 8 M" + (ex2 + 4) + " " + (ey - 4) + ' l-8 8" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>';
        break;
      default:
        s += '<ellipse cx="' + ex1 + '" cy="' + ey + '" rx="2.8" ry="4" fill="' + eyeColor + '"/><ellipse cx="' + ex2 + '" cy="' + ey + '" rx="2.8" ry="4" fill="' + eyeColor + '"/>';
    }
    if (!ninja) {
      var my = -72, mx = 9;
      var mouth = {
        happy: '<path d="M' + (mx - 7) + " " + (my - 2) + " q7 9 14 0 z\" fill=\"#c0392b\" stroke=\"" + INK + '" stroke-width="1.8"/>',
        excited: '<path d="M' + (mx - 8) + " " + (my - 3) + " q8 12 16 0 z\" fill=\"#c0392b\" stroke=\"" + INK + '" stroke-width="1.8"/>',
        surprised: '<ellipse cx="' + mx + '" cy="' + my + '" rx="4" ry="5" fill="#922b21" stroke="' + INK + '" stroke-width="1.8"/>',
        angry: '<path d="M' + (mx - 6) + " " + (my + 2) + ' q6 -6 12 0" fill="none" stroke="' + INK + '" stroke-width="2.2"/>',
        sad: '<path d="M' + (mx - 6) + " " + (my + 2) + ' q6 -6 12 0" fill="none" stroke="' + INK + '" stroke-width="2.2"/>',
        sweat: '<path d="M' + (mx - 7) + " " + my + ' q3.5 -3 7 0 t7 0" fill="none" stroke="' + INK + '" stroke-width="2"/>',
        dizzy: '<path d="M' + (mx - 7) + " " + my + ' q3.5 -3 7 0 t7 0" fill="none" stroke="' + INK + '" stroke-width="2"/>'
      }[mood] || '<path d="M' + (mx - 5) + " " + (my - 1) + ' q5 5 10 0" fill="none" stroke="' + INK + '" stroke-width="2"/>';
      s += mouth;
      if (mood === "happy" || mood === "excited") s += '<ellipse cx="-10" cy="-78" rx="5" ry="3" fill="#ff8a80" opacity=".6"/><ellipse cx="27" cy="-78" rx="5" ry="3" fill="#ff8a80" opacity=".6"/>';
    }
    if (mood === "sweat") s += '<path d="M-26 -108 q-6 10 0 14 q6 -4 0 -14z" fill="#85c1e9" stroke="#2e86c1" stroke-width="1.2"/>';
    if (mood === "angry") s += '<path d="M-28 -112 l6 6 m0 -6 l-6 6" stroke="#e74c3c" stroke-width="3"/>';
    return s;
  }

  function hair(who) {
    switch (who) {
      case "ninja":
        return '<path d="M-24 -104 q-26 -4 -36 8 q14 -2 22 4 q-10 6 -12 16 q10 -12 24 -14z" fill="#e74c3c" stroke="' + INK + '" stroke-width="1.5"/>' +
          '<path d="M-30 -100 q30 -8 60 0" fill="none" stroke="#e74c3c" stroke-width="7"/>';
      case "arjun":
        return '<path d="M-30 -92 q-2 -30 30 -30 q30 0 30 28 q-8 -10 -14 -12 l-4 8 l-6 -10 l-8 8 l-4 -10 q-14 4 -24 18z" fill="#1c1c1c"/>';
      case "priya":
        return '<path d="M-31 -84 q-4 -36 31 -36 q33 0 31 34 q-8 -18 -30 -22 q-20 2 -32 24z" fill="#1c1c1c"/>' +
          '<path d="M-28 -84 q-10 30 -6 54" fill="none" stroke="#1c1c1c" stroke-width="8" stroke-linecap="round"/><circle cx="-34" cy="-30" r="4" fill="#e91e63"/>' +
          '<circle cx="10" cy="-100" r="2.2" fill="#e91e63"/>';
      case "uncle":
        return '<path d="M-30 -84 q-2 -14 6 -20 M30 -84 q2 -14 -6 -20" stroke="#7b7d7d" stroke-width="7" fill="none" stroke-linecap="round"/>' +
          '<path d="M-6 -76 q8 -6 16 0 q8 -6 16 0 q-8 8 -16 2 q-8 6 -16 -2z" fill="#2b2b2b"/>';
    }
    return "";
  }

  function person(c) {
    var L = LOOK[c.who] || LOOK.arjun;
    var pose = POSE_ARMS[c.pose] ? c.pose : "stand";
    var arms = POSE_ARMS[pose];
    var lift = pose === "jump" ? -18 : 0;
    var s = "";
    // legs
    if (pose === "jump") {
      s += '<path d="M-8 -18 q-12 8 -6 18 M8 -18 q14 4 10 16" fill="none" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M-8 -18 q-12 8 -6 18 M8 -18 q14 4 10 16" fill="none" stroke="' + L.bottom + '" stroke-width="6.5" stroke-linecap="round"/>';
    } else if (pose === "run") {
      s += '<path d="M-6 -18 l-16 14 M8 -18 l14 16" fill="none" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M-6 -18 l-16 14 M8 -18 l14 16" fill="none" stroke="' + L.bottom + '" stroke-width="6.5" stroke-linecap="round"/>';
    } else {
      s += '<rect x="-14" y="-22" width="10" height="20" rx="4" fill="' + L.bottom + '" stroke="' + INK + '" stroke-width="2"/><rect x="4" y="-22" width="10" height="20" rx="4" fill="' + L.bottom + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<ellipse cx="-9" cy="-1" rx="8" ry="3.5" fill="#4a3426"/><ellipse cx="11" cy="-1" rx="8" ry="3.5" fill="#4a3426"/>';
    }
    // upper body (rotates when bowing)
    var up = "";
    up += arm(-14, -54, arms[0][0], arms[0][1], L.arm, L.skin, arms[0].length > 2 ? [arms[0][2], arms[0][3]] : null);
    var bodyLen = c.who === "arjun" || c.who === "uncle" ? -14 : -20;
    up += '<path d="M-16 -58 q16 -8 32 0 l6 ' + (58 + bodyLen) + " h-44z\" fill=\"" + L.top + '" stroke="' + INK + '" stroke-width="2.2"/>';
    if (c.who === "ninja") up += '<rect x="-20" y="-30" width="40" height="6" fill="' + L.belt + '"/>';
    if (c.who === "priya") up += '<path d="M-14 -58 q14 20 30 0" fill="none" stroke="#f8bbd0" stroke-width="6"/>';
    if (c.who === "arjun") up += '<path d="M0 -58 v18" stroke="#b9770e" stroke-width="2"/><circle cx="0" cy="-50" r="1.6" fill="#7e5109"/><circle cx="0" cy="-43" r="1.6" fill="#7e5109"/>';
    // head
    var headFill = c.who === "ninja" ? "#2c3e50" : L.skin;
    up += '<circle cx="0" cy="-88" r="30" fill="' + headFill + '" stroke="' + INK + '" stroke-width="2.4"/>';
    if (c.who !== "ninja") up += '<ellipse cx="-29" cy="-86" rx="5" ry="7" fill="' + L.skin + '" stroke="' + INK + '" stroke-width="2"/>';
    up += hair(c.who) + face(c.who, c.mood || "normal");
    up += arm(14, -54, arms[1][0], arms[1][1], L.arm, L.skin, arms[1].length > 2 ? [arms[1][2], arms[1][3]] : null);
    if (pose === "hold") up += '<path d="M24 -64 l3 14 h10 l3 -14z" fill="#c8794a" stroke="' + INK + '" stroke-width="1.6"/>' + steam(32, -70);
    if (c.item === "shuriken" || pose === "throw") up += shuriken(54, -82, 0.8);
    if (pose === "bow") up = '<g transform="rotate(32 0 -22)">' + up + "</g>";
    s += up;
    return '<g transform="translate(0 ' + lift + ')">' + s + "</g>";
  }

  function cow(c) {
    var bow = c.pose === "bow";
    var s = "";
    s += '<rect x="-46" y="-30" width="10" height="30" fill="#fff" stroke="' + INK + '" stroke-width="2"/><rect x="-24" y="-30" width="10" height="30" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="14" y="-30" width="10" height="30" fill="#fff" stroke="' + INK + '" stroke-width="2"/><rect x="32" y="-30" width="10" height="30" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
      '<ellipse cx="0" cy="-48" rx="54" ry="28" fill="#fdfdfd" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="M-20 -68 q12 4 6 16 q-14 2 -14 -10z M14 -40 q14 -6 18 6 q-8 10 -18 2z" fill="#5d4037"/>' +
      '<path d="M-52 -50 q-14 6 -10 22" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M-6 -20 q6 8 12 0" fill="#f8bbd0" stroke="' + INK + '" stroke-width="1.5"/>';
    var head = '<g>' +
      '<path d="M40 -92 q-4 -16 6 -20 M78 -92 q4 -16 -6 -20" fill="none" stroke="#d4ac0d" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="38" cy="-80" rx="9" ry="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/><ellipse cx="80" cy="-80" rx="9" ry="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
      '<ellipse cx="59" cy="-74" rx="22" ry="24" fill="#fdfdfd" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<ellipse cx="59" cy="-60" rx="17" ry="11" fill="#f5b7b1" stroke="' + INK + '" stroke-width="2"/><circle cx="53" cy="-60" r="2" fill="' + INK + '"/><circle cx="65" cy="-60" r="2" fill="' + INK + '"/>';
    var m = c.mood || "normal";
    if (m === "happy" || m === "excited") head += '<path d="M47 -80 q4 -6 8 0 M63 -80 q4 -6 8 0" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>';
    else if (m === "surprised") head += '<circle cx="51" cy="-80" r="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="67" cy="-80" r="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="51" cy="-80" r="1.8" fill="' + INK + '"/><circle cx="67" cy="-80" r="1.8" fill="' + INK + '"/>';
    else head += '<ellipse cx="51" cy="-80" rx="2.6" ry="3.6" fill="' + INK + '"/><ellipse cx="67" cy="-80" rx="2.6" ry="3.6" fill="' + INK + '"/>';
    head += '<path d="M59 -98 v10" stroke="#e74c3c" stroke-width="0"/></g>';
    if (bow) head = '<g transform="rotate(30 40 -60)">' + head + "</g>";
    return s + head;
  }

  function steam(x, y) {
    return '<path d="M' + (x - 4) + " " + y + " q-4 -6 0 -12 q4 -6 0 -12 M" + (x + 4) + " " + y + ' q-4 -6 0 -12 q4 -6 0 -12" fill="none" stroke="#aaa" stroke-width="2"/>';
  }
  function shuriken(x, y, s) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><path d="M0 -12 L4 -4 L12 0 L4 4 L0 12 L-4 4 L-12 0 L-4 -4Z" fill="#95a5a6" stroke="' + INK + '" stroke-width="1.6"/><circle r="2.5" fill="#fff" stroke="' + INK + '"/></g>';
  }

  function character(c) {
    var s = c.s || 1, x = c.x || 150, y = c.y == null ? GROUND : c.y;
    var flip = c.face === "l" ? -1 : 1;
    var inner = c.who === "cow" ? cow(c) : person(c);
    var mark = "";
    var top = c.who === "cow" ? -112 : -128;
    if (c.mark) {
      var mk = { "!": ["!", "#e74c3c"], "?": ["?", "#2980b9"], "!?": ["!?", "#e74c3c"], "♪": ["♪", "#8e44ad"], "♥": ["♥", "#e91e63"], "…": ["…", "#555"], "💦": ["💦", "#2e86c1"] }[c.mark] || [c.mark, "#e74c3c"];
      mark = '<text x="' + (c.who === "cow" ? 60 * flip : 26 * flip) + '" y="' + top + '" text-anchor="middle" font-size="26" font-weight="900" fill="' + mk[1] + '" stroke="#fff" stroke-width="3" paint-order="stroke" font-family="' + FONT + '">' + esc(mk[0]) + "</text>";
    }
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g transform="scale(' + flip + ' 1)">' + inner + "</g>" + mark + "</g>";
  }

  // head position (for bubble tails)
  function headPos(c) {
    var s = c.s || 1, x = c.x || 150, y = c.y == null ? GROUND : c.y, flip = c.face === "l" ? -1 : 1;
    if (c.who === "cow") return [x + 59 * flip * s, y - 74 * s];
    return [x + 6 * flip * s, y - (c.pose === "jump" ? 106 : 88) * s];
  }

  // ------------------------------------------------------------------ effects
  var FX = {
    smoke: function (f) {
      var s = "", pts = [[-30, 0, 22], [0, -14, 28], [30, 0, 22], [-14, 18, 20], [16, 18, 20]];
      pts.forEach(function (p) { s += '<circle cx="' + (f.x + p[0]) + '" cy="' + (f.y + p[1]) + '" r="' + p[2] + '" fill="#ecf0f1" stroke="#95a5a6" stroke-width="2"/>'; });
      return s;
    },
    speed: function (f) {
      var s = "";
      for (var i = 0; i < 6; i++) s += '<path d="M' + (f.x - 40 - i * 6) + " " + (f.y - 40 + i * 16) + ' h-40" stroke="#555" stroke-width="2" stroke-linecap="round"/>';
      return s;
    },
    sparkle: function (f) {
      return [[0, 0, 1], [26, -18, .7], [-22, -22, .6]].map(function (p) {
        return '<path transform="translate(' + (f.x + p[0]) + " " + (f.y + p[1]) + ") scale(" + p[2] + ')" d="M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12Z" fill="#f4d03f" stroke="#b7950b" stroke-width="1"/>';
      }).join("");
    },
    hearts: function (f) {
      return [[0, 0, 1], [22, -16, .7]].map(function (p) {
        return '<path transform="translate(' + (f.x + p[0]) + " " + (f.y + p[1]) + ") scale(" + p[2] + ')" d="M0 6 C-14 -4 -8 -14 0 -6 C8 -14 14 -4 0 6Z" fill="#e91e63"/>';
      }).join("");
    },
    steam: function (f) { return steam(f.x, f.y); },
    shuriken: function (f) { return shuriken(f.x, f.y, f.s || 1); },
    cup: function (f) { return '<path d="M' + (f.x - 7) + " " + f.y + ' l3 14 h8 l3 -14z" fill="#c8794a" stroke="' + INK + '" stroke-width="1.6"/>'; },
    sign: function (f) {
      var w = (f.w || 90);
      return '<rect x="' + (f.x - w / 2) + '" y="' + (f.y - 16) + '" width="' + w + '" height="30" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/><text x="' + f.x + '" y="' + (f.y + 5) + '" text-anchor="middle" font-size="15" font-weight="900" font-family="' + FONT + '" fill="' + INK + '">' + esc(f.text) + "</text>";
    },
    rickshaw: function (f) {
      var x = f.x, y = f.y == null ? GROUND : f.y, fl = f.face === "l" ? -1 : 1;
      return '<g transform="translate(' + x + " " + y + ") scale(" + fl + ' 1)">' +
        '<path d="M-60 -20 v-60 q0 -16 30 -16 h40 q34 0 40 40 v36z" fill="#2ecc71" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<path d="M-60 -80 q0 -16 30 -16 h40 q34 0 40 40 h-110z" fill="#f1c40f" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="-50" y="-70" width="36" height="34" fill="#d6eaf8" stroke="' + INK + '" stroke-width="1.5"/>' +
        '<circle cx="-40" cy="-14" r="14" fill="#333"/><circle cx="-40" cy="-14" r="5" fill="#bbb"/><circle cx="40" cy="-14" r="14" fill="#333"/><circle cx="40" cy="-14" r="5" fill="#bbb"/></g>';
    },
    lines: function () {
      var s = "";
      for (var i = 0; i < 24; i++) {
        var a = i / 24 * Math.PI * 2;
        s += '<path d="M' + n(150 + Math.cos(a) * 120) + " " + n(110 + Math.sin(a) * 95) + " L" + n(150 + Math.cos(a) * 220) + " " + n(110 + Math.sin(a) * 200) + '" stroke="#333" stroke-width="1.5" opacity=".6"/>';
      }
      return s;
    }
  };

  function sfx(f) {
    var size = f.size || 30;
    return '<text x="' + f.x + '" y="' + f.y + '" text-anchor="middle" font-size="' + size + '" font-weight="900" fill="' + (f.color || "#e74c3c") + '" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" font-family="' + FONT + '"' +
      (f.rot ? ' transform="rotate(' + f.rot + " " + f.x + " " + f.y + ')"' : "") + ">" + esc(f.text) + "</text>";
  }

  // ------------------------------------------------------------------ speech bubbles
  function charWidth(ch) {
    var c = ch.charCodeAt(0);
    if (c >= 0x0900 && c <= 0x097f) {
      if ((c >= 0x093e && c <= 0x094d) || c === 0x0901 || c === 0x0902 || c === 0x093c) return 0.12;
      return 0.7;
    }
    if (c < 0x2000) return ch === " " ? 0.3 : 0.56;
    return 1;
  }
  function textWidth(s) { var w = 0; for (var i = 0; i < s.length; i++) w += charWidth(s[i]); return w; }

  // wrap: Japanese by character, others by words. maxEm = max line width in em
  function wrap(text, maxEm, isJa) {
    var out = [];
    String(text).split("\n").forEach(function (para) {
      if (isJa) {
        var line = "";
        for (var i = 0; i < para.length; i++) {
          var ch = para[i];
          if (textWidth(line + ch) > maxEm && line && "、。！？!?…ー」）".indexOf(ch) < 0) { out.push(line); line = ""; }
          line += ch;
        }
        if (line) out.push(line);
      } else {
        var words = para.split(" "), cur = "";
        words.forEach(function (w) {
          var tryS = cur ? cur + " " + w : w;
          if (textWidth(tryS) > maxEm && cur) { out.push(cur); cur = w; } else cur = tryS;
        });
        if (cur) out.push(cur);
      }
    });
    return out;
  }

  function bubble(b, chars, lang) {
    var text = b[lang] || b.en || b.ja;
    var isJa = lang === "ja";
    var fs = b.fs || (isJa ? 18 : 15.5);
    var maxEm = b.maxEm || (isJa ? 8 : 10);
    var lines = wrap(text, maxEm, isJa);
    var tw = 0; lines.forEach(function (l) { tw = Math.max(tw, textWidth(l)); });
    var lh = fs * 1.25, padX = 10, padY = 8;
    var w = tw * fs + padX * 2, h = lines.length * lh + padY * 2 - (lh - fs);
    var cx = b.x, cy = b.y;
    var x = Math.max(4, Math.min(W - 4 - w, cx - w / 2)), y = Math.max(4, Math.min(H - 4 - h, cy - h / 2));
    cx = x + w / 2; cy = y + h / 2;
    var s = "";
    var stroke = INK, fill = "#fff";
    // tail
    var target = null;
    if (typeof b.to === "number" && chars[b.to]) target = headPos(chars[b.to]);
    else if (b.to && b.to.length === 2) target = b.to;
    var tail = "";
    if (target) {
      var dx = target[0] - cx, dy = target[1] - cy, d = Math.sqrt(dx * dx + dy * dy) || 1;
      var reach = Math.max(0, d - 34);
      var tx = cx + dx / d * reach * 0.72 + (dx / d) * 6, ty = cy + dy / d * reach * 0.72 + (dy / d) * 6;
      var px = -dy / d * 8, py = dx / d * 8;
      tail = "M" + n(cx + px) + " " + n(cy + py) + " L" + n(tx) + " " + n(ty) + " L" + n(cx - px) + " " + n(cy - py) + "Z";
    }
    if (b.shout) {
      var pts = [], k = 16, rx = w / 2 + 10, ry = h / 2 + 10;
      for (var i = 0; i < k * 2; i++) {
        var a = i / (k * 2) * Math.PI * 2, r = i % 2 ? 0.82 : 1.06;
        pts.push(n(cx + Math.cos(a) * rx * r) + " " + n(cy + Math.sin(a) * ry * r));
      }
      if (tail) s += '<path d="' + tail + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>';
      s += '<path d="M' + pts.join(" L") + 'Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2" stroke-linejoin="round"/>';
      if (tail) s += '<path d="' + tail + '" fill="' + fill + '"/>';
    } else if (b.think) {
      s += '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + n(Math.min(h / 2, 18)) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" stroke-dasharray="5 3"/>';
      if (target) {
        var ddx = target[0] - cx, ddy = target[1] - cy;
        [0.55, 0.72].forEach(function (f, j) { s += '<circle cx="' + n(cx + ddx * f) + '" cy="' + n(cy + ddy * f) + '" r="' + (5 - j * 2) + '" fill="#fff" stroke="' + stroke + '" stroke-width="1.6"/>'; });
      }
    } else {
      if (tail) s += '<path d="' + tail + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2" stroke-linejoin="round"/>';
      s += '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + n(Math.min(h / 2, 16)) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>';
      if (tail) s += '<path d="' + tail + '" fill="' + fill + '"/>';
    }
    var ty0 = y + padY + fs * 0.88;
    s += '<text x="' + n(cx) + '" font-size="' + fs + '" font-weight="' + (isJa ? 800 : 700) + '" text-anchor="middle" fill="' + INK + '" font-family="' + FONT + '"' + (isJa ? ' lang="ja"' : lang === "hi" ? ' lang="hi"' : "") + ">" +
      lines.map(function (l, i) { return '<tspan x="' + n(cx) + '" y="' + n(ty0 + i * lh) + '">' + esc(l) + "</tspan>"; }).join("") + "</text>";
    return s;
  }

  // ------------------------------------------------------------------ panel
  function panel(p, lang, idx) {
    var bg = (BG[p.bg] || BG.plain)();
    var chars = p.chars || [];
    var back = (p.fx || []).filter(function (f) { return !f.front; }).map(function (f) { return FX[f.t] ? FX[f.t](f) : ""; }).join("");
    var front = (p.fx || []).filter(function (f) { return f.front; }).map(function (f) { return FX[f.t] ? FX[f.t](f) : ""; }).join("");
    var cs = chars.map(character).join("");
    var sx = (p.sfx || []).map(sfx).join("");
    var bs = (p.say || []).map(function (b) { return bubble(b, chars, lang); }).join("");
    var num = '<circle cx="16" cy="16" r="11" fill="' + INK + '"/><text x="16" y="21" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" font-family="' + FONT + '">' + (idx + 1) + "</text>";
    var cid = "cp" + Math.random().toString(36).slice(2, 8);
    return '<svg class="koma" viewBox="0 0 ' + W + " " + H + '" xmlns="http://www.w3.org/2000/svg" role="img">' +
      '<defs><clipPath id="' + cid + '"><rect width="' + W + '" height="' + H + '"/></clipPath></defs><g clip-path="url(#' + cid + ')">' +
      bg + back + cs + front + sx + bs + num + "</g>" +
      '<rect x="1.5" y="1.5" width="' + (W - 3) + '" height="' + (H - 3) + '" fill="none" stroke="' + INK + '" stroke-width="3"/></svg>';
  }

  window.ComicArt = { panel: panel, W: W, H: H };
})();
