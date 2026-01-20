"use client";

import { messages } from "@/data/messages";

export default function Messages() {
  return (
    <section
      id="messages"
      className="py-24"
      style={{ background: "var(--gradient-bg)" }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="font-[var(--font-heading)] text-[clamp(2rem,5vw,2.8rem)] font-bold text-[var(--color-text)] mb-2">
            写给你的情话
          </h2>
          <p className="font-[var(--font-script)] text-xl text-[var(--color-secondary)]">
            Words from My Heart
          </p>
        </div>

        <div className="relative max-w-[800px] mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 -translate-x-1/2 w-[3px] h-full bg-gradient-to-b from-[var(--color-primary)] to-[var(--color-secondary)] rounded md:block hidden" />
          <div className="absolute left-5 w-[3px] h-full bg-gradient-to-b from-[var(--color-primary)] to-[var(--color-secondary)] rounded md:hidden" />

          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`relative w-full md:w-1/2 py-6 ${
                index % 2 === 0
                  ? "md:pr-12 md:left-0"
                  : "md:pl-12 md:left-1/2"
              } pl-16 md:pl-0`}
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
            >
              {/* Timeline Dot */}
              <div
                className={`absolute top-8 w-4 h-4 bg-white border-[3px] border-[var(--color-primary)] rounded-full z-10 ${
                  index % 2 === 0 ? "md:-right-2" : "md:-left-2"
                } left-3 md:left-auto`}
              />

              <div className="bg-white p-8 rounded-2xl shadow-[var(--shadow-card)]">
                <span className="block text-sm text-[var(--color-secondary)] mb-2">
                  {message.date}
                </span>
                <div className="text-2xl text-[var(--color-primary)] mb-2">
                  &#10084;
                </div>
                <p
                  className={`font-[var(--font-script)] text-xl leading-relaxed ${
                    message.isBirthday
                      ? "text-[var(--color-primary-dark)] font-bold"
                      : "text-[var(--color-text)]"
                  }`}
                >
                  {message.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
