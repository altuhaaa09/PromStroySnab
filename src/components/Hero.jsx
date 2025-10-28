import React from "react";
import { FaVk, FaOdnoklassniki, FaTelegramPlane } from "react-icons/fa";
import { Link } from "react-router-dom";


const Hero = () => {
  return (
    <section 
      className="relative bg-cover bg-center text-center"
      style={{
        backgroundImage: "url('/public/image1.png')",
      }}
    >
      <div className="absolute inset-0 bg-white/40"></div>

      <div className="absolute inset-x-0 bottom-0 h-150 bg-gradient-to-t from-white to-transparent"></div>

      <div className="relative z-10 pt-10 sm:pt-12 md:pt-16 lg:pt-32 py-1">

        <h2 data-aos="fade-right"
          className="
            text-2xl sm:text-3xl md:text-5xl lg:text-6xl 
            font-bold text-black uppercase 
            leading-tight md:leading-[1.2]
            px-4
          "
        >
          Пиломатериалы Уголь <br className="hidden sm:block" /> Щебень Цемент Песок
        </h2>

        <p data-aos="fade-right"
          className="
            mt-4 sm:mt-6 text-lg sm:text-2xl md:text-3xl 
            font-semibold text-[#094200] px-4
          "
        >
          в Ленинске-Кузнецком с доставкой
        </p>

        <div 
          className="
        mt-6 sm:mt-8 flex flex-col sm:flex-row 
        justify-center gap-4 sm:gap-6 px-4
        "
        >
          <Link to="/catalog"
            onClick={() => window.scrollTo(0, 0)} >
            <button data-aos="fade-right" className="bg-[#7FAD39] hover:bg-[#699a1e] px-8 sm:px-12 md:px-14 py-1 sm:py-3 rounded-lg text-white font-semibold text-sm sm:text-base md:text-lg transition">
              в каталог
            </button>
          </Link>

          <button data-aos="fade-right"
            onClick={() => {
              const footer = document.getElementById("footer");
              if (footer) {
                footer.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="bg-[#7FAD39] hover:bg-[#699a1e] px-6 sm:px-10 md:px-12 py-2 sm:py-3 rounded-lg text-white font-semibold text-sm sm:text-base md:text-lg transition"
          >
            заказать звонок
          </button>
        </div>

        <p data-aos="fade-right"
          className="
        mt-10 sm:mt-14 md:mt-16 text-lg sm:text-xl md:text-2xl 
       text-black font-semibold
        "
        >
          или связаться с нами через соц. сети
        </p>

        <div  data-aos="fade-up"
          className="
        flex justify-center gap-6 sm:gap-8 mt-4 text-2xl sm:text-3xl
        "
        >
          <a
            href="https://vk.com/your_page"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaVk className="text-black cursor-pointer w-8 sm:w-10 h-8 sm:h-10 hover:text-[#7FAD39] transition" />
          </a>

          <a
            href="https://ok.ru/your_page"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaOdnoklassniki className="text-black cursor-pointer w-8 sm:w-10 h-8 sm:h-10 hover:text-[#7FAD39] transition" />
          </a>

          <a
            href="https://t.me/your_username"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTelegramPlane className="text-black cursor-pointer w-8 sm:w-10 h-8 sm:h-10 hover:text-[#7FAD39] transition" />
          </a>
        </div>


        <div
          className="
            mt-12 sm:mt-20 border-b border-[#000000] 
            w-[70%] sm:w-[55%] md:w-[45%] mx-auto
          "
        ></div>
      </div>
    </section>
  );
};

export default Hero;
