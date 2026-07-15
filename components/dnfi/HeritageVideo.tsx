"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The heritage film, self-hosted rather than embedded from YouTube so it can
 * loop without player chrome, related-video cards, or a third-party request.
 *
 * Autoplay is only granted to muted video, so it starts silent and the control
 * below is the viewer's way back to sound.
 */
export default function HeritageVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.7);

  // Drive muted/volume through the DOM node: the `muted` JSX prop isn't
  // reliably applied before the element's first autoplay attempt, and an
  // unmuted element at that moment gets the autoplay blocked outright.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = muted;
    video.volume = volume;
  }, [muted, volume]);

  // The `autoplay` attribute alone doesn't start this reliably: the section sits
  // below the fold, and Chrome won't autoplay an offscreen video — whether it
  // ever starts then comes down to a race. Drive it from visibility instead,
  // which also stops decoding while the film is scrolled away.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  /**
   * Chrome revokes autoplay permission the moment a video becomes audible, so
   * every path that can unmute has to resume playback itself. This must stay
   * inside the event handler — the click's user-gesture context is what makes
   * the resumed, audible play() legal, and an effect would run too late to
   * inherit it.
   */
  function applySound(nextMuted: boolean, nextVolume: number) {
    const video = videoRef.current;
    if (!video) return;
    video.muted = nextMuted;
    video.volume = nextVolume;
    setMuted(nextMuted);
    setVolume(nextVolume);
    if (video.paused) video.play().catch(() => {});
  }

  function toggleMuted() {
    // Unmuting into a zeroed slider would look broken, so give it a floor.
    applySound(!muted, muted && volume === 0 ? 0.7 : volume);
  }

  function changeVolume(next: number) {
    applySound(next === 0, next);
  }

  return (
    <div className="relative w-full h-full group">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/video/heritage.mp4"
        poster="/video/heritage-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-label="Perla processing facility film"
      />

      {/* Scrim, so the control keeps contrast over a bright frame. */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

      <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-[#0C3057]/70 backdrop-blur-md border border-white/15 p-1 pr-1 transition-all duration-300 hover:pr-4">
        <button
          type="button"
          onClick={toggleMuted}
          aria-label={muted ? "Unmute video" : "Mute video"}
          aria-pressed={!muted}
          className="shrink-0 grid place-items-center w-9 h-9 rounded-full text-[#F9B418] transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9B418]"
        >
          {muted ? <MutedIcon /> : <SoundIcon />}
        </button>

        {/* Collapsed to a hairline until hover/focus keeps the frame clean. */}
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={muted ? 0 : volume}
          onChange={(e) => changeVolume(Number(e.target.value))}
          aria-label="Volume"
          className="w-0 opacity-0 cursor-pointer accent-[#F9B418] transition-all duration-300 group-hover:w-24 group-hover:opacity-100 focus:w-24 focus:opacity-100"
        />
      </div>
    </div>
  );
}

function MutedIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4z" />
      <line x1="22" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="22" y2="15" />
    </svg>
  );
}

function SoundIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M19 5a9 9 0 0 1 0 14" />
    </svg>
  );
}
