
'use client';

import React, { useState, useEffect } from 'react';

interface ConfettiPiece {
  id: number;
  left: string;
  animationDuration: string;
  animationDelay: string;
  backgroundColor: string;
}

const Confetti: React.FC = () => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const generateConfetti = () => {
      const newPieces: ConfettiPiece[] = [];
      const colors = ['#dc2626', '#ef4444', '#f87171'];
      const numPieces = 50;

      for (let i = 0; i < numPieces; i++) {
        newPieces.push({
          id: i,
          left: `${Math.random() * 100}%`,
          animationDuration: `${Math.random() * 3 + 2}s`, // 2s to 5s
          animationDelay: `${Math.random() * 3}s`, // 0s to 3s delay
          backgroundColor: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      setPieces(newPieces);
    };

    generateConfetti();

    // Clear confetti after animation ends to remove them from the DOM
    const timer = setTimeout(() => {
      setPieces([]);
    }, 5000); // 5 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[100]">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: piece.left,
            animationDuration: piece.animationDuration,
            animationDelay: piece.animationDelay,
            backgroundColor: piece.backgroundColor,
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
