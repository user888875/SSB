interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export default function Logo({ size = 'md', showText = true }: LogoProps) {
  const sizeClasses = {
    sm: {
      icon: 'w-7 h-7 p-1',
      text: 'text-lg',
      spacing: 'gap-1.5',
    },
    md: {
      icon: 'w-10 h-10 p-1.5',
      text: 'text-xl',
      spacing: 'gap-2',
    },
    lg: {
      icon: 'w-14 h-14 p-2',
      text: 'text-2xl',
      spacing: 'gap-3',
    },
  };

  return (
    <div className={`flex items-center ${sizeClasses[size].spacing} select-none group`}>
      <div className={`${sizeClasses[size].icon} rounded-2xl bg-slate-900 border border-emerald-500/20 flex items-center justify-center relative shadow-xl group-hover:border-emerald-400/40 group-hover:scale-105 transition-all duration-300 overflow-hidden`}>
        {/* Vibrant backdrop glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/30 via-transparent to-cyan-400/20 opacity-30 blur-md group-hover:opacity-50 transition-opacity" />
        
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10 select-none animate-[pulse_6s_ease-in-out_infinite]"
        >
          {/* Neon Track Concentric Rings */}
          <circle cx="50" cy="50" r="38" stroke="url(#ringGrad)" strokeWidth="1.5" strokeDasharray="4 6" className="animate-[spin_60s_linear_infinite]" opacity="0.4" />
          <circle cx="50" cy="50" r="28" stroke="url(#ringGrad)" strokeWidth="1" strokeDasharray="12 4" className="animate-[spin_30s_linear_infinite_reverse]" opacity="0.6" />

          {/* Connected Stream Data Nodes & Upward Waveform */}
          <path
            d="M 25 65 Q 35 30 45 60 T 65 25 T 85 45"
            stroke="url(#waveGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="drop-shadow-[0_0_10px_rgba(16,185,129,0.7)]"
          />

          {/* Leading rocket indicator on top of waveform */}
          <circle cx="65" cy="25" r="3.5" fill="#ffffff" className="animate-ping" />
          <circle cx="65" cy="25" r="2" fill="#10b981" />

          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <linearGradient id="waveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="40%" stopColor="#10b981" />
              <stop offset="80%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      {showText && (
        <span className={`${sizeClasses[size].text} font-black bg-gradient-to-r from-white via-slate-100 to-emerald-400 bg-clip-text text-transparent tracking-wider group-hover:to-cyan-300 transition-all duration-300`}>
          StreamBoost
        </span>
      )}
    </div>
  );
}
