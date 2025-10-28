import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPhone, FaVk, FaOdnoklassniki, FaTelegramPlane, FaRegCalendarAlt, FaClipboardList } from "react-icons/fa";
import { MdLocationOn, MdWarehouse } from "react-icons/md";

const Footer6 = () => {
  
  return (
    <div data-aos="flip-left" className="font-sans text-gray-800">

      <div className="max-w-6xl mx-auto px-4 md:px-6 mb-20 mt-12">
        <h3 className="text-center font-bold text-2xl mb-8 uppercase">Контакты</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-5">
            <p className="flex items-center gap-4">
              <FaPhone className="text-black text-lg" /> <span className="font-bold">+7 988 289 2387</span>
            </p>
            <p className="flex items-center gap-4 font-bold text-[16px]">
              <FaRegCalendarAlt className="text-black text-lg" /> доставка 24/7
            </p>
            <p className="flex items-center gap-4 font-bold">
              <MdWarehouse className="text-black text-lg" /> работа склада с 8:00 до 20:00
            </p>
            <p className="flex items-start gap-2 font-bold">
              <MdLocationOn className="text-black text-xl mt-1" />
              <span>
                101000, г. Москва, ул. Мясницкая 24/7, стр. 3, этаж 3, оф. 322
              </span>
            </p>

            <div className="mt-3">
              <p className="flex items-center gap-4 font-bold text-lg">
                <FaClipboardList className="text-black text-lg" /> Реквизиты:
              </p>
              <ul className="list-disc list-inside text-black ml-6 mt-2 space-y-1">
                <li>УНП 190823780</li>
                <li>ОКПО 377225215000</li>
                <li>р/с BY57MMBN3012021830010930000</li>
                <li>в ОАО «Банк Дабрабыт»</li>
                <li>BIC банка MMBNBY22</li>
              </ul>
            </div>
          </div>

          <div>
            <iframe
              title="map"
              src="https://www.google.com/maps?q=Москва,+ул.+Мясницкая+24/7&output=embed"
              className="w-full h-60 rounded-lg shadow-sm border border-gray-300"
              allowFullScreen
              loading="lazy"
            ></iframe>
            <p className="text-[15px] mt-4 leading-5 text-black">
              г. Минск, ул. Коммунистическая, 4/9 <br />
              Тел.(факс) (017) 354-75-75, 256-14-03, 377-50-64 (бухг). <br />
              Директор — Гринтовский Владимир Юрьевич, действующий на основании Устава
            </p>
          </div>
        </div>
      </div>

      {/* ======== ФУТЕР ======== */}
     <div className="border-t border-gray-700 mx-auto"></div>
      <footer className="py-12 text-sm px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <ul className="space-y-4 text-[#272E28] font-bold">
              <li>ГЛАВНАЯ</li>
              <li>КАТАЛОГ</li>
              <li className="text-[#7FAD39]">КОНТАКТЫ</li>
              <li>О НАС</li>
              <li>ОПТОВИКАМ</li>
            </ul>
          </div>

          <div>
            <ul className="space-y-4 text-[#272E28] font-semibold">
              <li>Щебень</li>
              <li>Песок</li>
              <li>Цемент</li>
              <li>Уголь</li>
              <li>Древесина</li>
              <li>Пиломатериалы</li>
            </ul>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <p className="flex items-center gap-2 font-semibold">
              101000, г. Москва, ул. Мясницкая 24/7 <MdLocationOn className="text-black mt-1" />
            </p>
            <p className="font-semibold">этаж 3, оф. 322</p>
            <p className="flex items-center gap-2 font-semibold mt-4">
              +7 988 289 2387 <FaPhone className="text-black w-5" />
            </p>
            <div className="flex gap-4 mt-4 text-xl text-black">
              <FaVk />
              <FaOdnoklassniki />
              <FaTelegramPlane />
            </div>
            <button className="bg-[#7FAD39] hover:bg-[#5f8626] text-white rounded-lg px-6 py-2 mt-4 transition">
              заказать звонок
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer6;
