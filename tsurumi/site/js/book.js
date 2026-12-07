// 予約ボタンの欄（.book）に「チェックイン日・泊数・人数」を選ぶ欄を足す。
// 「空室を検索」を押すと、Beds24の予約画面がその日付を選んだ状態で開き、空いている部屋に料金と「予約」ボタンがすぐ出る。
// もとの予約リンクは「空室カレンダーから選ぶ」として下に残す（スクリプトが動かないときも、このリンクで予約できる）。
(function () {
  var T = {
    ja: { ci: "チェックイン", n: "泊数", p: "人数", go: "空室を検索", cal: "空室カレンダーから選ぶ", nu: "泊", pu: "名" },
    en: { ci: "Check-in", n: "Nights", p: "Guests", go: "Search availability", cal: "Or choose from the availability calendar", nu: "", pu: "" },
    "zh-hans": { ci: "入住日期", n: "晚数", p: "人数", go: "查询空房", cal: "从空房日历中选择", nu: "晚", pu: "位" },
    "zh-hant": { ci: "入住日期", n: "晚數", p: "人數", go: "查詢空房", cal: "從空房日曆中選擇", nu: "晚", pu: "位" },
    ko: { ci: "체크인", n: "숙박일수", p: "인원", go: "빈 객실 검색", cal: "예약 가능 달력에서 선택", nu: "박", pu: "명" }
  };
  var lang = (document.documentElement.lang || "ja").toLowerCase();
  var t = T[lang] || T[lang.slice(0, 2)] || T.en;
  var LONG_ONLY = ["740198", "740200"]; // 103・202 は予約画面では28泊以上のみ

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var d = new Date();
  var today = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }
  function select(name, from, to, def, unit) {
    var s = el("select", { name: name });
    for (var i = from; i <= to; i++) {
      var o = el("option", { value: String(i) }, i + unit);
      if (i === def) o.selected = true;
      s.appendChild(o);
    }
    return s;
  }
  function label(text, field) {
    var l = el("label", {}, text);
    l.appendChild(field);
    return l;
  }

  var boxes = document.querySelectorAll(".book");
  for (var b = 0; b < boxes.length; b++) {
    var box = boxes[b];
    var a = box.querySelector("a.btn");
    if (!a) continue;
    var url = a.href.split("?");
    var params = {};
    (url[1] || "").split("&").forEach(function (kv) {
      var p = kv.split("=");
      if (p[0]) params[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || "");
    });
    var longOnly = LONG_ONLY.indexOf(params.roomid) >= 0;

    var form = el("form", { "class": "book-form", action: url[0], method: "get" });
    for (var k in params) form.appendChild(el("input", { type: "hidden", name: k, value: params[k] }));
    form.appendChild(label(t.ci, el("input", { type: "date", name: "checkin", min: today, required: "required" })));
    form.appendChild(label(t.n, longOnly ? select("numnight", 28, 90, 28, t.nu) : select("numnight", 1, 28, 2, t.nu)));
    form.appendChild(label(t.p, select("numadult", 1, 3, 2, t.pu)));
    form.appendChild(el("button", { "class": "btn btn-primary", type: "submit" }, t.go));

    a.className = "book-cal";
    a.textContent = t.cal;
    box.insertBefore(form, a);
  }
})();
