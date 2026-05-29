import React from "react";

type Props = {
    title: string,
  imageUrl: string
};

const SponserCard = ({ imageUrl, title }: Props) => {
  return (
    <div className="flex flex-col items-center w-[272.48px] h-33 gap-4   hover:scale-102 hover:border-white">
      <p>{title}</p>

      <div className="w-[230.56px] h-22 flex items-center justify-center">
        <img src={imageUrl} alt="" className="w-full h-full object-contain" />
      </div>
    </div>
  );
};

export default SponserCard;
