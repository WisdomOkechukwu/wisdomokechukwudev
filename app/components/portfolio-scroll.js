// Shared by the interactive site and the standalone HTML preview.
export function installPortfolioScroll() {
  let frame = 0;
  let toneFrame = 0;

  function updateHeaderTone() {
    toneFrame = 0;
    const mast = document.querySelector(".mast");
    if (!mast) return;
    const element = document.elementFromPoint(innerWidth / 2, mast.getBoundingClientRect().height + 1);
    const section = element?.closest?.(".about-section, .credits-strip, footer");
    document.body.dataset.headerTone = section ? "light" : "dark";
  }

  function requestHeaderTone() {
    if (!toneFrame) toneFrame = requestAnimationFrame(updateHeaderTone);
  }
  function stop() {
    cancelAnimationFrame(frame);
  }

  function glide(target) {
    stop();
    const hash = "#" + target.id;
    if (location.hash !== hash) {
      try {
        history.pushState(history.state, "", hash);
      } catch {
        location.hash = hash;
        return;
      }
    }

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const story = target.closest(".career-story");
    const rail = story?.closest(".story-rail");
    if (rail) {
      rail.scrollTo({
        left: rail.scrollLeft + story.getBoundingClientRect().left - rail.getBoundingClientRect().left,
        behavior: reduced ? "instant" : "smooth",
      });
    }

    if (target.tabIndex < 0 && !target.hasAttribute("tabindex")) target.tabIndex = -1;
    target.focus({ preventScroll: true });

    const start = window.scrollY;
    const header = document.querySelector(".mast").getBoundingClientRect().height;
    const anchor = story || target;
    const destination = start + anchor.getBoundingClientRect().top - header - 16;
    const end = Math.max(0, Math.min(destination, document.documentElement.scrollHeight - innerHeight));
    const distance = end - start;
    if (reduced || Math.abs(distance) < 2) {
      window.scrollTo({ top: end, behavior: "instant" });
      return;
    }

    const duration = Math.min(1050, 420 + Math.abs(distance) * 0.14);
    const began = performance.now();
    function advance(now) {
      const progress = Math.min(1, (now - began) / duration);
      const eased = progress * progress * (3 - 2 * progress);
      window.scrollTo({ top: start + distance * eased, behavior: "instant" });
      if (progress < 1) frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
  }

  function follow(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.("a[href]");
    if (!link || link.hasAttribute("download") || link.target || !link.hash || link.closest(".story-nav")) return;
    if (link.origin !== location.origin || link.pathname !== location.pathname || link.search !== location.search) return;
    const story = link.closest?.(".career-story");
    if (link.classList.contains("close-story") && story) {
      event.preventDefault();
      story.classList.remove("is-open");
      history.replaceState(history.state, "", "#experience");
      return;
    }
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      event.preventDefault();
      if (story && (link.classList.contains("open-story") || link.classList.contains("story-cover"))) {
        story.classList.add("is-open");
      }
      glide(target);
    }
  }

  const cancellations = ["wheel", "touchstart", "pointerdown", "keydown", "popstate"];
  cancellations.forEach(type => window.addEventListener(type, stop, { passive: true }));
  window.addEventListener("scroll", requestHeaderTone, { passive: true });
  window.addEventListener("resize", requestHeaderTone);
  requestHeaderTone();
  document.addEventListener("click", follow, true);
  return () => {
    stop();
    cancellations.forEach(type => window.removeEventListener(type, stop));
    window.removeEventListener("scroll", requestHeaderTone);
    window.removeEventListener("resize", requestHeaderTone);
    cancelAnimationFrame(toneFrame);
    document.removeEventListener("click", follow, true);
  };
}
