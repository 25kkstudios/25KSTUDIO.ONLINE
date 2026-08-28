import React from 'react';

interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'hero';
  showText?: boolean;
  showTagline?: boolean;
  layout?: 'horizontal' | 'vertical';
  className?: string;
  variant?: 'white' | 'inverted';
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showText = true,
  showTagline = false,
  layout = 'horizontal',
  className = '',
  variant = 'white',
}) => {
  // Dimension presets preserving the 1:1 aspect ratio of the 25K logo image
  const emblemSizes = {
    xs: { w: 24, h: 24 },
    sm: { w: 34, h: 34 },
    md: { w: 44, h: 44 },
    lg: { w: 64, h: 64 },
    xl: { w: 96, h: 96 },
    '2xl': { w: 144, h: 144 },
    hero: { w: 220, h: 220 },
  };

  const textSizes = {
    xs: 'text-[11px] tracking-[0.24em]',
    sm: 'text-[13px] tracking-[0.26em]',
    md: 'text-[15px] sm:text-base tracking-[0.3em]',
    lg: 'text-xl sm:text-2xl tracking-[0.34em]',
    xl: 'text-3xl sm:text-4xl tracking-[0.38em]',
    '2xl': 'text-4xl sm:text-5xl tracking-[0.42em]',
    hero: 'text-5xl sm:text-6xl md:text-7xl tracking-[0.46em]',
  };

  const taglineSizes = {
    xs: 'text-[7px] tracking-[0.2em]',
    sm: 'text-[8px] tracking-[0.24em]',
    md: 'text-[9px] sm:text-[10px] tracking-[0.28em]',
    lg: 'text-xs tracking-[0.3em]',
    xl: 'text-sm tracking-[0.34em]',
    '2xl': 'text-base tracking-[0.38em]',
    hero: 'text-lg sm:text-xl tracking-[0.42em]',
  };

  const { w, h } = emblemSizes[size];

  // The 25KSTUDIOS Official Logo Image added in the workspace files
  const LogoImage = (
    <img
      src="/logo.jpg"
      alt="25KSTUDIOS Logo"
      width={w}
      height={h}
      referrerPolicy="no-referrer"
      className="shrink-0 object-contain rounded-md transition-transform duration-300 group-hover:scale-105 select-none"
      style={{ width: `${w}px`, height: `${h}px` }}
    />
  );

  // Vertical Showcase Layout (for Footer brand center, Intro video, and showcase presentations)
  if (layout === 'vertical') {
    return (
      <div className={`flex flex-col items-center justify-center text-center select-none ${className}`}>
        {/* Logo Image */}
        <div className="relative flex items-center justify-center mb-4 sm:mb-6 group">
          {LogoImage}
        </div>

        {/* Brand Text */}
        {showText && (
          <div className="flex flex-col items-center justify-center">
            <span
              className={`font-display font-black uppercase text-white tracking-[0.36em] sm:tracking-[0.46em] leading-none ${textSizes[size]}`}
            >
              25KSTUDIOS
            </span>

            {/* Tagline with side lines matching the official brand identity */}
            {showTagline && (
              <div className="mt-4 sm:mt-5 flex items-center justify-center gap-3 sm:gap-4 w-full max-w-sm sm:max-w-md px-2">
                <span className="h-[1px] flex-grow bg-white/40" />
                <span
                  className={`font-mono text-neutral-300 uppercase tracking-[0.25em] sm:tracking-[0.35em] whitespace-nowrap ${taglineSizes[size]}`}
                >
                  SYSTEMS THAT LIBERATE
                </span>
                <span className="h-[1px] flex-grow bg-white/40" />
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Standard Horizontal Layout (Navbar, Footers, Modals)
  return (
    <div className={`inline-flex items-center gap-3 sm:gap-3.5 select-none ${className}`}>
      {LogoImage}

      {showText && (
        <div className="flex flex-col text-left justify-center">
          <span
            className={`font-display font-black uppercase text-white tracking-[0.2em] sm:tracking-[0.26em] leading-none ${textSizes[size]}`}
          >
            25KSTUDIOS
          </span>

          {showTagline && (
            <div className="mt-1 flex items-center gap-1.5">
              <span className="w-2.5 h-[1px] bg-white/40" />
              <span
                className={`font-mono text-neutral-400 uppercase tracking-[0.18em] whitespace-nowrap ${taglineSizes[size]}`}
              >
                SYSTEMS THAT LIBERATE
              </span>
              <span className="w-2.5 h-[1px] bg-white/40" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

