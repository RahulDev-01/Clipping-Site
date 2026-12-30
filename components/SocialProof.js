'use client';
import React, { useState } from 'react';
import styles from './SocialProof.module.css';

export default function SocialProof() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const testimonials = [
    {
      author: 'Lewis Howes',
      role: 'Podcast Host & Author',
      text: '“It used to take days to create clips. Now it takes us minutes to create them.”',
      avatar: '🎙️'
    },
    {
      author: 'Jason Lemkin',
      role: 'Founder SaaStr',
      text: '“The only AI tool that I\'ve found helpful so far is SnapHook AI. It can do something that I don\'t have time to do. I\'m a super fan.”',
      avatar: '📈'
    },
    {
      author: 'Jacksfilms',
      role: 'Creator & YouTuber',
      text: '“SnapHook AI has been crucial in helping me upload more short form videos. I get to throw more things at the wall to see what sticks... It’s a no-brainer for anyone aiming to convert their long, wide-form videos to vertical shorts.”',
      avatar: '🎬'
    },
    {
      author: 'WildBrain',
      role: 'Media Network',
      text: '“We love YT shorts\' massive reach but hate its revenue - that’s why we use SnapHook AI to bring the cost down.”',
      avatar: '🧠'
    }
  ];

  const faqs = [
    {
      q: 'How does SnapHook AI work?',
      a: 'SnapHook AI uses a zero-cost open-source pipeline. It extracts the transcript of your YouTube video via the youtube-transcript-api, analyzes the structure and content for viral hooks using Google Gemini 1.5 Flash (under the developer free tier), and downloads/cuts specific ranges using localized yt-dlp commands and FFmpeg, delivering high-quality vertical shorts directly to your local workspace.'
    },
    {
      q: 'What types of videos can I upload?',
      a: 'You can drop any long-form YouTube link (ranging from 10 minutes to 2 hours), or upload local video files in .mp4 and .m4a formats. The system is designed to support podcasts, interviews, vlogs, sports, gaming, and explainer video genres.'
    },
    {
      q: 'Which languages are supported?',
      a: 'We currently support video processing and captioning in English, German, Spanish, French, Portuguese, and over 20 other languages. The AI model detects the language automatically from the transcript.'
    },
    {
      q: 'Can I add captions?',
      a: 'Yes, absolutely! SnapHook AI includes an advanced AI captioning engine that automatically overlays synchronized subtitles. You can customize font sizes, weights, positioning, and text colors directly from the dashboard.'
    },
    {
      q: 'Is SnapHook AI free to use?',
      a: 'Yes, SnapHook AI is 100% open-source and free to use. By combining local rendering scripts with developer APIs (like the Gemini API free tier) and Hugging Face Docker instances, we bypass traditional subscription licensing fees to run with a $0.00 financial footprint.'
    }
  ];

  const toggleFaq = (index) => {
    if (openFaqIndex === index) {
      setOpenFaqIndex(null);
    } else {
      setOpenFaqIndex(index);
    }
  };

  return (
    <section className={styles.socialProofSection} id="faq">
      <div className={styles.container}>
        
        {/* Testimonials */}
        <div className={styles.testimonialHeader}>
          <h2 className={styles.sectionHeader}>A partner to your growth</h2>
          <p className={styles.sectionSubtitle}>
            The only AI editor that actually drives growth. Just ask millions of creators and brands.
          </p>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonials.map((t, idx) => (
            <div key={idx} className={`${styles.testimonialCard} glass-panel`}>
              <div className={styles.authorRow}>
                <div className={styles.avatarBubble}>{t.avatar}</div>
                <div>
                  <h4 className={styles.authorName}>{t.author}</h4>
                  <span className={styles.authorRole}>{t.role}</span>
                </div>
              </div>
              <p className={styles.testimonialText}>{t.text}</p>
            </div>
          ))}
        </div>

        {/* FAQs */}
        <div className={styles.faqBlock}>
          <h3 className={styles.faqHeader}>Frequently Asked Questions</h3>
          <div className={styles.faqList}>
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`${styles.faqItem} ${openFaqIndex === idx ? styles.activeFaq : ''} glass-panel`}
                onClick={() => toggleFaq(idx)}
              >
                <div className={styles.faqQuestionRow}>
                  <span className={styles.faqQuestion}>{faq.q}</span>
                  <span className={styles.faqToggleIcon}>
                    {openFaqIndex === idx ? '−' : '+'}
                  </span>
                </div>
                <div className={`faq-answer ${openFaqIndex === idx ? 'open' : ''}`}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
