const CircularText = () => {
  const text = "Scroll Down • Scroll Down •";
  const chars = text.split("");

  return (
    <div className="circle">
      {chars.map((char, i) => (
        <span
          key={i}
          style={{ transform: `rotate(${i * 13.2}deg)` }}
          className="circle-text uppercase text-sm "
        >
          {char}
        </span>
      ))}
      <h1 className=" text-2xl">☆</h1>
    </div>
  );
};

export default CircularText;
