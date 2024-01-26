import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap-trial/ScrollTrigger";
import SplitText from "gsap-trial/SplitText";

import { useEffect, useRef } from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import { useInView } from "react-intersection-observer";

const Me = () => {
  const { ref: myRef, inView: myElementIsVisible } = useInView();

  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const mySplitText = new SplitText(textRef.current, {
              type: "chars",
            });
            const chars = mySplitText.chars;

            // gsap.from(chars, {
            //   yPercent: 150,
            //   stagger: 0.02,
            //   ease: "back.out",
            //   duration: 1,
            // });
            gsap.fromTo(
              chars,
              { scaleY: 0, color: "gray", y: -10 },
              {
                y: 0,
                scaleY: 1,
                color: "black",
                duration: 0.3,
                stagger: 0.02,
                scrollTrigger: {
                  trigger: chars,
                  start: "top 80%",
                  end: "top -50%",
                  scrub: true,
                  markers: false,
                  toggleActions: "play play reverse reverse",
                },
              }
            );

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(textRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      id="aboutSection"
      className="h-full w-full -mt-12  bg-[#f1f1f1] text-[#0b0b0b]"
    >
      <div className="max-container">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={
            myElementIsVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }
          }
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: "spring", delay: 0.01 }}
          ref={myRef}
          className="flex items-center gap-1 mt-10"
        >
          <FaLongArrowAltRight />
          <p>about-me</p>
        </motion.div>
        <div ref={myRef} className="flex flex-col items-center gap-1  mb-12">
          <p
            ref={textRef}
            style={{ whiteSpace: "wrap" }}
            className="split text-[5rem] text-[#0f0f0f]"
          >
            Hey there! I'm nwin, a 19-year-old photographer who discovered the
            magic of capturing moments right after finishing high school in
            2021. With a keen eye for detail, I've been on a journey of
            storytelling through my lens. Honestly, I just love taking cool
            photos!
          </p>
        </div>
      </div>
      <div className="w-full mt-12 h-[2px] bg-zinc-500"></div>
    </div>
  );
};

export default Me;
