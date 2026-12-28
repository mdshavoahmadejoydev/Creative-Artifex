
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
      className={`cursor-pointer w-screen pr-3.5 sm:w-full ${className || ''}`}
      onClick={handleshows}
    >
      <p className='font-poppins font-semibold w-screen pr-3.5 text-sm sm:text-base lg:text-2xl text-faqans mb-1 lg:mb-5'>
        <GoDotFill className='inline-block mr-1 lg:mr-2 text-sm sm:text-2xl lg:text-3xl' />

        {qua}

        {showans ? (
          <MdOutlineKeyboardArrowUp className='inline-block text-xl sm:text-2xl lg:text-5xl' />
        ) : (
          <MdOutlineKeyboardArrowDown className='inline-block text-xl sm:text-2xl lg:text-5xl' />
        )}
      </p>

      {showans && (
        <p className='w-screen  lg:w-[1000px]    pr-10 sm:pr-14 lg:pr-0 ms:mx-auto lg:mx-auto font-poppins font-medium text-sm lg:text-xl text-faqans/80 ml-4 lg:ml-9'>
          {ans}
        </p>
      )}

      <div className='w-full h-0.5 bg-black/5 my-4 lg:my-10'></div>
    </div>
  )
}

export default FaqTemplate
