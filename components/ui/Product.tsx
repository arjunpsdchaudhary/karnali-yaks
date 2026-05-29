import React from "react";
type imageUrl = {
  imageUrl: string;
};



const Product = ({ imageUrl }: imageUrl) => {
  return (
    <div className="w-full h-[394.88px] flex flex-col gap-[22.88px]">
      <div className="lg:w-77.5 w-full h-[322px] rounded-[16px] hover:border bg-[hsla(0,0%,100%,1)] hover:border-[hsla(224,64%,33%,0.5)] overflow-hidden">
        <img src={imageUrl || undefined} alt={imageUrl} className="w-full h-full object-cover" />
      </div>
      <div>
        <p className="text-[18px] leading-[24.75px] tracking-[0.45px]">
          MEN KARNALI YAK OFFICIAL JACKET
        </p>
      </div>
    </div>
  );
};

export default Product;
