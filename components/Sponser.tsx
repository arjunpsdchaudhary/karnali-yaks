import React from "react";
import SponserCard from "./ui/SponserCard";

const Sponser = () => {
  return (
    <div className="w-full overflow-x-auto scrollbar-hide bg-linear-to-b from-[hsla(33,72%,49%,1)] to-[hsla(46,83%,77%,1)]">
      <div className="flex min-w-max items-center gap-2 lg:gap-4 px-4 py-4 md:w-full md:justify-between">
        {[
          { title: "OFFICIAL MAIN SPONSOR", imageUrl: "/sponser1.png" },
          { title: "OFFICIAL MAIN SPONSOR", imageUrl: "/sponser2.png" },
          { title: "OFFICIAL MAIN SPONSOR", imageUrl: "/sponser3.png" },
          { title: "OFFICIAL MAIN SPONSOR", imageUrl: "/sponser4.png" },
        ].map(({ title, imageUrl }, index) => (
          <div key={index} className="shrink-0">
            <SponserCard title={title} imageUrl={imageUrl} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sponser;