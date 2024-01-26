import TextCartoon from "./animations/TextCartoon";

const Preloader = () => {
  const text = "Photographer".split("");
  return (
    <div className="min-h-screen text-[#0b0b0b] w-full bg-[#f0f0f0]">
      <div className="flex h-full w-full absolute flex-col items-center justify-center gap-1">
        <div className="flex z-50">
          {text.map((letter, index) => (
            <TextCartoon key={index}>
              {letter === " " ? "\u00A0" : letter}
            </TextCartoon>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Preloader;
