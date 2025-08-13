interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = "", size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-24 h-24'
  };

  return (
    <div className={`${sizeClasses[size]} ${className} logo-3d`}>
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-lg">
        <defs>
          {/* 3D Gradient definitions */}
          <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#0e7490" />
          </linearGradient>
          
          <linearGradient id="shadowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          
          <linearGradient id="highlightGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>

          {/* Filter for 3D shadow effect */}
          <filter id="shadow3d" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="4" dy="4" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.3"/>
            <feDropShadow dx="-2" dy="-2" stdDeviation="2" floodColor="#ffffff" floodOpacity="0.5"/>
          </filter>
        </defs>
        
        {/* Main container circle with neumorphic effect */}
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="url(#primaryGradient)"
          filter="url(#shadow3d)"
          opacity="0.95"
        />
        
        {/* Inner highlight circle */}
        <circle
          cx="58"
          cy="58"
          r="42"
          fill="none"
          stroke="url(#highlightGradient)"
          strokeWidth="1"
          opacity="0.6"
        />
        
        {/* Letter "N" - 3D effect */}
        <g transform="translate(25, 25)">
          {/* Shadow layer */}
          <path
            d="M5 10 L5 60 L15 60 L15 35 L45 60 L55 60 L55 10 L45 10 L45 35 L15 10 Z"
            fill="url(#shadowGradient)"
            transform="translate(2, 2)"
            opacity="0.3"
          />
          
          {/* Main letter */}
          <path
            d="M5 10 L5 60 L15 60 L15 35 L45 60 L55 60 L55 10 L45 10 L45 35 L15 10 Z"
            fill="url(#highlightGradient)"
            stroke="#ffffff"
            strokeWidth="0.5"
          />
          
          {/* Inner highlight */}
          <path
            d="M8 13 L8 55 L12 55 L12 40 L42 55 L52 55 L52 13 L48 13 L48 28 L18 13 Z"
            fill="#ffffff"
            opacity="0.3"
          />
        </g>
        
        {/* Decorative elements - connection nodes */}
        <circle cx="90" cy="30" r="3" fill="url(#highlightGradient)" opacity="0.8" />
        <circle cx="105" cy="45" r="2" fill="url(#highlightGradient)" opacity="0.6" />
        <circle cx="95" cy="60" r="2.5" fill="url(#highlightGradient)" opacity="0.7" />
        
        {/* Connection lines */}
        <path
          d="M110 60 Q95 45 90 30"
          stroke="url(#primaryGradient)"
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}

export function LogoText({ className = "" }: { className?: string }) {
  return (
    <div className={`font-bold tracking-tight ${className}`}>
      <span className="gradient-text text-2xl">Nexus</span>
      <span className="text-nexus-text-light text-lg ml-1">App Developers</span>
    </div>
  );
}