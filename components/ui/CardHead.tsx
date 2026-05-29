import Link from "next/link";
import React from "react";
type cardHeadProps = {
  title: string;
  additionals: string;
};
const CardHead = ({ title, additionals }: cardHeadProps) => {
  return (
    <div className="w-full flex items-center justify-between ">
      <h2 className="lg-text-[40px] text-2xl leading-[100%] tracking-normal font-light hover:scale-104">
        {title.toUpperCase()}
      </h2>
      <Link
        href={""}
        className="lg:text-[12px] text-[12px] tracking-[1.2px] leading-4 border-b border-[hsla(0,0%,100%,1)] hover:scale-104"
      >
        {additionals.toUpperCase()}
      </Link>
    </div>
  );
};

export default CardHead;
