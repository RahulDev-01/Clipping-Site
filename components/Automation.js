'use client';
import React, { useState } from 'react';
import styles from './Automation.module.css';

export default function Automation() {
  const [selectedColor, setSelectedColor] = useState('#7e22ce');
  const [selectedFont, setSelectedFont] = useState('Outfit');
  const [apiResponse, setApiResponse] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);

  const colors = ['#7e22ce', '#ec4899', '#6366f1', '#10b981', '#f59e0b'];
  const fonts = ['Outfit', 'Inter', 'Roboto', 'Bebas Neue'];

  const handleSimulateApi = () => {
    setApiLoading(true);
    setApiResponse(null);
    setTimeout(() => {
      setApiLoading(false);
      setApiResponse({
        status: 'queued',
        job_id: 'job_sh_92a3d8f1e',
        webhook_url: 'https://mywebsite.com/webhooks/snaphook',
        payload: {
          video_url: 'https://youtube.com/watch?v=...',
          target_duration_seconds: 60,
          detected_hooks: 4,
          estimated_processing_ms: 18400
        }
      });
    }, 1200);
  };

  return (
    <section className={styles.automationSection} id="automation">
      <div className={styles.container}>
        
        {/* Title Block */}
        <div className={styles.titleBlock}>
          <h2 className={styles.title}>Workflow automation</h2>
          <p className={styles.subtitle}>Your video creation process &mdash; now on autopilot.</p>
          <p className={styles.explainer}>
            Create and publish videos 5x faster with SnapHook AI’s web app and API, so you can go on vacation and still keep your content rolling.
          </p>
        </div>

        {/* Co-Editor Component */}
        <div className={`${styles.coEditorContainer} glass-panel`}>
          <div className={styles.coEditorText}>
            <span className={styles.sectionLabel}>Co-Editor Component</span>
            <h3 className={styles.coEditorTitle}>AI editor</h3>
            <p className={styles.coEditorDesc}>
              AI that edits with you, not just for you. Take full editing control, or let our AI take over. Either way, it’s effortless.
            </p>
            <div className={styles.interactiveTemplate}>
              <h4 className={styles.editorPreviewTitle}>Mock Brand Customizer</h4>
              
              {/* Color Customizer */}
              <div className={styles.customizerRow}>
                <span className={styles.customizerLabel}>Primary Color:</span>
                <div className={styles.colorPalette}>
                  {colors.map((c) => (
                    <button
                      key={c}
                      className={`${styles.colorChip} ${selectedColor === c ? styles.activeColor : ''}`}
                      style={{ backgroundColor: c }}
                      onClick={() => setSelectedColor(c)}
                    />
                  ))}
                </div>
              </div>

              {/* Font Customizer */}
              <div className={styles.customizerRow}>
                <span className={styles.customizerLabel}>Subtitle Font:</span>
                <div className={styles.fontOptions}>
                  {fonts.map((f) => (
                    <button
                      key={f}
                      className={`${styles.fontBtn} ${selectedFont === f ? styles.activeFont : ''}`}
                      onClick={() => setSelectedFont(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className={styles.coEditorVisual}>
            <div className={styles.videoPlayerFrame}>
              <div className={styles.simulatedVideo}>
                <div className={styles.mockOverlayImage}>🚀</div>
                <div 
                  className={styles.simulatedSubtitles}
                  style={{ 
                    color: selectedColor, 
                    fontFamily: selectedFont === 'Bebas Neue' ? 'sans-serif' : selectedFont,
                    textTransform: selectedFont === 'Bebas Neue' ? 'uppercase' : 'none',
                    fontWeight: '800'
                  }}
                >
                  HOW TO GROW 10X FASTER!
                </div>
              </div>
              <div className={styles.timelineBar}>
                <div className={styles.timelineProgress} style={{ backgroundColor: selectedColor }}></div>
                <div className={styles.timelineHandle} style={{ left: '40%', borderColor: selectedColor }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Column Matrix */}
        <div className={styles.matrix3Col}>
          
          {/* Brand Templates Cluster */}
          <div className={`${styles.matrixItem} glass-panel`}>
            <div className={styles.matrixIcon} style={{ color: '#ec4899' }}>🎨</div>
            <h4 className={styles.matrixTitle}>Brand Templates</h4>
            <p className={styles.matrixText}>
              Create various brand templates with on-brand font style, color, logo, intro&outro and more.
            </p>
          </div>

          {/* Team Workspace Cluster */}
          <div className={`${styles.matrixItem} glass-panel`}>
            <div className={styles.matrixIcon} style={{ color: '#7e22ce' }}>👥</div>
            <h4 className={styles.matrixTitle}>Team Workspace</h4>
            <p className={styles.matrixText}>
              Easily set up a team account to collaborate and manage creative projects with your team members.
            </p>
          </div>

          {/* Workflow Integration Cluster */}
          <div className={`${styles.matrixItem} glass-panel-glow`}>
            <div className={styles.matrixIcon} style={{ color: '#6366f1' }}>⚡</div>
            <h4 className={styles.matrixTitle}>Workflow Integration</h4>
            <p className={styles.matrixText}>
              With our API, you can integrate SnapHook AI with your CMS and other tools to automate your video creation workflow.
            </p>
            <div className={styles.apiSimulator}>
              <button 
                className={styles.btnSimulateApi} 
                onClick={handleSimulateApi}
                disabled={apiLoading}
              >
                {apiLoading ? 'Triggering...' : 'POST /api/clip'}
              </button>
              {apiResponse && (
                <pre className={styles.apiCodeBlock}>
                  {JSON.stringify(apiResponse, null, 2)}
                </pre>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
