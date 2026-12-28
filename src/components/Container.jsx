import React from 'react'

const Container = ({children, className}) => {
  return (
    <div className={`xl:w-[1280px] mx-auto  ${className}`}>
      {children}
    </div>
  )
}

export default Container