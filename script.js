/**
 * 커피챗 연결: 구글 폼 URL을 아래에 넣으면 버튼 클릭 시 새 탭으로 열립니다.
 * 빈 문자열이면 안내 알림만 표시됩니다.
 */
const COFFEE_CHAT_URL = "";

(function () {
  const prefersReduced =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced) {
    document.documentElement.classList.add("js-motion");
  }

  // Smooth scroll for in-page links (backup where native smooth is limited)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const id = this.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    });
  });

  // IntersectionObserver: fade-in sections & cards
  if (!prefersReduced) {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(function (el) {
      el.classList.add("is-hidden");
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("is-hidden");
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Topic cards: press feedback (touch / mouse)
  const topicCards = document.querySelectorAll("[data-topic]");
  topicCards.forEach(function (card) {
    function down() {
      card.classList.add("is-pressed");
    }
    function up() {
      card.classList.remove("is-pressed");
    }
    card.addEventListener("mousedown", down);
    card.addEventListener("mouseup", up);
    card.addEventListener("mouseleave", up);
    card.addEventListener("touchstart", down, { passive: true });
    card.addEventListener("touchend", up);
    card.addEventListener("touchcancel", up);
  });

  // Coffee chat button
  const btn = document.getElementById("coffee-chat-btn");
  if (btn) {
    btn.addEventListener("click", function () {
      const url = typeof COFFEE_CHAT_URL === "string" ? COFFEE_CHAT_URL.trim() : "";
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        window.alert(
          "커피챗 링크는 곧 오픈됩니다. 잠시만 기다려 주세요!"
        );
      }
    });
  }
})();
