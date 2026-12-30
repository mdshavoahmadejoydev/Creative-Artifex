import React from 'react'

const Container = ({children, className}) => {
  return (
    <div className={`lg:max-w-[1140px] xl:w-[1280px] mx-auto  ${className}`}>
      {children}
    </div>
  )
}

export default Container