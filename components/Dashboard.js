'use client';
import React, { useState, useEffect } from 'react';
import styles from './Dashboard.module.css';

export default function Dashboard({ active }) {
  const [savedClips, setSavedClips] = useState([]);
  const [selectedClip, setSelectedClip] = useState(null);
  const [captionColor, setCaptionColor] = useState('#fbbf24');
  const [captionSize, setCaptionSize] = useState('16');
  const [subtitleText, setSubtitleText] = useState('');

  // Load clips from localStorage when dashboard is active or loaded
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const clips = localStorage.getItem('snaphook_saved_clips');
      if (clips) {
        const parsed = JSON.parse(clips);
        setSavedClips(parsed);
        if (parsed.length > 0) {
          setSelectedClip(parsed[0]);
          setSubtitleText(parsed[0].text || 'EDITABLE CAPTION');
        }
      }
    }
  }, [active]);

  const handleDeleteClip = (id, e) => {
    e.stopPropagation();
    const updated = savedClips.filter((c) => c.id !== id);
    setSavedClips(updated);
    localStorage.setItem('snaphook_saved_clips', JSON.stringify(updated));
    if (selectedClip?.id === id) {
      if (updated.length > 0) {
        setSelectedClip(updated[0]);
        setSubtitleText(updated[0].text);
      } else {
        setSelectedClip(null);
        setSubtitleText('');
      }
    }
  };

  const handleUpdateCaptionText = (e) => {
    setSubtitleText(e.target.value);
    if (selectedClip) {
      const updatedClips = savedClips.map((c) => {
        if (c.id === selectedClip.id) {
          return { ...c, text: e.target.value };
        }
        return c;
      });
      setSavedClips(updatedClips);
      localStorage.setItem('snaphook_saved_clips', JSON.stringify(updatedClips));
    }
  };

  const colors = ['#fbbf24', '#ffffff', '#a855f7', '#ec4899', '#3b82f6', '#10b981'];

  if (!active) return null;

  return (
    <section className={styles.dashboardSection}>
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <div>
            <h2 className={styles.title}>My Clip Workspace</h2>
            <p className={styles.subtitle}>Manage and customize your generated vertical short clips locally.</p>
          </div>
          <div className={styles.statsBadge}>
            📂 {savedClips.length} Clips Saved
          </div>
        </div>

        {savedClips.length === 0 ? (
          <div className={`${styles.emptyState} glass-panel`}>
            <span className={styles.emptyIcon}>🎬</span>
            <h3 className={styles.emptyTitle}>No clips generated yet</h3>
            <p className={styles.emptyText}>
              Go back to the homepage, drop a YouTube video link, and click &ldquo;Get free clips&rdquo; to generate your first shorts.
            </p>
          </div>
        ) : (
          <div className={styles.dashboardGrid}>
            
            {/* Left Side: Saved Clips */}
            <div className={styles.listCol}>
              <h3 className={styles.colHeading}>Clip History</h3>
              <div className={styles.clipsList}>
                {savedClips.map((clip) => (
                  <div
                    key={clip.id}
                    className={`${styles.clipCard} ${selectedClip?.id === clip.id ? styles.activeCard : ''} glass-panel`}
                    onClick={() => {
                      setSelectedClip(clip);
                      setSubtitleText(clip.text);
                    }}
                  >
                    <div className={styles.cardHeader}>
                      <h4 className={styles.cardTitle}>{clip.title}</h4>
                      <button 
                        className={styles.btnDelete} 
                        onClick={(e) => handleDeleteClip(clip.id, e)}
                        title="Delete clip"
                      >
                        &times;
                      </button>
                    </div>
                    <div className={styles.cardMeta}>
                      <span>⏱️ {clip.duration}</span>
                      <span>📍 {clip.start} - {clip.end}</span>
                      <span className={styles.viralScoreBadge}>{clip.score}% Viral</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: Player & Subtitle Styler Editor */}
            <div className={styles.editorCol}>
              
              <div className={`${styles.editorWrapper} glass-panel`}>
                
                {/* Visual Preview */}
                <div className={styles.previewContainer}>
                  <div className={styles.verticalPhone}>
                    {selectedClip?.videoUrl ? (
                      <div className={styles.phoneScreen}>
                        <video 
                          src={selectedClip.videoUrl}
                          controls
                          autoPlay
                          loop
                          className={styles.realVideoPlayer}
                        />
                        <div 
                          className={styles.activeSubtitlesOverlay}
                          style={{
                            color: captionColor,
                            fontSize: `${captionSize}px`,
                            textShadow: '0 2px 8px #000, 0 0 10px rgba(0,0,0,0.8)',
                            fontWeight: '800',
                            textTransform: 'uppercase',
                            zIndex: 10,
                            pointerEvents: 'none'
                          }}
                        >
                          {subtitleText || 'NO TEXT'}
                        </div>
                      </div>
                    ) : (
                      <div className={styles.phoneScreen} style={{ background: `linear-gradient(135deg, #090816 0%, ${selectedClip?.color}bb 100%)` }}>
                        <span className={styles.badgeVertical}>Vertical 9:16</span>
                        <div className={styles.videoLogo}>⚡</div>
                        
                        <div 
                          className={styles.activeSubtitlesOverlay}
                          style={{
                            color: captionColor,
                            fontSize: `${captionSize}px`,
                            textShadow: '0 2px 8px #000, 0 0 10px rgba(0,0,0,0.8)',
                            fontWeight: '800',
                            textTransform: 'uppercase'
                          }}
                        >
                          {subtitleText || 'NO TEXT'}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Subtitle Editor controls */}
                <div className={styles.editorControls}>
                  <h3 className={styles.editorHeading}>Caption Editor</h3>
                  
                  <div className={styles.controlRow}>
                    <label className={styles.controlLabel}>Subtitles Overlay Text:</label>
                    <input 
                      type="text" 
                      value={subtitleText}
                      onChange={handleUpdateCaptionText}
                      className={styles.textInput}
                    />
                  </div>

                  <div className={styles.controlRow}>
                    <label className={styles.controlLabel}>Font Color:</label>
                    <div className={styles.colorRow}>
                      {colors.map((c) => (
                        <button
                          key={c}
                          className={`${styles.colorDot} ${captionColor === c ? styles.activeColor : ''}`}
                          style={{ backgroundColor: c }}
                          onClick={() => setCaptionColor(c)}
                        />
                      ))}
                    </div>
                  </div>

                  <div className={styles.controlRow}>
                    <label className={styles.controlLabel}>Font Size ({captionSize}px):</label>
                    <input 
                      type="range" 
                      min="12" 
                      max="24" 
                      value={captionSize} 
                      onChange={(e) => setCaptionSize(e.target.value)}
                      className={styles.sizeSlider}
                    />
                  </div>

                  <div className={styles.actionRow}>
                    <button className="btn-primary" onClick={() => alert('Changes exported successfully!')}>
                      Export Video
                    </button>
                    <button 
                      className="btn-secondary"
                      onClick={() => alert(`Subtitles file generated:\n1\n00:00:01,000 --> 00:00:04,000\n${subtitleText}`)}
                    >
                      Download .SRT
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}
      </div>
    </section>
  );
}
