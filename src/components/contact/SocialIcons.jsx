import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTelegramPlane, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const CircleAnimation = ({ children }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.15, rotate: [0, -10, 10, -10, 10, 0] }}
      transition={{ duration: 0.5 }}
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginRight: "10px",
      }}
    >
      {children}
    </motion.div>
  );
};

const SocialIcons = () => {
  return (
    <div className="flex items-center justify-start gap-2">
      <CircleAnimation>
        <a
          href="https://www.facebook.com/iamnandarwin"
          className="text-black p-2 w-8 h-8 bg-white hover:bg-[#eb0945]  hover:text-white duration-100 rounded-full"
        >
          <FaFacebookF />
        </a>
      </CircleAnimation>
      <CircleAnimation>
        <a
          href="https://t.me/nwin2004"
          className="text-black p-2 w-8 h-8 bg-white hover:bg-[#eb0945]  hover:text-white duration-100 rounded-full"
        >
          <FaTelegramPlane />
        </a>
      </CircleAnimation>
      <CircleAnimation>
        <a
          href="tel:+959459026367"
          className="text-black p-2 w-8 h-8 bg-white hover:bg-[#eb0945]  hover:text-white duration-100 rounded-full"
        >
          <FaPhoneAlt />
        </a>
      </CircleAnimation>
      <CircleAnimation>
        <a
          href="mailto:nwin21210@gmail.com"
          className="text-black p-2 w-8 h-8 bg-white hover:bg-[#eb0945]  hover:text-white duration-100 rounded-full"
        >
          <MdEmail />
        </a>
      </CircleAnimation>
    </div>
  );
};

export default SocialIcons;
