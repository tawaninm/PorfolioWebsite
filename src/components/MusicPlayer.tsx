"use client";

import { useState, useEffect, useRef } from "react";
import { FiVolume2, FiVolumeX } from "react-icons/fi";

declare global {
  interface Window {
    YT?: { Player: new (element: string | HTMLElement, opts: object) => YTPlayer };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  setVolume(v: number): void;
  destroy(): void;
}

const VIDEO_ID = "NwOvu-j_WjY";

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;

    const initPlayer = () => {
      if (disposed || !hostRef.current || !window.YT?.Player) return;

      hostRef.current.replaceChildren();
      const mountEl = document.createElement("div");
      hostRef.current.appendChild(mountEl);

      playerRef.current = new window.YT.Player(mountEl, {
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: VIDEO_ID,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          rel: 0,
        },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            if (disposed) {
              try {
                e.target.destroy();
              } catch {}
              return;
            }
            e.target.setVolume(22);
            setReady(true);
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(s);
      }
    }

    return () => {
      disposed = true;
      if (window.onYouTubeIframeAPIReady === initPlayer) {
        window.onYouTubeIframeAPIReady = undefined;
      }
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {}
        playerRef.current = null;
      }
      host.replaceChildren();
    };
  }, []);

  const toggle = () => {
    if (!ready || !playerRef.current) return;
    if (playing) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
    setPlaying((p) => !p);
  };

  return (
    <>
      {/* React-owned wrapper isolating the imperatively mounted YouTube iframe */}
      <div
        ref={hostRef}
        aria-hidden="true"
        className="fixed -bottom-2.5 -left-2.5 w-px h-px opacity-0 pointer-events-none overflow-hidden"
      />

      {/* Toggle button */}
      <button
        type="button"
        onClick={toggle}
        aria-label="Background music"
        aria-pressed={playing}
        title={playing ? "Pause background music" : "Play background music"}
        className={`relative w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300
          ${!ready
            ? "border-muted-lilac/10 bg-vinyl-dark/40 text-soft-white/25 cursor-wait"
            : playing
              ? "border-sky-cyan/50 bg-sky-cyan/10 text-sky-cyan hover:border-sky-cyan/80 hover:shadow-[0_0_12px_rgba(0,200,255,0.35)] cursor-pointer"
              : "border-muted-lilac/30 bg-vinyl-dark/80 text-soft-white/60 hover:border-neon-magenta/60 hover:text-soft-white hover:shadow-[0_0_12px_rgba(255,45,120,0.3)] cursor-pointer"
          }`}
      >
        {playing ? <FiVolume2 size={15} /> : <FiVolumeX size={15} />}

        {/* Pulse ring when playing */}
        {playing && (
          <span className="absolute inset-0 rounded-full border border-sky-cyan/40 animate-ping opacity-60" />
        )}
      </button>
    </>
  );
}
