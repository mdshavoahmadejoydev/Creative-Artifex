import React from "react";
import { ReviewsCard } from '../sections/ReviewsCard';
import Image from "./Image";
import Flex from "./Flex";

const ReviewsFullCard = ({yourName, prof, country, productLink, clientDes, Lprice, Hprice, duration, pastWorkingTime, src }) => {
  return (
    <>
    <div className={` lg:flex items-center`}>
      <div className="lg:w-1/2">
        <ReviewsCard yourName={yourName} country={country} prof={prof} productLink={productLink} clientDes={clientDes} Lprice={Lprice} Hprice={Hprice} duration={duration} pastWorkingTime={pastWorkingTime} />
      </div>

      <div className="w-1/2 h-350 border border-white rounded-2xl shadow-[0px_2px_10px_4px_rgba(0,0,0,0.5)] cursor-pointer hover:scale-110 duration-200">
        <Image
          src={src}
          className={`lg:w-full h-full object-cover object-center rounded-2xl`}
        />
      </div>
    </div>
    <div className="w-full h-0.5 bg-black/10 my-10"></div>
    </>
  );
};

export default ReviewsFullCard;
