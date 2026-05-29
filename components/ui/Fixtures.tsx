import React from "react";
import VersusCard from "./VersusCard";
import { CircleArrowLeft, CircleArrowRight } from "lucide-react";

type Props = {
  team1: {
    imageUrl: string;
    runs: number;
    wickets: number;
  };
  team2: {
    imageUrl: string;
    runs: number;
    wickets: number;
  };
  overs: number;
};
const Fixtures = ({ team1, team2, overs }: Props) => {
  return (
    <div className="w-full flex justify-center p-8 lg:p-16 bg-[hsla(224,64%,33%,1)]">
      <div className=" w-screen flex flex-col items-center lg:gap-5 gap-4 relative px-10 ">
        <CircleArrowLeft className="absolute bottom-1/3 left-0 z-100 hover:text-blue-300 hover:scale-104" />
        <CircleArrowRight className="absolute bottom-1/3 right-0 hover:text-blue-300 hover:scale-104" />
        <p className="w-full lg:h-[49px] tracking-[0px] leading-[100%] text-center lg:text-[40px] hover:scale-104">
          FIXTURES
        </p>
        <div className="flex items-center w-[80vw] lg:h-[189.4px] h-[120px] skew-x-[-20deg] rounded-[16px] bg-linear-to-b from-[hsla(46,83%,77%,1)] to-[hsla(33,72%,49%,1)] hover:scale-104">
          <div className="flex items-center w-[80vw] h-[150px] lg:gap-[180px] gap-2 skew-x-[20deg] mx-2 lg:mx-[100px] ">
            <VersusCard overs={overs} {...team1} />
            <div className="flex lg:w-[85.76px] lg:h-[150px] w-[60px] h-[50px] relative ">
              <div className="absolute  left-0 lg:w-[8px] w-[2px] h-full bg-[radial-gradient(ellipse,hsla(36,70%,58%,0),hsla(36,70%,58%,1),hsla(36,100%,38%,1),hsla(36,71%,58%,1),hsla(36,71%,58%,0))] transform rotate-[28deg] origin-center left-1/2 " />
              <p className="absolute font-bold italic lg:text-[54.19px] text-[20px] leading-[100%] tracking-[0px] lg:top-9 top-2">
                V{" "}
                <span className="absolute lg:-right-[10px]  lg:-top-5 -top-2 text-white animate-ping drop-shadow-[0_0_10px_gold] lg:text-[30px] text-[5px] font-extrabold">
                  ✦
                </span>
              </p>
              <p className="absolute lg:bottom-8 bottom-2 right-0 font-bold italic lg:text-[54.19px] text-[20px] leading-[100%] tracking-[0px]">
                S
              </p>
            </div>
            <VersusCard overs={overs} {...team2} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Fixtures;
