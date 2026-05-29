import React from "react";
import JournalCard from "./ui/JournalCard";
import CardHead from "./ui/CardHead";
import { section } from "framer-motion/client";

const Journal = () => {
  return (
   <section className="w-full lg:p-16 p-4 flex flex-col items-center justify-center gap-6">
  <CardHead title="journal" additionals="read all updates" />

  {/* Layout */}
  <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4">

    {/* Left Side  */}
    <div
      className="
        relative overflow-hidden rounded-2xl
        border border-[hsla(224,64%,33%,0.5)]
        lg:col-span-2
        h-[420px] lg:h-full
         hover:scale-102 hover:border-white
      "
    >
      <img
        src="/npl victory.jpg"
        alt=""
        className="w-full h-full object-cover "
      />

      <div
        className="
          absolute inset-0
          flex flex-col justify-end
          p-4 lg:p-8
          bg-linear-to-b
          from-[hsla(0,0%,0%,0)]
          to-[hsla(0,0%,0%,1)]
          
        "
      >
        <p className="text-[hsla(45,93%,47%,1)] text-[14px] tracking-[1.4px] leading-5">
          06 DEC, 2024
        </p>

        <p className="lg:text-[48px] text-[28px] tracking-[-1.2px] leading-tight text-white max-w-3xl">
          VICTORY FOR KARNALI YAKS WITH 6 WICKETS IN HAND
        </p>
      </div>
    </div>

    {/* Right Side - Journal Cards */}
    <div className="flex flex-col gap-4">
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
</section>
    // <div className="w-full h-full lg:p-16 p-8 bg-amber-200 flex gap-10 flex-col justify-center items-center  ">
    //   <CardHead title="journal" additionals="read all updates" />
    //   <div className=" w-full  flex flex-col lg:grid lg:w-328 lg:h-[693.5px]   rounded-2xl journals p-4 bg-green-300">
    //     <div
    //       className=" w-fit relative lg:row-span-2 overflow-hidden rounded-2xl border  border-[hsla(224,64%,33%,0.5)]
    //     "
    //     >
    //       <img
    //         src="/npl victory.jpg"
    //         alt=""
    //         className="w-[420px] h-full object-cover"
    //       />
    //       <div className="absolute bottom-0 flex flex-col p-4 bg-linear-to-b from-[hsla(0,0%,0%,0)] to-[hsla(0,0%,0%,1)]">
    //         <p className="text-[hsla(45,93%,47%,1)] text-[14px] tracking-[1.4px] leading-5">
    //           06 DEC, 2024
    //         </p>
    //         <p className="lg:text-[48px] tracking-[-1.2px] leading-[48px] text-[hsla(0,0%,100%,1)]">
    //           VICTORY FOR KARNALI YAKS WITH 6 WICKETS IN HAND
    //         </p>
    //       </div>
    //     </div>
    //     <JournalCard
    //       date="01 NOV, 2024"
    //       description="OUR EXCEPTIONAL MR. SOMPAL KAMI WILL BE OUR MARQUEE PLAYER!"
    //       imgUrl="/journal1.jpg"
    //     />
    //     <JournalCard
    //       date="01 NOV, 2024"
    //       description="MEET THE OG MAN BEHIND THE WICKETS, OUR DIRECTOR/HEAD COACH"
    //       imgUrl="/journal2.jpg"
    //     />
    //   </div>
    // </div>
  );
};

export default Journal;
