import React from "react";

import { FaArrowRight } from "react-icons/fa";

const RightCardContent = (props) => {
  return (
    <div>
      <div className="absolute inset-0 rounded-4xl p-10 flex flex-col justify-between ">
        <spen
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white
          text-2xl font-semibolds"
        >
          {props.id + 1}
        </spen>

        <div>
          <p className="mb-6 text-white leading-relaxed">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id odio
            porro illum alias praesentium ab voluptates, minima enim earum sunt.
          </p>
          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              style={{ backgroundColor: props.color }}
              type="button"
              className="rounded-full  px-8 py-2 font-medium text-white transition hover:bg-blue-700"
            >
              {props.tag}
            </button>

            <button
              style={{ backgroundColor: props.color }}
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full  text-white transition hover:bg-blue-700"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
