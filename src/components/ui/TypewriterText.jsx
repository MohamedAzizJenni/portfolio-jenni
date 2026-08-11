import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export function TypewriterText({ text, className }) {
  const [displayedText, setDisplayedText] = useState('');
  const [stage, setStage] = useState(0);
  // stage 0: waiting  1: show <h1>  2: typing  3: show </h1>  4: done

  useEffect(() => {
    let timeout;

    if (stage === 0) {
      // Short initial pause so the page has settled before typing starts
      timeout = setTimeout(() => setStage(1), 300);
    } else if (stage === 1) {
      timeout = setTimeout(() => setStage(2), 400);
    } else if (stage === 2) {
      if (displayedText.length < text.length) {
        timeout = setTimeout(() => {
          setDisplayedText(text.slice(0, displayedText.length + 1));
        }, Math.random() * 25 + 18); // natural 18-43ms per character
      } else {
        timeout = setTimeout(() => setStage(3), 350);
      }
    } else if (stage === 3) {
      timeout = setTimeout(() => setStage(4), 300);
    }

    return () => clearTimeout(timeout);
  }, [stage, displayedText, text]);

  const tagClass =
    'font-mono font-normal tracking-wide text-sm md:text-base text-accent/50 block leading-tight';

  return (
    // The typewriter IS its own entrance — no external FadeIn needed
    <motion.h1
      className={cn(className)}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* <h1> tag label */}
      <span
        className={cn(
          tagClass,
          'transition-opacity duration-300',
          stage >= 1 ? 'opacity-100' : 'opacity-0'
        )}
        aria-hidden="true"
      >
        {'<h1>'}
      </span>

      {/* The typed headline text */}
      <span className="block relative">
        {displayedText}

        {/* Blinking cursor — hidden once done */}
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
          className={cn(
            'inline-block w-[2px] md:w-[3px] h-[0.8em] bg-accent align-middle ml-1 rounded-sm',
            stage === 4 && 'opacity-0 pointer-events-none'
          )}
          style={stage === 4 ? { animation: 'none', opacity: 0 } : {}}
        />
      </span>

      {/* </h1> tag label — appears after typing finishes */}
      <span
        className={cn(
          tagClass,
          'transition-opacity duration-300',
          stage >= 3 ? 'opacity-100' : 'opacity-0'
        )}
        aria-hidden="true"
      >
        {'</h1>'}
      </span>

      {/* Accessible screen reader text — always visible to AT */}
      <span className="sr-only">{text}</span>
    </motion.h1>
  );
}
