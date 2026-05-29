"use client";
import clsx from "clsx";
import React, { useState } from "react";
import { twMerge } from "tailwind-merge";

const Standings = () => {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <div className=" flex flex-col w-full  lg:gap-10 p-4 lg:p-[64px]">
      <div className=" w-full lg:gap-8 gap-2 flex flex-col">
        <div className="flex justify-center ">
          <p className="lg:text-[40px] text-[20px] font-light hover:scale-104">STANDINGS</p>
        </div>
        <table className="w-full rounded-[16px] bg-[hsla(224,64%,33%,1)] text-[hsla(0,0%,100%,1)]">
          <thead className=" border-b-[2px] border-[hsla(0,0%,100%,1)]">
            <tr className="lg:h-[65px] h-[30px] lg:py-[25px] py-[12px] lg:px-[16px] px-[8px] text-[8px] lg:text-[12px] hover:scale-104">
              <th className="lg:w-[432px]">TEAM</th>
              <th>PLAYED</th>
              <th>WON</th>
              <th>TIED</th>
              <th>LOST</th>
              <th>POINTS</th>
              <th>NPR</th>
              <th>FORM</th>
            </tr>
          </thead>

          <tbody >
            {["", "", "", ""].map((standing, index) => (
              <tr
                className={twMerge(
                  clsx(
                    "w-full   border-[hsla(225,78%,21%,1)] border-b-[1px] text-[6px] lg:text-[20px] hover:scale-102 hover:bg-yellow-300",
                    selected == index &&
                      "bg-[hsla(45,93%,47%,0.1)] text-[hsla(45,93%,47%,1)]",
                  ),
                )}
                key={index}
                onClick={() => setSelected(index)}
              >
                <td className="lg:py-[24px] py-[12px] lg:px-[16px] px-[8px] lg:gap-[16px] gap-[8px] flex items-center justify-center ">
                  <img
                    src="/image.png"
                    alt=""
                    className="rounded-[50%] w-[16px] lg:w-[32px] lg:w-[32px]"
                  />
                  <p className="lg:text-[20px] text-[6px]">
                    SUDUR PASCHIM ROYALS
                  </p>
                </td>

                <td className="lg:p-[24px] p-[12px] text-center">7</td>
                <td className="lg:p-[24px] p-[12px] text-center">6</td>
                <td className="lg:p-[24px] p-[12px] text-center">0</td>
                <td className="lg:p-[24px] p-[12px] text-center">1</td>
                <td className="lg:p-[24px] p-[12px] text-center">12</td>
                <td className="lg:p-[24px] p-[12px] text-center">2087</td>
                <td className="flex justify-center">
                  <div className="flex gap-[4px] ">
                    {["L", "W", "W", "L"].map((form, index) => (
                      <div
                        className={twMerge(
                          clsx(
                            " flex justify-center items-center lg:w-[24px] w-[12px] lg:h-[24px] h-[12px] rounded-[100%] bg-[hsla(144,100%,39%,1)] text-[hsla(224,64%,33%,1)]",
                            form === "L" &&
                              "bg-[hsla(357,96%,58%,1)] text-[hsla(0,0%,100%,1)]",
                          ),
                        )}
                        key={index}
                      >
                        <p className="lg:text-[10px] text-[10] leading-[100%] tracking-[0px] font-light">
                          {form}
                        </p>
                      </div>
                    ))}
                  </div>
                </td>
              </tr>
            ))}

            {/* <tr className="border-b border-white/20 text-center">
            <td className="py-4 flex items-center gap-3 px-4">
              <img
                src="/team-logo.png"
                alt="Team Logo"
                className="w-8 h-8 rounded-full"
              />
              <span className="text-left">Manchester United</span>
            </td>

            <td className="py-4">10</td>
            <td className="py-4">7</td>
            <td className="py-4">2</td>
            <td className="py-4">1</td>
            <td className="py-4 font-bold">23</td>
            <td className="py-4 text-green-400">+1.25</td>

            <td className="py-4">
              <div className="flex justify-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </div>
            </td>
          </tr>

          <tr className="border-b border-white/20 text-center">
            <td className="py-4 flex items-center gap-3 px-4">
              <img
                src="/team-logo2.png"
                alt="Team Logo"
                className="w-8 h-8 rounded-full"
              />
              <span className="text-left">Chelsea FC</span>
            </td>

            <td className="py-4">10</td>
            <td className="py-4">6</td>
            <td className="py-4">1</td>
            <td className="py-4">3</td>
            <td className="py-4 font-bold">19</td>
            <td className="py-4 text-green-400">+0.85</td>

            <td className="py-4">
              <div className="flex justify-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </div>
            </td>
          </tr> */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Standings;
