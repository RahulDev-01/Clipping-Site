'use client';
import React from 'react';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const chips = [
    'AI clipping', 
    'AI captioning', 
    'AI reframe', 
    'AI B-Roll', 
    'AI audio enhance', 
    'AI voice-over'
  ];

  return (
    <section className={styles.hero}>
      <div className="bg-glow-bubble" style={{ top: '10%', left: '15%' }}></div>
      <div className="bg-glow-bubble" style={{ top: '30%', right: '10%', background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, rgba(0,0,0,0) 70%)' }}></div>
      
      <div className={styles.container}>
        <div className={styles.badgeContainer}>
          <span className={styles.badgeText}>#1 OPEN-SOURCE AI VIDEO CLIPPING TOOL</span>
        </div>
        
        <h1 className={styles.title}>
          1 long video, 10 viral clips.<br />
          <span className={styles.highlight}>Create 10x faster.</span>
        </h1>
        
        <p className={styles.subtitle}>
          SnapHook AI turns long videos into shorts, and publishes them to all social platforms in one click.
        </p>

        <div className={styles.chipsContainer}>
          {chips.map((chip, index) => (
            <div key={index} className={styles.chip}>
              <span className={styles.chipDot}></span>
              {chip}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
