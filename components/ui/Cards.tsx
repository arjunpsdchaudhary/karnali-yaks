import React from "react";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import clsx from "clsx";

type props = {
  id: number;
  name: string;
  surname: string;
  role: "Wicket Keeper" | "Bowler" | "BatsMan" | "All-rounder";
  matchesPlayed: number;
  totalRuns: number;
  imageUrl: string;
  selected?: boolean;
};

const Cards = ({
  name,
  surname,
  role,
  matchesPlayed,
  totalRuns,
  imageUrl,
  selected,
}: props) => {
  return (
    <div
      className={twMerge(
        clsx(
          "lg:w-[404.5px] w-[120px] lg:rounded-tl-[16px] rounded-tl-xl rounded-tr-xl rounded-tr-[16px] ",
          selected && "bg-[hsla(0,0%,100%,1)]",
        ),
      )}
    >
      <div className="lg:h-[496.73px] h-[100px] relative overflow-hidden ">
        <img src={imageUrl} alt={imageUrl} className="" />
        {selected && (
          <div className="flex flex-col lg:w-[155.55px] w-[76px] lg:h-[137.31px] h-[70px] absolute lg:top-[35.17px] top-[8px] lg:left-[35.17px] left-1 lg:gap-[25.17px] gap-1 ">
            <div className="flex flex-col">
              <p className="text-[hsla(0,0%,40%,1)] lg:text-[14.07px] text-[4px] tracking-[0px] ">
                MATCHES PLAYED
              </p>
              <p className="font-bold lg:text-[35.17px] text-[12px] tracking-[-0.88px] text-[hsla(225,78%,21%,1)]">
                {matchesPlayed}
              </p>
            </div>
            <div className="flex flex-col  gap-0">
              <p className="text-[hsla(0,0%,40%,1)] lg:text-[14.07px] text-[4px] tracking-[0px]">
                TOTAL RUNS
              </p>
              <p className="text-[hsla(225,78%,21%,1)] lg:text-[35.17px] text-[12px] tracking-[-0.88px] font-bold">
                {totalRuns}
              </p>
            </div>
          </div>
        )}
      </div>
      <div
        className={twMerge(
          clsx(
            "flex justify-between items-center lg:h-[64.1px] h-[32px] border-y-[0.5px] lg:text-[28px] text-[12px] ",
          ),
          selected && "bg-primary",
        )}
      >
        <div className="flex flex-col text-[hsla(35,70%,57%,1)] gap-0 leading-none">
          <p className="font-light  tracking-[1px]">{name.toUpperCase()}</p>
          <p className="font-bold tracking-[-0.5px]">{surname.toUpperCase()}</p>
        </div>
        <p className="lg:text-[18px] text-[8px] leading-none tracking-normal text-[hsla(0,0%,100%,1)]">
          {role}
        </p>
      </div>
    </div>
  );
};

export default Cards;
