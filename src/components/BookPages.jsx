import { useEffect, useRef, useState } from 'react';
import {
  Disc3,
  Flame,
  Lock,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Stamp,
  Ticket,
  Unlock,
  SlidersHorizontal,
  Upload,
  ZoomIn,
} from 'lucide-react';
import { FilmArtwork } from './FilmArtwork';
import { soundEngine } from '../utils/soundEngine';

export function CoverFront({ data, theme, onOpenBook }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 7,
      ry: (x - 0.5) * 9,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      ref={cardRef}
      className="cover-face cover-front"
      style={{
        background: theme.coverBg,
        '--foil': theme.foil,
        '--foil-soft': theme.foilSoft,
        '--gx': `${tilt.gx}%`,
        '--gy': `${tilt.gy}%`,
        transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <div className="cover-leather-grain" />
      <div className="cover-foil-sheen" />
      <div className="cover-spine-crease" />

      <div className="cover-inner-frame">
        <div className="cover-top-meta">
          <span className="mono-label">{data.editionLabel}</span>
          <span className="mono-label">{data.birthDate}</span>
        </div>

        <div className="cover-centerpiece">
          <div className="monogram-crest">
            <span className="monogram-text">{data.monogram || 'HB'}</span>
          </div>
          <p className="cover-kicker">AN ARCHIVE OF</p>
          <h1 className="cover-title">{data.recipientName}</h1>
          <div className="cover-rule" />
          <p className="cover-subtitle">
            {data.age} YEARS · {data.cityCoordinates}
          </p>
        </div>

        <div className="cover-bottom-action">
          <button
            type="button"
            className="wax-seal-btn"
            style={{ background: theme.sealBg }}
            onClick={(e) => {
              e.stopPropagation();
              onOpenBook();
            }}
          >
            <span className="wax-seal-ring" />
            <span className="wax-seal-monogram">{data.monogram || 'HB'}</span>
          </button>
          <span className="cover-cta-hint">BREAK THE SEAL TO OPEN</span>
        </div>
      </div>
    </div>
  );
}

export function InsideCoverLeft({
  data,
  theme,
  musicPlaying,
  onToggleMusic,
  customAudioName,
  onUploadAudio,
}) {
  const hasAudio = Boolean(customAudioName || data.soundtrackUrl);

  return (
    <div className="page-surface page-left page-inside-cover">
      <div className="page-header-meta">
        <span className="mono-label">EX LIBRIS</span>
        <span className="mono-label">FOLIO 01</span>
      </div>

      <div className="ex-libris-plate" style={{ borderColor: theme.accentInk }}>
        <div className="plate-corner tl" />
        <div className="plate-corner tr" />
        <div className="plate-corner bl" />
        <div className="plate-corner br" />

        <span className="mono-label muted">THIS EDITION BELONGS TO</span>
        <h2 className="plate-name">{data.recipientName}</h2>
        <p className="plate-quote">{data.dedicationQuote}</p>

        <div className="specs-grid">
          <div className="spec-item">
            <span className="mono-label muted">CHAPTER</span>
            <strong>{data.age}th Year</strong>
          </div>
          <div className="spec-item">
            <span className="mono-label muted">DATE</span>
            <strong>{data.birthDate}</strong>
          </div>
          <div className="spec-item">
            <span className="mono-label muted">CURATED BY</span>
            <strong>{data.senderName}</strong>
          </div>
        </div>
      </div>

      <div
        className="vinyl-widget"
        onClick={(e) => {
          e.stopPropagation();
          onToggleMusic();
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            onToggleMusic();
          }
        }}
      >
        <div className={`vinyl-disc ${musicPlaying ? 'spinning' : ''}`}>
          <div className="vinyl-grooves" />
          <div className="vinyl-label" style={{ background: theme.foil }}>
            <Disc3 size={14} color="#111" />
          </div>
        </div>
        <div className="vinyl-info">
          <span className="mono-label muted">SIDE A · SOUNDTRACK</span>
          <strong className="vinyl-title">{data.soundtrackTitle}</strong>
          <span className="vinyl-status">
            {musicPlaying
              ? hasAudio
                ? `Playing · ${customAudioName || 'Custom Audio'}`
                : 'Playing · Piano Ballad Tribute'
              : hasAudio
                ? `Ready · ${customAudioName || 'Custom Audio'}`
                : 'Tap to play · Attach MP3 on right'}
          </span>
        </div>
        <label
          className="vinyl-upload-pill"
          title="Upload MP3 / audio lagu (misal: Serta Mulia)"
          onClick={(e) => e.stopPropagation()}
        >
          <Upload size={13} />
          <input
            type="file"
            accept=".aac,.m4a,.mp3,.wav,.ogg,audio/aac,audio/mp4,audio/*"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onUploadAudio?.(file);
              e.target.value = '';
            }}
          />
        </label>
        <div className="vinyl-play-pill">
          {musicPlaying ? <Pause size={15} /> : <Play size={15} />}
        </div>
      </div>
    </div>
  );
}

export function DedicationRight({ data }) {
  return (
    <div className="page-surface page-right">
      <div className="page-header-meta">
        <span className="mono-label">CHAPTER I · PROLOGUE</span>
        <span className="mono-label">FOLIO 02</span>
      </div>

      <div className="chapter-heading-block">
        <span className="chapter-numeral">I.</span>
        <h2 className="chapter-title">{data.letterGreeting}</h2>
      </div>

      <div className="editorial-letter">
        {data.letterBody.map((para, idx) => (
          <p key={idx} className={idx === 0 ? 'drop-cap' : ''}>
            {para}
          </p>
        ))}
      </div>

      <div className="letter-signature-block">
        <span className="sign-off">{data.letterSignOff}</span>
        <strong className="signature-name">{data.senderName}</strong>
      </div>
    </div>
  );
}

export function TimelineLeft({ data }) {
  return (
    <div className="page-surface page-left">
      <div className="page-header-meta">
        <span className="mono-label">CHAPTER II · CHRONICLE</span>
        <span className="mono-label">FOLIO 03</span>
      </div>

      <div className="chapter-heading-block">
        <span className="chapter-numeral">II.</span>
        <h2 className="chapter-title">Milestones &amp; Grit</h2>
      </div>

      <div className="timeline-track">
        {data.milestones.map((item, index) => (
          <div key={index} className="timeline-node">
            <div className="timeline-marker" />
            <div className="timeline-content">
              <span className="mono-label accent">{item.year}</span>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-detail">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="page-footer-note">
        <span className="mono-label muted">ARCHIVED FOR {data.recipientName.toUpperCase()}</span>
      </div>
    </div>
  );
}

export function GalleryRight({ data, onSelectPhoto }) {
  return (
    <div className="page-surface page-right">
      <div className="page-header-meta">
        <span className="mono-label">CHAPTER III · CONTACT SHEET</span>
        <span className="mono-label">FOLIO 04</span>
      </div>

      <div className="chapter-heading-block compact">
        <span className="chapter-numeral">III.</span>
        <div>
          <h2 className="chapter-title">Captured Frames</h2>
          <p className="chapter-sub">Ketuk foto mana saja untuk melihatnya lebih dekat</p>
        </div>
      </div>

      <div className="contact-sheet-grid">
        {data.photos.slice(0, 4).map((photo, idx) => (
          <button
            key={photo.id || idx}
            type="button"
            className="film-frame-card"
            onClick={(e) => {
              e.stopPropagation();
              onSelectPhoto(photo);
            }}
          >
            <div className="film-sprockets">
              <span>{photo.filmCode}</span>
              <ZoomIn size={12} />
            </div>
            <div className="film-image-box">
              <FilmArtwork
                preset={photo.presetArt}
                imageUrl={photo.imageUrl}
                alt={photo.caption}
              />
            </div>
            <div className="film-caption-row">
              <span className="mono-label muted">{photo.date}</span>
              <p className="film-caption-clamp">{photo.caption}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function TraitsLeft({ data }) {
  const [revealed, setRevealed] = useState({});

  const toggleCard = (idx, e) => {
    e.stopPropagation();
    setRevealed((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="page-surface page-left">
      <div className="page-header-meta">
        <span className="mono-label">CHAPTER IV · CHARACTER</span>
        <span className="mono-label">FOLIO 05</span>
      </div>

      <div className="chapter-heading-block compact">
        <span className="chapter-numeral">IV.</span>
        <div>
          <h2 className="chapter-title">Anatomy of Respect</h2>
          <p className="chapter-sub">Ketuk setiap kartu untuk membuka isinya</p>
        </div>
      </div>

      <div className="traits-grid">
        {data.traits.slice(0, 4).map((trait, idx) => {
          const isOpen = !!revealed[idx];
          return (
            <button
              key={idx}
              type="button"
              className={`trait-card ${isOpen ? 'revealed' : ''}`}
              onClick={(e) => toggleCard(idx, e)}
            >
              <div className="trait-card-top">
                <span className="mono-label accent">NO. {trait.number}</span>
                <span className="trait-dot" />
              </div>
              <h3 className="trait-title">{trait.title}</h3>
              <p className={`trait-note ${isOpen ? 'visible' : ''}`}>
                {isOpen ? trait.note : 'Ketuk untuk membuka catatan...'}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function VouchersRight({ data, onClaimVoucher }) {
  return (
    <div className="page-surface page-right">
      <div className="page-header-meta">
        <span className="mono-label">CHAPTER V · PRIVILEGES</span>
        <span className="mono-label">FOLIO 06</span>
      </div>

      <div className="chapter-heading-block compact">
        <span className="chapter-numeral">V.</span>
        <div>
          <h2 className="chapter-title">Birthday Passes</h2>
          <p className="chapter-sub">Voucher spesial yang bisa ditukarkan · Klaim kapan saja</p>
        </div>
      </div>

      <div className="vouchers-stack">
        {data.vouchers.slice(0, 3).map((voucher) => (
          <div
            key={voucher.id}
            className={`voucher-ticket ${voucher.claimed ? 'claimed' : ''}`}
          >
            <div className="voucher-stub">
              <Ticket size={15} />
              <span className="mono-label">{voucher.serial}</span>
            </div>
            <div className="voucher-body">
              <div className="voucher-header-row">
                <h3 className="voucher-title">{voucher.title}</h3>
                {voucher.claimed ? (
                  <span className="claimed-stamp">
                    <Stamp size={12} /> REDEEMED
                  </span>
                ) : (
                  <button
                    type="button"
                    className="claim-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onClaimVoucher(voucher.id);
                    }}
                  >
                    CLAIM
                  </button>
                )}
              </div>
              <p className="voucher-desc">{voucher.desc}</p>
              <span className="mono-label muted">{voucher.valid}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const DEFAULT_WISHES = [
  'Semoga langkahmu selalu dimudahkan dan hatimu selalu tenang.',
  'Semoga sehat selalu, rezeki lapang, dan semua doa baikmu terjawab.',
  'Semoga di usia baru ini kamu selalu dikelilingi hal-hal yang bikin bahagia.',
];

export function CandleRitualLeft({ age, candleOut, wishes, onBlowOut }) {
  const [progress, setProgress] = useState(0);
  const [floatingWishes, setFloatingWishes] = useState([]);
  const holdingRef = useRef(false);
  const rafRef = useRef(null);
  const startTimeRef = useRef(0);
  const baseProgressRef = useRef(0);
  const blownRef = useRef(false);
  const shownStepsRef = useRef(new Set());
  const wishTimersRef = useRef([]);

  const wishList = wishes?.length ? wishes : DEFAULT_WISHES;
  const HOLD_DURATION = 950;

  const spawnWish = (stepIdx) => {
    if (shownStepsRef.current.has(stepIdx)) return;
    shownStepsRef.current.add(stepIdx);
    const text = wishList[stepIdx % wishList.length];
    const id = `${Date.now()}-${stepIdx}-${Math.random()}`;
    setFloatingWishes((prev) => [...prev, { id, text, stepIdx }]);
    if (stepIdx < 2) {
      soundEngine.playWishSpark(stepIdx);
    }
    const timer = window.setTimeout(() => {
      setFloatingWishes((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
    wishTimersRef.current.push(timer);
  };

  const completeBlow = () => {
    if (blownRef.current) return;
    blownRef.current = true;
    holdingRef.current = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    spawnWish(2);
    setProgress(100);
    onBlowOut();
  };

  const advanceTap = () => {
    if (candleOut || blownRef.current) return;
    const next = Math.min(100, baseProgressRef.current + 36);
    baseProgressRef.current = next;
    setProgress(next);

    if (next >= 100) {
      completeBlow();
    } else if (next >= 70) {
      spawnWish(1);
    } else {
      spawnWish(0);
    }
  };

  const stopHold = (e) => {
    e?.stopPropagation?.();
    if (!holdingRef.current) return;
    holdingRef.current = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    if (blownRef.current) return;

    const elapsed = performance.now() - startTimeRef.current;
    if (elapsed < 240) {
      advanceTap();
    } else {
      baseProgressRef.current = 0;
      setProgress(0);
    }
  };

  const startHold = (e) => {
    e?.stopPropagation?.();
    if (candleOut || blownRef.current || holdingRef.current) return;

    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // ignore if unsupported
    }

    holdingRef.current = true;
    startTimeRef.current = performance.now();
    const startPct = baseProgressRef.current;

    const step = (now) => {
      if (!holdingRef.current || blownRef.current) return;
      const added = ((now - startTimeRef.current) / HOLD_DURATION) * 100;
      const pct = Math.min(100, startPct + added);
      setProgress(pct);

      if (pct >= 10) spawnWish(0);
      if (pct >= 50) spawnWish(1);

      if (pct >= 100) {
        completeBlow();
      } else {
        rafRef.current = requestAnimationFrame(step);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const handleLeave = (e) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) return;
    stopHold(e);
  };

  useEffect(() => {
    const timers = wishTimersRef.current;
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <div
      className="page-surface page-left page-midnight-ritual"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="page-header-meta dark-meta">
        <span className="mono-label">CHAPTER VI · THE RITUAL</span>
        <span className="mono-label">FOLIO 07</span>
      </div>

      <div className="ritual-stage">
        <span className="mono-label gold-label">MAKE A SILENT WISH · YEAR {age}</span>
        <h2 className="ritual-title">
          {candleOut ? 'Wish Sealed in Stardust' : 'Blow Out the Candle'}
        </h2>

        <div
          className={`candle-vessel ${progress > 0 && !candleOut ? 'flicker-hard' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            advanceTap();
          }}
          role="button"
          tabIndex={0}
          aria-label="Tap or hold button below to blow out candle"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              advanceTap();
            }
          }}
        >
          <div className="floating-wishes-layer" aria-live="polite">
            {floatingWishes.map((w) => (
              <div
                key={w.id}
                className={`floating-wish-bubble step-${w.stepIdx % 3}`}
              >
                <span className="wish-spark">✦</span>
                <span>{w.text}</span>
              </div>
            ))}
          </div>
          {!candleOut ? (
            <div className="flame-wrap">
              <div className="flame-halo" />
              <div className="flame-outer" />
              <div className="flame-inner" />
            </div>
          ) : (
            <div className="smoke-wrap" aria-hidden="true">
              <span className="smoke-wisp s1" />
              <span className="smoke-wisp s2" />
              <span className="smoke-wisp s3" />
            </div>
          )}
          <div className="candle-wick" />
          <div className="candle-wax">
            <span className="candle-age-engrave">{age}</span>
          </div>
          <div className="candle-brass-holder" />
        </div>

        {!candleOut ? (
          <div className="ritual-controls-col">
            <button
              type="button"
              className="blow-hold-btn"
              onPointerDown={startHold}
              onPointerUp={stopHold}
              onPointerLeave={handleLeave}
              onPointerCancel={stopHold}
              onContextMenu={(e) => e.preventDefault()}
              onClick={(e) => e.stopPropagation()}
            >
              <span
                className="blow-progress-fill"
                style={{ width: `${progress}%` }}
              />
              <span className="blow-btn-label">
                <Flame size={15} />
                {progress > 0 ? 'Keep blowing...' : 'Hold or Tap 3× to Blow'}
              </span>
            </button>
            <span className="ritual-hint">
              Tahan sebentar atau tap 3× pada lilin / tombol
            </span>
          </div>
        ) : (
          <div className="ritual-complete-badge">
            <Sparkles size={15} />
            <span>Epilogue Unlocked on Next Page</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function EpilogueRight({ data, unlocked, onForceUnlock, onRelight }) {
  return (
    <div className="page-surface page-right page-epilogue">
      <div className="page-header-meta">
        <span className="mono-label">EPILOGUE · POSTSCRIPT</span>
        <span className="mono-label">FOLIO 08</span>
      </div>

      <div className="chapter-heading-block">
        <span className="chapter-numeral">VII.</span>
        <h2 className="chapter-title">{data.secretTitle}</h2>
      </div>

      <div className={`secret-vault ${unlocked ? 'unsealed' : 'sealed'}`}>
        {!unlocked ? (
          <div className="vault-overlay">
            <div className="vault-lock-icon">
              <Lock size={22} />
            </div>
            <h3>Sealed Until Your Wish Is Made</h3>
            <p>
              Tiup lilin di halaman kiri untuk membuka catatan terakhir ini.
            </p>
            <button
              type="button"
              className="subtle-unseal-btn"
              onClick={(e) => {
                e.stopPropagation();
                onForceUnlock();
              }}
            >
              <Unlock size={13} /> Unseal directly
            </button>
          </div>
        ) : (
          <div className="secret-content">
            <p className="secret-message">{data.secretMessage}</p>
            <div className="secret-footer-actions">
              <span className="mono-label accent">
                HAPPY {data.age}TH BIRTHDAY, {data.recipientName.toUpperCase()}
              </span>
              <button
                type="button"
                className="relight-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onRelight();
                }}
              >
                <RotateCcw size={12} /> Relight Candle
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function BackCover({ data, theme, onRestart, onOpenStudio }) {
  return (
    <div
      className="cover-face cover-back"
      style={{
        background: theme.coverBg,
        '--foil': theme.foil,
        '--foil-soft': theme.foilSoft,
      }}
    >
      <div className="cover-leather-grain" />
      <div className="cover-inner-frame back-frame">
        <div className="colophon-block">
          <div className="monogram-crest small">
            <span className="monogram-text">{data.monogram || 'HB'}</span>
          </div>
          <span className="mono-label">FINIS · END OF EDITION</span>
          <h2 className="back-title">Printed in Memory</h2>
          <p className="back-note">
            Edisi ini disusun khusus untuk {data.recipientName}. Semoga tahun ini membawa lebih banyak kemenangan tenang, tawa tulus, dan perjalanan seru.
          </p>
        </div>

        <div className="back-actions">
          <button
            type="button"
            className="back-gold-btn"
            onClick={(e) => {
              e.stopPropagation();
              onRestart();
            }}
          >
            <RotateCcw size={14} /> Close &amp; Return to Cover
          </button>
          <button
            type="button"
            className="back-ghost-btn"
            onClick={(e) => {
              e.stopPropagation();
              onOpenStudio();
            }}
          >
            <SlidersHorizontal size={14} /> Customize This Book
          </button>
        </div>

        <div className="colophon-barcode">
          <div className="barcode-bars" aria-hidden="true" />
          <span className="mono-label">
            ISBN 978-0-{data.age}-NOCTURNE · {data.birthDate}
          </span>
        </div>
      </div>
    </div>
  );
}
