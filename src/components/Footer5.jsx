import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPhone, FaVk, FaOdnoklassniki, FaTelegramPlane, FaRegCalendarAlt, FaClipboardList } from "react-icons/fa";
import { MdLocationOn, MdWarehouse } from "react-icons/md";

const Footer4 = () => {
    return (
        <div>
            {/* ======== ФУТЕР ======== */}
            <div className="border-t border-gray-700 mx-auto"></div>
            <footer className="py-12 text-sm px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <ul className="space-y-4 text-[#272E28] font-bold">
                            <li>ГЛАВНАЯ</li>
                            <li className="text-[#7FAD39]">КАТАЛОГ</li>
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
                        <button className="bg-[#7FAD39] hover:bg-[#71a523] text-white rounded-lg px-6 py-2 mt-4 transition">
                            заказать звонок
                        </button>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer4;
