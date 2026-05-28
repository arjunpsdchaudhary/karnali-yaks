import React from "react";

type Props = {
    title: string,
  imageUrl: string
};

const SponserCard = ({ imageUrl, title }: Props) => {
  return (
    <div className="flex flex-col items-center w-[272.48px] h-[132px] gap-[16px]">
      <p>{title}</p>

      <div className="w-[230.56px] h-[88px] flex items-center justify-center">
        <img src={imageUrl} alt="" className="w-full h-full object-contain" />
      </div>
    </div>
  );
};

export default SponserCard;
