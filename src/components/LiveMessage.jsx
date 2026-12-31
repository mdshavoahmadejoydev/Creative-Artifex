import React, { useEffect, useState } from "react";
import Image from "./Image";
import LiveMesenger from "../assets/livemassageicon/message.png";
import messenger from "../assets/livemassageicon/messenger.png";
import whatsapp from "../assets/livemassageicon/whatsapp.png";
import { IoClose } from "react-icons/io5";

const LiveMessage = () => {
  const [showMessages, setShowMessages] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowMessages(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="fixed bottom-6 lg:bottom-6 -right-[17px] lg:right-6 z-50">
      {/* Messenger & WhatsApp */}
      <div
        className={`absolute bottom-[56px] lg:bottom-19.25 right-[37px] lg:right-10 flex flex-col gap-2
        transition-all duration-500 ease-out
        ${
          showMessages
            ? "translate-y-0 opacity-100"
            : "translate-y-12 opacity-0 pointer-events-none"
        }`}
      >
        <a
          href="https://www.messenger.com/e2ee/t/2361068511375007"
          target="_blank"
          rel="noreferrer"
        >
          <div className="w-10 sm:w-12 lg:w-14 h-10 sm:h-12 lg:h-14">
            <Image
              src={messenger}
              alt="Messenger"
              className="w-full h-full cursor-pointer hover:scale-110 transition-transform duration-300"
            />
          </div>
        </a>

        <a href="https://wa.me/8801602282313" target="_blank" rel="noreferrer">
          <div className="w-10 sm:w-12 lg:w-14 h-10 sm:h-12 lg:h-14">
            <Image
              src={whatsapp}
              alt="WhatsApp"
              className="w-full h-full cursor-pointer hover:scale-110 transition-transform duration-300"
            />
          </div>
        </a>
      </div>

      {/* Main Button */}
      <button
        type="button"
        onClick={() => setShowMessages(!showMessages)}
        aria-label="Toggle contact options"
        aria-expanded={showMessages}
        className="mr-9"
      >
        <div className="relative w-14 sm:w-12 lg:w-14 h-10 sm:h-12 lg:h-14">
          {/* Message Icon */}
          <Image
            src={LiveMesenger}
            alt="Live Message"
            className={`absolute inset-0 w-full h-full object-contain transition-all cursor-pointer duration-350 ${
              showMessages ? "rotate-360 scale-0" : "rotate-0 scale-100"
            }`}
          />

          {/* Cross Icon */}
          <div
            className={`absolute inset-0 flex items-center justify-center rounded-full bg-[#3EB90C] transition-all duration-350 ${
              showMessages ? "rotate-360 scale-100" : "rotate-0 scale-0"
            }`}
          >
            <IoClose className="w-8 h-8 text-white cursor-pointer" />
          </div>
        </div>
      </button>
    </div>
  );
};

export default LiveMessage;
