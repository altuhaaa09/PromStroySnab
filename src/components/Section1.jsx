import React from "react";
import { Link } from "react-router-dom";

const Section1 = () => {
  return (
    <section data-aos="fade-up-right" className="bg-white py-8">
      <div
        className="
          max-w-6xl mx-auto
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
          gap-4 px-4 sm:px-6
        "
      >
        <Link
          onClick={() => window.scrollTo(0, 0)}
          to="/pilomaterialy"
          className="
            col-span-1 sm:col-span-2 row-span-2
            rounded-2xl shadow-md relative
            bg-gradient-to-tr from-white via-white to-white
            overflow-hidden cursor-pointer
            min-h-[250px] sm:min-h-[300px] lg:min-h-[380px]
            transition-transform duration-200 hover:scale-[1.02]
          "
        >
          <h3
            className="
              absolute top-4 sm:top-6 left-4 sm:left-6
              text-xl sm:text-2xl font-bold uppercase text-gray-800 z-10
            "
          >
            Пиломатериалы
          </h3>
          <img
            src="/dub.png"
            alt="Пиломатериалы"
            className="absolute bottom-0 right-0 w-[70%] sm:w-[50%] md:w-[45%] lg:w-[80%] object-contain"
          />
        </Link>

        <Link
          onClick={() => window.scrollTo(0, 0)}
          to="/ugol"
          className="bg-gray-100 rounded-md shadow-md relative cursor-pointer min-h-[200px] transition-transform duration-200 hover:scale-[1.02]"
        >
          <img src="/ugol.png" alt="Уголь" className="w-full h-full object-cover" />
          <h3 className="absolute top-5 left-5 sm:left-6 text-xl sm:text-2xl font-bold uppercase text-gray-800">
            Уголь
          </h3>
        </Link>

        <Link
          onClick={() => window.scrollTo(0, 0)}
          to="/sheben"
          className="bg-gray-100 rounded-md shadow-md relative cursor-pointer min-h-[200px] transition-transform duration-200 hover:scale-[1.02]"
        >
          <img src="/sheben.png" alt="Щебень" className="w-full h-full object-cover" />
          <h3 className="absolute top-5 left-6 sm:left-8 text-xl sm:text-2xl font-bold uppercase text-gray-800">
            Щебень
          </h3>
        </Link>

        <Link
          onClick={() => window.scrollTo(0, 0)}
          to="/pesok"
          className="bg-gray-100 rounded-md shadow-md relative cursor-pointer min-h-[200px] transition-transform duration-200 hover:scale-[1.02]"
        >
          <img src="/pesok.png" alt="Песок" className="w-full h-full object-cover" />
          <h3 className="absolute top-5 left-6 sm:left-8 text-xl sm:text-2xl font-bold uppercase text-gray-800">
            Песок
            <br />
            <span className="font-normal text-base sm:text-lg normal-case">
              (Карьерный, речной)
            </span>
          </h3>
        </Link>

        <Link
          onClick={() => window.scrollTo(0, 0)}
          to="/cement"
          className="bg-gray-100 rounded-md shadow-md relative cursor-pointer min-h-[200px] transition-transform duration-200 hover:scale-[1.02]"
        >
          <img src="/cement.png" alt="Цемент" className="w-full h-full object-cover" />
          <h3 className="absolute top-5 left-6 sm:left-8 text-xl sm:text-2xl font-bold uppercase text-gray-800">
            Цемент
          </h3>
        </Link>
      </div>

      <div data-aos="fade-up-left" className="max-w-6xl mx-auto mt-12 px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#272E28] uppercase text-center mb-8">
          Наши преимущества
        </h2>

        <div
          className="
            grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3
            gap-6 sm:gap-10 text-center
          "
        >
          <div className="border border-[#D3D1CF] rounded-lg p-6 sm:p-8 flex flex-col items-center justify-center shadow-sm bg-white">
            <img src="/public/money.svg" className="mb-4 h-20 sm:h-24" />
            <p className="font-medium text-lg sm:text-[20px]">Любая форма оплаты</p>
          </div>

          <div className="border border-[#D3D1CF] rounded-lg p-6 sm:p-8 flex flex-col items-center justify-center shadow-sm bg-white">
            <img src="/public/location.svg" className="mb-4 h-20 sm:h-24" />
            <p className="font-medium text-lg sm:text-[20px]">
              Поставки по Кемеровской области и России
            </p>
          </div>

          <div className="border border-[#D3D1CF] rounded-lg p-6 sm:p-8 flex flex-col items-center justify-center shadow-sm bg-white">
            <img src="/public/usta.svg" className="mb-4 h-20 sm:h-24" />
            <p className="font-medium text-lg sm:text-[20px]">Собственное производство</p>
          </div>

          <div className="sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row justify-center gap-6 sm:gap-10 mt-5">
            <div className="border border-[#D3D1CF] rounded-lg p-6 sm:p-8 flex flex-col items-center justify-center shadow-sm bg-white w-full sm:w-80">
              <img src="/public/like.svg" className="mb-4 h-20 sm:h-24" />
              <p className="font-medium text-lg sm:text-[20px]">Качественная продукция</p>
            </div>

            <div className="border border-[#D3D1CF] rounded-lg p-6 sm:p-8 flex flex-col items-center justify-center shadow-sm bg-white w-full sm:w-80">
              <img src="/public/moneylike.svg" className="mb-4 h-20 sm:h-24" />
              <p className="font-medium text-lg sm:text-[20px]">Цены первого поставщика</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section1;
