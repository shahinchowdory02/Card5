import React from "react";

import { FaArrowRight } from "react-icons/fa";
const RightCardContent = () => {
  return (
    <div>
      <div className="absolute w-full h-full  top-0 left-0 rounded-4xl p-10 flex flex-col justify-between ">
        <h2 className="bg-white rounded-full w-12 h-12 flex justify-center items-center text-2xl font-semibold mb-4">
          1
        </h2>
        <div>
          <p className="text-white mb-6">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id odio
            porro illum alias praesentium ab voluptates, minima enim earum sunt.
          </p>
          <div>
            <button className="bg-blue-600  font-medium rounded-full px-8 py-2 text-white mr-4">
              Satisfied
            </button>
            <button className="bg-blue-600 text-white font-medium rounded-full px-3 py-3 mt-4  mr-4 ">
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
