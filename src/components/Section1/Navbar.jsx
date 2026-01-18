import React from "react";

const Navbar = () => {
  return (
    <div
      className="flex w-full items-center justify-between border-b border-gray-100 px-6
      py-5 md:px-16"
    >
      {/* Title Badge */}
      <h4 className="inline-flex items-center rounded-full bg-white px-5 py-2 text-sm font-semibold tracking-wide text-gray-800 shadow-sm ring-1 ring-gray-200">
        Target Audience
      </h4>

      {/* Action Button */}
      <button
        type="button"
        className="rounded-full bg-gray-100 px-6 py-2 text-xs font-semibold uppercase tracking-wider text-gray-800 transition-colors duration-200 hover:bg-gray-200"
      >
        Digital Banking Platform
      </button>
    </div>
  );
};

export default Navbar;
