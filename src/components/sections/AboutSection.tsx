// src/components/sections/AboutSection.tsx
export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 bg-zinc-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-8">About Calisthenics</h2>
        <p className="text-zinc-400 text-lg leading-relaxed">
          Calisthenics is the art of building real strength using only your bodyweight. 
          No expensive gym memberships, no fancy equipment — just consistent effort and proper technique.
        </p>
      </div>
    </section>
  );
}