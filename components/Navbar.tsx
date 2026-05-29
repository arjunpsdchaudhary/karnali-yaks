"use client";

import Link from "next/link";
import React, { useState } from "react";
import Logo from "@/public/karnali-yaks-logo.svg";
import Shop from "@/public/shop-logo.svg";
import { CircleX, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const Navbar = () => {
  const [menu, setMenu] = useState<boolean>(false);

  const handleMenu = () => {
    setMenu(!menu);
  };

  return (
    <div className="w-full flex justify-center fixed top-0 z-50 lg:p-8 py-2 px-3">
      <div className="w-full h-[56px] hidden lg:flex justify-evenly items-center backdrop-blur-[244px] text-white/80 rounded-[88px] relative">
        <div className="flex items-center gap-8 tracking-wide whitespace-nowrap">
          <Link href="/HOME">HOME</Link>
          <Link href="#ouryaks">OUR YAKS</Link>
          <Link href="/MATCHES">MATCHES</Link>
          <Link href="/STANDINGS">STANDINGS</Link>
        </div>

        <img
          src="/karnali-yaks-logo.svg"
          alt="logo"
          className="w-24 h-32 absolute -top-1/2"
        />

        <div className="flex items-center gap-8 whitespace-nowrap">
          <Link href="/NEWS">NEWS</Link>
          <Link href="/VIDEOS">VIDEOS</Link>
          <Link href="/GALLERY">GALLERY</Link>

          <Link
            href="/SHOP"
            className="flex items-center gap-2 px-5 py-2 rounded-full
                       bg-gradient-to-b from-yellow-200 to-yellow-500
                       text-black font-medium"
          >
            <img src="/shop-logo.svg" alt="shop" className="w-4 h-4" />
            SHOP
          </Link>
        </div>
      </div>

      <section className="w-full flex justify-between items-center lg:hidden">
        <img src="/karnali-yaks-logo.svg" alt="logo" className="w-14 h-14" />

        <button
          onClick={handleMenu}
          className="p-2 rounded-lg active:scale-95 transition text-white"
        >
          <Menu className="w-7 h-7" />
        </button>
      </section>

      <AnimatePresence>
        {menu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleMenu}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-sm z-50
                         bg-[#0b0f19]/95 backdrop-blur-xl
                         border-l border-white/10
                         shadow-2xl rounded-l-2xl
                         text-white flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <h2 className="text-lg font-semibold tracking-wide">Menu</h2>

                <button
                  onClick={handleMenu}
                  className="p-2 rounded-full hover:bg-white/10 active:scale-95 transition"
                >
                  <CircleX className="w-6 h-6 text-white/80" />
                </button>
              </div>

              <nav className="flex flex-col gap-2 p-4 text-base font-medium">
                {[
                  ["Home", "/HOME"],
                  ["Our Yaks", "#ouryaks"],
                  ["Matches", "/MATCHES"],
                  ["Standings", "/STANDINGS"],
                  ["News", "/NEWS"],
                  ["Videos", "/VIDEOS"],
                  ["Gallery", "/GALLERY"],
                ].map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={handleMenu}
                    className="px-4 py-3 rounded-xl
                               bg-white/5 hover:bg-white/10
                               border border-white/10
                               active:scale-[0.98] transition"
                  >
                    {label}
                  </Link>
                ))}
              </nav>

              <div className="p-4 mt-auto">
                <Link
                  href="/SHOP"
                  onClick={handleMenu}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl
                             bg-gradient-to-b from-yellow-300 to-yellow-500
                             text-black font-semibold shadow-lg
                             active:scale-[0.98] transition"
                >
                  <img src="/shop-logo.svg" className="w-5 h-5" />
                  SHOP
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
