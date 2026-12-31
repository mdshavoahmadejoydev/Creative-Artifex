import React from 'react'
import ScrollToTop from './ScrollToTop'
import { FaChevronUp } from 'react-icons/fa'

const PageScrollUp = () => {
  return (
    <div onClick={() => window.scrollTo({top: 0, behavior: 'smooth'}) } className='w-10 sm:w-12 lg:w-14 h-10 sm:h-12 lg:h-14 rounded-full  bg-white cursor-pointer flex items-center justify-center fixed top-[88%]! sm:bottom-[17px] lg:bottom-8 left-5 lg:left-12 z-50'>
      <FaChevronUp className='text-xl lg:text-4xl text-black'/>
      
    </div>
  )
}

export default PageScrollUp