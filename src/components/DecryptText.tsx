"use client";

import React, { useState, useEffect, useCallback } from "react";

interface DecryptTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  triggerOnLoad?: boolean;
}

export default function DecryptText({
  text,
  speed = 25,
  delay = 0,
  className = "",
  triggerOnLoad = false,
}: DecryptTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*";

  const triggerDecrypt = useCallback(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }

      iteration += 1 / 3;
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  useEffect(() => {
    if (triggerOnLoad) {
      const timeout = setTimeout(() => {
        triggerDecrypt();
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [triggerOnLoad, triggerDecrypt, delay]);

  return (
    <span
      onMouseEnter={triggerDecrypt}
      className={`cursor-default select-none ${className}`}
    >
      {displayText}
    </span>
  );
}
