export default function MagicBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-[#0f0820] to-midnight" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-magic/10 blur-[120px] animate-pulse-soft" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-magic-dark/15 blur-[100px] animate-float" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-brand/5 blur-[80px] animate-float-delayed" />

      {/* Star field */}
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-magic-light/60 animate-twinkle"
          style={{
            left: `${(i * 17 + 7) % 100}%`,
            top: `${(i * 23 + 11) % 100}%`,
            animationDelay: `${(i % 8) * 0.5}s`,
            animationDuration: `${3 + (i % 4)}s`,
          }}
        />
      ))}
    </div>
  );
}
