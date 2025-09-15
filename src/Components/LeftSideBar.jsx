import React from "react";
import { FaBoxOpen } from "react-icons/fa";
import { TfiGallery } from "react-icons/tfi";
import { TbCarouselHorizontal } from "react-icons/tb";
import { TbCategoryPlus } from "react-icons/tb";
import { useNavigate } from "react-router-dom";

const LeftSideBar = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="w-56 h-screen bg-gradient-to-b from-blue-600 via-blue-700 to-blue-800 flex flex-col items-center justify-center">
        <button
          onClick={() => navigate("/carousel")}
          className="w-full py-4 hover:bg-white text-white hover:text-blue-700 flex flex-col items-center justify-center leading-4 cursor-pointer"
        >
          <TbCarouselHorizontal className="size-14" />
          <span className="text-lg">Carousel</span>
        </button>

        <button
          onClick={() => navigate("/gallery")}
          className="w-full py-4 hover:bg-white text-white hover:text-blue-700 flex flex-col items-center justify-center leading-4 cursor-pointer"
        >
          <TfiGallery className="size-14" />
          <span className="text-lg">Gallery</span>
        </button>

        <button
          onClick={() => navigate("/product")}
          className="w-full py-4 hover:bg-white text-white hover:text-blue-700 flex flex-col items-center justify-center leading-4 cursor-pointer"
        >
          <FaBoxOpen className="size-14" />
          <span className="text-lg">Product</span>
        </button>
        <button
          onClick={() => navigate("/category")}
          className="w-full py-4 hover:bg-white text-white hover:text-blue-700 flex flex-col items-center justify-center leading-4 cursor-pointer"
        >
          <TbCategoryPlus className="size-14" />
          <span className="text-lg">Category</span>
        </button>
      </div>
    </>
  );
};

export default LeftSideBar;
