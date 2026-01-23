import React from "react";
import RightCard from "./RightCard";

const RightContent = (props) => {
  console.log(props.users);

  return (
    <div
      id="right"
      className="h-full flex rounded-4xl gap-10 p-6 w-2/3 
    "
    >
      {props.users.map(function (element, index) {
        return (
          <RightCard
            key={index}
            id={index}
            color={element.color}
            img={element.img}
            tag={element.tag}
          />
        );
      })}
    </div>
  );
};

export default RightContent;
