import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import galleries from "../utils/Constant";
import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";

// Assuming your existing cursor styles are defined in 'style.css'

const Works = ({ mouseLeave, mouseEnter }) => {
  const { ref: myRef, inView: myElementIsVisible } = useInView();
  // console.log(myRef);
  // console.log(myElementIsVisible);

  return (
    <div
      id="workSection"
      className=" text-white h-full w-screen py-12 bg-[#0b0b0b]"
    >
      <div className="max-container py-12">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={
            myElementIsVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }
          }
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: "spring", delay: 0.01 }}
          ref={myRef}
          className="flex items-center gap-1 my-20"
        >
          <FaLongArrowAltRight />
          <p>photographs</p>
        </motion.div>

        <AnimatePresence exitBeforeEnter={false}>
          <div className="grid grid-cols-3 w-full Iskry">
            {galleries.map((gallery) => (
              <Link to={`/${gallery.id}`} key={gallery.id}>
                <motion.div
                  style={{ marginTop: `${gallery.mt}rem` }}
                  className={`w-[400px] h-full cursor-pointer overflow-hidden  opacity-70 hover:opacity-100 duration-500 `}
                  key={gallery.id}
                  onMouseEnter={mouseEnter}
                  onMouseLeave={mouseLeave}
                >
                  <div className="h-[450px] overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", delay: 0.02 }}
                      src={gallery.img}
                      alt={gallery.name}
                      className=" object-cover w-full h-full"
                    />
                  </div>
                  <div className="my-2">
                    <p className="font-bold">{gallery.name}</p>
                    <p className="">{gallery.des}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Works;
