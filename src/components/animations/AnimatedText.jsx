import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import SplitType from "split-type";
import { ScrollTrigger } from "gsap/all";

const AnimatedText = ({ children, bgColor, fgColor }) => {
  const textRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const revealTypes = textRef.current;

    const text = new SplitType(revealTypes, { types: "chars" });

    gsap.fromTo(
      text.chars,
      {
        color: bgColor,
      },
      {
        color: fgColor,
        duration: 0.3,
        stagger: 0.02,
        scrollTrigger: {
          trigger: revealTypes,
          //   start: "top 80%",
          //   end: "top 20%",
          scrub: true,
          markers: true,
          toggleActions: "play play reverse reverse",
        },
      }
    );
  }, [bgColor, fgColor]);

  return (
    <p ref={textRef} className="reveal-type">
      {children}
    </p>
  );
};

export default AnimatedText;
