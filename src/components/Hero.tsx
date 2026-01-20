"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Hero() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out",
      once: true,
      offset: 50,
    });
  }, []);

  const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const memoriesSection = document.querySelector("#memories");
    if (memoriesSection) {
      const offsetTop = memoriesSection.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('https://picsum.photos/1920/1080?random=100')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(255,182,193,0.7)] to-[rgba(255,158,193,0.5)] backdrop-blur-[3px]" />

      {/* Content */}
      <div className="relative z-10 text-center p-8 md:p-12">
        <h1
          data-aos="fade-up"
          className="font-[var(--font-heading)] text-[clamp(2.5rem,8vw,4.5rem)] font-bold text-white drop-shadow-[2px_2px_20px_rgba(45,27,36,0.3)] mb-6"
        >
          Happy Birthday, 小文!
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="font-[var(--font-script)] text-[clamp(1.5rem,4vw,2.5rem)] text-white mb-4 flex items-center justify-center gap-4"
        >
          <span className="text-[var(--color-accent)] animate-heartbeat">&#10084;</span>
          <span>2.26</span>
          <span className="text-[var(--color-accent)] animate-heartbeat">&#10084;</span>
        </p>

        <p
          data-aos="fade-up"
          data-aos-delay="400"
          className="text-lg text-white/90 mb-12 tracking-wider"
        >
          From Joseph, with all my love &middot; 2026
        </p>

        <a
          href="#memories"
          onClick={handleScrollDown}
          data-aos="fade-up"
          data-aos-delay="600"
          className="inline-flex items-center gap-4 bg-white text-[var(--color-text)] px-8 py-4 rounded-full text-lg font-medium shadow-[var(--shadow-button)] transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-hover)] animate-heartbeat hover:animate-none"
        >
          <span>开启我们的生日之旅</span>
          <span className="text-xl transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
        </a>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <span className="block w-[30px] h-[30px] border-r-[3px] border-b-[3px] border-white rotate-45 animate-scroll-bounce" />
      </div>
    </section>
  );
}
