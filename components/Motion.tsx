import React from "react";
import MotionCard from "./ui/MotionCard";
import CardHead from "./ui/CardHead";

const Motion = () => {
  return (
    <div className="flex flex-col w-full lg:p-[64px] p-4 lg:gap-10 gap-4 bg-[hsla(224,64%,33%,1)]">
      <CardHead title="motion" additionals="watch all" />
      <div className="flex flex-col lg:flex-row w-full  gap-10 items-center">
        <MotionCard />
        <div className="w-146 h-92 bg-amber-300 rounded-2xl overflow-hidden hover:border hover:border-[hsla(0,0%,100%,1)] hover:scale-102">
          <img src="/match.jpg" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Motion;
