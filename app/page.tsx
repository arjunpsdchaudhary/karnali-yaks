import Archieve from "@/components/Archieve";
import Banner from "@/components/Banner";
import Hero from "@/components/Hero";
import Journal from "@/components/Journal";
import Motion from "@/components/Motion";
import Navbar from "@/components/Navbar";
import OurYaks from "@/components/OurYaks";
import Sponser from "@/components/Sponser";
import Standings from "@/components/Standings";
import TheStore from "@/components/TheStore";
import Fixtures from "@/components/ui/Fixtures";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/karnali-yaks-logo.svg";
import Shop from "@/public/shop-logo.svg";
import CardCarousel from "@/components/ui/CardCarousel";

export default function Home() {
  const team1 = {
    imageUrl: "image.png",
    runs: 119,
    wickets: 8,
  };
  const team2 = {
    imageUrl: "/karnali-yaks-logo.svg",
    runs: 119,
    wickets: 8,
  };
  const overs = 18;
  return (
    <div className="flex flex-col items-center justify-center relative">
      <div className="absolute  w-full flex justify-center">
        <Navbar />
      </div>

      <Hero />

      <OurYaks />
      <Fixtures team1={team1} team2={team2} overs={overs} />
      <Standings />
      <TheStore />
      <Journal />
      <Motion />
      <Archieve />
      <Sponser />

      <Banner />
    </div>
  );
}
