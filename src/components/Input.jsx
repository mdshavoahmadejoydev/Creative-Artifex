import React from 'react'

const Input = ({placeholder, className, value, onChange}) => {
  return (
    <input onChange={onChange} value={value} type="text" placeholder={placeholder} className={`w-full py-1.5 sm:py-2 md:py-2 text-sm md:text-base text-black/80 font-medium border border-gray-300 rounded-full font-poppins italic px-2 md:px-4 lg:mt-2 mb-2 lg:mb-0 outline-none ${className}`} />
  )
}

export default Input