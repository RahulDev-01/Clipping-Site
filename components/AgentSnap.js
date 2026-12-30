'use client';
import React, { useState, useEffect, useRef } from 'react';
import styles from './AgentSnap.module.css';

export default function AgentSnap({ videoUrl, geminiApiKey, onClose, onSaveClip }) {
  const [logs, setLogs] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [selectedClip, setSelectedClip] = useState(null);
  const [realClips, setRealClips] = useState(null);
  const [errorState, setErrorState] = useState(null);
  const logsEndRef = useRef(null);

  const steps = [
    { text: '[Agent Snap] Initializing workflow for: ' + videoUrl, delay: 400 },
    { text: '[yt-dlp] Initiating target URL stream analysis...', delay: 600 },
    { text: '[yt-dlp] Fetching video streams (downloading fragments only)...', delay: 1000 },
    { text: '[youtube-transcript-api] Extracting captions and timestamps...', delay: 800 },
    { text: '[youtube-transcript-api] Mapped transcript text chunks.', delay: 600 },
    { text: geminiApiKey 
        ? '[Gemini 1.5 Flash] Scanning transcript context for viral hooks...' 
        : '[Heuristics Engine] No Gemini API Key. Slicing video via segment marks...', delay: 1200 },
    { text: '[FFmpeg] Executing segment extractions and vertical (9:16) reframing...', delay: 1500 },
    { text: '[FFmpeg] Merging SRT tracks and compiling video layers...', delay: 1200 }
  ];

  // 1. Run simulation logs
  useEffect(() => {
    if (currentStep < steps.length && !errorState) {
      const timer = setTimeout(() => {
        setLogs((prev) => [...prev, steps[currentStep].text]);
        setCurrentStep((prev) => prev + 1);
      }, steps[currentStep].delay);
      return () => clearTimeout(timer);
    }
  }, [currentStep, errorState]);

  // 2. Perform actual clipping fetch call
  useEffect(() => {
    let active = true;
    async function startClipping() {
      try {
        const response = await fetch('/api/clip', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ url: videoUrl, geminiApiKey })
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error || 'Clipping failed');
        }

        const data = await response.json();
        if (active) {
          setRealClips(data.clips);
        }
      } catch (err) {
        if (active) {
          setErrorState(err.message);
        }
      }
    }
    startClipping();
    return () => { active = false; };
  }, [videoUrl, geminiApiKey]);

  // 3. Transition to completed when logs finish and real clips are ready
  useEffect(() => {
    if (currentStep >= steps.length && realClips && !errorState) {
      setLogs((prev) => [...prev, '[Agent Snap] Success! Workflow completed. Clips generated.']);
      setTimeout(() => {
        setIsCompleted(true);
        setSelectedClip(realClips[0]);
      }, 800);
    }
  }, [currentStep, realClips, errorState]);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs, errorState]);

  return (
    <div className={styles.overlay}>
      <div className={`${styles.consoleCard} glass-panel-glow`}>
        
        {/* Console Header */}
        <div className={styles.consoleHeader}>
          <div className={styles.headerDotGroup}>
            <span className={styles.dotRed} onClick={onClose}></span>
            <span className={styles.dotYellow}></span>
            <span className={styles.dotGreen}></span>
          </div>
          <span className={styles.headerTitle}>Agent Snap Workflow Director (v3.0)</span>
          <button className={styles.btnClose} onClick={onClose}>&times;</button>
        </div>

        {/* Console Body */}
        <div className={styles.consoleBody}>
          
          {!isCompleted ? (
            /* Running Logs & Errors */
            <div className={styles.terminal}>
              <div className={styles.terminalHeading}>Initializing Edge Engine Container...</div>
              <div className={styles.logList}>
                {logs.map((log, idx) => (
                  <div key={idx} className={styles.logLine}>
                    <span className={styles.logLineNumber}>{(idx + 1).toString().padStart(2, '0')}</span>
                    <span className={styles.logLineContent}>{log}</span>
                  </div>
                ))}
                
                {errorState && (
                  <div className={styles.errorLine}>
                    <span className={styles.logLineNumber}>{(logs.length + 1).toString().padStart(2, '0')}</span>
                    <span className={styles.errorContent}>[ERROR] Workflow failed: {errorState}</span>
                  </div>
                )}

                {!errorState && (
                  <div className={styles.cursorLine}>
                    <span className={styles.logLineNumber}>{(logs.length + 1).toString().padStart(2, '0')}</span>
                    <span className={styles.cursor}>█</span>
                  </div>
                )}
                <div ref={logsEndRef} />
              </div>
              
              <div className={styles.terminalStatus}>
                {errorState ? (
                  <span className={styles.statusErrorText}>❌ Process aborted due to errors.</span>
                ) : (
                  <>
                    <div className={styles.spinner}></div>
                    <span>
                      {realClips ? 'Wrapping up segments...' : 'Processing video locally (this may take 20-40 seconds)...'}
                    </span>
                  </>
                )}
              </div>
            </div>
          ) : (
            /* Results Layout */
            <div className={styles.resultsGrid}>
              
              {/* Left Side: Clips List */}
              <div className={styles.clipsListCol}>
                <h3 className={styles.sectionHeading}>Detected Highlights</h3>
                <p className={styles.sectionSub}>Select a clip to review reframed preview & metadata.</p>
                
                <div className={styles.clipsList}>
                  {realClips?.map((clip, idx) => (
                    <div 
                      key={clip.id} 
                      className={`${styles.clipCard} ${selectedClip?.id === clip.id ? styles.activeClipCard : ''}`}
                      onClick={() => setSelectedClip(clip)}
                    >
                      <div className={styles.clipCardHeader}>
                        <h4 className={styles.clipTitle}>{clip.title}</h4>
                        <span className={styles.viralityBadge} style={{ backgroundColor: clip.color }}>
                          {clip.score}% Viral
                        </span>
                      </div>
                      <div className={styles.clipMetadata}>
                        <span>⏱️ {clip.duration}</span>
                        <span>📍 {clip.start} - {clip.end}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={styles.detailsBox}>
                  <h4 className={styles.detailsHeading}>AI Hook Logic:</h4>
                  <p className={styles.detailsText}>{selectedClip?.reason}</p>
                </div>
              </div>

              {/* Right Side: Player Preview */}
              <div className={styles.previewCol}>
                <h3 className={styles.sectionHeading}>9:16 Video Canvas</h3>
                
                <div className={styles.playerContainer}>
                  <div className={styles.verticalPhoneFrame}>
                    {selectedClip?.videoUrl ? (
                      <video 
                        src={selectedClip.videoUrl}
                        controls
                        autoPlay
                        loop
                        className={styles.realVideoPlayer}
                      />
                    ) : (
                      <div className={styles.phoneVisualScreen} style={{ background: `linear-gradient(185deg, #090816 0%, ${selectedClip?.color}dd 100%)` }}>
                        <div className={styles.reframeTag}>PREVIEW</div>
                        <span className={styles.phoneSpeakerIcon}>🔊</span>
                        <div className={styles.phoneContent}>
                          <div className={styles.avatarSymbol}>⚡</div>
                          <div className={styles.subtitlesOverlay} style={{ color: selectedClip?.color }}>
                            {selectedClip?.text}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className={styles.actionButtonGroup}>
                  <button 
                    className="btn-primary" 
                    onClick={() => {
                      onSaveClip(selectedClip);
                      alert(`"${selectedClip.title}" saved to your Local Dashboard!`);
                    }}
                  >
                    Save to Dashboard
                  </button>
                  <a 
                    href={selectedClip?.videoUrl}
                    download={`snaphook_${selectedClip?.title.replace(/\s+/g, '_')}.mp4`}
                    className="btn-secondary"
                    style={{ textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    Download MP4
                  </a>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
