"use client"

interface FightClockProps {
  seconds: number;
  isPaused: boolean;
}

export function FightClock({ seconds, isPaused }: FightClockProps) {
  // Transforme 299 secondes en "04:59"
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center py-6">
      <div className={`text-6xl font-mono font-bold tracking-tighter ${isPaused ? 'text-muted-foreground' : 'text-primary animate-pulse'}`}>
        {formatTime(seconds)}
      </div>
      <div className="text-xs uppercase tracking-[0.3em] mt-2 text-muted-foreground">
        {isPaused ? "Temps Mort" : "Round en cours"}
      </div>
    </div>
  );
}