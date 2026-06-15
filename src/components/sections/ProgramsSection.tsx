// src/components/sections/ProgramsSection.tsx
'use client';

import { useState } from 'react';

type ProgramsSectionProps = {
  dbPrograms: any[];
  loadingPrograms: boolean;
  onOpenProgramModal: (program: any) => void;
};

export default function ProgramsSection({ 
  dbPrograms, 
  loadingPrograms, 
  onOpenProgramModal 
}: ProgramsSectionProps) {

  return (
    <section id="programs" className="py-20 px-6 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">Training Programs</h2>
          <p className="text-zinc-400 text-lg">Structured routines tailored to your level</p>    
        </div>

        {loadingPrograms ? (
          <div className="text-center text-zinc-500 py-10 text-xl">Loading Programs...</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {dbPrograms.map((program) => (
              <div
                key={program.id}
                onClick={() => onOpenProgramModal(program)}
                className="bg-zinc-900 border-zinc-800 p-8 rounded-3xl hover:border-emerald-500/50 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-semibold tracking-wider uppercase text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
                      {program.difficulty}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-emerald-400 transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed mb-6">{program.description}</p>
                </div>

                <div className="text-emerald-400 font-semibold flex items-center gap-2 text-sm">
                  View Full Routine <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}