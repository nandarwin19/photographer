// import { useEffect, useRef, useState } from "react";
// import TweenMax from "gsap/gsap-core";
// import { GoArrowDownRight } from "react-icons/go";
// import { motion } from "framer-motion";
// import Preloader from "./Preloader";
// import { AnimatePresence } from "framer-motion";
// import Works from "./works/Works";
// import Header from "./Header";
// import About from "./About";
// import Contact from "./Contact/Contact";
// import Me from "./Me/Me";

// export default function Body() {
//   const cursorRef = useRef(null);
//   const followerRef = useRef(null);
//   const imageTextRef = useRef(null);
//   const [preloader, setPreloader] = useState(true);

//   useEffect(() => {
//     const cursor = cursorRef.current;
//     const follower = followerRef.current;

//     var posX = 0,
//       posY = 0,
//       mouseX = 0,
//       mouseY = 0;

//     TweenMax.to({}, 0.016, {
//       repeat: -1,
//       onRepeat: function () {
//         posX += (mouseX - posX) / 9;
//         posY += (mouseY - posY) / 9;

//         TweenMax.set(follower, {
//           css: {
//             left: posX - 20,
//             top: posY - 20,
//           },
//         });

//         TweenMax.set(cursor, {
//           css: {
//             left: mouseX,
//             top: mouseY,
//           },
//         });
//       },
//     });

//     document.onmousemove = function (e) {
//       mouseX = e.pageX;
//       mouseY = e.pageY;
//     };

//     // Check if the preloader has been shown before
//     const preloaderShownBefore = localStorage.getItem("preloaderShown");
//     if (preloaderShownBefore) {
//       setPreloader(false);
//     } else {
//       // Set the flag in local storage to indicate that the preloader has been shown
//       localStorage.setItem("preloaderShown", "true");
//     }
//   }, []);

//   const handleImageMouseEnter = () => {
//     cursorRef.current.classList.add("active");
//     followerRef.current.classList.add("active");
//     imageTextRef.current.style.display = "block";
//   };

//   const handleImageMouseLeave = () => {
//     cursorRef.current.classList.remove("active");
//     followerRef.current.classList.remove("active");
//     imageTextRef.current.style.display = "none";
//   };

//   return (
//     <>
//       <div ref={cursorRef} className="relative  cursor">
//         <div ref={imageTextRef} className="cursor-text">
//           <GoArrowDownRight />
//         </div>
//       </div>
//       <div ref={followerRef} className="cursor-follower"></div>

//       <AnimatePresence exitBeforeEnter={false}>
//         <div>
//           <Header />
//           <Works
//             mouseLeave={handleImageMouseLeave}
//             mouseEnter={handleImageMouseEnter}
//           />
//           <About />
//           <Me />
//           <Contact />
//         </div>
//       </AnimatePresence>
//     </>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion"; // Import motion from Framer Motion
import { GoArrowDownRight } from "react-icons/go";
import Preloader from "./Preloader";
import { AnimatePresence } from "framer-motion";
import Works from "./works/Works";

import About from "./works/About";
import Contact from "./contact/Contact";
import Me from "./me/Me";
import Hero from "./hero/Hero";

export default function Body() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const imageTextRef = useRef(null);
  const [preloader, setPreloader] = useState(true);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    let posX = 0,
      posY = 0,
      mouseX = 0,
      mouseY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.pageX;
      mouseY = e.pageY;
    };

    const updateCursor = () => {
      posX += (mouseX - posX) / 9;
      posY += (mouseY - posY) / 9;

      follower.style.left = `${posX - 20}px`;
      follower.style.top = `${posY - 20}px`;

      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    };

    document.addEventListener("mousemove", handleMouseMove);

    const animationLoop = () => {
      updateCursor();
      requestAnimationFrame(animationLoop);
    };

    animationLoop();

    // // Check if the preloader has been shown before
    // const preloaderShownBefore = localStorage.getItem("preloaderShown");
    // if (preloaderShownBefore) {
    //   setPreloader(false);
    // } else {
    //   // Set the flag in local storage to indicate that the preloader has been shown
    //   localStorage.setItem("preloaderShown", "true");
    // }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove); // Cleanup function to remove event listener
    };
  }, []);

  const handleImageMouseEnter = () => {
    cursorRef.current.classList.add("active");
    followerRef.current.classList.add("active");
    imageTextRef.current.style.display = "block";
  };

  const handleImageMouseLeave = () => {
    cursorRef.current.classList.remove("active");
    followerRef.current.classList.remove("active");
    imageTextRef.current.style.display = "none";
  };

  // useEffect(() => {
  //   const preloaderTimeout = setTimeout(() => {
  //     setPreloader(false);
  //   }, 3000);
  //   return () => clearTimeout(preloaderTimeout);
  // }, []);

  return (
    <>
      <div ref={cursorRef} className="relative cursor">
        <div ref={imageTextRef} className="cursor-text">
          <GoArrowDownRight />
        </div>
      </div>
      <div ref={followerRef} className="cursor-follower"></div>

      <AnimatePresence exitBeforeEnter={false}>
        {/* {preloader ? (
          <motion.div
            key="preloader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Preloader />
          </motion.div>
        ) : ( */}
        <div>
          <Hero />

          <Works
            mouseLeave={handleImageMouseLeave}
            mouseEnter={handleImageMouseEnter}
          />
          <About />
          <Me />
          <Contact />
        </div>
      </AnimatePresence>
    </>
  );
}
