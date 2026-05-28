import Link from "next/link";
import React from "react";
type cardHeadProps = {
  title: string;
  additionals: string;
};
const CardHead = ({ title, additionals }: cardHeadProps) => {
  return (
    <div className="w-full flex items-center justify-between ">
      <h2 className="text-[40px] leading-[100%] tracking-[0px] font-light">
        {title.toUpperCase()}
      </h2>
      <Link
        href={""}
        className="text-[12px] tracking-[1.2px] leading-4 border-b border-[hsla(0,0%,100%,1)] "
      >
        {additionals.toUpperCase()}
      </Link>
    </div>
  );
};

export default CardHead;
