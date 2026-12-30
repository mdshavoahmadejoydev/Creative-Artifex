import React, { useState } from 'react'

import creativeHero from '../assets/creativeherro.svg'
import Bennermen from '../assets/Bennermen.png'
import Container from '../components/Container'
import Schedule from '../components/Schedule'
import Image from '../components/Image'
import { FaSearch } from 'react-icons/fa'

import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import ScheduleButton from '../sections/ScheduleButton'

const Hero = ({onScheduleClick}) => {

    const [search, setSearch] = useState("");
    const [showOptions, setShowOptions] = useState(false);

    // for Business button animation start

    // const text = "Business...";
    // const [displaytext, setDisplaytext] = useState("");
    // const [count, setCount] = useState(0);
    const text = ["Business", "App...", "Website", "Sales..."];
    const [textIndex, setTextIndex] = useState(0)
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    let navigate = useNavigate();

    
     useEffect(() => {
       let timeout;

       if (!isDeleting && displayText.length < text[textIndex].length) {
         timeout = setTimeout(() => {
           setDisplayText(text[textIndex].slice(0, displayText.length + 1));
         }, 150);
       } else if (!isDeleting && displayText.length === text[textIndex].length) {
         timeout = setTimeout(() => {
           setIsDeleting(true);
         }, 800);
       } else if (isDeleting && displayText.length > 0) {
         timeout = setTimeout(() => {
           setDisplayText(text[textIndex].slice(0, displayText.length - 1));
         }, 24);
       } else {
         setIsDeleting(false);
         setTextIndex((prov) => (prov + 1) % text.length)
       }

       return () => clearTimeout(timeout);
     }, [displayText, isDeleting, textIndex]);

    // useEffect(() => {
    //   const interval = setInterval(() => {
    //     if(count < text.length) {
    //       setDisplaytext((prev) => prev + text.charAt(count))
    //       setCount((prev) => prev + 1)
    //     } else {
    //       setDisplaytext("")
    //       setCount(0)
    //     }
    //   }, 200);
    //   return () => clearInterval(interval)
    // }, [count]);


    // for Business button animation end

    const services = [
      "UI/UX Design",
      "Website Development",
      "Software Development",
      "Mobile Application Development",
      "WordPress Development",
      "Shopify Store Design & Development",
      "Video Animations",
      "Logo Design",
      "Cover Design",
      "Ads Design",
      "Thumbnail Design",
      "Business Card Design",
      "Apps Design",
      "Website Design",
      "Desktop Software- design",
      "Apps Design",
    ];

    const filteredServices = services.filter((service) =>
      service.toLowerCase().includes(search.toLowerCase()),
    );



    // find item on search input

    const serchFindItem = () => {
      if (search == "UI/UX Design") {
        navigate("/services/graphic-multimedia/uiux-design");
      }

      if (search == "Website Development") {
        navigate("/services/web-software/website-development");
      }

      if (search == "Software Development") {
        navigate("/services/web-software/software-development");
      }

      if (search == "Mobile Application Development") {
        navigate("/services/web-software/mobile-application-development");
      }

      if (search == "WordPress Development") {
        navigate("/services/web-software/wordpress-development");
      }

      if (search == "Shopify Store Design & Development") {
        navigate("/services/web-software/shopify-store-design-development");
      }

      if (search == "Video Animations") {
        navigate("/services/graphic-multimedia/video-animation");
      }

      if (search == "Logo Design") {
        navigate("/services/graphic-multimedia/logo-design");
      }

      if (search == "Cover Design") {
        navigate("/services/graphic-multimedia/cover-design");
      }

      if (search == "Ads Design") {
        navigate("/services/graphic-multimedia/ads-design");
      }

      if (search == "Thumbnail Design") {
        navigate("/services/graphic-multimedia/thumbnail-design");
      }

      if (search == "Business Card Design") {
        navigate("/services/graphic-multimedia/business-card-design");
      }

      if (search == "Apps Design") {
        navigate("/services/graphic-multimedia/uiux-design");
      }

      if (search == "Website Design") {
        navigate("/services/graphic-multimedia/uiux-design");
      }

      if (search == "Desktop Software- design") {
        navigate("/services/graphic-multimedia/uiux-design");
      }
      if (search == "Website Design") {
        navigate("/services/graphic-multimedia/uiux-design");
      }
    };


    // schedule meeting button function
    const [showScheduleBox, setShowScheduleBox] = useState(false)
    const handleMeetingTime = () => {
      setShowScheduleBox(!showScheduleBox)
    }


  return (
    <section
      className={` xl:h-186.75 p-0 w-screen lg:w-full xl:w-full bg-cover bg-center bg-no-repeat overflow-x-hidden xl:overflow-hidden`}
      style={{ backgroundImage: `url(${creativeHero})` }}
    >
      {/* for mobile responsive start */}
      <div class="searchBox block lg:hidden xl:hidden mt-110 sm:mt-[150px] ">
        <div class="w-93.75">
          <div className="relative w-screen">
            {/* Search Input */}
            <div className="w-[80%] mx-auto flex justify-center shrink-0">
              <input
                type="text"
                placeholder="Search your services..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowOptions(true);
                }}
                className=" min-w-[150px] flex-1 max-w-[433px] shrink-0 bg-white pl-4 py-1 sm:py-2 rounded-l-full outline-none text-xl font-poppins font-medium text-gray-700 placeholder:text-gray-700"
              />

              <FaSearch
                onClick={serchFindItem}
                className="w-[45px] sm:w-[50px] text-xl text-gray-600 bg-white py-2.5 sm:py-3.5 box-content rounded-r-full flex items-center justify-center hover:text-red-500 duration-150 cursor-pointer shrink-0"
              />
            </div>

            {/* Dropdown */}
            {showOptions && search && (
              <div className="absolute left-1/2  -translate-x-1/2 top-12 z-50 w-[75vw] rounded-xl overflow-hidden bg-white">
                <div className="max-h-77.75 overflow-y-scroll">
                  {filteredServices.length > 0 ? (
                    filteredServices.map((service, index) => {
                      const matchIndex = service
                        .toLowerCase()
                        .indexOf(search.toLowerCase());

                      const beforeMatch = service.slice(0, matchIndex);

                      const matchText = service.slice(
                        matchIndex,
                        matchIndex + search.length,
                      );

                      const afterMatch = service.slice(
                        matchIndex + search.length,
                      );

                      return (
                        <div
                          key={index}
                          onClick={() => {
                            setSearch(service);
                            setShowOptions(false);
                          }}
                          className="cursor-pointer px-4 py-2 text-base font-poppins font-medium hover:bg-gray-100"
                        >
                          <span className="text-gray-600/50">
                            {beforeMatch}
                          </span>

                          <span className="text-gray-600">{matchText}</span>

                          <span className="text-gray-600/50">{afterMatch}</span>
                        </div>
                      );
                    })
                  ) : (
                    <div className="px-6 py-3 text-xl font-poppins text-gray-600/50">
                      No service found
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div class="w-screen flex justify-center">
            <button
              onClick={() => {
                document.getElementById("servidesSection")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              class="text-base mt-2 sm:mt-3 font-poppins font-bold px-5 sm:px-16 py-1 sm:py-2 text-white bg-blue-800 rounded-full border-2 border-cyan-400    hover:hover:border-red-500 duration-150 cursor-pointer"
            >
              ORDER NOW
            </button>
          </div>
        </div>
      </div>
      
      {/* for mobile responsive end */}

      <Container className={`relative`}>
        <div className="pt-6 sm:pt-10 lg:pt-40.25 xl:pt-40.25 px-3.5 lg:px-0 xl:px-0 text-center lg:text-start xl:text-start   w-screen lg:w-full xl:w-full">
          <p className="font-roboto font-extrabold text-white text-4xl sm:text-5xl lg:text-70 xl:text-70 leading-12 lg:leading-24 xl:leading-24">
            A Clean and Smart Solution{" "}
          </p>
          <p className="font-roboto font-extrabold text-white text-4xl sm:text-5xl lg:text-70 xl:text-70 leading-12 lg:leading-24 xl:leading-24 mt-1 sm:mt-2 lg:mt-0 xl:mt-0">
            Designed to <span className="text-74 grow-glow">Grow</span> Your
          </p>
          <p
            className={`relative inline-block font-roboto font-extrabold mt-1 sm:mt-2 lg:mt-0 xl:mt-0 text-white text-5xl  lg:text-[85px] xl:text-[85px] tracking-[4px] xl:tracking-[8px] lg:leading-24 xl:leading-24 transition-all duration-500  after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:-right-3 after:rounded-full
          after:w-1 after:h-30 after:bg-white
          after:animate-[cursorBlink_0.6s_ease-in-out_infinite]
          `}
          >
            {displayText || "\u00A0"}
          </p>
        </div>
        <div className="ml-4 xl:ml-23 mt-8 sm:mt-14 mb-5 lg:my-7 xl:my-7">
          <button
            onClick={() => {
              document.getElementById("servidesSection")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="px-30 font-poppins py-1 sm:py-1.5 lg:py-2 xl:py-2  bg-Royal-Purple text-white italic font-extrabold border border-white rounded-full text-2xl xl:text-4xl cursor-pointer hover:border-red-500 duration-200"
          >
            Hire Us
          </button>

          <Schedule
            onClick={onScheduleClick}
            text={`Schedule A Meeting`}
            className={`block mt-2.5 sm:mt-3.5 xl:mt-3.5`}
            calender={true}
            hover={true}
          />
        </div>

        <p className="font-poppins font-medium text-base lg:text-xl xl:text-2xl w-screen lg:w-826 xl:w-826 text-center sm:text-start xl:text-start px-3.5 xl:px-0 pb-3 lg:pb-6 xl:pb-6 text-white/90">
          Creative provides creative and technology-driven services that help
          businesses grow through impactful design, powerful software, and
          engaging digital experiences.{" "}
        </p>


        <div class="searchBox hidden lg:block xl:block absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-2/8 ">
          <div class="lg:w-84 xl:w-93.75">
            <div className="relative w-full mb-2">
              {/* Search Input */}
              <div className="w-full flex">
                <input
                  type="text"
                  placeholder="Search your services..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setShowOptions(true);
                  }}
                  className="w-4/5 bg-white pl-6 pr-2 py-1.5 rounded-l-full outline-none lg:text-xl xl:text-2xl font-poppins font-medium text-gray-700 placeholder:text-gray-700"
                />

                <FaSearch
                  onClick={serchFindItem}
                  className="w-1/5 lg:text-xl xl:text-2xl text-gray-600 bg-white py-3.5 box-content rounded-r-full flex items-center justify-center hover:text-red-500 duration-150 cursor-pointer"
                />
              </div>

              {/* Dropdown */}
              {showOptions && search && (
                <div className="absolute left-0 top-14 z-50 w-full rounded-xl overflow-hidden bg-white">
                  <div className="max-h-77.75 overflow-y-scroll">
                    {filteredServices.length > 0 ? (
                      filteredServices.map((service, index) => {
                        const matchIndex = service
                          .toLowerCase()
                          .indexOf(search.toLowerCase());

                        const beforeMatch = service.slice(0, matchIndex);

                        const matchText = service.slice(
                          matchIndex,
                          matchIndex + search.length,
                        );

                        const afterMatch = service.slice(
                          matchIndex + search.length,
                        );

                        return (
                          <div
                            key={index}
                            onClick={() => {
                              setSearch(service);
                              setShowOptions(false);
                            }}
                            className="cursor-pointer px-6 py-3 text-xl font-poppins font-medium hover:bg-gray-100"
                          >
                            <span className="text-gray-600/50">
                              {beforeMatch}
                            </span>

                            <span className="text-gray-600">{matchText}</span>

                            <span className="text-gray-600/50">
                              {afterMatch}
                            </span>
                          </div>
                        );
                      })
                    ) : (
                      <div className="px-6 py-3 text-xl font-poppins text-gray-600/50">
                        No service found
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div class="w-full flex justify-center">
              <button
                onClick={() => {
                  document.getElementById("servidesSection")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                class="lg:text-xl xl:text-2xl font-poppins font-bold px-9 py-1 text-white bg-blue-800 rounded-full border-2 border-cyan-400    hover:hover:border-red-500 duration-150 cursor-pointer"
              >
                ORDER NOW
              </button>
            </div>
          </div>
        </div>

        <Image
          src={Bennermen}
          alt={`img`}
          className={`hidden lg:block xl:block h-654 w-491 object-cover object-center absolute bottom-0 -right-1/10`}
        />
      </Container>
    </section>
  );
}

export default Hero
