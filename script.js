var EMAIL = "abuse@telegram.org";
var SUBJECT = "URGENT: Terrorist content and weapon-making instructions - @kaman9_9";
var POSTS = [2138,2136,2135,2134,2132,2129,2125,2124,2123,2121,2120,2119,2118,2114,2110,2107,2100,2099,2097,2059,2030,2020];

var BODY = [
  "Dear Telegram Moderation Team,",
  "",
  "I am reporting the public channel @kaman9_9 (https://t.me/kaman9_9) for urgent review.",
  "",
  "To my knowledge, this channel promotes terrorism, provides instructions for making weapons and carrying out terrorist operations, and openly uploads dangerous weapon-related files. This poses a serious and immediate risk to public safety and violates Telegram's Terms of Service, which prohibit promoting violence on public channels.",
  "",
  "Reported posts:",
  "https://t.me/kaman9_9/2138",
  "https://t.me/kaman9_9/2136",
  "https://t.me/kaman9_9/2135",
  "https://t.me/kaman9_9/2134",
  "https://t.me/kaman9_9/2132",
  "https://t.me/kaman9_9/2129",
  "https://t.me/kaman9_9/2125",
  "https://t.me/kaman9_9/2124",
  "https://t.me/kaman9_9/2123",
  "https://t.me/kaman9_9/2121",
  "https://t.me/kaman9_9/2120",
  "https://t.me/kaman9_9/2119",
  "https://t.me/kaman9_9/2118",
  "https://t.me/kaman9_9/2114",
  "https://t.me/kaman9_9/2110",
  "https://t.me/kaman9_9/2107",
  "https://t.me/kaman9_9/2100",
  "https://t.me/kaman9_9/2099",
  "https://t.me/kaman9_9/2097",
  "https://t.me/kaman9_9/2059",
  "https://t.me/kaman9_9/2030",
  "https://t.me/kaman9_9/2020",
  "",
  "I request that you:",
  "1. Review these posts urgently.",
  "2. Remove the violating content and files.",
  "3. Permanently ban the channel and take action against its administrators.",
  "4. Preserve relevant data for lawful requests from authorities.",
  "",
  "Thank you."
].join("\n");

function showStatus(message) {
  document.getElementById("status").textContent = message;
}

function fallbackCopy() {
  var area = document.createElement("textarea");
  area.value = BODY;
  document.body.appendChild(area);
  area.select();
  var ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (e) {}
  document.body.removeChild(area);
  showStatus(ok ? "متن گزارش کپی شد." : "کپی نشد. متن را دستی کپی کنید.");
}

function copyReport() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(BODY).then(function () {
      showStatus("متن گزارش کپی شد.");
    }).catch(fallbackCopy);
  } else {
    fallbackCopy();
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var subject = encodeURIComponent(SUBJECT);
  var body = encodeURIComponent(BODY);

  document.getElementById("report").textContent = BODY;
  document.getElementById("mail").href =
    "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
  document.getElementById("gmail").href =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL + "&su=" + subject + "&body=" + body;
  document.getElementById("copy").addEventListener("click", copyReport);

  var nav = document.getElementById("posts");
  POSTS.forEach(function (n) {
    var a = document.createElement("a");
    a.href = "https://t.me/kaman9_9/" + n;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = n;
    nav.appendChild(a);
  });
});