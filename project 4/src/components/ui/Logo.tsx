import React from 'react';

const Logo = ({ size = 'default' }: { size?: 'default' | 'footer' | 'header' }) => {
  const sizeClasses = {
    default: 'w-45 h-auto', // 180px - for header
    header: 'w-45 h-auto',  // 180px - for header
    footer: 'w-32 h-auto'   // 128px - optimized for footer
  };

  return (
    <div className="flex items-center group">
      <div className="relative">
        {/* Updated logo with size variants and proper padding */}
        <img
          src="/src/assets/Katalisia-02.png"
          alt="Katalisia Logo"
          className={`${sizeClasses[size]} object-contain transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(0,212,255,0.6)]`}
        />
      </div>
    </div>
  );
};

export default Logo;