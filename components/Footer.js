'use client';
import React, { useState } from 'react';
import styles from './Footer.module.css';

export default function Footer({ onSubmitUrl }) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url.trim()) return;
    onSubmitUrl(url);
  };

  const columns = [
    {
      title: 'Company',
      links: ['About us', 'Careers (We\'re hiring!)', 'Contact Us']
    },
    {
      title: 'Product',
      links: ['Tools', 'Product changelog', 'Feature Request', 'SnapHook AI Captions Free']
    },
    {
      title: 'Resources',
      links: ['Customer stories', 'Blogs', 'Become an affiliate', 'SnapHook AI media assets', 'Help center', 'Learning center']
    },
    {
      title: 'Best Practices',
      links: ['Core creator strategy essays', 'Viral loop milestones', 'Short-form algorithm secrets', 'Zero-to-monetization scaling playbooks', 'Optimal 2026 vertical video guides']
    },
    {
      title: 'Trust & Legal',
      links: ['Terms and Conditions', 'Privacy Policy', 'Cookies Preferences', 'Accessibility Statement', 'Email protection', 'Trust Center']
    }
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* Retention Funnel Card */}
        <div className={`${styles.retentionCard} glass-panel-glow`}>
          <div className={styles.retentionContent}>
            <h3 className={styles.retentionTitle}>Get started with SnapHook AI</h3>
            <form onSubmit={handleSubmit} className={styles.retentionForm}>
              <input 
                type="text" 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Drop a video link..."
                className={styles.retentionInput}
              />
              <button type="submit" className="btn-primary">
                Get free clips
              </button>
            </form>
          </div>
        </div>

        {/* 6-Column Layout */}
        <div className={styles.footerGrid}>
          {columns.map((col, idx) => (
            <div key={idx} className={styles.footerColumn}>
              <h4 className={styles.columnTitle}>{col.title}</h4>
              <ul className={styles.linkList}>
                {col.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a href="#" className={styles.footerLink} onClick={(e) => e.preventDefault()}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* 6th Column: Trademarks & Legal */}
          <div className={styles.footerColumn}>
            <h4 className={styles.columnTitle}>Trademarks & Legal</h4>
            <p className={styles.trademarkText}>
              &copy; 2026 SnapHook AI by SnapHook AI Inc. All rights reserved.
            </p>
            <div className={styles.legalLinks}>
              <span className={styles.legalBadge}>OPEN SOURCE</span>
              <span className={styles.legalBadge}>$0.00 HOSTING</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
