import React from "react";
import JournalCard from "./ui/JournalCard";
import CardHead from "./ui/CardHead";

const Journal = () => {
  return (
    <div className="w-[1440px] h-[910.5px] p-[64px] flex gap-[40px] flex-col   ">
      <CardHead title="journal" additionals="read all updates"/>
      <div className="w-[1312px] h-[693.5px]  rounded-2xl journals">
        <div
          className="relative row-span-2 overflow-hidden rounded-2xl border  border-[hsla(224,64%,33%,0.5)]
        "
        >
          <img
            src="/npl victory.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 flex flex-col w-full p-4 bg-linear-to-b from-[hsla(0,0%,0%,0)] to-[hsla(0,0%,0%,1)]">
            <p className="text-[hsla(45,93%,47%,1)] text-[14px] tracking-[1.4px] leading-5">
              06 DEC, 2024
            </p>
            <p className="text-[48px] tracking-[-1.2px] leading-[48px] text-[hsla(0,0%,100%,1)]">
              VICTORY FOR KARNALI YAKS WITH 6 WICKETS IN HAND
            </p>
          </div>
        </div>
        <JournalCard
          date="01 NOV, 2024"
          description="OUR EXCEPTIONAL MR. SOMPAL KAMI WILL BE OUR MARQUEE PLAYER!"
          imgUrl="/journal1.jpg"
        />
        <JournalCard
          date="01 NOV, 2024"
          description="MEET THE OG MAN BEHIND THE WICKETS, OUR DIRECTOR/HEAD COACH"
          imgUrl="/journal2.jpg"
        />
      </div>
    </div>
  );
};

export default Journal;
