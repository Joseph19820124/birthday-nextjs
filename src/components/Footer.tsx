"use client";

import { useState, useRef, useEffect } from "react";

export default function Footer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((e) => {
          console.log("Music playback failed:", e);
          alert("请先将音乐文件 background-music.mp3 放入 public/audio 文件夹");
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const handleEnded = () => {
        audio.currentTime = 0;
        audio.play();
      };
      audio.addEventListener("ended", handleEnded);
      return () => audio.removeEventListener("ended", handleEnded);
    }
  }, []);

  return (
    <footer className="bg-[var(--color-text)] text-white py-12 text-center">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-6">
          <button
            onClick={toggleMusic}
            className="inline-flex items-center gap-2 bg-white/10 text-white px-6 py-2 rounded-full text-sm transition-all duration-300 hover:bg-white/20"
          >
            <span className={isPlaying ? "animate-music-pulse" : ""}>&#9835;</span>
            <span>{isPlaying ? "暂停音乐" : "播放音乐"}</span>
          </button>
        </div>

        <p className="text-base mb-1">
          Made with{" "}
          <span className="text-[var(--color-primary)] animate-heartbeat inline-block">
            &#10084;
          </span>{" "}
          by Joseph
        </p>
        <p className="text-sm text-white/70">February 2026</p>
      </div>

      <audio ref={audioRef} loop preload="auto">
        <source src="/audio/background-music.mp3" type="audio/mpeg" />
      </audio>
    </footer>
  );
}
