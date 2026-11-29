import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import HandDrawnArrow from './HandDrawnArrow';

const POSITION_CLASSES = {
  top: 'top-[10%] left-0 right-0 px-3',
  'top-inner': 'top-[6%] left-0 right-0 px-3',
  center: 'top-1/2 -translate-y-1/2 left-0 right-0 px-3',
  bottom: 'bottom-[9%] left-0 right-0 px-3',
  'bottom-tight': 'bottom-[5%] left-0 right-0 px-2.5',
};

export default function CardPage({ page, onNext, onRestart }) {
  const [imgSrc, setImgSrc] = useState(page.image);

  useEffect(() => {
    setImgSrc(page.image);
  }, [page.image]);

  return (
    <motion.div
      key={page.id}
      initial={{ opacity: 0, scale: 0.96, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -8 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center w-full max-w-md px-4"
    >
      {page.headerText && (
        <div className="flex flex-col items-center mb-1">
          <p className="font-mono text-[15px] sm:text-[17px] text-[#241c1e] tracking-tight text-center">
            {page.headerText}
          </p>
          {page.headerArrow && <HandDrawnArrow />}
        </div>
      )}

      {/* Square meme image card */}
      <div className="relative w-[260px] sm:w-[296px] aspect-square overflow-hidden rounded-[3px] shadow-[0_6px_22px_rgba(36,28,30,0.12)] bg-white/80 select-none">
        <img
          src={imgSrc}
          alt={page.alt}
          onError={() => {
            if (imgSrc !== page.fallback) {
              setImgSrc(page.fallback);
            }
          }}
          className="w-full h-full object-cover"
          draggable={false}
        />

        {page.overlayText && (
          <div
            className={`absolute ${
              POSITION_CLASSES[page.overlayPosition || 'bottom']
            } text-center pointer-events-none whitespace-pre-line ${page.overlayClass || ''}`}
          >
            {page.overlayText}
          </div>
        )}
      </div>

      {/* Navigation link */}
      {page.isFinal ? (
        <button
          type="button"
          onClick={onRestart}
          className="mt-5 font-mono text-[15px] text-[#241c1e] hover:text-pink-600 transition-colors cursor-pointer inline-flex items-center gap-1 group"
        >
          <span>
            rest<span className="text-pink-500">♡</span>rt
          </span>
          <span className="inline-block group-hover:translate-x-0.5 transition-transform">
            &gt;&gt;
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          className="mt-5 font-mono text-[15px] text-[#241c1e] hover:text-pink-600 transition-colors cursor-pointer inline-flex items-center gap-1 group"
        >
          <span>next</span>
          <span className="inline-block group-hover:translate-x-0.5 transition-transform">
            &gt;&gt;
          </span>
        </button>
      )}
    </motion.div>
  );
}
