import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPhone, FaVk, FaOdnoklassniki, FaTelegramPlane, FaRegCalendarAlt, FaClipboardList } from "react-icons/fa";
import { MdLocationOn, MdWarehouse } from "react-icons/md";

const Footer = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    agree: false,
  });
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, email, agree } = formData;
    if (name && phone && email && agree) {
      setIsSent(true);
      setTimeout(() => setIsSent(false), 2500);
      setFormData({ name: "", phone: "", email: "", agree: false });
    } else {
      alert("Пожалуйста, заполните все поля и согласитесь с политикой конфиденциальности.");
    }
  };

  return (
    <div id="footer" className="font-sans text-gray-800">

      <div data-aos="fade-up-left" className="max-w-4xl mx-auto mt-[50px] mb-20 px-4">
        <div className="bg-white rounded-xl overflow-hidden shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-8 p-6 md:p-12">

            <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
              <h2 className="text-gray-800 font-semibold text-2xl mb-6 leading-snug max-w-md">
                Уточните любую информацию, заказав обратный звонок
              </h2>
              <form onSubmit={handleSubmit} className="grid gap-4 w-full max-w-md">
                <input
                  type="text"
                  name="name"
                  placeholder="Ваше имя"
                  value={formData.name}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Ваш телефон"
                  value={formData.phone}
                  onChange={handleChange}
                  className="border border-green-400 rounded-md py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Ваша почта"
                  value={formData.email}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <label className="text-sm flex items-start gap-2">
                  <input
                    type="checkbox"
                    name="agree"
                    checked={formData.agree}
                    onChange={handleChange}
                    className="mt-1 accent-green-600"
                  />
                  <span>
                    Согласен с обработкой моих персональных данных в соответствии с{" "}
                    <a href="#" className="underline text-black hover:text-[#7FAD39]">
                      политикой конфиденциальности
                    </a>
                  </span>
                </label>
              </form>
            </div>

           
            <div className="flex flex-col items-center mt-20 md:mt-0">
              <img
                src="/public/man3.svg"
                alt="Операторы"
                className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-lg"
              />
              <motion.button
                type="submit"
                onClick={handleSubmit}
                className={`mt-6 font-medium py-3 px-10 rounded-md transition w-full max-w-xs ${
                  isSent ? "bg-green-500 text-white" : "bg-[#7FAD39] hover:bg-[#699a1e] text-white"
                }`}
                whileTap={{ scale: 0.97 }}
              >
                {isSent ? "Успешно отправлено!" : "Отправить"}
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      
      <div data-aos="fade-down-right" className="max-w-6xl mx-auto px-4 md:px-6 mb-20">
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
      <div className="border-t border-gray-700"></div>
      <footer className="py-12 text-sm px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div>
            <ul className="space-y-4 text-[#272E28] font-bold">
              <li className="text-[#7FAD39]">ГЛАВНАЯ</li>
              <li>КАТАЛОГ</li>
              <li>КОНТАКТЫ</li>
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
            <button className="bg-[#7FAD39] hover:bg-[#699a1e] text-white rounded-lg px-6 py-2 mt-4 transition">
              заказать звонок
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
