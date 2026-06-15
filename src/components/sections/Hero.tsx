// src/components/sections/Hero.tsx

export default function Hero() {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-950" />
      
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1 className="text-6xl md:text-7xl font-bold tracking-tighter mb-6">
          MASTER YOUR BODY
        </h1>
        <p className="text-2xl text-zinc-400 mb-10">
          Real strength. No equipment. No excuses.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#exercises" className="bg-emerald-500 hover:bg-emerald-600 text-black font-semibold px-10 py-4 rounded-2xl text-lg transition-all active:scale-95">
            Start Training Now
          </a>
          <a href="#programs" className="border border-zinc-600 hover:bg-zinc-900 font-semibold px-10 py-4 rounded-2xl text-lg transition-all">
            Browse Programs
          </a>
        </div>
      </div>
    </div>
  );
}