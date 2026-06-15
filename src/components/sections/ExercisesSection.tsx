// src/components/sections/ExercisesSection.tsx
'use client';

import ExerciseCard from '@/components/exercises/ExerciseCard';
import { useState } from 'react';

type ExercisesSectionProps = {
  dbExercises: any[];
  loading: boolean;
  onOpenModal: (exercise: any) => void;
};

export default function ExercisesSection({ 
  dbExercises, 
  loading, 
  onOpenModal 
}: ExercisesSectionProps) {

  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');

  const filteredExercises = dbExercises.filter((exercise) => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = difficultyFilter === '' || exercise.difficulty === difficultyFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <section id="exercises" className="py-20 px-6 bg-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">All Exercises</h2>
          <p className="text-zinc-400 text-lg">Browse our full collection</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <input
            type="text"
            placeholder="Search exercises..."
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-3 text-white focus:outline-none focus:border-emerald-500"
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-3 text-white focus:outline-none focus:border-emerald-500"
            onChange={(e) => setDifficultyFilter(e.target.value)}
          >
            <option value="">All levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        {/* Exercise Grid */}
        {loading ? (
          <div className="text-center text-zinc-400 py-10 text-xl">
            Loading exercises...
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExercises.map((exercise) => (
              <div
                key={exercise.id}
                onClick={() => onOpenModal(exercise)}
                className="cursor-pointer"
              >
                <ExerciseCard
                  name={exercise.name}
                  difficulty={exercise.difficulty}
                  description={exercise.description}
                  imageSrc={exercise.imageSrc}
                  alt={exercise.name}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}