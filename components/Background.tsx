
import React from 'react';

const Star = ({ style }: { style: React.CSSProperties }) => (
  <div
    className="absolute rounded-full bg-white animate-pulse"
    style={{
      ...style,
      boxShadow: '0 0 5px #fff, 0 0 10px #fff, 0 0 15px var(--glow-cyan)',
    }}
  ></div>
);

const Background: React.FC = () => {
  const stars = React.useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => {
      const size = Math.random() * 2 + 1;
      const top = `${Math.random() * 100}%`;
      const left = `${Math.random() * 100}%`;
      const animationDuration = `${Math.random() * 3 + 2}s`;
      const animationDelay = `${Math.random() * 2}s`;
      return {
        id: i,
        style: {
          width: `${size}px`,
          height: `${size}px`,
          top,
          left,
          animationDuration,
          animationDelay,
        },
      };
    });
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-gradient-to-br from-[#0F0529] to-[#1a103c]">
      {stars.map((star) => (
        <Star key={star.id} style={star.style} />
      ))}
      <div className="absolute top-[-20%] left-[-20%] w-[60vw] h-[60vw] bg-[radial-gradient(circle,rgba(158,0,255,0.3)_0%,rgba(158,0,255,0)_60%)] animate-[spin_20s_linear_infinite]"></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-[50vw] h-[50vw] bg-[radial-gradient(circle,rgba(0,255,255,0.3)_0%,rgba(0,255,255,0)_60%)] animate-[spin_25s_linear_infinite_reverse]"></div>
       <div className="absolute top-[10%] right-[5%] w-[40vw] h-[40vw] bg-[radial-gradient(circle,rgba(255,0,193,0.2)_0%,rgba(255,0,193,0)_50%)] animate-[spin_15s_linear_infinite]"></div>
    </div>
  );
};

export default Background;
