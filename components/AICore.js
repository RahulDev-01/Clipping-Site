'use client';
import React, { useState, useEffect } from 'react';
import styles from './AICore.module.css';

export default function AICore() {
  const [trackingX, setTrackingX] = useState(50); // percentage position of object tracker
  const [activeTab, setActiveTab] = useState('alpha');

  // Simulate AI object tracking movements for ReframeAnything
  useEffect(() => {
    const interval = setInterval(() => {
      setTrackingX((prev) => {
        // Wave-like motion representing a person walking/running across a frame
        const time = Date.now() / 2000;
        const offset = Math.sin(time) * 35; // swing from center (50%) +/- 35%
        return 50 + offset;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.aiCoreSection} id="ai-models">
      <div className={styles.container}>
        <div className={styles.headerArea}>
          <h2 className={styles.sectionHeader}>AI editing models</h2>
          <p className={styles.sectionSubtitle}>AI that understands every pixel of your video.</p>
          <p className={styles.sectionCopy}>
            The most powerful AI editing models that work on any video. Built for speed, accuracy, and creative flexibility.
          </p>
        </div>

        <div className={styles.tabsContainer}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'alpha' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('alpha')}
          >
            ClipAnything (Module Alpha)
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'beta' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('beta')}
          >
            ReframeAnything (Module Beta)
          </button>
        </div>

        <div className={styles.modulesGrid}>
          {activeTab === 'alpha' ? (
            <div className={`${styles.moduleCard} glass-panel`}>
              <div className={styles.moduleTextInfo}>
                <div className={styles.moduleBadge}>Module Alpha</div>
                <h3 className={styles.moduleTitle}>ClipAnything</h3>
                <p className={styles.moduleDesc}>
                  &ldquo;Every other AI clipping tool only works with video podcasts. <strong>ClipAnything</strong> is the only AI clipping model that turns any genre &mdash; vlogs, gaming, sports, interviews, explainer videos &mdash; into viral clips in 1 click.&rdquo;
                </p>
                <ul className={styles.featureList}>
                  <li>⚡ Multi-Genre Adaptability</li>
                  <li>🎯 Highlight Extraction Algorithm</li>
                  <li>🗣️ Smooth Sentence Sentence Completion</li>
                </ul>
              </div>
              <div className={styles.moduleVisual}>
                {/* Gaming/Multi-view template mockup */}
                <div className={styles.gamingLayoutMockup}>
                  <div className={styles.gamePlayArea}>
                    <div className={styles.videoOverlayText}>Game Feed (16:9)</div>
                    <div className={styles.simulatedGameAction}>
                      <div className={styles.playerAvatar}>🎮</div>
                      <div className={styles.crosshair}>+</div>
                      <div className={styles.bulletEffect}></div>
                    </div>
                  </div>
                  <div className={styles.faceCamArea}>
                    <div className={styles.faceCamBorder}>
                      <span className={styles.liveBadge}>LIVE</span>
                      <div className={styles.streamerReaction}>😄🎙️</div>
                    </div>
                  </div>
                  <div className={styles.captionBar}>
                    <span className={styles.captionText}>&ldquo;Oh my god! Did you see that headshot?!&rdquo;</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className={`${styles.moduleCard} glass-panel`}>
              <div className={styles.moduleTextInfo}>
                <div className={styles.moduleBadge}>Module Beta</div>
                <h3 className={styles.moduleTitle}>ReframeAnything</h3>
                <p className={styles.moduleDesc}>
                  &ldquo;The only AI reframe model that resizes any video for any platform and keeps moving subjects centered with AI object tracking. If you want more control, use manual tracking to instruct AI exactly what to follow.&rdquo;
                </p>
                <div className={styles.trackingControls}>
                  <span className={styles.trackingCoordText}>
                    Active Coordinates: <span className={styles.coords}>X: {trackingX.toFixed(1)}px, Y: 180.0px</span>
                  </span>
                  <div className={styles.trackingStatus}>
                    <span className={styles.statusDot}></span> Object Locked
                  </div>
                </div>
              </div>
              <div className={styles.moduleVisual}>
                {/* Reframe mock canvas */}
                <div className={styles.reframeContainer}>
                  {/* Wide 16:9 Original Source */}
                  <div className={styles.originalCanvas}>
                    {/* Bouncing subject representative */}
                    <div 
                      className={styles.movingSubject}
                      style={{ left: `${trackingX}%` }}
                    >
                      🏃‍♂️
                    </div>
                    
                    {/* Floating background landscape indicators */}
                    <div className={styles.sceneryLeft}>🌲</div>
                    <div className={styles.sceneryRight}>⛰️</div>

                    {/* Vertical Crop Box matching tracking */}
                    <div 
                      className={styles.cropOverlayBox}
                      style={{ left: `calc(${trackingX}% - 60px)` }}
                    >
                      <div className="crop-scanner-line"></div>
                      <div className={styles.cornerTL}></div>
                      <div className={styles.cornerTR}></div>
                      <div className={styles.cornerBL}></div>
                      <div className={styles.cornerBR}></div>
                      <span className={styles.reframeTag}>Vertical 9:16</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
