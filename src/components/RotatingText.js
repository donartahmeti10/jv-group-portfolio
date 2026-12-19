'use client';

import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import '../components/RotatingText.css';

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

const RotatingText = forwardRef((props, ref) => {
  const {
    texts,
    transition = { type: 'spring', damping: 25, stiffness: 300 },
    initial = { y: '100%', opacity: 0 },
    animate = { y: 0, opacity: 1 },
    exit = { y: '-120%', opacity: 0 },
    animatePresenceMode = 'wait',
    animatePresenceInitial = false,
    rotationInterval = 2000,
    staggerDuration = 0.02,
    staggerFrom = 'last',
    loop = true,
    auto = true,
    splitBy = 'characters',
    onNext,
    mainClassName,
    splitLevelClassName,
    elementLevelClassName,
    ...rest
  } = props;

  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const splitIntoCharacters = (text) => {
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      const segmenter = new Intl.Segmenter('sq', { granularity: 'grapheme' });
      return Array.from(segmenter.segment(text), (seg) => seg.segment);
    }
    return Array.from(text);
  };

  const tokens = useMemo(() => {
    const currentText = texts?.[currentTextIndex] ?? '';

    if (splitBy === 'characters') {
      const chars = splitIntoCharacters(currentText);
      return chars.map((ch) => (ch === ' ' ? '\u00A0' : ch));
    }

    if (splitBy === 'words') {
      const words = currentText.split(' ');
      const out = [];
      words.forEach((w, i) => {
        out.push(w);
        if (i !== words.length - 1) out.push('\u00A0');
      });
      return out;
    }

    if (splitBy === 'lines') {
      const lines = currentText.split('\n');
      const out = [];
      lines.forEach((ln, i) => {
        out.push(ln);
        if (i !== lines.length - 1) out.push('\n');
      });
      return out;
    }

    const parts = currentText.split(splitBy);
    const out = [];
    parts.forEach((p, i) => {
      out.push(p);
      if (i !== parts.length - 1) out.push('\u00A0');
    });
    return out;
  }, [texts, currentTextIndex, splitBy]);

  const getStaggerDelay = useCallback(
    (index, totalChars) => {
      if (staggerFrom === 'first') return index * staggerDuration;
      if (staggerFrom === 'last') return (totalChars - 1 - index) * staggerDuration;
      if (staggerFrom === 'center') {
        const center = Math.floor(totalChars / 2);
        return Math.abs(center - index) * staggerDuration;
      }
      if (staggerFrom === 'random') {
        const r = Math.floor(Math.random() * totalChars);
        return Math.abs(r - index) * staggerDuration;
      }
      return Math.abs(staggerFrom - index) * staggerDuration;
    },
    [staggerFrom, staggerDuration]
  );

  const handleIndexChange = useCallback(
    (newIndex) => {
      setCurrentTextIndex(newIndex);
      if (onNext) onNext(newIndex);
    },
    [onNext]
  );

  const next = useCallback(() => {
    const isLast = currentTextIndex === texts.length - 1;
    const nextIndex = isLast ? (loop ? 0 : currentTextIndex) : currentTextIndex + 1;
    if (nextIndex !== currentTextIndex) handleIndexChange(nextIndex);
  }, [currentTextIndex, texts.length, loop, handleIndexChange]);

  const previous = useCallback(() => {
    const isFirst = currentTextIndex === 0;
    const prevIndex = isFirst ? (loop ? texts.length - 1 : currentTextIndex) : currentTextIndex - 1;
    if (prevIndex !== currentTextIndex) handleIndexChange(prevIndex);
  }, [currentTextIndex, texts.length, loop, handleIndexChange]);

  const jumpTo = useCallback(
    (index) => {
      const valid = Math.max(0, Math.min(index, texts.length - 1));
      if (valid !== currentTextIndex) handleIndexChange(valid);
    },
    [texts.length, currentTextIndex, handleIndexChange]
  );

  const reset = useCallback(() => {
    if (currentTextIndex !== 0) handleIndexChange(0);
  }, [currentTextIndex, handleIndexChange]);

  useImperativeHandle(ref, () => ({ next, previous, jumpTo, reset }), [next, previous, jumpTo, reset]);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(next, rotationInterval);
    return () => clearInterval(id);
  }, [next, rotationInterval, auto]);

  const totalChars = tokens.length;

  return (
    <motion.span className={cn('text-rotate', mainClassName)} {...rest} layout transition={transition}>
      <span className="text-rotate-sr-only">{texts[currentTextIndex]}</span>

      <AnimatePresence mode={animatePresenceMode} initial={animatePresenceInitial}>
        <motion.span
          key={currentTextIndex}
          className={cn(splitBy === 'lines' ? 'text-rotate-lines' : 'text-rotate', splitLevelClassName)}
          layout
          aria-hidden="true"
        >
          {tokens.map((token, i) => (
            <motion.span
              key={`${currentTextIndex}-${i}`}
              initial={initial}
              animate={animate}
              exit={exit}
              transition={{ ...transition, delay: getStaggerDelay(i, totalChars) }}
              className={cn('text-rotate-element', elementLevelClassName)}
              style={{
                display: 'inline-block',
                whiteSpace: token === '\n' ? 'pre' : 'pre',
              }}
            >
              {token === '\n' ? '\n' : token}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
});

RotatingText.displayName = 'RotatingText';
export default RotatingText;
