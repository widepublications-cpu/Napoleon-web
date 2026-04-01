import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Typography Animations (Massive Title)
  const titleScale = useTransform(scrollYProgress, [0, 0.20], [1, 0.8]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.20], [0, -100]);

  // Transition Video (Sits at the bottom layer)
  const videoOpacity = useTransform(scrollYProgress, [0, 0.30, 0.45], [1, 1, 0]);
  const videoScale = useTransform(scrollYProgress, [0, 0.45], [1.1, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (videoRef.current && videoRef.current.duration) {
      // Map scroll 0 to 0.30 into full video duration
      const progress = Math.min(Math.max(latest / 0.30, 0), 1);
      videoRef.current.currentTime = progress * videoRef.current.duration;
    }
  });

  // Image 2: Coat
  // Fades IN very gradually over the video
  const coatOpacity = useTransform(scrollYProgress, [0.25, 0.45], [0, 1]);
  const coatScale = useTransform(scrollYProgress, [0.25, 1], [1.1, 1]);
  
  // Coat feature text appears slowly and elegantly, then fades out before Sword text comes up
  const coatTextOpacity = useTransform(scrollYProgress, [0.35, 0.45, 0.50, 0.60], [0, 1, 1, 0]);
  const coatTextY = useTransform(scrollYProgress, [0.35, 0.45, 0.50, 0.60], [50, 0, 0, -50]);

  // Image 3: Sword
  // Fades IN smoothly over the Coat
  const swordOpacity = useTransform(scrollYProgress, [0.50, 0.70], [0, 1]);
  const swordScale = useTransform(scrollYProgress, [0.50, 1], [1.1, 1]);
  
  // Sword feature text appears, then fades out before Hat text comes up
  const swordTextOpacity = useTransform(scrollYProgress, [0.60, 0.70, 0.75, 0.85], [0, 1, 1, 0]);
  const swordTextY = useTransform(scrollYProgress, [0.60, 0.70, 0.75, 0.85], [50, 0, 0, -50]);

  // Image 4: Hat
  // Fades IN incredibly smoothly over the Sword
  const hatOpacity = useTransform(scrollYProgress, [0.75, 0.95], [0, 1]);
  const hatScale = useTransform(scrollYProgress, [0.75, 1], [1.1, 1]);
  
  // Hat feature text gently rises at the very end
  const hatTextOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);
  const hatTextY = useTransform(scrollYProgress, [0.85, 0.95], [50, 0]);

  return (
    <section ref={containerRef} className="hero-scroll-container">
      <div className="hero-sticky-element">
        
        {/* Intro Typo */}
        <motion.div 
          className="hero-intro"
          style={{ scale: titleScale, opacity: titleOpacity, y: titleY }}
        >
          <h1 className="hero-title">NAPOLEON</h1>
          <p className="hero-subtitle">The Emperor's Wardrobe</p>
        </motion.div>

        {/* --- Video Transition: Starts as the Base Layer --- */}
        <motion.div 
          className="hero-image-container"
          style={{ opacity: videoOpacity, scale: videoScale, zIndex: 1 }}
        >
          <video 
            ref={videoRef}
            src="/images/Transition_black_background_202604011047.mp4" 
            className="hero-image"
            muted
            playsInline
            preload="auto"
            style={{ objectFit: 'cover' }}
          />
          <div className="image-overlay" />
        </motion.div>

        {/* --- Image 2: Coat (Layered on top of video) --- */}
        <motion.div 
          className="hero-image-container"
          style={{ opacity: coatOpacity, scale: coatScale, zIndex: 2 }}
        >
          <img src="/images/coat.png" alt="Military Coat" className="hero-image" />
          <div className="image-overlay" />
        </motion.div>

        <div className="absolute-wrapper top-right" style={{ zIndex: 10 }}>
          <motion.div 
            className="hero-feature-text"
            style={{ opacity: coatTextOpacity, y: coatTextY }}
          >
            <h3 className="feature-title">The Imperial Mantle</h3>
            <p>Opulent green fabric paired with intricate gold embroidery.</p>
          </motion.div>
        </div>

        {/* --- Image 3: Sword (Layered on top of Coat) --- */}
        <motion.div 
          className="hero-image-container"
          style={{ opacity: swordOpacity, scale: swordScale, zIndex: 3 }}
        >
          <img src="/images/sword.png" alt="Ceremonial Sword" className="hero-image" />
          <div className="image-overlay" />
        </motion.div>

        <div className="absolute-wrapper bottom-center" style={{ zIndex: 10 }}>
          <motion.div 
            className="hero-feature-text text-center"
            style={{ opacity: swordTextOpacity, y: swordTextY }}
          >
            <h3 className="feature-title">The Master's Blade</h3>
            <p>A jewel-encrusted hilt symbolizing absolute power and authority.</p>
          </motion.div>
        </div>

        {/* --- Image 4: Hat (Layered on top of Sword) --- */}
        <motion.div 
          className="hero-image-container"
          style={{ opacity: hatOpacity, scale: hatScale, zIndex: 4 }}
        >
          <img src="/images/hat.png" alt="Napoleon Bicorne Hat" className="hero-image" />
          <div className="image-overlay" />
        </motion.div>

        <div className="absolute-wrapper bottom-left" style={{ zIndex: 10 }}>
          <motion.div 
            className="hero-feature-text"
            style={{ opacity: hatTextOpacity, y: hatTextY }}
          >
            <h3 className="feature-title">The Iconic Bicorne</h3>
            <p>Worn sideways to be instantly recognizable perfectly on the battlefield.</p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
