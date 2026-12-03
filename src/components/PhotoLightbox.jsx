import { X } from 'lucide-react';
import { FilmArtwork } from './FilmArtwork';

export function PhotoLightbox({ photo, onClose }) {
  if (!photo) return null;

  return (
    <div
      className="lightbox-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
    >
      <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close photo preview"
        >
          <X size={18} />
        </button>

        <div className="lightbox-film-header">
          <span className="mono-label">{photo.filmCode}</span>
          <span className="mono-label">{photo.date}</span>
        </div>

        <div className="lightbox-media">
          <FilmArtwork
            preset={photo.presetArt}
            imageUrl={photo.imageUrl}
            alt={photo.caption}
          />
        </div>

        <p className="lightbox-caption">{photo.caption}</p>
      </div>
    </div>
  );
}
