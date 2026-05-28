import React from "react";
import Product from "./ui/Product";
import Link from "next/link";
import CardHead from "./ui/CardHead";

const TheStore = () => {
  return (
    <div className="w-full h-[612.5px] p-[64px] flex flex-col gap-[40px] bg-[hsla(224,64%,33%,1)]">
     <CardHead title="the store " additionals="view all merch"/>

      <div className="flex gap-[24px] overflow-hidden flex-wrap">
        {["/match.jpg", "/girl.jpg", "/group.jpg", "/match.jpg", ""].map(
          (product, index) => (
            <Product imageUrl={product} key={index} />
          ),
        )}
      </div>
    </div>
  );
};

export default TheStore;
