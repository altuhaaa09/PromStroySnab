import React, { useState, useEffect } from "react";
import { MdLocationOn, MdWarehouse } from "react-icons/md";
import { FaPhone, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { RiAccountCircleFill } from "react-icons/ri";
import { Link } from "react-router-dom";

const Header = ({ cartItems }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerData, setHeaderData] = useState({
    warehouseText: "работа склада с 8:00 до 20:00, доставка 24/7",
    address: "101000, г. Москва, ул. Мясницкая 24/7, стр. 3, оф. 322",
    phone: "+7 988 289 2387",
    companyName: "ПромСтройСнаб",
    login: { text: "Войти", link: "/login" },
    menu: [
      { name: "ГЛАВНАЯ", link: "/" },
      { name: "КАТАЛОГ", link: "/catalog" },
      { name: "КОНТАКТЫ", link: "/contacts" },
      { name: "О НАС", link: "/about" },
      { name: "ОПТОВИКАМ", link: "/opt" },
    ],
  });

  const totalPrice = (cartItems || []).reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );

  useEffect(() => {
    fetch("http://localhost:5000/header")
      .then(res => res.json())
      .then(data => setHeaderData(data.header))
      .catch(err => console.error("Ошибка загрузки header API:", err));
  }, []);




  return (
    <header className="bg-white">
      <div className="bg-gray-100 text-gray-800 text-xs sm:text-sm flex flex-col md:flex-row justify-between items-center px-4 sm:px-6 lg:px-12 py-2">
        <div className="flex items-center gap-2 mb-1 md:mb-0 text-center md:text-left">
          <MdWarehouse className="text-black text-xl lg:text-2xl" />
          <span className="font-semibold">
            {headerData.warehouseText}
          </span>
        </div>

        <div className="flex items-center gap-2 text-center md:text-left mt-1 md:mt-0">
          <MdLocationOn className="text-black text-lg lg:text-xl" />
          <span className="font-semibold hidden sm:inline">{headerData.address}</span>
        </div>

        <div className="flex items-center gap-3 mt-1 md:mt-0">
          <FaPhone className="text-black text-lg lg:text-xl" />
          <span className="font-semibold text-sm sm:text-base">{headerData.phone}</span>
          <button className="flex items-center gap-1 hover:text-[#7FAD39] font-medium border-l-2 pl-3">
            <RiAccountCircleFill className="text-black text-xl lg:text-2xl" />
            <Link to={headerData.login.link}>
              <span className="hidden sm:inline">{headerData.login.text}</span>
            </Link>
          </button>
        </div>
      </div>

      <nav className="bg-[#7FAD39] flex flex-col md:flex-row justify-between items-center px-4 sm:px-8 lg:px-16 py-3 relative">
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-2 md:mb-0">{headerData.companyName}</h1>

        <button
          className="md:hidden text-white text-2xl absolute right-5 top-4"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul
          className={`${menuOpen ? "flex" : "hidden"} md:flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 text-sm sm:text-base md:text-lg font-semibold text-gray-100 bg-[#7FAD39] md:bg-transparent w-full md:w-auto py-4 md:py-0 absolute md:static top-full left-0`}
        >
          {headerData.menu.map((item) => (
            <li
              key={item.name}
              className="
                relative cursor-pointer text-gray-100
                after:absolute after:left-0 after:right-0 after:bottom-[-3px]
                after:h-[3px] after:w-0 after:bg-white
                after:rounded after:transition-all after:duration-400
                hover:text-white hover:after:w-full
              "
            >
              <Link
                to={item.link}
                onClick={() => {
                  setMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 text-white font-medium mt-3 md:mt-0">
          <Link to="/cart" aria-label="Корзина">
            <FaShoppingCart className="text-2xl lg:text-3xl" />
          </Link>
          <span className="text-sm sm:text-base">
            товары:{" "}
            <b className="font-bold">{totalPrice.toLocaleString("ru-RU")} ₽</b>
          </span>
        </div>
      </nav>
    </header>
  );
};

export default Header;
