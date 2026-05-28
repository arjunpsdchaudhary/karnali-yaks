"use client";
import { CircleArrowLeft, CircleArrowRight } from "lucide-react";
import React, { useState } from "react";
import Cards from "./ui/Cards";
import { twMerge } from "tailwind-merge";
import clsx from "clsx";

const OurYaks = () => {
  type Player = {
    id: number;
    name: string;
    surname: string;
    role: "Wicket Keeper" | "Bowler" | "BatsMan" | "All-rounder";
    matchesPlayed: number;
    totalRuns: number;
    imageUrl: string;
    selected?: boolean;
  };
  const players: Player[] = [
    {
      id: 1,
      name: "deepak",
      surname: "dumre",
      role: "Wicket Keeper",
      matchesPlayed: 0,
      totalRuns: 0,
      imageUrl: "/deepak.png",
    },
    {
      id: 2,
      name: "deepak",
      surname: "dumre",
      role: "Wicket Keeper",
      matchesPlayed: 60,
      totalRuns: 0,
      imageUrl: "/arjun.png",
    },
    {
      id: 3,
      name: "helo",
      surname: "dumre",
      role: "Wicket Keeper",
      matchesPlayed: 0,
      totalRuns: 0,
      imageUrl: "/nandan.png",
    },
    {
      id: 4,
      name: "man",
      surname: "dumre",
      role: "Wicket Keeper",
      matchesPlayed: 0,
      totalRuns: 0,
      imageUrl: "/arjun.png",
    },
  ];
  const [selectedPlayerId, setSelectedPlayerId] = useState<number>(2);
  const [index, setIndex] = useState<number>(0);

  const nextPlayer = () => {
    setSelectedPlayerId((prev) => prev + 1);
    setIndex(Math.floor(selectedPlayerId / 3));
    console.log(index);
  };

  const previousPlayer = () => {
    setSelectedPlayerId((prev) => prev - 1);
    setIndex(Math.floor(selectedPlayerId / 3));
  };

  return (
    <div className="w-full flex justify-center p-20">
      <div
        className="w-[96vw] lg:w-[88vw]  gap-10  overflow-hidden"
        id="ouryaks"
      >
        <div className="flex justify-between ">
          <p className="font-sans lg:text-[40px] text-[20px] tracking-[0px] capitalize">
            OUR YAKS
          </p>
          <div className="flex lg:w-[93.33px] w-[46px] lg:h-10 h-5 lg:gap-[13.33px] gap-[6px]">
            <CircleArrowLeft
              size={40}
              onClick={() => selectedPlayerId > 1 && previousPlayer()}
              className={twMerge(clsx(selectedPlayerId <= 1 && "opacity-40"))}
            />
            <CircleArrowRight
              size={40}
              onClick={() => selectedPlayerId < players.length && nextPlayer()}
              className={twMerge(
                clsx(selectedPlayerId >= players.length && "opacity-40"),
              )}
            />
          </div>
        </div>

        <div
          className={twMerge(
            clsx(
              "flex w-full lg:gap-[49.24px] gap-[25px]",
              `-translate-x-[${index * 33}%]`,
            ),
          )}
        >
          {players.map((player) => (
            <div key={player.id} onClick={() => setSelectedPlayerId(player.id)}>
              <Cards {...player} selected={selectedPlayerId === player.id} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurYaks;
