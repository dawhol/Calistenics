// src/components/sections/TestimonialsSection.tsx
'use client';

import { useRef } from 'react';

type TestimonialsSectionProps = {
  dbTestimonials: any[];
};

export default function TestimonialsSection({ dbTestimonials }: TestimonialsSectionProps) {
  
  const scrollContainer = useRef<HTMLDivElement>(null);

  return (
    <section className="py-20 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Real Results, Real People</h2>
          <p className="text-zinc-400 text-lg">Transformations from our community</p>
        </div>

        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scrollContainer.current?.scrollBy({ left: -450, behavior: 'smooth' })}
            className="absolute -left-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center text-3xl z-30 hidden md:flex transition-all shadow-2xl"
          >
            ←
          </button>

          {/* Horizontal Scroll Container */}
          <div 
            ref={scrollContainer}
            className="flex gap-8 overflow-x-auto pb-12 snap-x snap-mandatory scrollbar-hide scroll-smooth"
          >
            {dbTestimonials.map((t) => (
              <div 
                key={t.id} 
                className="bg-zinc-900 p-8 rounded-3xl min-w-[420px] snap-center flex-shrink-0"
              >
                <img
                  src={t.image_url}
                  alt={t.name}
                  className="w-20 h-20 rounded-2xl object-cover mb-6"
                />
                <p className="text-zinc-300 italic mb-8 text-lg leading-relaxed">
                  "{t.text}"
                </p>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-zinc-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scrollContainer.current?.scrollBy({ left: 450, behavior: 'smooth' })}
            className="absolute -right-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center text-3xl z-30 hidden md:flex transition-all shadow-2xl"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}