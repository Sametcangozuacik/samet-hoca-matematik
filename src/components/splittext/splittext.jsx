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

  // from/to her render'da yeni nesne olarak gelir; effect'e bağımlılık yapılırsa
  // animasyon üst bileşen her güncellendiğinde baştan başlar.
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
          stagger: options.delay / 1000, // ms -> sn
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

  // metni harf veya kelime bazlı böl (kelimeler satır sonunda bölünmez)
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
