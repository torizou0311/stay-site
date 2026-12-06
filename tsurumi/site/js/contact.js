/* 問い合わせフォーム（送り先は Google Apps Script。受け口のプログラムは公開していない）
   ENDPOINT が空のあいだは、フォームの欄そのものを表示しない。
   ※このファイルの正本は direct-booking\contact-form\contact.js。各サイトの js\contact.js へコピーして使う */
(function () {
  var ENDPOINT = "https://script.google.com/macros/s/AKfycbzwwaXUk6rzZJeqPY_QunV_TAK4dGuxo9fw3uTRSxQ8sX2Gy4JHlUUxIhilmAf-mbfL/exec";  // ← Apps Script のウェブアプリのURL（https://script.google.com/macros/s/…/exec）
  var section = document.getElementById("contact");
  if (!section || !ENDPOINT) return;
  section.hidden = false;
  var form = section.querySelector("form");
  var note = section.querySelector(".form-note");
  var btn = form.querySelector("button");
  var MSG = {
    ja: { sending: "送信中…", done: "送信しました。ありがとうございます。ご入力のメールアドレスに控えをお送りしました。通常24時間以内に、メールでお返事します。", fail: "送信できませんでした。少し時間をおいて、もう一度お試しください。" },
    en: { sending: "Sending…", done: "Thank you. Your message has been sent, and a copy has been emailed to you. We will reply by email, usually within 24 hours.", fail: "Sorry, the message could not be sent. Please try again in a little while." },
    "zh-Hans": { sending: "正在发送…", done: "发送成功，谢谢！确认邮件已发送至您填写的邮箱。我们通常会在24小时内通过邮件回复。", fail: "发送失败，请稍后再试。" },
    "zh-Hant": { sending: "傳送中…", done: "已送出，謝謝！確認信已寄至您填寫的信箱。我們通常會在24小時內以電子郵件回覆。", fail: "傳送失敗，請稍後再試。" },
    ko: { sending: "전송 중…", done: "전송되었습니다. 감사합니다! 입력하신 이메일 주소로 확인 메일을 보내 드렸습니다. 보통 24시간 이내에 이메일로 답변드립니다.", fail: "전송하지 못했습니다. 잠시 후 다시 시도해 주세요." }
  };
  var T = MSG[document.documentElement.lang] || MSG.en;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    btn.disabled = true;
    note.textContent = T.sending;
    // Apps Script は別サイトなので、返事の中身は読めない（no-cors）。送れたら完了として扱う
    fetch(ENDPOINT, { method: "POST", mode: "no-cors", body: new URLSearchParams(new FormData(form)) })
      .then(function () {
        form.reset();
        form.style.display = "none";   // 送信後はフォームをしまう（hidden だと見た目の指定に負けて消えないため）
        note.textContent = T.done;
      })
      .catch(function () {
        btn.disabled = false;
        note.textContent = T.fail;
      });
  });
})();
