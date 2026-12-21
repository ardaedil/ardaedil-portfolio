"use client";

import { useEffect, useRef } from "react";

export default function TactiqPreview() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    const card = video?.closest("article");
    if (!video || !card) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function stop() {
      if (!video) return;
      video.hidden = true;
      video.pause();
      if (video.readyState >= 1) video.currentTime = 0;
    }

    function start(event: PointerEvent) {
      if (!video || event.pointerType !== "mouse" || motion.matches) return;
      if (!video.src) video.src = "/projects/tactiq.mp4";
      void video.play().catch(() => {
        // Keep the cover visible if autoplay is blocked.
      });
    }

    card.addEventListener("pointerenter", start);
    card.addEventListener("pointerleave", stop);
    motion.addEventListener("change", stop);
    document.addEventListener("visibilitychange", stop);
    return () => {
      card.removeEventListener("pointerenter", start);
      card.removeEventListener("pointerleave", stop);
      motion.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", stop);
    };
  }, []);

  return (
    <video
      ref={ref}
      hidden
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none object-contain bg-black"
      muted
      playsInline
      loop
      preload="none"
      onPlaying={({ currentTarget }) => { currentTarget.hidden = currentTarget.paused; }}
      onError={({ currentTarget }) => { currentTarget.hidden = true; }}
    />
  );
}
