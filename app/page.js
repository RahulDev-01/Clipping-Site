'use client';
import React, { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ActionInput from '@/components/ActionInput';
import AICore from '@/components/AICore';
import Automation from '@/components/Automation';
import SocialProof from '@/components/SocialProof';
import Footer from '@/components/Footer';
import AgentSnap from '@/components/AgentSnap';
import Dashboard from '@/components/Dashboard';
import styles from './page.module.css';

export default function Home() {
  const [activeView, setView] = useState('landing'); // 'landing' | 'dashboard'
  const [submittingUrl, setSubmittingUrl] = useState(null);
  const [activeApiKey, setActiveApiKey] = useState('');
  const [pricingOpen, setPricingOpen] = useState(false);

  const handleSubmitUrl = (url, apiKey) => {
    setSubmittingUrl(url);
    setActiveApiKey(apiKey);
  };

  const handleSaveClip = (clip) => {
    const saved = localStorage.getItem('snaphook_saved_clips');
    let clips = [];
    if (saved) {
      clips = JSON.parse(saved);
    }
    // Check if clip already saved
    if (!clips.some((c) => c.id === clip.id)) {
      clips.push(clip);
      localStorage.setItem('snaphook_saved_clips', JSON.stringify(clips));
    }
  };

  const handleOpenAgentSnapManual = () => {
    // Open Agent Snap console simulation with a default demo link
    setSubmittingUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  };

  return (
    <div className={styles.appLayout}>
      <Header 
        activeView={activeView} 
        setView={setView} 
        onOpenPricing={() => setPricingOpen(true)}
        onOpenAgentSnap={handleOpenAgentSnapManual}
      />

      {activeView === 'landing' ? (
        <main className={styles.main}>
          <HeroSection />
          <ActionInput onSubmitUrl={handleSubmitUrl} />
          <AICore />
          <Automation />
          <SocialProof />
          <Footer onSubmitUrl={handleSubmitUrl} />
        </main>
      ) : (
        <main className={styles.main}>
          <Dashboard active={activeView === 'dashboard'} />
        </main>
      )}

      {/* Agent Snap Overlay simulation */}
      {submittingUrl && (
        <AgentSnap 
          videoUrl={submittingUrl} 
          geminiApiKey={activeApiKey}
          onClose={() => setSubmittingUrl(null)} 
          onSaveClip={handleSaveClip}
        />
      )}

      {/* Pricing self-hosting modal dialog */}
      {pricingOpen && (
        <div className={styles.modalOverlay} onClick={() => setPricingOpen(false)}>
          <div className={`${styles.pricingCard} glass-panel-glow pulse-glow`} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>SnapHook AI Pricing</h3>
              <button className={styles.closeBtn} onClick={() => setPricingOpen(false)}>&times;</button>
            </div>
            
            <p className={styles.pricingSub}>
              SnapHook AI is 100% free and open-source. Binds directly to localized self-hosting configurations.
            </p>

            <div className={styles.pricingTiers}>
              <div className={`${styles.tierCard} glass-panel`}>
                <h4 className={styles.tierName}>Self-Hosted Plan</h4>
                <div className={styles.tierPrice}>$0<span className={styles.period}>/forever</span></div>
                <p className={styles.tierDesc}>Deploy on your own Hugging Face Space & Gemini API credentials.</p>
                <ul className={styles.tierFeatures}>
                  <li>✅ Uncapped video durations</li>
                  <li>✅ Customized font & watermarks</li>
                  <li>✅ Access to raw SRT files</li>
                </ul>
                <button className="btn-secondary" style={{ width: '100%', marginTop: 'auto' }} onClick={() => alert('View installation instructions in AGENTS.md')}>
                  Get Source Code
                </button>
              </div>

              <div className={`${styles.tierCard} ${styles.proTier} glass-panel-glow`}>
                <div className={styles.proBadge}>RECOMMENDED</div>
                <h4 className={styles.tierName}>Community Supporter</h4>
                <div className={styles.tierPrice}>$5<span className={styles.period}>/one-time</span></div>
                <p className={styles.tierDesc}>Help support the active open-source maintenance community.</p>
                <ul className={styles.tierFeatures}>
                  <li>✅ Complete self-hosting presets</li>
                  <li>✅ Priority updates & templates</li>
                  <li>✅ Supporter Discord badge</li>
                </ul>
                <button className="btn-primary" style={{ width: '100%', marginTop: 'auto' }} onClick={() => alert('Thank you for supporting open-source development!')}>
                  Support Project
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
