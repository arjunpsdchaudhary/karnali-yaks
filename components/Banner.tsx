import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram, FaTiktok, FaTwitter, FaYoutube } from "react-icons/fa6";

const Banner = () => {
  return (
    <section className="flex flex-col items-center justify-center w-full lg:h-210 h-104 bg-blue-500 relative ">
      <img src="/himal.png" alt="" className="w-full h-full object-cover" />
      <div className="w-full flex items-center p-2 absolute  bottom-0 gap-4">
        <div className="w-full border-t border-[hsla(0,0%,100%,0.2)] flex justify-between flex-col lg:flex-row gap-2  z-1 lg:pt-4">
          <div className="flex flex-col gap-1 ">
            <p className="font-bold lg:text-[24px]  tracking-normal text-[hsla(33,72%,49%,1)] ">
              KARNALI YAKS
            </p>
            <p className="opacity-80 font-light lg:text-[12px] text-[10px]  tracking-[1.2px] text-[hsla(0,0%,100%,1)]">
              KATHMANDU, NEPAL
            </p>
            <p className="opacity-80 font-light lg:text-[12px] text-[10px]  tracking-[1.2px] text-[hsla(0,0%,100%,1)]">
              EMAIL: OFFICIAL@KARNALIYAKS.COM
            </p>
            <p className="opacity-80 font-light lg:text-[12px] text-[10px] tracking-[1.2px] text-[hsla(0,0%,100%,1)] mt-1">
              © 2026 KARNALI YAKS / ALL RIGHTS RESERVED
            </p>
          </div>

          <div className=" lg:gap-6 gap-2 flex items-center">
            <FaFacebook className="lg:w-12 p-1 lg:p-2 lg:h-12 w-8 h-8 rounded-[100%] bg-[hsla(0,0%,100%,0.2)]" />
            <FaYoutube className="lg:w-12  p-1 lg:p-2 lg:h-12 w-8 h-8 rounded-[100%] bg-[hsla(0,0%,100%,0.2)]" />
            <FaInstagram className="lg:w-12  p-1  lg:p-2 lg:h-12 w-8 h-8 rounded-[100%] bg-[hsla(0,0%,100%,0.2)]" />
            <FaTiktok className="lg:w-12  p-1  lg:p-2 lg:h-12 w-8 h-8 rounded-[100%] bg-[hsla(0,0%,100%,0.2)]" />
            <FaTwitter className="lg:w-12  p-1 lg:p-2 lg:h-12 w-8 h-8 rounded-[100%] bg-[hsla(0,0%,100%,0.2)]" />
          </div>
        </div>
      </div>
      <div className="absolute w-full h-[487.63px] bottom-0 bg-linear-to-b from-[hsla(0,0%,0%,0)] to-[hsla(0,0%,0%,1)]"></div>
      <img
        src="/footer.png"
        alt=""
        className=" lg:w-[1114.89px] lg:h-175 w-95 h-96   absolute bottom-0 right-0 object-contain "
      />
    </section>
  );
};

export default Banner;
