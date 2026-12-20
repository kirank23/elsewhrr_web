// Homepage video only: the brand film modal and the mosaic reels. Everything else is HTML and CSS.
(() => {
  "use strict";

  // Brand film. Without JavaScript the play button is a plain link to film.mp4.
  const play = document.getElementById("film-play");
  if (play && !play.hidden && window.HTMLDialogElement) {
    play.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();

      const modal = document.createElement("dialog");
      modal.className = "film-modal";
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Brand film");

      const close = document.createElement("button");
      close.type = "button";
      close.className = "film-close";
      close.setAttribute("aria-label", "Close film");
      close.textContent = "×";
      close.addEventListener("click", () => modal.close());

      const video = document.createElement("video");
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.poster = play.dataset.poster;
      video.src = play.href;

      modal.append(close, video);
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
      // Keep Tab inside the modal; the video's own controls stay reachable.
      modal.addEventListener("keydown", (e) => {
        if (e.key !== "Tab") return;
        if (e.shiftKey && document.activeElement === close) { e.preventDefault(); video.focus(); }
      });
      const end = document.createElement("span");
      end.tabIndex = 0;
      end.addEventListener("focus", () => close.focus());
      modal.append(end);
      // Esc also ends up here.
      modal.addEventListener("close", () => { video.pause(); modal.remove(); play.focus(); });

      document.body.append(modal);
      modal.showModal();
    });
  }

  // Reels: muted autoplay while at least half visible; tap toggles sound.
  // With reduced motion they never autoplay; tap plays and pauses.
  const reels = document.querySelectorAll(".reel");
  if (!reels.length) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const start = (video) => video.play().catch(() => {});

  const watcher = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio < 0.5) target.pause();
      else if (!still.matches) start(target);
    }
  }, { threshold: [0, 0.5] });

  for (const reel of reels) {
    const video = reel.querySelector("video");
    const name = reel.getAttribute("aria-label").split(":")[0];
    const label = () => {
      const next = video.paused ? "play" : still.matches ? "pause" : video.muted ? "turn sound on" : "turn sound off";
      reel.setAttribute("aria-label", `${name}: ${next}`);
    };
    for (const type of ["play", "pause", "volumechange"]) video.addEventListener(type, label);
    label();
    watcher.observe(video);
    reel.addEventListener("click", () => {
      if (video.paused) start(video);
      else if (still.matches) video.pause();
      else video.muted = !video.muted;
    });
  }
})();
