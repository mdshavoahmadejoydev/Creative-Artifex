
import React from 'react'
import { GoDotFill } from 'react-icons/go'
import {
  MdOutlineKeyboardArrowDown,
  MdOutlineKeyboardArrowUp
} from 'react-icons/md'

const FaqTemplate = ({
  className,
  qua,
  ans,
  showans,
  handleshows
}) => {
  return (
    <div
      className={`cursor-pointer ${className || ''}`}
      onClick={handleshows}
    >
      <p className='font-poppins font-semibold text-base xl:text-2xl text-faqans mb-1 xl:mb-5'>
        <GoDotFill className='inline-block mr-1 xl:mr-2 text-2xl xl:text-3xl' />

        {qua}

        {showans ? (
          <MdOutlineKeyboardArrowUp className='inline-block text-2xl xl:text-5xl' />
        ) : (
          <MdOutlineKeyboardArrowDown className='inline-block text-2xl xl:text-5xl' />
        )}
      </p>

      {showans && (
        <p className='w-screen xl:w-[1000px]  pr-3.5 sm:pr-5 xl:pr-0 mx-auto font-poppins font-medium text-sm xl:text-xl text-faqans/80 ml-4 xl:ml-9'>
          {ans}
        </p>
      )}

      <div className='w-full h-0.5 bg-black/5 my-4 xl:my-10'></div>
    </div>
  )
}

export default FaqTemplate
