import React from "react";

type Props = {};

const TopBackground = (props: Props) => {
  return (
    <div className="absolute w-full max-w-[360px] md:max-w-screen-lg md:h-[656px] top-[188px] md:top-11 left-1/2 -translate-x-1/2 md:overflow-x-hidden z-10 ">
      <div className="w-full h-full relative">
        <div className=" top-0 left-[171px] md:top-28"></div>
      </div>
    </div>
  );
};

export default TopBackground;
