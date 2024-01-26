import SocialIcons from "./SocialIcons";
import { IoIosArrowRoundUp } from "react-icons/io";
import { motion } from "framer-motion";

const Contact = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      id="contactSection"
      className="py-12 pb-44 relative h-full overflow-hidden w-full bg-[#f1f1f1] text-[#0b0b0b]"
    >
      <div className="max-container py-12 ">
        <div className="flex relative w-full items-start justify-between">
          <div className="w-2/3 Cameo">
            <p className="text-[5rem] tracking-wider">Let's Capture </p>
            <p className="text-[5rem] tracking-wider text-[#eb0945]">
              Your Vision Together!
            </p>
          </div>
          <div className="w-1/3">
            <p className="text-[30px] Iskry">
              Authentic connections matter. Reach out; we genuinely care about
              you.
            </p>
            <div className=" mt-12">
              <p className="mb-4">Social Links</p>
              <SocialIcons />
            </div>
            <div className="absolute bottom-0 right-0">
              <motion.div
                onClick={scrollToTop}
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
                className="border flex items-center justify-center w-16 h-16  border-[#0b0b0b] hover:border-[#eb0945] rounded-full"
              >
                <IoIosArrowRoundUp className="cursor-pointer text-[#0b0b0b] text-[2rem] " />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
