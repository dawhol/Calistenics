'use client';

type ProgramModalProps = {
  program: any;
  isOpen: boolean;
  onClose: () => void;
};

export default function ProgramModal({ program, isOpen, onClose }: ProgramModalProps) {
  if (!isOpen || !program) return null;

  // Ponieważ workout_plan w Supabase to JSONB, w Next.js otrzymujemy go od razu jako gotową tablicę obiektów
  const plan = program.workout_plan || [];

  return (
    <div 
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-xl w-full h-[70vh] overflow-yauto text-white scrollbar-thin"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Nagłówek Modala */}
        <div className="p-8 border-b border-zinc-800 relative bg-gradient-to-r from-emerald-500/10 to-transparent">
          {/*<button 
            onClick={onClose}
            className="absolute top-6 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-200 z-50 cursor-pointer"
            style={{ right: '24px'}}
          >
            ✕
          </button>*/}
          
          <span className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-semibold tracking-wide uppercase mb-3">
            {program.difficulty} • {program.duration_weeks} Weeks
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight">{program.title}</h2>
          <p className="text-zinc-400 mt-3 text-lg leading-relaxed">{program.detailed_info}</p>
        </div>

        {/* Zawartość Planu Treningowego (Rozpiska Dni z JSONB) */}
        <div className="p-8 space-y-8">
          <h3 className="text-2xl font-bold text-zinc-200 tracking-tight">Weekly Schedule</h3>
          
          {plan.length === 0 ? (
            <p className="text-zinc-500">No workout splits defined for this program.</p>
          ) : (
            <div className="space-y-6">
              {plan.map((item: any, index: number) => (
                <div key={index} className="bg-zinc-950 border border-zinc-800/60 rounded-2xl p-6">
                  <h4 className="text-lg font-bold text-emerald-400 mb-4 border-b border-zinc-800 pb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    {item.day}
                  </h4>
                  
                  <div className="space-y-4">
                    {item.exercises?.map((ex: any, exIdx: number) => (
                      <div key={exIdx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-zinc-900/50 hover:bg-zinc-900 transition-colors">
                        <div>
                          {/* Mapujemy ID ćwiczenia na czytelną nazwę (w uproszczeniu – na podstawie danych z bazy) */}
                          <span className="font-semibold text-zinc-200">
                            {ex.exercise_id === 1 && "Pull-Ups"}
                            {ex.exercise_id === 2 && "Push-Ups"}
                            {ex.exercise_id === 3 && "Squats"}
                            {ex.exercise_id === 4 && "Dips"}
                            {ex.exercise_id === 5 && "Plank"}
                            {![1,2,3,4,5].includes(ex.exercise_id) && `Exercise #${ex.exercise_id}`}
                          </span>
                          {ex.notes && (
                            <p className="text-xs text-zinc-500 mt-0.5">{ex.notes}</p>
                          )}
                        </div>
                        
                        <div className="flex gap-4 text-sm font-mono text-zinc-400 bg-zinc-950 px-3 py-1 rounded-lg border border-zinc-800 w-fit">
                          <div><span className="text-zinc-500">Sets:</span> <strong className="text-white font-sans">{ex.sets}</strong></div>
                          <div><span className="text-zinc-500">Reps:</span> <strong className="text-white font-sans">{ex.reps}</strong></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
