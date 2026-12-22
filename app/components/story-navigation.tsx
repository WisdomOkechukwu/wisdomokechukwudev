"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

// Tabs and arrows that move the experience rail sideways without changing the URL hash,
// because a matching :target would also expand that story's responsibilities.
export function StoryNavigation({ stories }: { stories: { id: string; company: string }[] }) {
  const navRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const rail = navRef.current?.closest(".experience")?.querySelector(".story-rail");
    if (!rail) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.6) setActive(stories.findIndex(story => `work-${story.id}` === entry.target.id));
      }
    }, { root: rail, threshold: 0.6 });
    rail.querySelectorAll(".career-story").forEach(story => observer.observe(story));
    return () => observer.disconnect();
  }, [stories]);

  // Keep the highlighted tab visible in the strip, which scrolls sideways on phones.
  useEffect(() => {
    const strip = navRef.current?.querySelector<HTMLElement>(".story-tabs");
    const tab = strip?.querySelector<HTMLElement>("[aria-current]");
    if (!strip || !tab) return;
    const left = tab.offsetLeft - strip.offsetLeft, right = left + tab.offsetWidth;
    if (left < strip.scrollLeft) strip.scrollTo({ left: left - 16, behavior: "smooth" });
    else if (right > strip.scrollLeft + strip.clientWidth) strip.scrollTo({ left: right - strip.clientWidth + 16, behavior: "smooth" });
  }, [active]);

  function show(index: number, event?: MouseEvent) {
    event?.preventDefault();
    const story = document.getElementById(`work-${stories[index].id}`);
    const rail = story?.closest(".story-rail");
    if (!story || !rail) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left: rail.scrollLeft + story.getBoundingClientRect().left - rail.getBoundingClientRect().left, behavior: reduced ? "instant" : "smooth" });
    setActive(index);
  }

  return <nav ref={navRef} className="story-nav" aria-label="Choose a role">
    <ol className="story-tabs">
      {stories.map((story, index) => <li key={story.id}>
        <a href={`#work-${story.id}`} aria-current={index === active ? "true" : undefined} onClick={event => show(index, event)}>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{story.company}
        </a>
      </li>)}
    </ol>
    <div className="story-arrows">
      <button type="button" aria-label="Previous role" disabled={active === 0} onClick={() => show(active - 1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
      </button>
      <span className="story-count" aria-live="polite">{active + 1} / {stories.length}</span>
      <button type="button" aria-label="Next role" disabled={active === stories.length - 1} onClick={() => show(active + 1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
      </button>
    </div>
  </nav>;
}
