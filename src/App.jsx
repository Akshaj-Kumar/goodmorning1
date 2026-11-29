import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PAGES } from './data/pages';
import MusicButton from './components/MusicButton';
import CardPage from './components/CardPage';
import CollagePage from './components/CollagePage';
import { soundEngine } from './utils/soundEngine';

function getPageFromPath() {
  const match = window.location.pathname.match(/\/(\d+)\/?$/);
  if (match) {
    const num = Number(match[1]);
    if (num >= 1 && num <= PAGES.length) {
      return num;
    }
  }
  return 1;
}

export default function App() {
  const [pageNumber, setPageNumber] = useState(getPageFromPath);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // Sync URL with /goodmorning/<pageNumber>
  useEffect(() => {
    const targetPath = `/goodmorning/${pageNumber}`;
    if (window.location.pathname !== targetPath) {
      window.history.replaceState({ page: pageNumber }, '', targetPath);
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPageNumber(getPageFromPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const ensureAudioOnInteraction = useCallback(() => {
    if (!isMusicPlaying) {
      soundEngine.startBGM();
      setIsMusicPlaying(true);
    }
  }, [isMusicPlaying]);

  const goToPage = useCallback(
    (nextPage) => {
      soundEngine.playSoftClick();
      ensureAudioOnInteraction();
      setPageNumber(nextPage);
      window.history.pushState({ page: nextPage }, '', `/goodmorning/${nextPage}`);
    },
    [ensureAudioOnInteraction]
  );

  const handleNext = useCallback(() => {
    if (pageNumber < PAGES.length) {
      goToPage(pageNumber + 1);
    }
  }, [pageNumber, goToPage]);

  const handleRestart = useCallback(() => {
    goToPage(1);
  }, [goToPage]);

  const handleToggleMusic = () => {
    const playing = soundEngine.toggleBGM();
    setIsMusicPlaying(playing);
  };

  // Optional keyboard navigation (ArrowRight / Enter)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        if (pageNumber < PAGES.length) {
          handleNext();
        } else {
          handleRestart();
        }
      } else if (e.key === 'ArrowLeft' && pageNumber > 1) {
        goToPage(pageNumber - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pageNumber, handleNext, handleRestart, goToPage]);

  const currentPage = PAGES[pageNumber - 1] || PAGES[0];

  return (
    <div className="heart-grid-bg min-h-screen w-full relative flex flex-col items-center justify-center overflow-x-hidden">
      <MusicButton isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />

      <main className="w-full min-h-screen flex items-center justify-center py-10">
        <AnimatePresence mode="wait">
          {currentPage.isCollage ? (
            <CollagePage
              key={currentPage.id}
              page={currentPage}
              onNext={handleNext}
            />
          ) : (
            <CardPage
              key={currentPage.id}
              page={currentPage}
              onNext={handleNext}
              onRestart={handleRestart}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
