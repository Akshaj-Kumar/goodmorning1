import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function CollagePhoto({ item, visible, delayIndex }) {
  const [src, setSrc] = useState(item.image);

  useEffect(() => {
    setSrc(item.image);
  }, [item.image]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.72, y: 12 }}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.72, y: 12 }
      }
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 20,
        delay: visible ? 0.04 : 0,
      }}
      style={{
        pointerEvents: visible ? 'auto' : 'none',
      }}
      className={`overflow-hidden rounded-[2px] shadow-[0_6px_18px_rgba(36,28,30,0.14)] bg-white/80 w-[138px] sm:w-[195px] md:w-[245px] h-[95px] sm:h-[130px] md:h-[155px] ${
        delayIndex % 2 === 0 ? '-rotate-[1deg]' : 'rotate-[1deg]'
      }`}
    >
      <img
        src={src}
        alt={item.alt}
        onError={() => {
          if (src !== item.fallback) setSrc(item.fallback);
        }}
        className="w-full h-full object-cover"
        draggable={false}
      />
    </motion.div>
  );
}

export default function CollagePage({ page, onNext }) {
  const [revealedCount, setRevealedCount] = useState(0);
  const [centerSrc, setCenterSrc] = useState(page.centerImage);

  useEffect(() => {
    setCenterSrc(page.centerImage);
    setRevealedCount(0);

    // Pop in each surrounding photo one by one (matching the reel's 1.25s cadence)
    const timers = page.surrounding.map((_, idx) =>
      window.setTimeout(() => {
        setRevealedCount(idx + 1);
      }, 900 + idx * 1250)
    );

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [page]);

  // Map items to left & right columns in the exact order from the video:
  // 0: top-right, 1: mid-right, 2: bottom-right, 3: bottom-left, 4: mid-left, 5: top-left
  const rightCol = [
    { item: page.surrounding[0], order: 1 },
    { item: page.surrounding[1], order: 2 },
    { item: page.surrounding[2], order: 3 },
  ];
  const leftCol = [
    { item: page.surrounding[5], order: 6 },
    { item: page.surrounding[4], order: 5 },
    { item: page.surrounding[3], order: 4 },
  ];

  return (
    <motion.div
      key={page.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-5xl mx-auto px-3 py-6 flex flex-col lg:flex-row items-center justify-center gap-4 sm:gap-6 lg:gap-8"
    >
      {/* Left column of pop-up animal couple photos */}
      <div className="order-2 lg:order-1 grid grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-4 items-center justify-items-center">
        {leftCol.map(({ item, order }, i) => (
          <CollagePhoto
            key={item.id}
            item={item}
            visible={revealedCount >= order}
            delayIndex={i}
          />
        ))}
      </div>

      {/* Center focal card: *us in every universe* */}
      <div className="order-1 lg:order-2 flex flex-col items-center justify-center shrink-0">
        <div className="relative text-center mb-3">
          <p className="font-mono text-[15px] sm:text-[17px] text-[#241c1e] leading-snug">
            *us in every
            <br />
            universe*
          </p>
          {/* Cute pastel pink 4-point sparkle beside "universe*" */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            className="absolute -right-6 bottom-0.5 text-pink-400"
            aria-hidden="true"
          >
            <path
              d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="w-[215px] sm:w-[245px] aspect-[3/4] overflow-hidden rounded-[3px] shadow-[0_8px_24px_rgba(36,28,30,0.14)] bg-white/85"
        >
          <img
            src={centerSrc}
            alt={page.alt}
            onError={() => {
              if (centerSrc !== page.centerFallback) {
                setCenterSrc(page.centerFallback);
              }
            }}
            className="w-full h-full object-cover"
            draggable={false}
          />
        </motion.div>

        <button
          type="button"
          onClick={onNext}
          className="mt-4 font-mono text-[15px] text-[#241c1e] hover:text-pink-600 transition-colors cursor-pointer inline-flex items-center gap-1 group"
        >
          <span>next</span>
          <span className="inline-block group-hover:translate-x-0.5 transition-transform">
            &gt;&gt;
          </span>
        </button>
      </div>

      {/* Right column of pop-up animal couple photos */}
      <div className="order-3 grid grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-4 items-center justify-items-center">
        {rightCol.map(({ item, order }, i) => (
          <CollagePhoto
            key={item.id}
            item={item}
            visible={revealedCount >= order}
            delayIndex={i + 1}
          />
        ))}
      </div>
    </motion.div>
  );
}
