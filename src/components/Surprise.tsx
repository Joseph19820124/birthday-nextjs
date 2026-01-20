"use client";

import { useState, useCallback } from "react";
import { useConfetti } from "@/hooks/useConfetti";
import { surpriseContent } from "@/data/messages";

function HeartRain() {
  const hearts = ["❤️", "💕", "💖", "💗", "💓", "💝", "🌹"];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {Array.from({ length: 30 }).map((_, i) => (
        <span
          key={i}
          className="absolute -top-12"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 20 + 15}px`,
            opacity: Math.random() * 0.5 + 0.5,
            animation: `fallDown ${Math.random() * 3 + 3}s linear ${i * 0.1}s forwards`,
          }}
        >
          {hearts[Math.floor(Math.random() * hearts.length)]}
        </span>
      ))}
    </div>
  );
}

function GiftBox() {
  return (
    <div className="relative w-[150px] h-[150px] animate-gift-float">
      {/* Gift Body */}
      <div className="absolute bottom-0 w-[150px] h-[100px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-lg shadow-[var(--shadow-card)]">
        <div className="absolute left-1/2 -translate-x-1/2 w-[30px] h-full bg-[var(--color-accent)]" />
      </div>

      {/* Gift Lid */}
      <div className="absolute top-0 left-[-10px] w-[170px] h-[40px] bg-gradient-to-br from-[var(--color-primary-dark)] to-[var(--color-secondary)] rounded-lg shadow-[0_4px_10px_rgba(0,0,0,0.1)]">
        <div className="absolute left-1/2 -translate-x-1/2 w-[30px] h-full bg-[var(--color-accent)]" />

        {/* Bow */}
        <div className="absolute -top-[30px] left-1/2 -translate-x-1/2 w-[60px] h-[30px]">
          <div className="absolute left-0 w-[30px] h-[30px] bg-[var(--color-accent)] rounded-[50%_50%_0_50%] -rotate-45" />
          <div className="absolute right-0 w-[30px] h-[30px] bg-[var(--color-accent)] rounded-[50%_50%_0_50%] rotate-45 scale-x-[-1]" />
        </div>
      </div>
    </div>
  );
}

export default function Surprise() {
  const [isOpened, setIsOpened] = useState(false);
  const [showHeartRain, setShowHeartRain] = useState(false);
  const { triggerConfetti } = useConfetti();

  const handleOpenSurprise = useCallback(() => {
    triggerConfetti();
    setIsOpened(true);

    setTimeout(() => {
      setShowHeartRain(true);
      setTimeout(() => setShowHeartRain(false), 6000);
    }, 500);
  }, [triggerConfetti]);

  return (
    <section id="surprise" className="py-24 bg-white min-h-[80vh] flex items-center relative">
      <div className="max-w-[1200px] mx-auto px-6 w-full text-center">
        {!isOpened ? (
          <div className="flex flex-col items-center gap-8">
            <GiftBox />
            <h3 className="font-[var(--font-heading)] text-3xl text-[var(--color-text)]">
              有一份特别的惊喜等着你
            </h3>
            <button
              onClick={handleOpenSurprise}
              className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white px-12 py-4 rounded-full text-lg font-medium shadow-[var(--shadow-button)] transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-hover)] animate-heartbeat hover:animate-none"
            >
              点击拆开你的专属惊喜
            </button>
          </div>
        ) : (
          <div
            className="max-w-[600px] mx-auto p-8 md:p-12 bg-gradient-to-br from-[rgba(255,182,193,0.1)] to-[rgba(255,228,233,0.3)] rounded-3xl border-2 border-[var(--color-primary)]"
            data-aos="zoom-in"
          >
            <h3 className="font-[var(--font-script)] text-4xl text-[var(--color-primary-dark)] mb-8">
              {surpriseContent.title}
            </h3>

            <div className="text-lg leading-loose text-[var(--color-text)]">
              {surpriseContent.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              <div className="my-4">
                {surpriseContent.highlights.map((h, i) => (
                  <p
                    key={i}
                    className="font-[var(--font-script)] text-2xl text-[var(--color-secondary)]"
                  >
                    {h}
                  </p>
                ))}
              </div>

              {surpriseContent.closing.map((c, i) => (
                <p key={i}>{c}</p>
              ))}

              <p className="font-[var(--font-script)] text-2xl text-[var(--color-primary-dark)] mt-8">
                {surpriseContent.signature}
              </p>
            </div>

            <div className="flex justify-center gap-6 mt-8">
              <span className="text-3xl animate-float-heart text-[var(--color-primary)]">
                &#10084;
              </span>
              <span
                className="text-3xl animate-float-heart text-[var(--color-secondary)]"
                style={{ animationDelay: "0.3s" }}
              >
                &#10084;
              </span>
              <span
                className="text-3xl animate-float-heart text-[var(--color-accent)]"
                style={{ animationDelay: "0.6s" }}
              >
                &#10084;
              </span>
            </div>
          </div>
        )}
      </div>

      {showHeartRain && <HeartRain />}
    </section>
  );
}
