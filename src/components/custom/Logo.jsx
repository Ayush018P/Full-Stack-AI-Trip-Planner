import React from 'react';

// Yeh aapka naya SVG logo hai
// Ise aap CSS se style kar sakte hain, abhi yeh text ka default color lega
function Logo() {
  return (
    <svg 
      width="180" 
      height="32" 
      viewBox="0 0 180 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="text-gray-800" // Default color
    >
      {/* Icon: Abstract AI chip/brain */}
      <g stroke="currentColor" strokeWidth="2">
        <path d="M12 4H4C3.44772 4 3 4.44772 3 5V13C3 13.5523 3.44772 14 4 14H12C12.5523 14 13 13.5523 13 13V5C13 4.44772 12.5523 4 12 4Z" />
        <path d="M22 18H14C13.4477 18 13 18.4477 13 19V27C13 27.5523 13.4477 28 14 28H22C22.5523 28 23 27.5523 23 27V19C23 18.4477 22.5523 18 22 18Z" />
        <path d="M8 14V18" />
        <path d="M18 18V14" />
        <path d="M13 9H23" />
        <path d="M3 23H13" />
      </g>
      {/* Text: AI Trip Planner */}
      <text 
        x="32" 
        y="22" 
        fontFamily="Arial, sans-serif" 
        fontSize="18" 
        fontWeight="bold" 
        fill="#1A202C"
      >
        AI Trip Planner
      </text>
    </svg>
  );
}

export default Logo;