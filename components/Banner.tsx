import React from "react";

const Banner = () => {
  return (
    <section className="flex flex-col items-center justify-center w-full h-[840px] bg-blue-500 relative ">
      <img src="/himal.png" alt="" className="w-full h-full object-cover" />
      <div className="w-full flex items-center px-8 absolute bottom-10">
        <div className="w-full border-t border-[hsla(0,0%,100%,0.2)] flex justify-between   z-1 pt-8">
          <div className="flex flex-col gap-1 ">
            <p className="font-bold text-[24px] leading-[28px] tracking-[0px] text-[hsla(33,72%,49%,1)] ">
              KARNALI YAKS
            </p>
            <p className="opacity-80 font-light text-[12px] leading-[16px] tracking-[1.2px] text-[hsla(0,0%,100%,1)]">
              KATHMANDU, NEPAL
            </p>
            <p className="opacity-80 font-light text-[12px] leading-[16px] tracking-[1.2px] text-[hsla(0,0%,100%,1)]">
              EMAIL: OFFICIAL@KARNALIYAKS.COM
            </p>
            <p className="opacity-80 font-light text-[12px] leading-[16px] tracking-[1.2px] text-[hsla(0,0%,100%,1)] mt-2">
              © 2026 KARNALI YAKS / ALL RIGHTS RESERVED
            </p>
          </div>

          <div className=" gap-6 flex items-center">
            {["", "", "", ""].map((item, index) => (
              <div
                key={index}
                className="w-[48px] h-[48px] rounded-[100%] bg-[hsla(0,0%,100%,0.2)]"
              ></div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute w-full h-[487.63px] bottom-0 bg-linear-to-b from-[hsla(0,0%,0%,0)] to-[hsla(0,0%,0%,1)]"></div>
      <img
        src="/footer.png"
        alt=""
        className=" w-[1114.89px] h-[700px] absolute bottom-0 right-0 object-contain "
      />
    </section>
  );
};

export default Banner;
