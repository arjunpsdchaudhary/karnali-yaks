import React from "react";

function MotionCard() {
  return (
    <div className="w-full rounded-[24px] border border-[hsla(0,0%,100%,1)] overflow-hidden hover:scale-104">
      <img
        src="/yaks.jpg"
        alt=""
        className="w-full h-full object-center scale-120 scale-y-140 "
      />
    </div>
  );
}

export default MotionCard;
