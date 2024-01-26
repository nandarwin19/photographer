import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import CircularText from "../../CircularText";
import gsap from "gsap";
import CanvasThree from "./CanvasThree";
import Navbar from "./Navbar";
import { SplitText } from "gsap-trial/SplitText";
import { ScrollTrigger } from "gsap-trial/all";

const Header = () => {
  const circleRef = useRef(null);
  // const textRef = useRef(null);
  // useTextAnimation(textRef);

  useEffect(() => {
    const circle = circleRef.current;

    // Liquid-like mouse movement animation
    const handleMouseMove = (event) => {
      const rect = circle.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const moveX = event.clientX - (centerX + window.pageXOffset);
      const moveY = event.clientY - (centerY + window.pageYOffset);

      gsap.to(circle, {
        x: moveX * 0.12,
        y: moveY * 0.12,
        duration: 2,
        ease: "elastic.out(1.2, 0.2)",
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) + (Math.random() - 0.5)),
          y: gsap.utils.unitize((y) => parseFloat(y) + (Math.random() - 0.5)),
        },
      });
    };

    document.addEventListener("mousemove", handleMouseMove);

    // Define the GSAP animation
    const growAnimation = gsap.to(circle, {
      scale: 2, // Define the scale at which the circle will grow
      duration: 1, // Duration of the animation
      ease: "power2.out", // Easing function for a smooth animation
      paused: true, // Animation is initially paused
    });

    // Use Intersection Observer to trigger the animation on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            growAnimation.reverse(); // Play the animation when the element is in view
          } else {
            growAnimation.play(); // Reverse the animation when the element goes out of view
          }
        });
      },
      { threshold: 0.6 } // Change the threshold value based on when you want the animation to trigger
    );

    // Observe the circle element
    observer.observe(circle);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      observer.unobserve(circle); // Clean up the observer when the component is unmounted
    };
  }, []);

  // useEffect(() => {
  //   const split = new SplitText("#hero-text", {
  //     type: "lines",
  //     linesClass: "lineChildren",
  //   });

  //   gsap.to(split.lines, {
  //     duration: 1,
  //     y: 0,
  //     opacity: 1,
  //     stagger: 0.1,
  //     ease: "power2",
  //   });
  // });
  gsap.registerPlugin(SplitText, ScrollTrigger);
  useEffect(() => {
    let mySplitText = new SplitText(".split", { type: "chars" });
    let chars = mySplitText.chars;

    gsap.from(chars, {
      yPercent: 50,
      stagger: 0.02,
      ease: "back.out",
      duration: 1,
      scrollTrigger: {
        trigger: ".split",
        start: "top 30%",
        markers: false,
      },
    });

    return () => {
      // Cleanup code if necessary
    };
  }, []);

  const { ref: myRef, inView: myElementIsVisible } = useInView();
  // console.log(myRef);
  // console.log(myElementIsVisible);
  return (
    <div className="min-h-screen w-full bg-[#0b0b0b]  overflow-hidden">
      <Navbar visible={myElementIsVisible} myRef={myRef} />

      <motion.div
        initial={{ opacity: 0, y: -70 }}
        animate={
          myElementIsVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -70 }
        }
        exit={{ opacity: 0, y: -70 }}
        ref={myRef}
        className="relative  text-white h-[80vh] "
      >
        <div
          ref={circleRef}
          className="flex bg-[#1a1a1a] rounded-full  mt-10 items-center justify-center left-[50%] -translate-x-1/2  text-center absolute   w-80 h-80"
        ></div>

        <div className=" flex flex-col items-center justify-center left-[50%] -translate-x-1/2  text-center absolute">
          <div className="Iskry text-[80px]">
            <motion.p
              initial={{ opacity: 0, y: 70 }}
              animate={
                myElementIsVisible
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 70 }
              }
              exit={{ opacity: 0, y: 70 }}
              transition={{
                ease: "easeInOut",
                duration: 1,
                delay: 0.2,
              }}
            >
              Power Of
            </motion.p>
          </div>
          <div className="w-82 h-44 flex items-center justify-center">
            <CanvasThree />
          </div>
          <div className="Iskry text-[80px]">
            <motion.p
              initial={{ opacity: 0, y: 70 }}
              animate={
                myElementIsVisible
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 70 }
              }
              exit={{ opacity: 0, y: 70 }}
              transition={{
                ease: "easeInOut",
                duration: 1,
                delay: 0.2,
              }}
            >
              Attraction
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={
            myElementIsVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 70 }
          }
          exit={{ opacity: 0, y: 70 }}
          transition={{
            ease: "easeInOut",
            duration: 1,
            delay: 0.2,
          }}
          ref={myRef}
          className="circularText"
        >
          <CircularText />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Header;
