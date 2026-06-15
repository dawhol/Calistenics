'use client';

import CloseButton from "../buttons/CloseButton";

type ProgramModalProps = {
  program: any;
  isOpen: boolean;
  onClose: () => void;
};

export default function ProgramModal({
  program,
  isOpen,
  onClose,
}: ProgramModalProps) {
  if (!isOpen || !program) return null;

  const plan = program.workout_plan || [];

  const exerciseMap: Record<number, string> = {
    1: "Pull-Ups",
    2: "Push-Ups",
    3: "Squats",
    4: "Dips",
    5: "Plank",
  };

  return (
    <div
      className="
        fixed
        inset-0
        bg-black/80
        z-50
        flex
        items-center
        justify-center
        p-4
      "
      onClick={onClose}
    >
      {/* Modal */}
      <div
        className="
          relative
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          w-full
          max-w-2xl
          max-h-[85vh]
          flex
          flex-col
          text-white
          overflow-hidden
          shadow-2xl
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <CloseButton onClose={onClose} />

        {/* Header */}
        <div
          className="
            p-6
            border-b
            border-zinc-800
            bg-gradient-to-r
            from-emerald-500/10
            to-transparent
            shrink-0
          "
        >
          <span
            className="
              inline-block
              px-3
              py-1
              bg-emerald-500/20
              text-emerald-400
              rounded-full
              text-xs
              font-semibold
              tracking-wide
              uppercase
              mb-3
            "
          >
            {program.difficulty} • {program.duration_weeks} Weeks
          </span>

          <h2 className="text-3xl font-extrabold tracking-tight pr-12">
            {program.title}
          </h2>

          <p className="text-zinc-400 mt-3 text-base leading-relaxed">
            {program.detailed_info}
          </p>
        </div>

        {/* Scrollable Content */}
        <div
          className="
            flex-1
            overflow-y-auto
            p-6
            space-y-6
          "
        >
          <h3 className="text-2xl font-bold text-zinc-200">
            Weekly Schedule
          </h3>

          {plan.length === 0 ? (
            <p className="text-zinc-500">
              No workout splits defined for this program.
            </p>
          ) : (
            <div className="space-y-5">
              {plan.map((item: any, index: number) => (
                <div
                  key={index}
                  className="
                    bg-zinc-950
                    border
                    border-zinc-800/60
                    rounded-2xl
                    p-5
                  "
                >
                  {/* Day Header */}
                  <h4
                    className="
                      text-lg
                      font-bold
                      text-emerald-400
                      mb-4
                      border-b
                      border-zinc-800
                      pb-2
                      flex
                      items-center
                      gap-2
                    "
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    {item.day}
                  </h4>

                  {/* Exercises */}
                  <div className="space-y-3">
                    {item.exercises?.map((ex: any, exIdx: number) => (
                      <div
                        key={exIdx}
                        className="
                          flex
                          flex-col
                          sm:flex-row
                          sm:items-center
                          justify-between
                          gap-3
                          p-3
                          rounded-xl
                          bg-zinc-900/50
                          hover:bg-zinc-900
                          transition-colors
                        "
                      >
                        {/* Left */}
                        <div>
                          <span className="font-semibold text-zinc-200">
                            {exerciseMap[ex.exercise_id] ||
                              `Exercise #${ex.exercise_id}`}
                          </span>

                          {ex.notes && (
                            <p className="text-xs text-zinc-500 mt-1">
                              {ex.notes}
                            </p>
                          )}
                        </div>

                        {/* Right */}
                        <div
                          className="
                            flex
                            gap-4
                            text-sm
                            font-mono
                            text-zinc-400
                            bg-zinc-950
                            px-3
                            py-1
                            rounded-lg
                            border
                            border-zinc-800
                            w-fit
                          "
                        >
                          <div>
                            <span className="text-zinc-500">
                              Sets:
                            </span>{" "}
                            <strong className="text-white font-sans">
                              {ex.sets}
                            </strong>
                          </div>

                          <div>
                            <span className="text-zinc-500">
                              Reps:
                            </span>{" "}
                            <strong className="text-white font-sans">
                              {ex.reps}
                            </strong>
                          </div>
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