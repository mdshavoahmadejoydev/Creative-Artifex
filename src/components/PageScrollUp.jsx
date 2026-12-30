import React from 'react'
import ScrollToTop from './ScrollToTop'
import { FaChevronUp } from 'react-icons/fa'

const PageScrollUp = () => {
  return (
    <div onClick={() => window.scrollTo({top: 0, behavior: 'smooth'}) } className='w-8 sm:w-10 lg:w-14 h-8 sm:h-10 lg:h-14 rounded-full  bg-white cursor-pointer flex items-center justify-center fixed top-[92%]! sm:bottom-[17px] lg:bottom-8 left-2 lg:left-12 z-50'>
      <FaChevronUp className='text-xl lg:text-4xl text-black'/>
      
    </div>
  )
}

export default PageScrollUp