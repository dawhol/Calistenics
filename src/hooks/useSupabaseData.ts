//src/hooks/useSupabaseData.ts
'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';



    export function useSupabaseData() {

        const [dbExercises, setDbExercises] = useState<any[]>([]);
        const [dbPrograms, setDbPrograms] = useState<any[]>([]);
        const [dbTestimonials, setDbTestimonials] = useState<any[]>([]);
        const [loading, setLoading] = useState(true);
        const [loadingPrograms, setLoadingPrograms] = useState(true);

        useEffect(() => {
            async function fetchData() {
                try {
                    //fetch exercises
                    const { data: exercisesData } = await createClient() 
                    .from('exercises')
                    .select('*')
                    .order('id', { ascending: true });
                    
                    //fetch programs
                    const { data: programsData } = await createClient()
                    .from('programs')
                    .select('*')
                    .order('id', { ascending: true });

                    //fetch testimonials
                    const { data: testimonialsData } = await createClient()
                    .from('testimonials')
                    .select('*')
                    .order('id', { ascending: true });

                    if (exercisesData) setDbExercises(exercisesData);
                    if (programsData) setDbPrograms(programsData);
                    if (testimonialsData) setDbTestimonials(testimonialsData);

                } catch (error) {
                    console.error("Error fetching data:", error);
                } finally {
                    setLoading(false);
                    setLoadingPrograms(false);
                }
            }
        
            fetchData();
        }, []);

        return {
            dbExercises,
            dbPrograms,
            dbTestimonials,
            loading,
            loadingPrograms,    
        };
    }