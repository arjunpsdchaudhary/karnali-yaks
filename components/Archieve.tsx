import React from "react";
import ArchieveCard from "./ui/ArchieveCard";
import CardHead from "./ui/CardHead";

const Archieve = () => {
  return (
    <div className="flex flex-col w-full  lg:p-[64px] p-4 py-8 gap-10 bg-[hsla(0,0%,0%,0.05)] items-around overflow-hidden">
      
      <CardHead title={"archieve"} additionals={"all archieves"}/>
      
      <div className="flex gap-10 flex-col lg:flex-row ">
        {["/shikhar.jpg ", "/shikhar.jpg "].map((item, index) => (
          <ArchieveCard key={index} />
        ))}
      </div>
    </div>
  );
};

export default Archieve;
