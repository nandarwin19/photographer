import { useRef } from "react";

const About = () => {
  const textRef = useRef();

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-[#0b0b0b]">
      <div className="bg-[#f1f1f1] rounded-tl-[3rem] rounded-tr-[3rem]">
        <div className=" mx-auto max-w-[1400px] sm:py-5 py-3">
          <div className="text-[3rem] Cameo my-8 uppercase">
            <p className=" mt-8">Framing life's tales,</p>
            <p
              ref={textRef}
              className="reveal-type"
              data-bg-color="#000"
              data-fg-color="#fff"
            >
              capturing emotions through my lens.
            </p>
            <p>
              Your <span className="text-[#eb0945]">moments</span>, my{" "}
              <span className="text-[#eb0945]">arts</span>.
            </p>
          </div>
          <div className="flex pb-16">
            <img
              src="/images/hero.jpg"
              alt=""
              className="w-1/3 h-[300px] object-cover"
            />
            <img
              src="/images/img13.jpg"
              alt=""
              className="w-1/3 h-[300px] object-cover"
            />
            <img
              src="/images/img14.jpg"
              alt=""
              className="w-1/3 h-[300px] object-cover"
            />
          </div>
          <div className="w-full h-[2px] mb-12 bg-zinc-500"></div>
        </div>
      </div>
    </div>
  );
};

export default About;
