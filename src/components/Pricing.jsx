import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Pricing.css';

const Pricing = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className="pricing-section" ref={ref}>
      <div className="pricing-content">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="pricing-header"
        >
          <h2 className="heading-secondary">Unlock the Power</h2>
          <p className="pricing-subtext">Choose your path to glory.</p>
        </motion.div>

        <motion.div 
          className="pricing-grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className="price-card glass-panel" variants={cardVariants}>
            <h3>Scout</h3>
            <div className="price">$0<span>/mo</span></div>
            <ul>
              <li>Basic access</li>
              <li>Standard support</li>
              <li>7-day history</li>
            </ul>
            <button className="btn-primary">Begin Journey</button>
          </motion.div>

          <motion.div className="price-card glass-panel premium" variants={cardVariants}>
            <div className="badge">Most Popular</div>
            <h3>Commander</h3>
            <div className="price">$49<span>/mo</span></div>
            <ul>
              <li>Full access</li>
              <li>Priority support</li>
              <li>Unlimited history</li>
              <li>Custom APIs</li>
            </ul>
            <button className="btn-primary">Command Now</button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
