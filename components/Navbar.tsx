import Link from "next/link";
import React from "react";
import Logo from "@/public/karnali-yaks-logo.svg";
import Shop from "@/public/shop-logo.svg";
const Navbar = () => {
  return (
    <div
      className="absolute top-0 z-100 flex items-center justify-center   backdrop-blur-[244px] text-[hsla(0, 0%, 100%, 0.1)] fixed lg:text-sm text-[4px] 
    lg:h-[55.47px] lg:w-[1173.33px] w-[98vw] lg:mt-10  rounded-[88px] justify-evenly lg:px-2 px-[2px] lg:py-2 py-[2px] text-[hsla(0, 0%, 100%, 0.1)] lg:gap-10 gap-1"
    >
      {/* // <div className="a h-[55.47px] w-[1173.33px]"> */}
      <div className=" tracking-wide flex py-[11.73px] lg:gap-[39.29px] gap-1 whitespace-nowrap ">
        <Link href="/HOME">HOME</Link>
        <Link href="#ouryaks">OUR YAKS</Link>
        <Link href="/MATCHES">MATCHES</Link>
        <Link href="/STANDINGS">STANDINGS</Link>
      </div>

      <img
        src="/karnali-yaks-logo.svg"
        alt=""
        className="lg:w-[90.14px] lg:h-[100px]  w-4 h-6"
      />

      <div className="tracking-wide flex items-center lg:w-[367.36px] gap-1 w-[160px] lg:gap-[31.29px] whitespace-nowrap">
        <Link href="/NEWS">NEWS</Link>
        <Link href="/VIDEOS">VIDEOS</Link>
        <Link href="/VIDEOS">GALLERY</Link>
        <Link
          href="/SHOP"
          className="flex items-center gap-[7.82px] lg:h-[39.47px] h-[18px] lg:py-[11.73px] lg:px-[23.47px] rounded-[50px] bg-linear-to-b from-[hsla(46,83%,77%,1)] to-[hsla(33,72%,49%,1)]"
        >
          {/* <div className=" px-3 py-6 rounded-xl h-6 w-32 flex justify-center items-center gap-2 text-sm"> */}
          <img src="/shop-logo.svg" alt="" />
          
          <span>SHOP</span>
          {/* </div> */}
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
