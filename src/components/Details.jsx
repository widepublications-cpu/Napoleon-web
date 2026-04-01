import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Details.css';

const Details = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const textOpacity = useTransform(scrollYProgress, [0.1, 0.4, 0.6, 0.8], [0, 1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.1, 0.4, 0.6, 0.8], [50, 0, 0, -50]);
  
  const imageScale = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.8, 1, 0.8]);
  const imageOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);

  return (
    <section ref={ref} className="details-section">
      <div className="details-container">
        <motion.div 
          className="details-text-wrapper"
          style={{ opacity: textOpacity, y: textY }}
        >
          <h2 className="heading-secondary">Precision Engineered</h2>
          <p className="details-description">
            Every pixel, every interaction, meticulously crafted to deliver an unforgettable digital experience.
          </p>
        </motion.div>
        
        <motion.div 
          className="details-visual"
          style={{ scale: imageScale, opacity: imageOpacity }}
        >
          <div className="abstract-shape"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Details;
