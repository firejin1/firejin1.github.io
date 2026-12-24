document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("ready");

  // 포스터 캐러셀(현재 올라간 poster-01.jpg 기준 기본 동작, 추후 data/site-data.json 연동 가능)
  const posterCard = document.querySelector("[data-posters]");
  if (posterCard) {
    const posters = [
      {
        src: "42391240093917426.png",
        caption: "나는 굉장히 치킨이 먹고싶다. 처갓집 치킨을 먹을꺼당",
        alt: "스미싱·피싱 예방 안내 포스터. 출처가 불분명한 문자 링크는 누르지 말고, 악성 앱 설치가 의심되면 즉시 112 또는 경찰청 사이버범죄 신고시스템으로 신고하세요. 강원경찰청 사이버수사대."
      }
    ];

    let index = 0;
    const imgEl = posterCard.querySelector(".poster-frame img");
    const captionEl = posterCard.querySelector(".poster-caption");
    const counterEl = posterCard.querySelector(".poster-counter");
    const liveEl = posterCard.querySelector(".poster-live");
    const dots = Array.from(posterCard.querySelectorAll(".poster-dots button"));
    const prevBtn = posterCard.querySelector(".nav-btn.prev");
    const nextBtn = posterCard.querySelector(".nav-btn.next");

    function renderPoster(nextIndex) {
      index = (nextIndex + posters.length) % posters.length;
      const current = posters[index];
      if (imgEl) {
        imgEl.src = current.src;
        imgEl.alt = current.alt;
      }
      if (captionEl) captionEl.textContent = current.caption;
      if (counterEl) counterEl.textContent = `${index + 1} / ${posters.length}`;
      if (liveEl) {
        liveEl.textContent = `${index + 1}번째 포스터: ${current.caption} (총 ${posters.length}장)`;
      }
      dots.forEach((dot, i) => dot.classList.toggle("on", i === index));
    }

    prevBtn?.addEventListener("click", () => renderPoster(index - 1));
    nextBtn?.addEventListener("click", () => renderPoster(index + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => renderPoster(i)));

    // 클릭 시 새 탭/창으로 원본 확대
    posterCard.querySelector(".poster-frame")?.addEventListener("click", () => {
      const currentSrc = imgEl?.getAttribute("src");
      if (currentSrc) window.open(currentSrc, "_blank", "noopener,noreferrer");
    });

    renderPoster(0);
  }
});
