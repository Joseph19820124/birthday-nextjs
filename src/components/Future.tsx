"use client";

import { futureWishes } from "@/data/messages";

export default function Future() {
  return (
    <section
      id="future"
      className="py-24"
      style={{ background: "linear-gradient(135deg, #FFF5F7 0%, #FFE4E9 100%)" }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="font-[var(--font-heading)] text-[clamp(2rem,5vw,2.8rem)] font-bold text-[var(--color-text)] mb-2">
            我们的未来，一起去实现
          </h2>
          <p className="font-[var(--font-script)] text-xl text-[var(--color-secondary)]">
            Dreams We&apos;ll Chase Together
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[800px] mx-auto mb-16">
          {futureWishes.map((wish, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={(index + 1) * 100}
              className="flex items-center gap-6 p-6 bg-white rounded-2xl shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-hover)]"
            >
              <span className="text-4xl flex-shrink-0">{wish.icon}</span>
              <p className="text-lg text-[var(--color-text)]">{wish.text}</p>
            </div>
          ))}
        </div>

        <p
          data-aos="fade-up"
          data-aos-delay="700"
          className="font-[var(--font-script)] text-3xl text-[var(--color-secondary)] text-center max-w-[600px] mx-auto"
        >
          &ldquo;无论未来如何，我都想和你一起走过。&rdquo;
        </p>
      </div>
    </section>
  );
}
