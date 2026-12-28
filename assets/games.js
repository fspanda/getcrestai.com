/*
  크레스트 게임 목록 · 스토어 주소는 이 파일 한 곳에서만 고쳐요.

  게임이 Google Play에 공개되면 그 게임의 play 칸에 주소를 넣으세요.
    예) play: "https://play.google.com/store/apps/details?id=com.fspanda.dorogamsi"
  그러면 한국어·영어 모든 페이지의 「곧 출시」가 「Google Play에서 받기」 버튼으로 바뀌고,
  게임 목록의 상태 표시도 「Google Play 출시」로 바뀌어요.
  비워 두면("") 지금처럼 「곧 출시」로 보여요. 자바스크립트가 꺼진 브라우저에서도 「곧 출시」가 보여요.
*/
window.CREST_GAMES = {
  "dorogamsi":      { package: "com.fspanda.dorogamsi", play: "" },
  "makcha":         { package: "com.fspanda.makcha",    play: "" },
  "dungeon-bylaws": { package: "",                      play: "" }
};

(function () {
  var en = (document.documentElement.lang || "").indexOf("en") === 0;
  var T = en
    ? { get: "Get it on Google Play", live: "Out on Google Play" }
    : { get: "Google Play에서 받기", live: "Google Play 출시" };
  var icon = '<svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges">' +
    '<path fill="currentColor" d="M3 1h2v1h2v1h2v1h2v1h2v1h1v4h-1v1h-2v1h-2v1H9v1H7v1H5v1H3z"/></svg>';

  function ok(url) { return typeof url === "string" && url.indexOf("https://play.google.com/") === 0; }

  function apply() {
    var games = window.CREST_GAMES || {};
    document.querySelectorAll("[data-store]").forEach(function (el) {
      var g = games[el.getAttribute("data-store")];
      if (!g || !ok(g.play)) return;
      var a = document.createElement("a");
      a.className = "btn primary";
      a.href = g.play;
      a.rel = "noopener";
      a.innerHTML = icon + "<span>" + T.get + "</span>";
      el.replaceWith(a);
    });
    document.querySelectorAll("[data-status]").forEach(function (el) {
      var g = games[el.getAttribute("data-status")];
      if (!g || !ok(g.play)) return;
      var label = el.querySelector(".label") || el;
      label.textContent = T.live;
      el.classList.add("live");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();

/* 게임 페이지의 「메일 주소 복사」 버튼. 메일 앱이 없는 PC에서도 주소를 가져갈 수 있게 해요. */
(function () {
  var en = (document.documentElement.lang || "").indexOf("en") === 0;
  var T = en
    ? { copy: "Copy email address", done: "Copied", fail: "Please copy the address above" }
    : { copy: "메일 주소 복사", done: "복사했습니다", fail: "위 주소를 직접 복사해 주세요" };

  function apply() {
    document.querySelectorAll("[data-copy-mail]").forEach(function (box) {
      var b = document.createElement("button");
      var timer;
      b.type = "button";
      b.className = "btn ghost";
      b.textContent = T.copy;
      b.setAttribute("aria-live", "polite");
      function show(text) {
        b.textContent = text;
        clearTimeout(timer);
        timer = setTimeout(function () { b.textContent = T.copy; }, 2500);
      }
      b.addEventListener("click", function () {
        if (!navigator.clipboard) { show(T.fail); return; }
        navigator.clipboard.writeText(box.getAttribute("data-copy-mail"))
          .then(function () { show(T.done); }, function () { show(T.fail); });
      });
      box.appendChild(b);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
