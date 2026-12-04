import { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ChevronLeft,
  ChevronRight,
  Music,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  COVER_THEMES,
  loadBookData,
  resetBookData,
  saveBookData,
} from './bookData';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import {
  BackCover,
  CandleRitualLeft,
  CoverFront,
  DedicationRight,
  EpilogueRight,
  GalleryRight,
  InsideCoverLeft,
  TimelineLeft,
  TraitsLeft,
  VouchersRight,
} from './components/BookPages';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { MobileFlipBook } from './components/MobileFlipBook';
import { PhotoLightbox } from './components/PhotoLightbox';
import {
  clearCustomTrack,
  loadCustomTrack,
  saveCustomTrack,
} from './utils/audioStorage';
import { soundEngine } from './utils/soundEngine';
import './App.css';

const TOTAL_SHEETS = 5;

const SPREAD_LABELS = [
  'Cover',
  'I · Prologue',
  'II–III · Frames',
  'IV–V · Passes',
  'VI–VII · Ritual',
  'Colophon',
];

function useIsMobile(breakpoint = 940) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= breakpoint : false
  );

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpoint]);

  return isMobile;
}

const BUNDLED_TRACKS = import.meta.glob(
  './assets/audio/*.{mp3,m4a,aac,wav,ogg,MP3,M4A,AAC,WAV,OGG}',
  { eager: true, import: 'default' }
);
const BUNDLED_ENTRY = Object.entries(BUNDLED_TRACKS)[0] || null;
const bundledTrackUrl = BUNDLED_ENTRY ? BUNDLED_ENTRY[1] : '';
const bundledTrackName = BUNDLED_ENTRY
  ? BUNDLED_ENTRY[0].split('/').pop()
  : '';

export function App() {
  const [bookData, setBookData] = useState(() => loadBookData());
  const [flippedCount, setFlippedCount] = useState(0);
  const [mobilePage, setMobilePage] = useState(0);
  const [turningSheet, setTurningSheet] = useState(null);
  const [candleOut, setCandleOut] = useState(false);
  const [ritualResetId, setRitualResetId] = useState(0);
  const [epilogueUnlocked, setEpilogueUnlocked] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const [customAudioName, setCustomAudioName] = useState(bundledTrackName);

  const isMobile = useIsMobile();
  const turnTimerRef = useRef(null);
  const mobileBookRef = useRef(null);
  const audioObjectUrlRef = useRef('');
  const theme = COVER_THEMES[bookData.themeId] || COVER_THEMES.obsidian;

  useEffect(() => {
    let active = true;
    loadCustomTrack().then((track) => {
      if (!active) return;
      if (track?.blob) {
        const url = URL.createObjectURL(track.blob);
        audioObjectUrlRef.current = url;
        setCustomAudioName(track.name || 'Custom Track');
        soundEngine.setCustomAudioSource(url);
      } else if (bookData.soundtrackUrl) {
        soundEngine.setCustomAudioSource(bookData.soundtrackUrl);
      } else if (bundledTrackUrl) {
        soundEngine.setCustomAudioSource(bundledTrackUrl);
      }
    });

    return () => {
      active = false;
      if (audioObjectUrlRef.current) {
        URL.revokeObjectURL(audioObjectUrlRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!audioObjectUrlRef.current) {
      soundEngine.setCustomAudioSource(
        bookData.soundtrackUrl || bundledTrackUrl || ''
      );
    }
  }, [bookData.soundtrackUrl]);

  useEffect(() => {
    saveBookData(bookData);
  }, [bookData]);

  useEffect(() => {
    document.title = `${bookData.recipientName} — Birthday Edition`;
  }, [bookData.recipientName]);

  const markTurning = useCallback((sheetIdx) => {
    if (turnTimerRef.current) window.clearTimeout(turnTimerRef.current);
    setTurningSheet(sheetIdx);
    turnTimerRef.current = window.setTimeout(() => {
      setTurningSheet(null);
    }, 860);
  }, []);

  const goToSpread = useCallback(
    (target) => {
      const clamped = Math.max(0, Math.min(TOTAL_SHEETS, target));
      if (clamped === flippedCount) return;
      const changedSheet =
        clamped > flippedCount ? flippedCount : flippedCount - 1;
      markTurning(changedSheet);
      if (flippedCount === 0 && clamped > 0) {
        soundEngine.playSealBreak();
      } else {
        soundEngine.playPageFlip();
      }
      setFlippedCount(clamped);
    },
    [flippedCount, markTurning]
  );

  const handleMobileFlipSound = useCallback((fromPage, toPage) => {
    if (fromPage === 0 && toPage > 0) {
      soundEngine.playSealBreak();
    } else {
      soundEngine.playPageFlip();
    }
  }, []);

  const goToMobilePage = useCallback(
    (target) => {
      const clamped = Math.max(0, Math.min(9, target));
      if (clamped === mobilePage) return;
      if (mobileBookRef.current) {
        mobileBookRef.current.flipTo(clamped);
      } else {
        handleMobileFlipSound(mobilePage, clamped);
        setMobilePage(clamped);
      }
    },
    [mobilePage, handleMobileFlipSound]
  );

  const handleOpenBook = useCallback(() => {
    if (isMobile) {
      goToMobilePage(1);
    } else {
      goToSpread(1);
    }
  }, [isMobile, goToMobilePage, goToSpread]);

  const handleToggleMusic = useCallback(() => {
    const playing = soundEngine.toggleMusic();
    setMusicPlaying(playing);
    if (playing && muted) setMuted(false);
  }, [muted]);

  const handleToggleMute = useCallback(() => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (next) setMusicPlaying(false);
  }, [muted]);

  const handleClaimVoucher = useCallback((id) => {
    soundEngine.playStamp();
    setBookData((prev) => ({
      ...prev,
      vouchers: prev.vouchers.map((v) =>
        v.id === id ? { ...v, claimed: true } : v
      ),
    }));
  }, []);

  const launchChampagneStardust = useCallback(() => {
    const colors = [theme.foil, '#f4e4bc', '#d99b66', '#ffffff'];
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.56 },
      colors,
      ticks: 220,
      gravity: 0.72,
      scalar: 0.85,
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 35,
        angle: 60,
        spread: 50,
        origin: { x: 0.25, y: 0.6 },
        colors,
        scalar: 0.8,
      });
      confetti({
        particleCount: 35,
        angle: 120,
        spread: 50,
        origin: { x: 0.75, y: 0.6 },
        colors,
        scalar: 0.8,
      });
    }, 240);
  }, [theme.foil]);

  const handleBlowOut = useCallback(() => {
    setCandleOut(true);
    setEpilogueUnlocked(true);
    soundEngine.playCandleWish();
    launchChampagneStardust();
  }, [launchChampagneStardust]);

  const handleRelight = useCallback(() => {
    setCandleOut(false);
    setEpilogueUnlocked(false);
    setRitualResetId((id) => id + 1);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (studioOpen || lightboxPhoto) return;
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.target.tagName === 'SELECT'
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        if (isMobile) goToMobilePage(mobilePage + 1);
        else goToSpread(flippedCount + 1);
      } else if (e.key === 'ArrowLeft') {
        if (isMobile) goToMobilePage(mobilePage - 1);
        else goToSpread(flippedCount - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    studioOpen,
    lightboxPhoto,
    isMobile,
    mobilePage,
    flippedCount,
    goToMobilePage,
    goToSpread,
  ]);

  const handleUploadAudio = useCallback(async (file) => {
    if (!file) return;
    try {
      await saveCustomTrack(file);
    } catch {
      // ignore IndexedDB failure, still play in session
    }
    if (audioObjectUrlRef.current) {
      URL.revokeObjectURL(audioObjectUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    audioObjectUrlRef.current = url;
    setCustomAudioName(file.name);
    soundEngine.setCustomAudioSource(url);
    if (!soundEngine.musicPlaying) {
      const started = soundEngine.toggleMusic();
      setMusicPlaying(started);
      if (started) setMuted(false);
    }
  }, []);

  const handleClearAudio = useCallback(async () => {
    await clearCustomTrack();
    if (audioObjectUrlRef.current) {
      URL.revokeObjectURL(audioObjectUrlRef.current);
      audioObjectUrlRef.current = '';
    }
    setCustomAudioName(bundledTrackName);
    setBookData((prev) => ({ ...prev, soundtrackUrl: '' }));
    soundEngine.setCustomAudioSource(bundledTrackUrl || '');
  }, []);

  const handleResetBook = () => {
    const fresh = resetBookData();
    setBookData(fresh);
    setCandleOut(false);
    setEpilogueUnlocked(false);
  };

  // Assemble the 5 two-sided sheets for desktop 3D book
  const sheets = [
    {
      front: (
        <CoverFront
          data={bookData}
          theme={theme}
          onOpenBook={handleOpenBook}
        />
      ),
      back: (
        <InsideCoverLeft
          data={bookData}
          theme={theme}
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
          customAudioName={customAudioName}
          onUploadAudio={handleUploadAudio}
        />
      ),
    },
    {
      front: <DedicationRight data={bookData} />,
      back: <TimelineLeft data={bookData} />,
    },
    {
      front: (
        <GalleryRight
          data={bookData}
          onSelectPhoto={(photo) => setLightboxPhoto(photo)}
        />
      ),
      back: <TraitsLeft data={bookData} />,
    },
    {
      front: (
        <VouchersRight
          data={bookData}
          onClaimVoucher={handleClaimVoucher}
        />
      ),
      back: (
        <CandleRitualLeft
          key={`candle-${ritualResetId}`}
          age={bookData.age}
          candleOut={candleOut}
          wishes={bookData.candleWishes}
          onBlowOut={handleBlowOut}
        />
      ),
    },
    {
      front: (
        <EpilogueRight
          data={bookData}
          unlocked={epilogueUnlocked}
          onForceUnlock={() => {
            soundEngine.playCandleWish();
            setCandleOut(true);
            setEpilogueUnlocked(true);
            launchChampagneStardust();
          }}
          onRelight={handleRelight}
        />
      ),
      back: (
        <BackCover
          data={bookData}
          theme={theme}
          onRestart={() => goToSpread(0)}
          onOpenStudio={() => setStudioOpen(true)}
        />
      ),
    },
  ];

  // Render any page index for mobile 3D swipe book
  const renderMobilePage = (idx) => {
    switch (idx) {
      case 0:
        return (
          <CoverFront
            data={bookData}
            theme={theme}
            onOpenBook={handleOpenBook}
          />
        );
      case 1:
        return (
          <InsideCoverLeft
            data={bookData}
            theme={theme}
            musicPlaying={musicPlaying}
            onToggleMusic={handleToggleMusic}
            customAudioName={customAudioName}
            onUploadAudio={handleUploadAudio}
          />
        );
      case 2:
        return <DedicationRight data={bookData} />;
      case 3:
        return <TimelineLeft data={bookData} />;
      case 4:
        return (
          <GalleryRight
            data={bookData}
            onSelectPhoto={(photo) => setLightboxPhoto(photo)}
          />
        );
      case 5:
        return <TraitsLeft data={bookData} />;
      case 6:
        return (
          <VouchersRight
            data={bookData}
            onClaimVoucher={handleClaimVoucher}
          />
        );
      case 7:
        return (
          <CandleRitualLeft
            key={`candle-${ritualResetId}`}
            age={bookData.age}
            candleOut={candleOut}
            wishes={bookData.candleWishes}
            onBlowOut={handleBlowOut}
          />
        );
      case 8:
        return (
          <EpilogueRight
            data={bookData}
            unlocked={epilogueUnlocked}
            onForceUnlock={() => {
              soundEngine.playCandleWish();
              setCandleOut(true);
              setEpilogueUnlocked(true);
              launchChampagneStardust();
            }}
            onRelight={handleRelight}
          />
        );
      case 9:
      default:
        return (
          <BackCover
            data={bookData}
            theme={theme}
            onRestart={() => goToMobilePage(0)}
            onOpenStudio={() => setStudioOpen(true)}
          />
        );
    }
  };

  const bookStageShift =
    flippedCount === 0
      ? 'closed-front'
      : flippedCount === TOTAL_SHEETS
        ? 'closed-back'
        : 'open';

  return (
    <div
      className="desk-environment"
      style={{
        '--theme-foil': theme.foil,
        '--theme-foil-glow': theme.foilGlow,
        '--theme-ribbon': theme.ribbon,
        '--theme-accent-ink': theme.accentInk,
      }}
    >
      <div className="desk-lamp-glow" aria-hidden="true" />
      <AmbientBackdrop foilColor={theme.foil} />

      {/* Top Floating HUD */}
      <header className="top-hud">
        <div className="hud-brand">
          <span className="hud-dot" />
          <span className="mono-label">
            NOCTURNE ARCHIVE · {bookData.recipientName.toUpperCase()}
          </span>
        </div>

        <div className="hud-controls">
          <button
            type="button"
            className={`hud-pill ${musicPlaying ? 'active' : ''}`}
            onClick={handleToggleMusic}
            title="Toggle ambient soundtrack"
          >
            <Music size={14} />
            <span className="hud-btn-text">
              {musicPlaying ? 'Playing' : 'Soundtrack'}
            </span>
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={handleToggleMute}
            title={muted ? 'Unmute audio' : 'Mute audio'}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>

          <button
            type="button"
            className="hud-pill accent-pill"
            onClick={() => setStudioOpen(true)}
          >
            <SlidersHorizontal size={14} />
            <span>Customize Book</span>
          </button>
        </div>
      </header>

      {/* Main Book Stage */}
      <main className="stage-viewport">
        {isMobile ? (
          <MobileFlipBook
            ref={mobileBookRef}
            pageIndex={mobilePage}
            totalPages={10}
            renderPage={renderMobilePage}
            onCommitPage={setMobilePage}
            onFlipSound={handleMobileFlipSound}
          />
        ) : (
          <div className={`book-stage ${bookStageShift}`}>
            {/* Silk bookmark ribbon hanging below open book */}
            {flippedCount > 0 && flippedCount < TOTAL_SHEETS && (
              <div className="bookmark-ribbon" aria-hidden="true" />
            )}

            {/* Hardcover outer back board shadow */}
            <div
              className="book-underboard"
              style={{ background: theme.spineBg }}
              aria-hidden="true"
            />

            <div className="book-3d-root">
              {sheets.map((sheet, idx) => {
                const isFlipped = idx < flippedCount;
                const zIndex =
                  idx === turningSheet
                    ? 30
                    : isFlipped
                      ? idx + 1
                      : TOTAL_SHEETS - idx;

                return (
                  <div
                    key={idx}
                    className={`book-sheet ${isFlipped ? 'flipped' : ''}`}
                    style={{ zIndex }}
                  >
                    <div
                      className="sheet-face sheet-front"
                      onClick={() => goToSpread(flippedCount + 1)}
                    >
                      {sheet.front}
                      <div className="page-corner-cue right" aria-hidden="true" />
                    </div>
                    <div
                      className="sheet-face sheet-back"
                      onClick={() => goToSpread(flippedCount - 1)}
                    >
                      {sheet.back}
                      <div className="page-corner-cue left" aria-hidden="true" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <footer className="bottom-nav-hud">
        <button
          type="button"
          className="nav-arrow-btn"
          disabled={isMobile ? mobilePage === 0 : flippedCount === 0}
          onClick={() =>
            isMobile
              ? goToMobilePage(mobilePage - 1)
              : goToSpread(flippedCount - 1)
          }
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
          <span>Prev</span>
        </button>

        {isMobile ? (
          <div className="mobile-pager-indicator">
            <span className="mono-label">
              SWIPE · {String(mobilePage + 1).padStart(2, '0')} / 10
            </span>
          </div>
        ) : (
          <div className="spread-pills" role="tablist" aria-label="Chapters">
            {SPREAD_LABELS.map((label, idx) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={flippedCount === idx}
                className={`spread-pill ${flippedCount === idx ? 'active' : ''}`}
                onClick={() => goToSpread(idx)}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          className="nav-arrow-btn"
          disabled={isMobile ? mobilePage === 9 : flippedCount === TOTAL_SHEETS}
          onClick={() =>
            isMobile
              ? goToMobilePage(mobilePage + 1)
              : goToSpread(flippedCount + 1)
          }
          aria-label="Next page"
        >
          <span>Next</span>
          <ChevronRight size={16} />
        </button>
      </footer>

      <PhotoLightbox
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />

      <CustomizeDrawer
        open={studioOpen}
        onClose={() => setStudioOpen(false)}
        data={bookData}
        onChange={setBookData}
        onReset={handleResetBook}
        customAudioName={customAudioName}
        onUploadAudio={handleUploadAudio}
        onClearAudio={handleClearAudio}
      />
    </div>
  );
}

export default App;
