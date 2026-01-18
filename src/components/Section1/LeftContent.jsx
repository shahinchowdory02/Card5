import React from "react";

import HeroText from "../Section1/HeroText";
import ArrowButton from "./ArrowButton";

const LeftContent = () => {
  return (
    <div className="h-full w-1/4 flex flex-col justify-between  p-8">
      <HeroText />
      <ArrowButton />
    </div>
  );
};

export default LeftContent;
