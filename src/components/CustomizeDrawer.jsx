import { useState } from 'react';
import {
  Download,
  ImagePlus,
  Music,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { COVER_THEMES, DEFAULT_BOOK_DATA } from '../bookData';

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 720;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function CustomizeDrawer({
  open,
  onClose,
  data,
  onChange,
  onReset,
  customAudioName,
  onUploadAudio,
  onClearAudio,
}) {
  const [activeTab, setActiveTab] = useState('cover');

  if (!open) return null;

  const updateField = (key, value) => {
    onChange({ ...data, [key]: value });
  };

  const updateArrayItem = (arrayKey, index, patch) => {
    const next = data[arrayKey].map((item, idx) =>
      idx === index ? { ...item, ...patch } : item
    );
    onChange({ ...data, [arrayKey]: next });
  };

  const handlePhotoUpload = async (index, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      updateArrayItem('photos', index, { imageUrl: compressed });
    } catch (err) {
      console.error('Failed to process image:', err);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `birthday-book-${(data.recipientName || 'edition')
      .toLowerCase()
      .replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        onChange({ ...DEFAULT_BOOK_DATA, ...parsed });
      } catch {
        // ignore invalid json
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="studio-backdrop" onClick={onClose}>
      <aside
        className="studio-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Book Customization Studio"
      >
        <div className="studio-header">
          <div>
            <span className="mono-label accent">BOOK STUDIO</span>
            <h2>Personalize Edition</h2>
          </div>
          <button
            type="button"
            className="studio-close-btn"
            onClick={onClose}
            aria-label="Close studio"
          >
            <X size={18} />
          </button>
        </div>

        <div className="studio-tabs">
          {[
            { id: 'cover', label: 'Cover & Bio' },
            { id: 'letters', label: 'Letters' },
            { id: 'photos', label: 'Photos' },
            { id: 'extras', label: 'Timeline & Pass' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`studio-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="studio-body">
          {activeTab === 'cover' && (
            <div className="studio-section">
              <label className="field-label">Cover Theme</label>
              <div className="theme-swatch-grid">
                {Object.values(COVER_THEMES).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`theme-swatch-btn ${
                      data.themeId === t.id ? 'selected' : ''
                    }`}
                    onClick={() => updateField('themeId', t.id)}
                  >
                    <span
                      className="swatch-dot"
                      style={{ background: t.coverBg, borderColor: t.foil }}
                    />
                    <span>{t.name}</span>
                  </button>
                ))}
              </div>

              <div className="field-row-2">
                <div>
                  <label className="field-label">Recipient Name</label>
                  <input
                    className="studio-input"
                    value={data.recipientName}
                    onChange={(e) => updateField('recipientName', e.target.value)}
                  />
                </div>
                <div>
                  <label className="field-label">Monogram (2–3 letters)</label>
                  <input
                    className="studio-input"
                    maxLength={3}
                    value={data.monogram}
                    onChange={(e) =>
                      updateField('monogram', e.target.value.toUpperCase())
                    }
                  />
                </div>
              </div>

              <div className="field-row-2">
                <div>
                  <label className="field-label">Age / Milestone</label>
                  <input
                    type="number"
                    className="studio-input"
                    value={data.age}
                    onChange={(e) =>
                      updateField('age', Number(e.target.value) || 0)
                    }
                  />
                </div>
                <div>
                  <label className="field-label">Birth Date</label>
                  <input
                    className="studio-input"
                    value={data.birthDate}
                    onChange={(e) => updateField('birthDate', e.target.value)}
                  />
                </div>
              </div>

              <label className="field-label">Edition Label</label>
              <input
                className="studio-input"
                value={data.editionLabel}
                onChange={(e) => updateField('editionLabel', e.target.value)}
              />

              <label className="field-label">City / Coordinates</label>
              <input
                className="studio-input"
                value={data.cityCoordinates}
                onChange={(e) => updateField('cityCoordinates', e.target.value)}
              />

              <label className="field-label">Curated By (Sender Name)</label>
              <input
                className="studio-input"
                value={data.senderName}
                onChange={(e) => updateField('senderName', e.target.value)}
              />

              <label className="field-label">Soundtrack Label</label>
              <input
                className="studio-input"
                value={data.soundtrackTitle}
                onChange={(e) => updateField('soundtrackTitle', e.target.value)}
              />

              <label className="field-label">
                Soundtrack Audio File (.mp3 / .m4a / .wav)
              </label>
              <div className="studio-card-group">
                <div className="studio-card-head">
                  <span className="audio-file-status">
                    <Music size={13} />
                    {customAudioName || 'Belum ada file MP3 (pakai instrumen bawaan)'}
                  </span>
                  <div className="photo-btn-row">
                    <label className="upload-pill">
                      <Upload size={13} /> Pilih Lagu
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
                    {(customAudioName || data.soundtrackUrl) && (
                      <button
                        type="button"
                        className="clear-img-btn"
                        onClick={onClearAudio}
                        title="Hapus lagu custom"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
                <input
                  className="studio-input"
                  placeholder="Atau tempel URL file MP3 langsung (opsional)"
                  value={data.soundtrackUrl || ''}
                  onChange={(e) => updateField('soundtrackUrl', e.target.value)}
                />
              </div>
            </div>
          )}

          {activeTab === 'letters' && (
            <div className="studio-section">
              <label className="field-label">Ex Libris Quote</label>
              <textarea
                className="studio-textarea"
                rows={2}
                value={data.dedicationQuote}
                onChange={(e) => updateField('dedicationQuote', e.target.value)}
              />

              <label className="field-label">Chapter I Greeting</label>
              <input
                className="studio-input"
                value={data.letterGreeting}
                onChange={(e) => updateField('letterGreeting', e.target.value)}
              />

              <label className="field-label">
                Letter Paragraphs (separate with blank line)
              </label>
              <textarea
                className="studio-textarea"
                rows={7}
                value={data.letterBody.join('\n\n')}
                onChange={(e) =>
                  updateField(
                    'letterBody',
                    e.target.value
                      .split(/\n\s*\n/)
                      .map((p) => p.trim())
                      .filter(Boolean)
                  )
                }
              />

              <label className="field-label">
                Doa Tiup Lilin (muncul melayang tiap klik 1–3)
              </label>
              {(data.candleWishes || ['', '', '']).map((wish, idx) => (
                <input
                  key={idx}
                  className="studio-input"
                  placeholder={`Doa ke-${idx + 1}`}
                  value={wish}
                  onChange={(e) => {
                    const next = [...(data.candleWishes || ['', '', ''])];
                    next[idx] = e.target.value;
                    updateField('candleWishes', next);
                  }}
                />
              ))}

              <label className="field-label">Secret Epilogue Title</label>
              <input
                className="studio-input"
                value={data.secretTitle}
                onChange={(e) => updateField('secretTitle', e.target.value)}
              />

              <label className="field-label">Secret Epilogue Message</label>
              <textarea
                className="studio-textarea"
                rows={4}
                value={data.secretMessage}
                onChange={(e) => updateField('secretMessage', e.target.value)}
              />
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="studio-section">
              <p className="studio-hint">
                Upload foto kalian langsung dari perangkat (otomatis dikompres agar ringan), atau ubah caption dan tanggalnya.
              </p>
              {data.photos.map((photo, idx) => (
                <div key={photo.id || idx} className="studio-card-group">
                  <div className="studio-card-head">
                    <span className="mono-label">FRAME 0{idx + 1}</span>
                    <div className="photo-btn-row">
                      <label className="upload-pill">
                        <ImagePlus size={13} /> Upload Photo
                        <input
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={(e) => handlePhotoUpload(idx, e)}
                        />
                      </label>
                      {photo.imageUrl && (
                        <button
                          type="button"
                          className="clear-img-btn"
                          onClick={() =>
                            updateArrayItem('photos', idx, { imageUrl: '' })
                          }
                          title="Revert to preset artwork"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="field-row-2">
                    <input
                      className="studio-input"
                      placeholder="Date / Tag"
                      value={photo.date}
                      onChange={(e) =>
                        updateArrayItem('photos', idx, { date: e.target.value })
                      }
                    />
                    <select
                      className="studio-input"
                      value={photo.presetArt}
                      onChange={(e) =>
                        updateArrayItem('photos', idx, {
                          presetArt: e.target.value,
                        })
                      }
                    >
                      <option value="night-drive">Art: Night Drive</option>
                      <option value="coffee">Art: Morning Brew</option>
                      <option value="horizon">Art: Golden Horizon</option>
                      <option value="summit">Art: Midnight Summit</option>
                    </select>
                  </div>
                  <input
                    className="studio-input"
                    placeholder="Caption"
                    value={photo.caption}
                    onChange={(e) =>
                      updateArrayItem('photos', idx, { caption: e.target.value })
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'extras' && (
            <div className="studio-section">
              <label className="field-label">Milestones (Chapter II)</label>
              {data.milestones.map((m, idx) => (
                <div key={idx} className="studio-card-group">
                  <input
                    className="studio-input"
                    value={m.year}
                    onChange={(e) =>
                      updateArrayItem('milestones', idx, { year: e.target.value })
                    }
                  />
                  <input
                    className="studio-input"
                    value={m.title}
                    onChange={(e) =>
                      updateArrayItem('milestones', idx, { title: e.target.value })
                    }
                  />
                  <textarea
                    className="studio-textarea"
                    rows={2}
                    value={m.detail}
                    onChange={(e) =>
                      updateArrayItem('milestones', idx, { detail: e.target.value })
                    }
                  />
                </div>
              ))}

              <label className="field-label" style={{ marginTop: 14 }}>
                Birthday Passes (Chapter V)
              </label>
              {data.vouchers.map((v, idx) => (
                <div key={v.id || idx} className="studio-card-group">
                  <div className="studio-card-head">
                    <span className="mono-label">{v.serial}</span>
                    {v.claimed && (
                      <button
                        type="button"
                        className="upload-pill"
                        onClick={() =>
                          updateArrayItem('vouchers', idx, { claimed: false })
                        }
                      >
                        Unclaim
                      </button>
                    )}
                  </div>
                  <input
                    className="studio-input"
                    value={v.title}
                    onChange={(e) =>
                      updateArrayItem('vouchers', idx, { title: e.target.value })
                    }
                  />
                  <textarea
                    className="studio-textarea"
                    rows={2}
                    value={v.desc}
                    onChange={(e) =>
                      updateArrayItem('vouchers', idx, { desc: e.target.value })
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="studio-footer">
          <div className="studio-footer-left">
            <button
              type="button"
              className="studio-util-btn"
              onClick={handleExportJson}
            >
              <Download size={13} /> Export
            </button>
            <label className="studio-util-btn">
              <Upload size={13} /> Import
              <input
                type="file"
                accept=".json,application/json"
                hidden
                onChange={handleImportJson}
              />
            </label>
          </div>
          <button type="button" className="studio-reset-btn" onClick={onReset}>
            <RotateCcw size={13} /> Reset Default
          </button>
        </div>
      </aside>
    </div>
  );
}
