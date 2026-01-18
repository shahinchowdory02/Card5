import React from "react";
import { MdOutlineArrowOutward } from "react-icons/md";

const ArrowButton = () => {
  return (
    <div className="flex justify-start">
      <button
        className="group
          flex items-center justify-center
          h-14 w-14
          rounded-full
          border border-gray-300
          text-gray-700
          shadow-sm
          transition-all duration-300
          hover:border-blue-600
          hover:bg-blue-600
          hover:text-white
          hover:shadow-lg"
      >
        <MdOutlineArrowOutward
          className="text-2xl
            transition-transform duration-300
            group-hover:translate-x-1
            group-hover:-translate-y-1"
        />
      </button>
    </div>
  );
};

export default ArrowButton;
