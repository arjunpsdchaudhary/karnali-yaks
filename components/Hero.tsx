import React from "react";
import Navbar from "./Navbar";

const Hero = () => {
  return (
    <section className="w-full flex justify-center py-2 lg:px-4 px-2 mt-22 lg:mt-0">
    <div className="flex w-full h-[80vw] lg:h-[98vh]   rounded-[16.18px] relative overflow-hidden">
      <video
        muted
        autoPlay
        playsInline
        loop
        className="object-cover w-full h-full lg:object-cover"
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>

      <div className="flex flex-col gap-0 absolute bottom-0 w-full  px-4  py-1">
        <h1 className=" tracking-wide bg-blend-difference lg:text-8xl text-2xl  bg-linear-to-tr from-yellow-500 to-white font-bold  text-transparent bg-clip-text">
          KARNALIYAKS
        </h1>

        <div
          className="flex justify-between mt-0 border-t-[0.98px] border-[hsla(15, 100%, 100%, 0.2)]
        opacity-80 "
        >
          <p className="text-[10px] lg:text-[16px]">
            A PROUD FRANCHISE OF THE NEPAL PREMIER LEAGUE.
          </p>

          <p className=" lg:text-[24px] text-[10px] bg-linear-to-r from-yellow-500 to-yellow-100  text-transparent bg-clip-text">
            #YAKATTACK
          </p>
        </div>
      </div>
    </div>
    </section>
  );
};

export default Hero;
