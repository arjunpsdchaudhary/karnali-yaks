import React from "react";
import Product from "./ui/Product";
import Link from "next/link";
import CardHead from "./ui/CardHead";

const TheStore = () => {
  return (
    <div className="w-full lg:h-[612.5px] lg:p-[64px] p-4 flex flex-col gap-[40px] bg-[hsla(224,64%,33%,1)]">
      <CardHead title="the store " additionals="view all merch" />

      <div className=" w-full flex flex-col lg:flex-row gap-10 overflow-hidden">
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
