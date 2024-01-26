import { motion } from "framer-motion";
import { useState } from "react";
import { FaLongArrowAltRight } from "react-icons/fa";

const Navbar = ({ visible, myRef }) => {
  const [hover, setHover] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 70 }}
      exit={{ opacity: 0, y: 70 }}
      transition={{
        ease: "easeInOut",
        duration: 1,
        delay: 0.2,
      }}
      ref={myRef}
      className="flex justify-between text-white mt-8 max-container"
    >
      <div className="flex gap-2 font-extrabold ">
        <div className="flex gap-1">
          <p className="text-xl">N</p>

          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut",
            }}
            className=" w-2 h-2 mt-[14px] rounded-full bg-[#eb0945]"
          ></motion.div>
        </div>
      </div>
      <nav className="flex gap-4 text-sm tracking-wider text-white/80">
        Focus & Frame
      </nav>
      <nav className="flex flex-col text-sm gap-4 text-white/90">
        <NavItem text="WORK" targetId="workSection" />
        <NavItem text="ABOUT" targetId="aboutSection" />
        <NavItem text="CONTACT" targetId="contactSection" />
      </nav>
    </motion.div>
  );
};

const NavItem = ({ text, targetId }) => {
  const handleClick = () => {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.li
      className="flex items-center justify-start gap-2 group"
      whileHover={{ opacity: 1, x: 0 }}
      initial={{ opacity: 0.8, x: -10 }}
      transition={{ type: "spring", delay: 0.1 }}
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      <FaLongArrowAltRight className="invisible group-hover:visible" />
      {text}
    </motion.li>
  );
};

export default Navbar;
