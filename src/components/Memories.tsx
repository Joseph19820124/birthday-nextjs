"use client";

import { useState } from "react";
import Image from "next/image";
import { photos, type Photo } from "@/data/photos";

function Lightbox({
  photo,
  onClose,
}: {
  photo: Photo;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 bg-[rgba(45,27,36,0.95)] flex flex-col justify-center items-center z-[10000] cursor-pointer animate-fade-in"
      onClick={onClose}
    >
      <Image
        src={photo.src}
        alt={photo.caption}
        width={800}
        height={600}
        className="max-w-[90%] max-h-[70vh] rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] object-contain"
      />
      <div className="text-center mt-5 text-white">
        <p className="text-[var(--color-accent)] mb-2">{photo.date}</p>
        <p className="font-[var(--font-script)] text-2xl">{photo.caption}</p>
      </div>
      <p className="absolute bottom-8 text-white/50 text-sm">点击任意处关闭</p>
    </div>
  );
}

export default function Memories() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <section id="memories" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="font-[var(--font-heading)] text-[clamp(2rem,5vw,2.8rem)] font-bold text-[var(--color-text)] mb-2">
            我们的回忆
          </h2>
          <p className="font-[var(--font-script)] text-xl text-[var(--color-secondary)]">
            Our Beautiful Moments
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100 + 100}
              className="relative group cursor-pointer"
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[var(--shadow-card)] transition-all duration-400 group-hover:scale-[1.03] group-hover:shadow-[var(--shadow-hover)]">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  className="object-cover transition-transform duration-400 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(45,27,36,0.8)] to-transparent flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm text-[var(--color-accent)] mb-1">
                    {photo.date}
                  </span>
                  <p className="text-white font-medium">{photo.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <Lightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      )}
    </section>
  );
}
