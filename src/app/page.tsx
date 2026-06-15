// src/app/page.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

import Hero from '@/components/sections/Hero';
import ExercisesSection from '@/components/sections/ExercisesSection';
import ProgramsSection from '@/components/sections/ProgramsSection';
import AboutSection from '@/components/sections/AboutSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import NewsletterSection from '@/components/sections/NewsletterSection';

import Modal from '@/components/ui/Modal';
import ProgramModal from '@/components/ui/ProgramModal';

import { useSupabaseData } from '@/hooks/useSupabaseData';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Home() {
  
  // Database States
  const { 
    dbExercises,
    dbPrograms,
    dbTestimonials,
    loading, 
    loadingPrograms
   } = useSupabaseData();

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');

  // Newsletter
  const [email, setEmail] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Modals
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [selectedProgram, setSelectedProgram] = useState<any>(null);
  const [isProgramModalOpen, setIsProgramModalOpen] = useState(false);

  const openModal = (exercise: any) => {
    setSelectedExercise(exercise);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedExercise(null);
  };

  const openProgramModal = (program: any) => {
    setSelectedProgram(program);
    setIsProgramModalOpen(true);
  };

  const closeProgramModal = () => {
    setIsProgramModalOpen(false);
    setSelectedProgram(null);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      try {
        const { error } = await supabase
          .from('newsletter_subscribers')
          .insert([{ email: email.trim() }]);

        if (error && error.code !== '23505') {
          console.error("Newsletter error:", error.message);
          return;
        }

        setShowSuccess(true);
        setEmail('');
        setTimeout(() => setShowSuccess(false), 4000);
      } catch (err) {
        console.error("Unexpected error:", err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Hero />
      
      <ExercisesSection 
        dbExercises={dbExercises}
        loading={loading}
        onOpenModal={openModal}
      />

      <ProgramsSection 
        dbPrograms={dbPrograms}
        loadingPrograms={loadingPrograms}
        onOpenProgramModal={openProgramModal}
      />

      <AboutSection/>

      <TestimonialsSection dbTestimonials={dbTestimonials} />

      <NewsletterSection 
        onNewsletterSubmit={handleNewsletterSubmit}
        email={email}
        setEmail={setEmail}
        showSuccess={showSuccess}
      />

      {isModalOpen && selectedExercise && (
        <Modal 
          exercise={selectedExercise}
          isOpen={isModalOpen}
          onClose={closeModal}
        />
      )}

      {isProgramModalOpen && selectedProgram && (
        <ProgramModal 
          isOpen={isProgramModalOpen}
          program={selectedProgram}
          onClose={closeProgramModal}
        />
      )}
    </div>
  );
}