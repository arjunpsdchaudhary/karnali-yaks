import React from "react";

const ArchieveCard = () => {
  return (
    <div className="w-full flex flex-col gap-6 ">
      <div className=" lg:h-[628px] rounded-2xl border border-[hsla(224,64%,33%,0.5)]   hover:scale-102 hover:border-white overflow-hidden">
        <img src="/shikhar.jpg" alt="" className="w-full h-full object-cover" />
      </div>
      <p className="font-light text-[20px] leading-[28px] tracking-[0.5px] bottom-0 px-4">
        GABBAR IS HERE
      </p>
    </div>
  );
};

export default ArchieveCard;
