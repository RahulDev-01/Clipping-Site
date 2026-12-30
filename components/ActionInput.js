'use client';
import React, { useState, useEffect } from 'react';
import styles from './ActionInput.module.css';

export default function ActionInput({ onSubmitUrl }) {
  const [url, setUrl] = useState('');
  const [geminiApiKey, setGeminiApiKey] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedKey = localStorage.getItem('snaphook_gemini_api_key');
      if (savedKey) {
        setGeminiApiKey(savedKey);
      }
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a video URL');
      return;
    }
    // Basic validation
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      setError('Please enter a valid URL (starting with http:// or https://)');
      return;
    }
    setError('');
    
    // Save API key
    if (typeof window !== 'undefined') {
      localStorage.setItem('snaphook_gemini_api_key', geminiApiKey);
    }
    
    onSubmitUrl(url, geminiApiKey);
  };

  const handleDemoLink = (demoUrl) => {
    setUrl(demoUrl);
    setError('');
    onSubmitUrl(demoUrl, geminiApiKey);
  };

  return (
    <section className={styles.actionSection}>
      <div className={styles.container}>
        <div className="glass-panel-glow pulse-glow" style={{ width: '100%', padding: '2px', borderRadius: '16px' }}>
          <div className={styles.inputCard}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputWrapper}>
                <svg className={styles.linkIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#a5b4fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#a5b4fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <input 
                  type="text" 
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Drop a video link (YouTube)..." 
                  className={styles.inputField}
                />
              </div>
              <button type="submit" className="btn-primary">
                Get free clips
              </button>
            </form>

            {error && <p className={styles.errorMessage}>{error}</p>}

            <div className={styles.settingsToggleRow}>
              <button 
                type="button" 
                className={styles.settingsToggleBtn}
                onClick={() => setShowSettings(!showSettings)}
              >
                ⚙️ {showSettings ? 'Hide Settings' : 'Add Gemini API Key for True AI Hook Analysis'}
              </button>
            </div>

            {showSettings && (
              <div className={styles.settingsPanel}>
                <label className={styles.settingsLabel}>
                  Google Gemini API Key (Optional):
                  <span className={styles.settingsSub}>
                    Get a free developer key from <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer" className={styles.inlineLink}>Google AI Studio</a>. If empty, local automated heuristics will be used.
                  </span>
                </label>
                <input 
                  type="password" 
                  value={geminiApiKey}
                  onChange={(e) => setGeminiApiKey(e.target.value)}
                  placeholder="AIzaSy..." 
                  className={styles.settingsInput}
                />
              </div>
            )}

            <div className={styles.fileUploadArea}>
              <span className={styles.uploadText}>
                Or <span className={styles.uploadHighlight}>Upload files</span> matching local container files (.mp4/.m4a)
              </span>
            </div>
          </div>
        </div>

        <div className={styles.quickLinks}>
          <span className={styles.quickLinkTitle}>Try a demo link:</span>
          <button 
            className={styles.demoBtn} 
            onClick={() => handleDemoLink('https://www.youtube.com/watch?v=dQw4w9WgXcQ')}
          >
            Rick Astley - Never Gonna Give You Up (Classic)
          </button>
          <button 
            className={styles.demoBtn} 
            onClick={() => handleDemoLink('https://www.youtube.com/watch?v=wPxQ1q1yvrs')}
          >
            AI Revolution & Future of Coding Podcast
          </button>
        </div>

        <p className={styles.compatibilityDisclaimer}>
          For Pro plan (or self-hosted instances), we support videos from: YouTube, Google Drive, Vimeo, Zoom, Rumble, Twitch, Facebook, LinkedIn, Twitter, Loom, Riverside, StreamYard and more.
        </p>

        <div className={styles.languageBanner}>
          <span className={styles.langBadge}>🌐 Multi-Language Support</span>
          <span className={styles.langText}>Currently, we support videos in English, German, Spanish, French, Portuguese and other 20 more languages.</span>
        </div>
      </div>
    </section>
  );
}
