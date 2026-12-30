import React from 'react'
import Footerlogo from '../assets/creativeArtifexLogo.png'
import FooterlogoTagline from '../assets/creativeArtifexLogoTagline.png'

import Image from '../components/Image'
import Container from '../components/Container'
import Flex from '../components/Flex'
import FP from '../components/FP'
import FooterTitle from '../components/FooterTitle'
import { FaChevronCircleUp, FaFacebook, FaInstagram, FaTiktok, FaTwitter } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Footer = () => {

  let footerservicearray = [
    {
      name:"Graphics & Design",
      path:"services/graphic-multimedia/logo-design"
    },
    {
      name:"UI/UX Design",
      path:"/services/graphic-multimedia/uiux-design"
    },
    {
      name:"Website Development",
      path:"/services/web-software/website-development"
    },
    {
      name:"Software Development",
      path:"/services/web-software/software-development"
    },
    {
      name:"Mobile Application Development",
      path:"/services/web-software/mobile-application-development"
    },
    {
      name:"Shopify Store Design & Development",
      path:"/services/web-software/shopify-store-design-development"
    },
    {
      name:"Video & Animation",
      path:"/services/graphic-multimedia/video-animation"
    },
  ]

  let footersocialarray = [
    {
      name:"Facebook",
      path:"",
    },
    {
      name:"Instagram",
      path:"",
    },
    {
      name:"Tiktok",
      path:"",
    },
    {
      name:"Twitter",
      path:"",
    },
  ]

  return (
    <>
    <footer className="bg-seagreen md:pt-12.5 pb-6 md:pb-73 border-b border-white/50 overflow-x-hidden">
      <Container>
        <div className='lg:flex'>
          <div className="lg:w-1/2">
            <Flex className="lg:w-1/2 ml-3.5 lg:ml-0 gap-3 items-center">
              <Image
                className={`h-12 md:h-55 py-18 box-content`}
                src={Footerlogo}
                alt={`header logo`}
              />
              <Image className={`h-12 md:h-55`} src={FooterlogoTagline} />
            </Flex>
            <FP
              className={`lg:w-416 w-screen px-3.5 lg:px-0 lg:ml-45`}
              text={`Creative Artifex provides creative and technology-driven services that help businesses grow through impactful design, powerful software, and engaging digital experiences.`}
            />
            <FP
              className={`lg:w-416 w-screen px-3.5 lg:px-0 lg:ml-45 mt-4 md:mt-27`}
              text={`Address: House #417, (4th Floor ) Borogram Chairmanbari Mor, Kamranggirchor Dhaka, Dhaka, Bangladesh, 1211`}
            />
          </div>

          <div className="sm:flex sm:justify-between sm:w-full lg:w-1/2 px-3.5 lg:px-0 mt-21">
            <div className="w-3/5">
              <FooterTitle className={`mb-2 md:mb-30`} text={`Servives`} />
              <Flex className={`w-300 gap-1 flex-col`}>
                {
                  footerservicearray.map((item) => (
                    <Link to={item.path}><FP text={item.name} /></Link>
                  ))
                }
                
              </Flex>
            </div>
            <div className="w-2/5 mt-6 md:mt-0">
              <FooterTitle className={`mb-2 md:mb-30`} text={`Social`} />
              <Flex className={`w-300  gap-1 flex-col`}>
                {
                  footersocialarray.map((item)=>(
                    <Link><FP text={item.name} /></Link>
                  ))
                }
              </Flex>
            </div>
          </div>
        </div>
        <Flex className='justify-center sm:justify-end w-screen lg:w-full md:hidden gap-6 items-center px-3.5 mt-6'>
            <p className='font-poppins font-normal text-white text-sm italic md:text-lg'>Folllow us on</p>
            <Flex className={`gap-3`}>
              <FaFacebook className='text-white text-base  cursor-pointer hover:text-red-500 duration-150' />
              <FaInstagram className='text-white text-base  cursor-pointer hover:text-red-500 duration-150' />
              <FaTiktok className='text-white text-base  cursor-pointer hover:text-red-500 duration-150' />
              <FaTwitter className='text-white text-base cursor-pointer hover:text-red-500 duration-150' />
            </Flex>
          </Flex>
      </Container>
    </footer>
    <div className={`bg-seagreen py-3 md:py-30 relative`}>
      <div className='absolute top-1/2 -translate-y-1/2 left-[5%]'>
        {/* <FaChevronCircleUp className='text-white text-5xl ml-15'/> */}
      </div>
      
      <Container className={`w-screen md:w-full`}>
        <div className={` md:flex items-center justify-around`}>
          <p className='text-center md:text-start font-poppins font-medium text-white/50 text-base'> © {new Date().getFullYear()} creative artifex</p>
          <Flex className='hidden md:flex gap-10'>
            <p className='font-poppins font-medium text-white text-lg'>Folllow us on</p>
            <Flex className={`gap-6`}>
              <FaFacebook className='text-white text-2xl cursor-pointer hover:text-red-500 duration-150' />
              <FaInstagram className='text-white text-2xl cursor-pointer hover:text-red-500 duration-150' />
              <FaTiktok className='text-white text-2xl cursor-pointer hover:text-red-500 duration-150' />
              <FaTwitter className='text-white text-2xl cursor-pointer hover:text-red-500 duration-150' />
            </Flex>
          </Flex>
        </div>
      </Container>
    </div>
    </>
  );
}

export default Footer