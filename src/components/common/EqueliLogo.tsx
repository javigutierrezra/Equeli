import React from 'react';

interface EqueliLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  textColor?: string;
  subtext?: string;
  className?: string;
  onClick?: () => void;
}

export const EqueliLogo: React.FC<EqueliLogoProps> = ({
  size = 'md',
  showText = true,
  textColor = 'text-[#2c1a0e]',
  subtext,
  className = '',
  onClick
}) => {
  const sizeMap = {
    xs: { img: 'w-7 h-7', text: 'text-lg', sub: 'text-[9px]' },
    sm: { img: 'w-9 h-9', text: 'text-xl', sub: 'text-[10px]' },
    md: { img: 'w-11 h-11', text: 'text-2xl', sub: 'text-[11px]' },
    lg: { img: 'w-14 h-14', text: 'text-3xl', sub: 'text-xs' },
    xl: { img: 'w-20 h-20', text: 'text-4xl', sub: 'text-sm' }
  };

  const current = sizeMap[size];

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center space-x-3 select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div className={`relative ${current.img} rounded-full overflow-hidden shadow-sm flex-shrink-0 bg-[#3a533f]`}>
        <img
          src="/equeli-logo-circle.png"
          alt="equeli logo"
          className="w-full h-full object-cover rounded-full"
          onError={(e) => {
            // Fallback in case png isn't served
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>

      {showText && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center space-x-1.5 leading-none">
            <span className={`font-black tracking-tight ${current.text} ${textColor} lowercase font-sans`}>
              equeli<span className="text-[#3a533f]">.</span>
            </span>
          </div>
          {subtext && (
            <p className={`text-[#7a5c43] font-medium mt-0.5 leading-tight ${current.sub}`}>
              {subtext}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
