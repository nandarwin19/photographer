// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// //  import ScrollTrigger from "gsap/ScrollTrigger";
// import Lenis from "@studio-freight/lenis";
// import SplitType from "split-type";

// gsap.registerPlugin(ScrollTrigger);

// const TextAnimation = ({ text, id, bgColor, fgColor, ...props }) => {
//   const lenisRef = useRef(null);

//   useEffect(() => {
//     const splitTypes = document.querySelectorAll(`#${id}`);

//     splitTypes.forEach((char, i) => {
//       const text = new SplitType(char, { types: "chars" });

// gsap.fromTo(
//   text.chars,
//   { color: "red", y: -20, scaleY: 0.9 },
//   {
//     y: 0,
//     scaleY: 1,
//     color: "black",
//     duration: 0.3,
//     stagger: 0.02,
//     scrollTrigger: {
//       trigger: char,
//       start: "top 80%",
//       end: "top -50%",
//       scrub: true,
//       markers: false,
//       toggleActions: "play play reverse reverse",
//     },
//         }
//       );
//     });

//     lenisRef.current = new Lenis();

//     const raf = (time) => {
//       lenisRef.current.raf(time);
//       requestAnimationFrame(raf);
//     };

//     requestAnimationFrame(raf);

//     lenisRef.current.on("scroll", (e) => {
//       console.log(e);
//     });

//     return () => {
//       lenisRef.current.off("scroll");
//     };
//   }, [id, bgColor, fgColor]);

//   return (
//     <div id={id} {...props}>
//       {text}
//     </div>
//   );
// };

// export default TextAnimation;

// // const TextAnimation = ({ bgColor, fgColor, children }) => {
// //   const textRef = useRef(null);

// //   useEffect(() => {
// //     const text = new SplitType(textRef.current, { types: "chars" });

// //     gsap.fromTo(
// //       text.chars,
// //       { color: bgColor },
// //       {
// //         color: fgColor,
// //         duration: 0.3,
// //         stagger: 0.02,
// //         scrollTrigger: {
// //           trigger: textRef.current,
// //           start: "top 80%",
// //           end: "top 20%",
// //           scrub: true,
// //           markers: false,
// //           toggleActions: "play play reverse reverse",
// //         },
// //       }
// //     );
// //   }, [bgColor, fgColor]);

// //   return <div ref={textRef}>{children}</div>;
// // };

// // export default TextAnimation;
