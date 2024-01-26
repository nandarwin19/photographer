import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import galleries from "../utils/Constant";
import Contact from "../contact/Contact";

const CurrentImage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const galleryItem = galleries.find((item) => item.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const goBack = () => {
    navigate(-1);
  };

  if (!galleryItem) {
    return (
      <div className="bg-[#f0f0f0] w-full min-h-screen">Image not found</div>
    );
  }

  return (
    <div className="bg-[#f0f0f0] w-full min-h-screen">
      <div>
        <p
          onClick={goBack}
          className="p-8 uppercase cursor-pointer underline text-[1.2rem]"
        >
          Back to home
        </p>
        <div className="pt-[20vh]">
          <h2 className="text-center Cameo text-[5rem] text-[#0b0b0b]">
            {galleryItem.name}
          </h2>
        </div>
        <div className="w-full h-full ">
          <img
            src={galleryItem.img}
            alt={galleryItem.name}
            className="w-full object-cover h-full"
            style={{
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
              maxWidth: "100%",
              height: "auto",
            }}
          />
        </div>
        <Contact />
      </div>
    </div>
  );
};

export default CurrentImage;
