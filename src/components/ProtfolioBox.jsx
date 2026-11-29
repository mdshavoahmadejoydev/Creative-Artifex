import React from 'react'
import Image from './Image'

const ProtfolioBox = ({src, alt}) => {
  return (
    <div>
       <div class="w-[110px] sm:w-[150px] xl:w-300 h-[65.63px] sm:h-[89.5px] xl:h-44.75 shrink-0  border-2 xl:border-sky-500 border-solid rounded-md overflow-hidden   xl:hover:border-red-500 duration-200">
          <Image src={src} alt={alt} className="w-full h-full"/>
        </div>
    </div>
  )
}

export default ProtfolioBox