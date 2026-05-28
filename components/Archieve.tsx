import React from "react";
import ArchieveCard from "./ui/ArchieveCard";

const Archieve = () => {
  return (
    <div className="flex flex-col w-full  p-[64px] gap-10 bg-[hsla(0,0%,0%,0.05)] items-around overflow-hidden">
      <div>
        <h2 className="font-light text-[40px] leading-[100%] tracking-[0px] text-[hsla(0,0%,100%,1)] ">
          ARCHIEVE
        </h2>
      </div>
      <div className="flex gap-10 ">
        {["/shikhar.jpg ", "/shikhar.jpg "].map((item, index) => (
          <ArchieveCard key={index} />
        ))}
      </div>
    </div>
  );
};

export default Archieve;
