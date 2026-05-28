import React from "react";
import SponserCard from "./ui/SponserCard";
import { title } from "process";

const Sponser = () => {
  return (
    // <div className="w-full h-[1000px] ">
    //   <p>dkjsfjlkdjflkjdklfjsdklfjklsdjfkl</p>
    // </div>
    <div className=" flex items-center justify-center w-full h-[220px] bg-linear-to-b from-[hsla(33,72%,49%,1)] to-[hsla(46,83%,77%,1)] ">
      <div className="flex items-center justify-center w-full h-[132px] gap-[56px] bg-blend-color">
        {[
          { title: "OFFICIAL MAIN SPONSOR", imageUrl: "/sponser1.png" },
          { title: "OFFICIAL MAIN SPONSOR", imageUrl: "/sponser1.png" },
          { title: "OFFICIAL MAIN SPONSOR", imageUrl: "/sponser1.png" },
          { title: "OFFICIAL MAIN SPONSOR", imageUrl: "/sponser1.png" },
        ].map(({ title, imageUrl,  }) => (
          <SponserCard title={title} imageUrl={imageUrl} key={title} />
        ))}
      </div>
    </div>
  );
};

export default Sponser;
