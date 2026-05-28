import React from "react";
type journalCard = {
    imgUrl: string,
    date: string,
    description: string,
}
const JournalCard = ({imgUrl, date, description}:journalCard) => {
  return (
    <div className="w-[421.33px] h-[334.75px] rounded-[16px] border border-[hsla(224,64%,33%,0.5)] bg-[hsla(225,71%,26%,1)] overflow-hidden">
      <img
        src={imgUrl}
        alt=""
        className="w-[419.33px] h-[192px] object-cover "
      />
      <div className="w-[419.33px] h-[140.75px] py-[30.88px] px-[24px]">
        <div>
          <p className="font-light text-[12px] leading-[16px] tracking-[1.2px] text-[hsla(45,93%,47%,1)] ">
            {date}
          </p>
          <p className="font-light text-[20px] leading-[27.5px] tracking-[0px] text-[hsla(0,0%,100%,1)]">
           {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default JournalCard;
