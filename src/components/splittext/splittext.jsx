"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function SplitText({
  as: Tag = "div",
  text = "", // default boş string
  className = "",
  delay = 100,
  duration = 0.6,
  ease = "power3.out",
  splitType = "chars", // "chars" veya "words"
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "0px",
  textAlign = "left",
  onLetterAnimationComplete,
}) {
  const containerRef = useRef(null);

  // from/to arrive as new objects on every render; as effect dependencies
  // they would restart the animation on every parent update.
  const optionsRef = useRef(null);
  useEffect(() => {
    optionsRef.current = { delay, duration, ease, from, to, onLetterAnimationComplete };
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = Array.from(container.querySelectorAll("[data-split]"));
    if (!elements.length) return;

    let tween;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        const options = optionsRef.current;
        tween = gsap.fromTo(elements, options.from, {
          ...options.to,
          duration: options.duration,
          ease: options.ease,
          stagger: options.delay / 1000, // ms -> s
          onComplete: () => optionsRef.current.onLetterAnimationComplete?.(),
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [text, splitType, threshold, rootMargin]);

  // Split the text by character or word (words never break across lines)
  const splitText = () =>
    text.split(" ").map((word, wordIndex) => (
      <React.Fragment key={wordIndex}>
        {wordIndex > 0 && " "}
        <span
          style={{ display: "inline-block", whiteSpace: "nowrap" }}
          data-split={splitType === "words" ? "" : undefined}
        >
          {splitType === "words"
            ? word
            : Array.from(word).map((char, charIndex) => (
                <span key={charIndex} data-split="" style={{ display: "inline-block" }}>
                  {char}
                </span>
              ))}
        </span>
      </React.Fragment>
    ));

  return (
    <Tag ref={containerRef} className={className} style={{ textAlign }}>
      {splitText()}
    </Tag>
  );
}
