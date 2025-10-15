import React from 'react';

const XAppleIcon = ({ size = 'w-10 h-10', textSize = 'text-sm' }) => {
  return (
    <div className={`${size} bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center ${textSize} font-bold text-white relative`}>
      <span className="relative z-10">x</span>
      {/* The small red apple icon */}
      <span className="absolute top-[-4px] right-[-2px] text-xs">🍎</span> 
    </div>
  );
};

export default XAppleIcon;