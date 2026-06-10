"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface TypingTextProps {
  words: readonly string[];
  className?: string;
}

export function TypingText({ words, className }: TypingTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const pauseRef = useRef(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    if (pauseRef.current) return;

    let delay = 80;

    if (isDeleting) {
      delay = 35;
    } else if (displayText.length === currentWord.length) {
      delay = 2000;
    }

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        } else {
          pauseRef.current = true;
          setTimeout(() => {
            pauseRef.current = false;
            setIsDeleting(true);
          }, 1800);
        }
      } else if (displayText.length > 0) {
        setDisplayText(displayText.slice(0, -1));
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, wordIndex, words]);

  return (
    <span className={className}>
      <span className="bg-gradient-to-r from-primary via-violet-400 to-accent bg-clip-text text-transparent">
        {displayText}
      </span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
        className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.1em] bg-primary align-middle"
      />
    </span>
  );
}
