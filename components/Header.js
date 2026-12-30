'use client';
import React from 'react';
import styles from './Header.module.css';

export default function Header({ activeView, setView, onOpenPricing, onOpenAgentSnap }) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logoContainer} onClick={() => setView('landing')}>
          <div className={styles.logoIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#logo-grad)" />
              <path d="M2 17L12 22L22 17" stroke="url(#logo-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 12L12 17L22 12" stroke="url(#logo-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <defs>
                <linearGradient id="logo-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6366f1" />
                  <stop offset="0.5" stopColor="#7e22ce" />
                  <stop offset="1" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className={styles.logoText}>SnapHook <span className={styles.logoHighlight}>AI</span></span>
        </div>

        <nav className={styles.nav}>
          <button 
            className={`${styles.navLink} ${activeView === 'landing' ? styles.active : ''}`}
            onClick={() => setView('landing')}
          >
            Home
          </button>
          <button className={styles.navLink} onClick={onOpenPricing}>
            Pricing
          </button>
          <button className={styles.navLink} onClick={onOpenAgentSnap}>
            Agent Snap
          </button>
          <button 
            className={`${styles.btnDashboard} ${activeView === 'dashboard' ? styles.dashboardActive : ''}`}
            onClick={() => setView('dashboard')}
          >
            My Dashboard
          </button>
        </nav>
      </div>
    </header>
  );
}
