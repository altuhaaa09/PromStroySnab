import React, { useState } from "react";
import Header from "../components/Header.jsx";
import Footer5 from "../components/Footer5.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { FaShoppingCart, FaFilter } from "react-icons/fa";
import { Link } from "react-router-dom";



const categories = [
  {
    name: "Уголь",
    img: "/miniugol.svg",
    imgBig: "/bigugol.png",
    price: 5050,
    oldPrice: 7750,
    discount: 20,
  },
  {
    name: "Пиломатериалы",
    img: "/minipilomaterialy.svg",
    imgBig: "/bigpilomaterialy.png",
    price: 4200,
    oldPrice: 4900,
    discount: 15,
  },
  {
    name: "Цемент",
    img: "/minicement.svg",
    imgBig: "/bigcement.png",
    price: 3100,
    oldPrice: 4100,
    discount: 25,
  },
  {
    name: "Песок",
    img: "/minipesok.svg",
    imgBig: "/bigpesok.png",
    price: 1800,
    oldPrice: 2200,
    discount: 10,
  },
  {
    name: "Щебень",
    img: "/minisheben.svg",
    imgBig: "/bigsheben.png",
    price: 2700,
    oldPrice: 3600,
    discount: 25,
  },
  {
    name: "Все товары",
    img: "/miniugol.svg",
    imgBig: "/bigvsetovaru.png",
  },
];

const allProducts = [
  {
    id: 1,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК в мешках по 700КГ фр 10-70мм",
    price: 5200,
    image: "/ugol1.svg",
  },
  {
    id: 2,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК",
    price: 7800,
    image: "/ugol2.svg",
  },
  {
    id: 3,
    category: "Цемент",
    name: "Цемент ПЦ600, Обычный ПЦ",
    price: 3000,
    image: "/cement6.png",
  },
  {
    id: 4,
    category: "Песок",
    name: "Песок строительный",
    price: 1800,
    image: "/pesok1.png",
  },
  {
    id: 5,
    category: "Щебень",
    name: "Гранитный щебень",
    price: 3000,
    image: "/sheben1.png",
  },
  {
    id: 6,
    category: "Пиломатериалы",
    name: "Доска обрезная",
    price: 4200,
    image: "/pilomaterialy1.png",
  },
  {
    id: 7,
    category: "Уголь",
    name: "Каменный уголь марки ДР: ДПК",
    price: 1600,
    image: "/ugol3.svg",
  },
  {
    id: 8,
    category: "Уголь",
    name: "Энергетический уголь марки Д",
    price: 5050,
    image: "/ugol4.svg",
  },
  {
    id: 9,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК",
    price: 7800,
    image: "/ugol2.svg",
  },
  {
    id: 10,
    category: "Уголь",
    name: "Каменный уголь марки ДР: ДПК",
    price: 1600,
    image: "/ugol3.svg",
  },
  {
    id: 11,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК в мешках по 700КГ фр 10-70мм",
    price: 5200,
    image: "/ugol1.svg",
  },
  {
    id: 12,
    category: "Уголь",
    name: "Энергетический уголь марки Д",
    price: 5050,
    image: "/ugol4.svg",
  },
  {
    id: 13,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК",
    price: 7800,
    image: "/ugol2.svg",
  },
  {
    id: 14,
    category: "Уголь",
    name: "Каменный уголь марки ДР: ДПК",
    price: 1600,
    image: "/ugol3.svg",
  },
  {
    id: 15,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК в мешках по 700КГ фр 10-70мм",
    price: 5200,
    image: "/ugol1.svg",
  },
  {
    id: 16,
    category: "Уголь",
    name: "Энергетический уголь марки Д",
    price: 5050,
    image: "/ugol4.svg",
  },
  {
    id: 17,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК",
    price: 7800,
    image: "/ugol2.svg",
  },
  {
    id: 18,
    category: "Уголь",
    name: "Каменный уголь марки ДР: ДПК",
    price: 1600,
    image: "/ugol3.svg",
  },
  {
    id: 19,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК в мешках по 700КГ фр 10-70мм",
    price: 5200,
    image: "/ugol1.svg",
  },
  {
    id: 20,
    category: "Уголь",
    name: "Энергетический уголь марки Д",
    price: 5050,
    image: "/ugol4.svg",
  },
  {
    id: 21,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК",
    price: 7800,
    image: "/ugol2.svg",
  },
  {
    id: 22,
    category: "Уголь",
    name: "Каменный уголь марки ДР: ДПК",
    price: 1600,
    image: "/ugol3.svg",
  },
  {
    id: 23,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК в мешках по 700КГ фр 10-70мм",
    price: 5200,
    image: "/ugol1.svg",
  },
  {
    id: 24,
    category: "Уголь",
    name: "Энергетический уголь марки Д",
    price: 5050,
    image: "/ugol4.svg",
  },
  {
    id: 25,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК",
    price: 7800,
    image: "/ugol2.svg",
  },
  {
    id: 26,
    category: "Уголь",
    name: "Каменный уголь марки ДР: ДПК",
    price: 1600,
    image: "/ugol3.svg",
  },
  {
    id: 27,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК в мешках по 700КГ фр 10-70мм",
    price: 5200,
    image: "/ugol1.svg",
  },
  {
    id: 28,
    category: "Уголь",
    name: "Энергетический уголь марки Д",
    price: 5050,
    image: "/ugol4.svg",
  },
  {
    id: 29,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК",
    price: 7800,
    image: "/ugol2.svg",
  },
  {
    id: 30,
    category: "Уголь",
    name: "Каменный уголь марки ДР: ДПК",
    price: 1600,
    image: "/ugol3.svg",
  },
  {
    id: 31,
    category: "Уголь",
    name: "Уголь каменный сортовой ДПК в мешках по 700КГ фр 10-70мм",
    price: 5200,
    image: "/ugol1.svg",
  },
  {
    id: 32,
    category: "Уголь",
    name: "Энергетический уголь марки Д",
    price: 5050,
    image: "/ugol4.svg",
  },
  {
    id: 33,
    category: "Пиломатериалы",
    name: "Брус Квадратное и прямоугольное сечение",
    price: 4200,
    image: "/carkas.png",
  },
  {
    id: 34,
    category: "Пиломатериалы",
    name: "Узкий и тонкий пиломатериал.",
    price: 6300,
    image: "/reika.png",
  },
  {
    id: 35,
    category: "Пиломатериалы",
    name: "Узкие дощечки с фаской.",
    price: 7800,
    image: "/shtaketnik.png",
  },
  {
    id: 36,
    category: "Пиломатериалы",
    name: "Брус Квадратное и прямоугольное сечение",
    price: 4200,
    image: "/carkas.png",
  },
  {
    id: 37,
    category: "Пиломатериалы",
    name: "Узкий и тонкий пиломатериал.",
    price: 6300,
    image: "/reika.png",
  },
  {
    id: 38,
    category: "Пиломатериалы",
    name: "Узкие дощечки с фаской.",
    price: 7800,
    image: "/shtaketnik.png",
  },
  {
    id: 39,
    category: "Пиломатериалы",
    name: "Доска обрезная",
    price: 5500,
    image: "/pilomaterialy1.png",
  },
  {
    id: 40,
    category: "Пиломатериалы",
    name: "Брус Квадратное и прямоугольное сечение",
    price: 4200,
    image: "/carkas.png",
  },
  {
    id: 41,
    category: "Пиломатериалы",
    name: "Узкий и тонкий пиломатериал.",
    price: 6300,
    image: "/reika.png",
  },
  {
    id: 42,
    category: "Пиломатериалы",
    name: "Узкие дощечки с фаской.",
    price: 7800,
    image: "/shtaketnik.png",
  },
  {
    id: 43,
    category: "Пиломатериалы",
    name: "Доска обрезная",
    price: 5500,
    image: "/pilomaterialy1.png",
  },
  {
    id: 44,
    category: "Пиломатериалы",
    name: "Брус Квадратное и прямоугольное сечение",
    price: 4200,
    image: "/carkas.png",
  },
  {
    id: 45,
    category: "Пиломатериалы",
    name: "Узкий и тонкий пиломатериал.",
    price: 6300,
    image: "/reika.png",
  },
  {
    id: 46,
    category: "Пиломатериалы",
    name: "Узкие дощечки с фаской.",
    price: 7800,
    image: "/shtaketnik.png",
  },
  {
    id: 47,
    category: "Пиломатериалы",
    name: "Доска обрезная",
    price: 5500,
    image: "/pilomaterialy1.png",
  },
  {
    id: 48,
    category: "Пиломатериалы",
    name: "Брус Квадратное и прямоугольное сечение",
    price: 4200,
    image: "/carkas.png",
  },
  {
    id: 49,
    category: "Пиломатериалы",
    name: "Узкий и тонкий пиломатериал.",
    price: 6300,
    image: "/reika.png",
  },
  {
    id: 50,
    category: "Пиломатериалы",
    name: "Узкие дощечки с фаской.",
    price: 7800,
    image: "/shtaketnik.png",
  },
  {
    id: 51,
    category: "Пиломатериалы",
    name: "Доска обрезная",
    price: 5500,
    image: "/pilomaterialy1.png",
  },
  {
    id: 52,
    category: "Пиломатериалы",
    name: "Брус Квадратное и прямоугольное сечение",
    price: 4200,
    image: "/carkas.png",
  },
  {
    id: 53,
    category: "Пиломатериалы",
    name: "Узкий и тонкий пиломатериал.",
    price: 6300,
    image: "/reika.png",
  },
  {
    id: 54,
    category: "Пиломатериалы",
    name: "Узкие дощечки с фаской.",
    price: 7800,
    image: "/shtaketnik.png",
  },
  {
    id: 55,
    category: "Пиломатериалы",
    name: "Доска обрезная",
    price: 5500,
    image: "/pilomaterialy1.png",
  },
  {
    id: 56,
    category: "Цемент",
    name: "Цемент ПЦ400 Сульфатостойкий ПЦ",
    price: 4000,
    image: "/cement4.png",
  },
  {
    id: 57,
    category: "Цемент",
    name: "Цемент ПЦ500, Быстротвердеющий ПЦ",
    price: 4200,
    image: "/cement5.png",
  },
  {
    id: 58,
    category: "Цемент",
    name: "Цемент ПЦ400, Пуццолановый ПЦ",
    price: 4500,
    image: "/cement7.png",
  },
  {
    id: 59,
    category: "Цемент",
    name: "Цемент ПЦ600, Обычный ПЦ",
    price: 3000,
    image: "/cement6.png",
  },
  {
    id: 60,
    category: "Цемент",
    name: "Цемент ПЦ400 Сульфатостойкий ПЦ",
    price: 4000,
    image: "/cement4.png",
  },
  {
    id: 61,
    category: "Цемент",
    name: "Цемент ПЦ500, Быстротвердеющий ПЦ",
    price: 4200,
    image: "/cement5.png",
  },
  {
    id: 62,
    category: "Цемент",
    name: "Цемент ПЦ400, Пуццолановый ПЦ",
    price: 4500,
    image: "/cement7.png",
  },
  {
    id: 63,
    category: "Цемент",
    name: "Цемент ПЦ600, Обычный ПЦ",
    price: 3000,
    image: "/cement6.png",
  },
  {
    id: 64,
    category: "Цемент",
    name: "Цемент ПЦ400 Сульфатостойкий ПЦ",
    price: 4000,
    image: "/cement4.png",
  },
  {
    id: 65,
    category: "Цемент",
    name: "Цемент ПЦ500, Быстротвердеющий ПЦ",
    price: 4200,
    image: "/cement5.png",
  },
  {
    id: 66,
    category: "Цемент",
    name: "Цемент ПЦ400, Пуццолановый ПЦ",
    price: 4500,
    image: "/cement7.png",
  },
  {
    id: 67,
    category: "Цемент",
    name: "Цемент ПЦ600, Обычный ПЦ",
    price: 3000,
    image: "/cement6.png",
  },
  {
    id: 68,
    category: "Цемент",
    name: "Цемент ПЦ400 Сульфатостойкий ПЦ",
    price: 4000,
    image: "/cement4.png",
  },
  {
    id: 69,
    category: "Цемент",
    name: "Цемент ПЦ500, Быстротвердеющий ПЦ",
    price: 4200,
    image: "/cement5.png",
  },
  {
    id: 70,
    category: "Цемент",
    name: "Цемент ПЦ400, Пуццолановый ПЦ",
    price: 4500,
    image: "/cement7.png",
  },
  {
    id: 71,
    category: "Цемент",
    name: "Цемент ПЦ600, Обычный ПЦ",
    price: 3000,
    image: "/cement6.png",
  },
  {
    id: 72,
    category: "Цемент",
    name: "Цемент ПЦ400 Сульфатостойкий ПЦ",
    price: 4000,
    image: "/cement4.png",
  },
  {
    id: 73,
    category: "Цемент",
    name: "Цемент ПЦ500, Быстротвердеющий ПЦ",
    price: 4200,
    image: "/cement5.png",
  },
  {
    id: 74,
    category: "Цемент",
    name: "Цемент ПЦ400, Пуццолановый ПЦ",
    price: 4500,
    image: "/cement7.png",
  },
  {
    id: 75,
    category: "Песок",
    name: "Карьерный песок",
    price: 2500,
    image: "/pesok3.png",
  },
  {
    id: 76,
    category: "Песок",
    name: "Речной песок",
    price: 2200,
    image: "/pesok4.png",
  },
  {
    id: 77,
    category: "Песок",
    name: "Гравийный песок",
    price: 3500,
    image: "/pesok5.png",
  },
  {
    id: 78,
    category: "Песок",
    name: "Песок строительный",
    price: 1800,
    image: "/pesok1.png",
  },
  {
    id: 79,
    category: "Песок",
    name: "Карьерный песок",
    price: 2500,
    image: "/pesok3.png",
  },
  {
    id: 80,
    category: "Песок",
    name: "Речной песок",
    price: 2200,
    image: "/pesok4.png",
  },
  {
    id: 81,
    category: "Песок",
    name: "Гравийный песок",
    price: 3500,
    image: "/pesok5.png",
  },
  {
    id: 82,
    category: "Песок",
    name: "Песок строительный",
    price: 1800,
    image: "/pesok1.png",
  },
  {
    id: 83,
    category: "Песок",
    name: "Карьерный песок",
    price: 2500,
    image: "/pesok3.png",
  },
  {
    id: 84,
    category: "Песок",
    name: "Речной песок",
    price: 2200,
    image: "/pesok4.png",
  },
  {
    id: 85,
    category: "Песок",
    name: "Гравийный песок",
    price: 3500,
    image: "/pesok5.png",
  },
  {
    id: 86,
    category: "Песок",
    name: "Песок строительный",
    price: 1800,
    image: "/pesok1.png",
  },
  {
    id: 87,
    category: "Песок",
    name: "Карьерный песок",
    price: 2500,
    image: "/pesok3.png",
  },
  {
    id: 88,
    category: "Песок",
    name: "Речной песок",
    price: 2200,
    image: "/pesok4.png",
  },
  {
    id: 89,
    category: "Песок",
    name: "Гравийный песок",
    price: 3500,
    image: "/pesok5.png",
  },
  {
    id: 90,
    category: "Песок",
    name: "Песок строительный",
    price: 1800,
    image: "/pesok1.png",
  },
  {
    id: 91,
    category: "Песок",
    name: "Карьерный песок",
    price: 2500,
    image: "/pesok3.png",
  },
  {
    id: 92,
    category: "Песок",
    name: "Речной песок",
    price: 2200,
    image: "/pesok4.png",
  },
  {
    id: 93,
    category: "Песок",
    name: "Гравийный песок",
    price: 3500,
    image: "/pesok5.png",
  },
  {
    id: 94,
    category: "Щебень",
    name: "Известняковый щебень",
    price: 2000,
    image: "/sheben3.png",
  },
  {
    id: 95,
    category: "Щебень",
    name: "Доломитовый щебень",
    price: 2500,
    image: "/sheben4.png",
  },
  {
    id: 96,
    category: "Щебень",
    name: "Шлаковый щебень",
    price: 5000,
    image: "/sheben5.png",
  },
  {
    id: 97,
    category: "Щебень",
    name: "Гранитный щебень",
    price: 3000,
    image: "/sheben1.png",
  },
  {
    id: 98,
    category: "Щебень",
    name: "Известняковый щебень",
    price: 2000,
    image: "/sheben3.png",
  },
  {
    id: 99,
    category: "Щебень",
    name: "Доломитовый щебень",
    price: 2500,
    image: "/sheben4.png",
  },
  {
    id: 100,
    category: "Щебень",
    name: "Шлаковый щебень",
    price: 5000,
    image: "/sheben5.png",
  },
  {
    id: 101,
    category: "Щебень",
    name: "Гранитный щебень",
    price: 3000,
    image: "/sheben1.png",
  },
  {
    id: 102,
    category: "Щебень",
    name: "Известняковый щебень",
    price: 2000,
    image: "/sheben3.png",
  },
  {
    id: 103,
    category: "Щебень",
    name: "Доломитовый щебень",
    price: 2500,
    image: "/sheben4.png",
  },
  {
    id: 104,
    category: "Щебень",
    name: "Шлаковый щебень",
    price: 5000,
    image: "/sheben5.png",
  },
  {
    id: 105,
    category: "Щебень",
    name: "Гранитный щебень",
    price: 3000,
    image: "/sheben1.png",
  },
  {
    id: 106,
    category: "Щебень",
    name: "Известняковый щебень",
    price: 2000,
    image: "/sheben3.png",
  },
  {
    id: 107,
    category: "Щебень",
    name: "Доломитовый щебень",
    price: 2500,
    image: "/sheben4.png",
  },
  {
    id: 108,
    category: "Щебень",
    name: "Шлаковый щебень",
    price: 5000,
    image: "/sheben5.png",
  },
  {
    id: 109,
    category: "Щебень",
    name: "Гранитный щебень",
    price: 3000,
    image: "/sheben1.png",
  },
  {
    id: 110,
    category: "Щебень",
    name: "Известняковый щебень",
    price: 2000,
    image: "/sheben3.png",
  },
  {
    id: 111,
    category: "Щебень",
    name: "Доломитовый щебень",
    price: 2500,
    image: "/sheben4.png",
  },
  {
    id: 112,
    category: "Щебень",
    name: "Шлаковый щебень",
    price: 5000,
    image: "/sheben5.png",
  },
  {
    id: 113,
    category: "Щебень",
    name: "Гранитный щебень",
    price: 3000,
    image: "/sheben1.png",
  },
  {
    id: 114,
    category: "Щебень",
    name: "Известняковый щебень",
    price: 2000,
    image: "/sheben3.png",
  },
  {
    id: 115,
    category: "Щебень",
    name: "Доломитовый щебень",
    price: 2500,
    image: "/sheben4.png",
  },
  {
    id: 116,
    category: "Щебень",
    name: "Шлаковый щебень",
    price: 5000,
    image: "/sheben5.png",
  },
  {
    id: 117,
    category: "Щебень",
    name: "Гранитный щебень",
    price: 3000,
    image: "/sheben1.png",
  },
  {
    id: 118,
    category: "Щебень",
    name: "Известняковый щебень",
    price: 2000,
    image: "/sheben3.png",
  },
  {
    id: 119,
    category: "Щебень",
    name: "Доломитовый щебень",
    price: 2500,
    image: "/sheben4.png",
  },
  {
    id: 120,
    category: "Щебень",
    name: "Шлаковый щебень",
    price: 5000,
    image: "/sheben5.png",
  },
];

const Catalog = () => {
  const [selectedCategory, setSelectedCategory] = useState("Все товары");
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [weightFilter, setWeightFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 16;

  const currentCategory = categories.find((c) => c.name === selectedCategory);

  const filteredProducts = allProducts
    .filter((product) => {
      const inCategory =
        selectedCategory === "Все товары" || product.category === selectedCategory;
      const inPriceRange =
        (!priceFrom || product.price >= parseInt(priceFrom)) &&
        (!priceTo || product.price <= parseInt(priceTo));
      const matchesWeight =
        !weightFilter || product.weight.toLowerCase().includes(weightFilter.toLowerCase());
      return inCategory && inPriceRange && matchesWeight;
    })
    .sort((a, b) => (sortOrder === "asc" ? a.price - b.price : b.price - a.price));

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  return (
    <>

      <section data-aos="zoom-in-up"
        className="relative bg-cover bg-center bg-no-repeat h-[80px] sm:h-[100px] md:h-[120px] flex justify-center items-center text-white"
        style={{ backgroundImage: "url('/hero.png')" }}
      >
        <h1 className="relative text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-wider drop-shadow-md">
          Каталог
        </h1>
      </section>

      <main className="max-w-6xl mx-auto px-3 sm:px-6 py-8 sm:py-10">

        <div data-aos="fade-up" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-10">
          {categories.map((cat, i) => {
            const isActive = selectedCategory === cat.name;
            const isAll = cat.name === "Все товары";

            return (
              <button
                key={i}
                onClick={() => {
                  setSelectedCategory(cat.name);
                  setCurrentPage(1);
                }}
                className={`flex items-center justify-center h-[90px] sm:h-[100px] border-2 rounded-xl overflow-hidden transition-colors duration-300 
            ${isActive
                    ? "bg-[#7FAD39] border-[#7FAD39] text-white"
                    : "bg-white border-[#7FAD39] text-[#7FAD39]"
                  }
            hover:bg-[#7FAD39] hover:text-white`}
              >
                {isAll ? (
                  <span data-aos="fade-up" className="text-lg sm:text-xl md:text-2xl font-bold tracking-[1px]">{cat.name}</span>
                ) : (
                  <>
                    <div className="w-[70px] sm:w-[90px] flex items-center justify-center p-2">
                      <img src={cat.img} alt={cat.name} className="max-h-[50px] sm:max-h-[60px] object-contain" />
                    </div>
                    <div
                      className={`h-[50%] w-[2px] mx-2 ${isActive ? "bg-white" : "bg-[#7FAD39]"}`}
                    />
                    <div data-aos="fade-up" className="flex-1 flex justify-center">
                      <span className="text-lg sm:text-xl font-bold tracking-[1px]">{cat.name}</span>
                    </div>
                  </>
                )}
              </button>
            );
          })}
        </div>

        <div data-aos="fade-up" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <aside className="border border-gray-300 rounded-lg shadow-md bg-white p-5 order-1 md:order-none">
            <h2 className="text-lg sm:text-xl font-semibold text-white text-center mb-4 bg-[#7FAD39] rounded-lg py-1">
              Фильтр
            </h2>

            <div className="space-y-4 text-sm">
              <div>
                <label className="block font-semibold mb-1">Категория</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full border rounded-md px-2 py-1"
                >
                  {categories.map((c, idx) => (
                    <option key={idx}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div data-aos="flip-left">
                <label className="block font-semibold mb-1">Вес</label>
                <input
                  type="text"
                  value={weightFilter}
                  onChange={(e) => setWeightFilter(e.target.value)}
                  placeholder="например, 25 кг"
                  className="w-full border rounded-md px-2 py-1"
                />
              </div>

              <div data-aos="flip-left">
                <label className="block font-semibold mb-1">Цена</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="от"
                    value={priceFrom}
                    onChange={(e) => setPriceFrom(e.target.value)}
                    className="w-1/2 border rounded-md px-2 py-1"
                  />
                  <input
                    type="number"
                    placeholder="до"
                    value={priceTo}
                    onChange={(e) => setPriceTo(e.target.value)}
                    className="w-1/2 border rounded-md px-2 py-1"
                  />
                </div>
              </div>

              <div data-aos="flip-left">
                <label className="block font-semibold mb-1">Сортировка</label>
                <select
                  className="w-full border rounded-md px-2 py-1"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="asc">от дешёвого к дорогому</option>
                  <option value="desc">от дорогого к дешёвому</option>
                </select>
              </div>
            </div>
          </aside>

          <section data-aos="zoom-in-up"
            className="md:col-span-2 border rounded-lg shadow-md overflow-hidden bg-cover bg-center bg-no-repeat text-white flex flex-col"
            style={{
              backgroundImage: `url('${currentCategory?.imgBig || "/default-bg.jpg"}')`,
            }}
          >
            <div className="bg-black/30 p-6 flex-1 flex flex-col justify-between">
              <div className="text-center">
                <h3 className="text-2xl sm:text-3xl text-black uppercase font-bold mb-2 mt-12">
                  {currentCategory?.name || "Категория"}
                </h3>

                {currentCategory?.discount && (
                  <p className="text-black mb-1">
                    Скидка <span className="font-bold">{currentCategory.discount}%</span>
                  </p>
                )}

                {currentCategory?.price && (
                  <p className="text-lg font-bold mb-10 text-white">
                    {currentCategory.price} руб/м³{" "}
                    <span className="line-through text-gray-400 ml-2 font-semibold">
                      {currentCategory.oldPrice} руб/м³
                    </span>
                  </p>
                )}
              </div>

              <div className="flex justify-center sm:justify-center mb-20">
                <button className="bg-[#7FAD39] hover:bg-[#6b9632] text-white font-semibold py-2 px-6 rounded-lg transition">
                  Купить сейчас
                </button>
              </div>
            </div>
          </section>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {paginatedProducts.map((product) => (
            <Link to={`/product/${product.id}`} key={product.id} className="h-full">
              <div
                data-aos="fade-up"
                className="h-full bg-white rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden flex flex-col"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1 text-center">
                  <div className="flex-1 flex flex-col justify-start">
                    <h3 className="text-base font-semibold text-black mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">{product.weight}</p>
                  </div>
                  <div className="mt-auto">
                    <button className="w-full bg-[#8BC34A] hover:bg-[#7EB43F] text-white font-semibold rounded-lg py-2 px-4 flex justify-between items-center transition">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold">
                          {product.price.toLocaleString('ru-RU')}
                        </span>
                        <span className="text-sm font-medium opacity-90">руб/т</span>
                      </div>
                      <div className="h-6 w-px bg-white opacity-70 mx-3"></div>
                      <FaShoppingCart className="text-xl opacity-90" />
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>


        {totalPages > 1 && (
          <div data-aos="fade-up" className="flex justify-center mt-10 space-x-2 flex-wrap">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition ${currentPage === i + 1
                  ? "bg-[#7FAD39] text-white"
                  : "bg-white border border-[#7FAD39] text-[#7FAD39]"
                  }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </main>
      <Footer5 />
    </>
  );
};

export default Catalog;
