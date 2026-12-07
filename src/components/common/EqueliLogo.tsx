import React from 'react';

interface EqueliLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon';
  showText?: boolean;
  textColor?: string;
  subtext?: string;
  className?: string;
  onClick?: () => void;
}

export const EqueliLogo: React.FC<EqueliLogoProps> = ({
  size = 'md',
  variant = 'full',
  showText = true,
  textColor = 'text-[#252020]',
  subtext,
  className = '',
  onClick,
}) => {
  const sizeMap = {
    xs: { img: 'w-8 h-8', text: 'text-lg', sub: 'text-[10px]' },
    sm: { img: 'w-9 h-9', text: 'text-xl', sub: 'text-[10px]' },
    md: { img: 'w-11 h-11', text: 'text-2xl', sub: 'text-[11px]' },
    lg: { img: 'w-14 h-14', text: 'text-3xl', sub: 'text-xs' },
    xl: { img: 'w-20 h-20', text: 'text-4xl', sub: 'text-sm' },
  };

  const current = sizeMap[size];
  const shouldShowText = variant === 'full' && showText;

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div className={`${current.img} rounded-xl overflow-hidden shrink-0 bg-[#400810] border border-[#650D1B]/20 shadow-xs`}>
        <img
          src="/equeli-icon.jpg"
          alt="Equeli"
          className="w-full h-full object-cover"
        />
      </div>

      {shouldShowText && (
        <div className="flex flex-col justify-center min-w-0">
          <span className={`font-serif-heading font-bold tracking-tight leading-none lowercase ${current.text} ${textColor}`}>
            equeli
          </span>
          {subtext && (
            <span className={`text-[#650D1B] font-semibold mt-0.5 leading-tight truncate ${current.sub}`}>
              {subtext}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
