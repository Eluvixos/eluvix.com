import React from 'react';

interface LogoProps {
  variant?: 'full' | 'icon' | 'badge';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showSubtext?: boolean;
}

/**
 * Eluvix Broadcast Teletext wordmark and block emblem.
 * Strictly flat colors, zero gradients, zero rounded corners.
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'md',
  className = '',
  showSubtext = true,
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  const BlockMark = (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="w-full h-full"
    >
      <rect x="0" y="0" width="32" height="32" fill="#0808f4" />
      <rect x="2" y="2" width="28" height="28" fill="#000000" />
      {/* Teletext 2x3 mosaic 'E' in yellow */}
      <rect x="6" y="6" width="18" height="4" fill="#f7f715" />
      <rect x="6" y="10" width="5" height="4" fill="#f7f715" />
      <rect x="6" y="14" width="14" height="4" fill="#00e5ff" />
      <rect x="6" y="18" width="5" height="4" fill="#f7f715" />
      <rect x="6" y="22" width="18" height="4" fill="#f7f715" />
      {/* Fastext status dot */}
      <rect x="21" y="14" width="4" height="4" fill="#00d455" />
      <rect x="21" y="22" width="4" height="4" fill="#f60808" />
    </svg>
  );

  if (variant === 'icon') {
    return (
      <div className={`relative shrink-0 flex items-center justify-center ${iconSizes[size]} ${className}`}>
        {BlockMark}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      <div className={`relative shrink-0 flex items-center justify-center ${iconSizes[size]}`}>
        {BlockMark}
      </div>
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-2">
          <span className={`font-black tracking-[0.06em] text-[#f7f715] uppercase ${textSizes[size]}`}>
            ELUVIX
          </span>
          {variant === 'badge' && (
            <span className="bg-[#f7f715] text-[#000000] px-1.5 py-0.5 text-[10px] font-black tracking-wider">
              P100
            </span>
          )}
        </div>
        {showSubtext && (
          <span className="text-[10px] font-bold tracking-[0.12em] text-[#00e5ff] uppercase mt-1">
            SOVEREIGN TELETEXT
          </span>
        )}
      </div>
    </div>
  );
};
