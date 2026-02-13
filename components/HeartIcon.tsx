
import React from 'react';

interface HeartIconProps {
  type: 'full' | 'half' | 'empty';
}

const HeartIcon: React.FC<HeartIconProps> = ({ type }) => {
  const FullHeart = () => (
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      fill="#ef4444"
    />
  );

  const HalfHeart = () => (
    <>
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09V21.35z"
        fill="#ef4444"
      />
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill="none"
        stroke="#404040"
        strokeWidth="2"
      />
    </>
  );

  const EmptyHeart = () => (
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      fill="none"
      stroke="#404040"
      strokeWidth="2"
    />
  );
  
  return (
    <svg
      className="w-6 h-6"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      {type === 'full' && <FullHeart />}
      {type === 'half' && <HalfHeart />}
      {type === 'empty' && <EmptyHeart />}
    </svg>
  );
};

export default HeartIcon;
