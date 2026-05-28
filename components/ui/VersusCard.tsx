import React from "react";

type Props = {
  imageUrl: string;
  runs: number;
  wickets: number;
  overs: number;
};
const VersusCard = ({ imageUrl, runs, wickets, overs }: Props) => {
  return (
    <div className="flex items-center w-[325px] h-[127px] gap-[16px] ">
      <div className="w-[40px] h-[40px] lg:w-[127px] lg:h-[127px] overflow-hidden rounded-[100%]  ">
        <img
          src={imageUrl}
          alt="bolts"
          width="127px"
          height="127px"
          className="object-contain"
        />
      </div>
      <div>
        <p className="font-semibold text-xl lg:text-[40px] leading-[100%] tracking-[0px] text-[hsla(225,78%,21%,1)]">
          {runs}/{wickets}
        </p>
        <p className="lg:text-[24px] leading-[100%] tracking-[0px] ">
          ({overs} overs)
        </p>
      </div>
    </div>
  );
};

export default VersusCard;
