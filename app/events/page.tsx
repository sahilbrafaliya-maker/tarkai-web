'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { eventsData, TarkEvent } from '@/data/eventsData';

const CARD_THEMES = [
  { bg: 'bg-[#EBF7F8]', backBg: 'bg-[#D4EEEE]', accent: 'text-[#20A6A8]' },
  { bg: 'bg-[#F2EEFE]', backBg: 'bg-[#E4DCFC]', accent: 'text-[#7C3AED]' },
  { bg: 'bg-[#FFF4E6]', backBg: 'bg-[#FFE5C4]', accent: 'text-[#D97706]' },
  { bg: 'bg-[#EAF9F0]', backBg: 'bg-[#D2F2DF]', accent: 'text-[#059669]' },
];

export default function EventsPage() {
  const [activeEvent, setActiveEvent] = useState<TarkEvent | null>(null);
  const [activeTheme, setActiveTheme] = useState(CARD_THEMES[0]);
  const [fullScreenIndex, setFullScreenIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keyboard navigation for Fullscreen Lightbox & File Explorer modal
  useEffect(() => {
    if (!activeEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (fullScreenIndex !== null) {
          setFullScreenIndex(null);
        } else {
          setActiveEvent(null);
        }
      } else if (fullScreenIndex !== null) {
        if (e.key === 'ArrowRight') {
          setFullScreenIndex((prev) =>
            prev === null ? 0 : (prev + 1) % activeEvent.photos.length
          );
        } else if (e.key === 'ArrowLeft') {
          setFullScreenIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + activeEvent.photos.length) % activeEvent.photos.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEvent, fullScreenIndex]);

  const openEventFolder = (event: TarkEvent, theme: (typeof CARD_THEMES)[number]) => {
    setActiveTheme(theme);
    setFullScreenIndex(null);
    setActiveEvent(event);
  };

  const closeAll = () => {
    setFullScreenIndex(null);
    setActiveEvent(null);
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen pb-24 relative overflow-x-clip">
      {/* Editorial Hero with 3D Glass Accents */}
      <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14">
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(32,166,168,0.09),transparent_60%)]"
          aria-hidden="true"
        />

        {/* Subtle 3D Glass Accents in Side Margins */}
        <div className="hidden xl:block absolute top-24 left-12 w-24 h-24 pointer-events-none select-none opacity-80 -rotate-12" aria-hidden="true">
          <Image
            src="/images/accents/accent-spark-prism.png"
            alt=""
            fill
            sizes="96px"
            className="object-contain drop-shadow-[0_14px_24px_rgba(32,166,168,0.14)]"
            unoptimized
          />
        </div>
        <div className="hidden xl:block absolute top-24 right-12 w-28 h-28 pointer-events-none select-none opacity-85 rotate-6" aria-hidden="true">
          <Image
            src="/images/accents/accent-neural-orb.png"
            alt=""
            fill
            sizes="112px"
            className="object-contain drop-shadow-[0_16px_28px_rgba(32,166,168,0.16)]"
            unoptimized
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EBF7F8] text-[#20A6A8] text-xs font-bold uppercase tracking-wider mb-5">
            Campus &amp; Community Gallery
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-[46px] md:text-[54px] lg:text-[62px] font-bold leading-[1.06] tracking-[-0.03em] text-[#071518] mb-4"
          >
            Moments From <br />
            <span
              className="font-normal text-[#071518]"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              Our Events.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-[14.5px] sm:text-[17px] font-normal leading-[1.65] text-slate-500 max-w-2xl mx-auto"
          >
            Tap any event folder to open all seminar photos and view them full screen.
          </motion.p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Stacked Slanted Event Folder Grid (3 in one row on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventsData.map((event, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            const slant = idx % 2 === 0 ? 'lg:-rotate-[1deg]' : 'lg:rotate-[1deg]';

            return (
              <div key={event.id} className="relative">
                {/* Peeking Stacked Folder Layer */}
                <div
                  className={`hidden sm:block absolute inset-0 rounded-4xl ${theme.backBg} ${
                    idx % 2 === 0 ? 'rotate-[2deg]' : '-rotate-[2deg]'
                  }`}
                  aria-hidden="true"
                />
                <article
                  onClick={() => openEventFolder(event, theme)}
                  className={`group relative ${theme.bg} rounded-4xl p-5 transition-all duration-400 ${slant} hover:rotate-0 hover:-translate-y-1 hover:shadow-ios-lg cursor-pointer h-full flex flex-col justify-between active:scale-[0.98]`}
                >
                  <div>
                    {/* Event Image */}
                    <div className="relative w-full aspect-16/10 rounded-3xl overflow-hidden bg-white mb-4 shadow-2xs">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={event.image}
                        alt={`${event.title} at ${event.location}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        draggable={false}
                      />
                    </div>

                    {/* Event Title, Category/Date & Location */}
                    <div className="px-1">
                      {(event.category || event.dateLabel) && (
                        <div className="flex flex-wrap items-center gap-2 mb-2.5">
                          {event.category && (
                            <span className={`px-2.5 py-0.5 rounded-full bg-white text-[10.5px] font-bold uppercase tracking-wider shadow-2xs ${theme.accent}`}>
                              {event.category}
                            </span>
                          )}
                          {event.dateLabel && (
                            <span className="text-[11.5px] font-semibold text-slate-500">
                              {event.dateLabel}
                            </span>
                          )}
                        </div>
                      )}
                      <h2 className="text-lg sm:text-[20px] font-bold text-[#071518] leading-[1.24] tracking-tight mb-2.5">
                        {event.title}
                      </h2>

                      <div className="flex items-start gap-2 text-[13px] font-semibold text-[#071518]/80">
                        <svg
                          className={`w-4 h-4 shrink-0 mt-0.5 ${theme.accent}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      {/* File Explorer Gallery Modal & Full-Screen Lightbox */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activeEvent && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-9000 flex items-center justify-center p-4 sm:p-6 bg-[#071518]/75"
                onClick={(e) => {
                  if (e.target === e.currentTarget) closeAll();
                }}
              >
                {/* File Explorer Window (matching clicked card pastel color) */}
                <motion.div
                  data-lenis-prevent
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-full max-w-6xl h-[88vh] ${activeTheme.bg} rounded-2xl shadow-[0_28px_80px_rgba(7,21,24,0.42)] overflow-hidden flex flex-col`}
                  role="dialog"
                  aria-modal="true"
                  aria-label={activeEvent.title}
                >
                  {/* Explorer Title Bar */}
                  <div className="px-6 sm:px-7 py-4.5 flex items-center gap-3.5 shrink-0 border-b border-black/5">
                    <div className={`w-10 h-10 rounded-2xl bg-white ${activeTheme.accent} flex items-center justify-center shrink-0 shadow-2xs`}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
                      </svg>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#071518] truncate">
                      {activeEvent.title}
                    </h3>
                  </div>

                  {/* Explorer Photo Grid */}
                  <div
                    data-lenis-prevent
                    className="p-6 sm:p-8 overflow-y-auto overscroll-contain flex-1 min-h-0"
                  >
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
                      {activeEvent.photos.map((photoSrc, pIdx) => (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() => setFullScreenIndex(pIdx)}
                          className="group relative aspect-4/3 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer focus:outline-none"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photoSrc}
                            alt={`${activeEvent.title} photo ${pIdx + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            draggable={false}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Full-Screen Photo Lightbox */}
                <AnimatePresence>
                  {fullScreenIndex !== null && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 z-10000 bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8"
                      onClick={(e) => {
                        if (e.target === e.currentTarget) setFullScreenIndex(null);
                      }}
                    >
                      {/* Top Bar: Counter & Event Title */}
                      <div className="absolute top-4 inset-x-4 sm:top-6 sm:inset-x-8 flex items-center justify-between gap-4 text-white z-20 pointer-events-none">
                        <span className="text-xs sm:text-sm font-semibold text-white/80 shrink-0">
                          {fullScreenIndex + 1} / {activeEvent.photos.length}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-white/95 truncate text-right">
                          {activeEvent.title}
                        </span>
                      </div>

                      {/* Prev Button */}
                      {activeEvent.photos.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setFullScreenIndex(
                              (fullScreenIndex - 1 + activeEvent.photos.length) %
                                activeEvent.photos.length
                            )
                          }
                          aria-label="Previous photo"
                          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer z-20"
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                      )}

                      {/* Full-Screen Image */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activeEvent.photos[fullScreenIndex]}
                        alt={`${activeEvent.title} full screen ${fullScreenIndex + 1}`}
                        className="max-w-[90vw] max-h-[82vh] rounded-2xl object-contain shadow-2xl select-none"
                        draggable={false}
                      />

                      {/* Next Button */}
                      {activeEvent.photos.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setFullScreenIndex((fullScreenIndex + 1) % activeEvent.photos.length)
                          }
                          aria-label="Next photo"
                          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer z-20"
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
