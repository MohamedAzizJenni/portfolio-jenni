import { motion } from 'framer-motion';

import logo1 from '../../assets/logos/logo1.png'; // MongoDB
import logo2 from '../../assets/logos/logo2.png'; // Node.js
import logo3 from '../../assets/logos/logo3.png'; // React
import logo4 from '../../assets/logos/logo4.png'; // Tailwind

// Duplicate logos to cover more area, varied sizes and amplitudes
const logos = [
  // Right side
  { src: logo1, alt: 'MongoDB', style: { top: '15%', left: '75%' }, size: 90, duration: 8, yAmp: 25, xAmp: 12 },
  { src: logo2, alt: 'Node.js', style: { top: '65%', left: '70%' }, size: 100, duration: 11, yAmp: -30, xAmp: -10 },
  { src: logo3, alt: 'React', style: { top: '25%', right: '5%' }, size: 110, duration: 9, yAmp: 20, xAmp: 15 },
  { src: logo4, alt: 'Tailwind CSS', style: { top: '75%', right: '5%' }, size: 105, duration: 12, yAmp: -25, xAmp: -12 },
  
  // Left side background (opacity slightly lower perhaps, or same)
  { src: logo4, alt: 'Tailwind CSS', style: { top: '20%', left: '5%' }, size: 120, duration: 10, yAmp: 30, xAmp: 15 },
  { src: logo1, alt: 'MongoDB', style: { top: '70%', left: '8%' }, size: 95, duration: 9, yAmp: -20, xAmp: 10 },
  { src: logo3, alt: 'React', style: { top: '45%', left: '15%' }, size: 85, duration: 13, yAmp: 22, xAmp: -14 },
  { src: logo2, alt: 'Node.js', style: { top: '85%', left: '25%' }, size: 90, duration: 10, yAmp: -28, xAmp: 12 },

  // Top/Center accents
  { src: logo2, alt: 'Node.js', style: { top: '5%', left: '40%' }, size: 70, duration: 14, yAmp: 15, xAmp: 20 },
  { src: logo4, alt: 'Tailwind CSS', style: { top: '90%', left: '50%' }, size: 80, duration: 11, yAmp: -20, xAmp: -15 },
];

export function FloatingLogos() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden hidden lg:block"
      aria-hidden="true"
    >
      {logos.map((logo, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ ...logo.style, width: logo.size, opacity: 0 }}
          animate={{
            opacity: [0, 0.25, 0.25], // slightly lower opacity to avoid being too distracting since they are big
            y: [0, logo.yAmp, -logo.yAmp, 0],
            x: [0, logo.xAmp, -logo.xAmp, 0],
          }}
          transition={{
            opacity: {
              duration: 1.5,
              delay: i * 0.2,
              times: [0, 0.5, 1],
              ease: 'easeOut',
            },
            y: {
              duration: logo.duration,
              delay: i * 0.2,
              repeat: Infinity,
              ease: 'easeInOut',
              repeatType: 'loop',
            },
            x: {
              duration: logo.duration * 1.3,
              delay: i * 0.2,
              repeat: Infinity,
              ease: 'easeInOut',
              repeatType: 'loop',
            },
          }}
        >
          <img
            src={logo.src}
            alt={logo.alt}
            style={{ width: logo.size, height: 'auto' }}
            className="object-contain drop-shadow-[0_4px_24px_rgba(16,185,129,0.25)]"
            loading="lazy"
          />
        </motion.div>
      ))}
    </div>
  );
}
