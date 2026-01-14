import React from "react";
import { MdOutlineArrowOutward } from "react-icons/md";
const Arrow = () => {
  return (
    <div>
      <div className="flex justify-start">
        <button
          className="group
            flex items-center justify-center
            w-14 h-14
            rounded-full
            border border-gray-300
            text-gray-700
            hover:bg-blue-600
            hover:text-white
            hover:border-blue-600
            transition-all duration-300
            shadow-sm hover:shadow-lg"
        >
          <MdOutlineArrowOutward
            className="text-2xl
              transition-transform duration-300
              group-hover:translate-x-1
              group-hover:-translate-y-1"
          />
        </button>
      </div>
    </div>
  );
};

export default Arrow;
