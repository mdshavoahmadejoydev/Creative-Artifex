import React from 'react'
import Image from './Image'

const TeamMemberCard = ({src, name, prof, proftop, className}) => {
  return (
    <div className="relative w-[150px] lg:w-[220px] lg:h-[280px] rounded-2xl overflow-hidden border lg:border-4 border-light-aqua cursor-pointer group transition-all ease-out
    lg:hover:-translate-y-3 lg:hover:scale-105 lg:hover:shadow-[0px_0px_20px_2px_rgba(0,0,0,0.5)]">
      <Image
        src={src}
        className={`w-full h-full object-center object-center ${className}`}
      />
      <div className="absolute lg:-bottom-80 bottom-0  lg:group-hover:bottom-0 duration-200 ease-out left-0 w-full bg-[linear-gradient(180deg,rgba(0,254,42,0.2)_0%,rgba(0,254,42,0.7)_45%,rgba(0,254,42,1)_100%)] py-2 px-2">
        <p className="font-poppins font-bold text-base lg:text-2xl text-white">{name}</p>
        <p className="font-poppins font-medium text-xs lg:text-sm text-white">{prof}</p>
      </div>
      <p className="absolute bottom-[93px] lg:bottom-36 right-0 rotate-180 font-poppins font-medium text-[8px] lg:text-xs text-white bg-light-aqua px-0.5 lg:px-3 rounded-r-md [writing-mode:vertical-rl]">
        {proftop}
      </p>
    </div>
  );
}

export default TeamMemberCard