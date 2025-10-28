import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MdLocationOn, MdWarehouse } from "react-icons/md";
import { FaPhone, FaShoppingCart, FaBars, FaTimes, FaVk, FaOdnoklassniki, FaTelegramPlane } from "react-icons/fa";
import { RiAccountCircleFill } from "react-icons/ri";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-coverflow';
import Footer2 from "../components/Footer2.jsx";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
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
    <header className="bg-white">
      {/* Верхняя панель */}
      <div className="bg-gray-100 text-gray-800 text-xs sm:text-sm flex flex-col md:flex-row justify-between items-center px-4 sm:px-6 lg:px-12 py-2">
        <div className="flex items-center gap-2 mb-1 md:mb-0 text-center md:text-left">
          <MdWarehouse className="text-black text-xl lg:text-2xl" />
          <span className="font-semibold">
            работа склада с 8:00 до 20:00, доставка 24/7
          </span>
        </div>

        <div className="flex items-center gap-2 text-center md:text-left mt-1 md:mt-0">
          <MdLocationOn className="text-black text-lg lg:text-xl" />
          <span className="font-semibold hidden sm:inline">
            101000, г. Москва, ул. Мясницкая 24/7, стр. 3, оф. 322
          </span>
        </div>

        <div className="flex items-center gap-3 mt-1 md:mt-0">
          <FaPhone className="text-black text-lg lg:text-xl" />
          <span className="font-semibold text-sm sm:text-base">
            +7 988 289 2387
          </span>
          <button className="flex items-center gap-1 hover:text-[#272E28] font-medium border-l-2 pl-3">
            <RiAccountCircleFill className="text-black text-xl lg:text-2xl" />
            <span className="hidden sm:inline">Войти</span>
          </button>
        </div>
      </div>

      {/* Основное меню */}
      <nav className="bg-[#242424] flex flex-col md:flex-row justify-between items-center px-4 sm:px-8 lg:px-16 py-3 relative">
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-2 md:mb-0">
          ПромСтройСнаб
        </h1>

        {/* Бургер */}
        <button
          className="md:hidden text-white text-2xl absolute right-5 top-4"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <ul
          className={`${menuOpen ? "flex" : "hidden"} md:flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 text-sm sm:text-base md:text-lg font-semibold text-gray-100 bg-[#7FAD39] md:bg-transparent w-full md:w-auto py-4 md:py-0 absolute md:static top-full left-0`}
        >
          {/* Главная */}
          <li>
            <Link
              to="/"
              onClick={() => window.scrollTo(0, 0)}
              className="relative cursor-pointer text-gray-100 hover:text-white after:absolute after:left-0 after:right-0 after:bottom-[-3px] after:h-[3px] after:w-0 after:bg-white after:rounded after:transition-all after:duration-300 hover:after:w-full"
            >
              ГЛАВНАЯ
            </Link>
          </li>

          {/* Каталог */}
          <li>
            <Link
              to="/catalog"
              onClick={() => window.scrollTo(0, 0)}
              className="relative cursor-pointer text-gray-100 hover:text-white after:absolute after:left-0 after:right-0 after:bottom-[-3px] after:h-[3px] after:w-0 after:bg-white after:rounded after:transition-all after:duration-300 hover:after:w-full"
            >
              КАТАЛОГ
            </Link>
          </li>

          {/* Контакты */}
          <li>
            <Link
              to="/contacts"
              onClick={() => window.scrollTo(0, 0)}
              className="relative cursor-pointer text-gray-100 hover:text-white after:absolute after:left-0 after:right-0 after:bottom-[-3px] after:h-[3px] after:w-0 after:bg-white after:rounded after:transition-all after:duration-300 hover:after:w-full"
            >
              КОНТАКТЫ
            </Link>
          </li>

          {/* О нас */}
          <li>
            <Link
              to="/about"
              onClick={() => window.scrollTo(0, 0)}
              className="relative cursor-pointer text-gray-100 hover:text-white after:absolute after:left-0 after:right-0 after:bottom-[-3px] after:h-[3px] after:w-0 after:bg-white after:rounded after:transition-all after:duration-300 hover:after:w-full"
            >
              О НАС
            </Link>
          </li>

          {/* Оптовикам */}
          <li>
            <Link
              to="/opt"
              onClick={() => window.scrollTo(0, 0)}
              className="relative cursor-pointer text-gray-100 hover:text-white after:absolute after:left-0 after:right-0 after:bottom-[-3px] after:h-[3px] after:w-0 after:bg-white after:rounded after:transition-all after:duration-300 hover:after:w-full"
            >
              ОПТОВИКАМ
            </Link>
          </li>
        </ul>



        <div className="flex items-center gap-2 text-white font-medium mt-3 md:mt-0">
          <FaShoppingCart className="text-2xl lg:text-3xl" />
          <span className="text-sm sm:text-base">
            товары: <b className="font-bold">250 000 ₽</b>
          </span>
        </div>
      </nav>
    </header>
  );
};

const Ugol = () => {
  // === Состояния для формы 1 ===
  const [formData1, setFormData1] = useState({
    name: "", phone: "", mark: "", volume: "", tech: "", address: "", type: "", agree: false
  });
  const [errors1, setErrors1] = useState({});
  const [isSent1, setIsSent1] = useState(false);

  // === Состояния для формы 2 ===
  const [formData2, setFormData2] = useState({
    name: "", phone: "", mark: "", volume: "", tech: "", address: "", type: "", agree: false
  });
  const [errors2, setErrors2] = useState({});
  const [isSent2, setIsSent2] = useState(false);

  // === handleChange универсальный ===
  const handleChange = (e, setFormData) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // === handleSubmit универсальный ===
  const handleSubmit = (e, formData, setErrors, setIsSent, setFormData) => {
    e.preventDefault();

    let newErrors = {};
    Object.keys(formData).forEach(key => {
      if (key !== "agree" && formData[key].trim() === "") {
        newErrors[key] = true;
      }
    });
    if (!formData.agree) newErrors.agree = true;

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSent(true);
      setTimeout(() => setIsSent(false), 2500);
      setFormData({
        name: "", phone: "", mark: "", volume: "", tech: "", address: "", type: "", agree: false
      });
    }
  };



  // === renderForm универсальный ===
  const renderForm = (formData, setFormData, errors, isSent, setErrors, setIsSent, imgSrc,) => (
    <form onSubmit={(e) => handleSubmit(e, formData, setErrors, setIsSent, setFormData)} className="max-w-4xl mx-auto mb-20">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Левый блок */}
        <div className="flex flex-col gap-4">
          {/* 🔹 Поля ФИО и Телефон */}
          {/* Имя и телефон — отдельно */}
          <input
            type="text"
            name="name"
            placeholder="ФИО"
            value={formData.name}
            onChange={(e) => handleChange(e, setFormData)}
            className={`w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#212121] ${errors.name ? "border-red-500" : ""}`}
          />

          <input
            type="text"
            name="phone"
            placeholder="Телефон"
            value={formData.phone}
            onChange={(e) => handleChange(e, setFormData)}
            className={`w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#212121] ${errors.phone ? "border-red-500" : ""}`}
          />

          {/* Марка + Объём в один ряд */}
          <div className="flex gap-3">
            <input
              type="text"
              name="mark"
              placeholder="Марка"
              value={formData.mark}
              onChange={(e) => handleChange(e, setFormData)}
              className={`w-1/2 border border-gray-300 rounded-md px-4 py-3 text-gray-700 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#212121] ${errors.mark ? "border-red-500" : ""}`}
            />
            <input
              type="text"
              name="volume"
              placeholder="Объём"
              value={formData.volume}
              onChange={(e) => handleChange(e, setFormData)}
              className={`w-1/2 border border-gray-300 rounded-md px-4 py-3 text-gray-700 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#212121] ${errors.volume ? "border-red-500" : ""}`}
            />
          </div>

          {/* Технические характеристики */}
          <input
            type="text"
            name="tech"
            placeholder="Тех. характеристики"
            value={formData.tech}
            onChange={(e) => handleChange(e, setFormData)}
            className={`w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#212121] ${errors.tech ? "border-red-500" : ""}`}
          />

          {/* Адрес + Авто в один ряд */}
          <div className="flex gap-3">
            <input
              type="text"
              name="address"
              placeholder="Адрес доставки"
              value={formData.address}
              onChange={(e) => handleChange(e, setFormData)}
              className={`w-1/2 border border-gray-300 rounded-md px-4 py-3 text-gray-700 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#212121] ${errors.address ? "border-red-500" : ""}`}
            />
            <input
              type="text"
              name="type"
              placeholder="Авто"
              value={formData.type}
              onChange={(e) => handleChange(e, setFormData)}
              className={`w-1/2 border border-gray-300 rounded-md px-4 py-3 text-gray-700 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#212121] ${errors.type ? "border-red-500" : ""}`}
            />
          </div>

          {/* Чекбокс */}
          <label className="flex items-start text-sm text-gray-600 mt-0">
            <input type="checkbox" name="agree" checked={formData.agree} onChange={(e) => handleChange(e, setFormData)} className="mt-1 mr-2" />
            <p className="text-[#272E28] text-sm">
              Согласен с обработкой моих персональных данных в соответствии с <a href="#" className="underline text-[#272E28] hover:text-black transition">политикой конфиденциальности</a>.
            </p>
          </label>
          {errors.agree && <p className="text-red-500 text-sm mt-1">Подтвердите согласие</p>}
        </div>

        {/* Правый блок */}
        <div className="flex flex-col items-center">
          <img src={imgSrc} alt="Доставка угля" className="rounded-lg w-full h-74 object-cover mb-3" />
          <button type="submit" className={`mt-2 w-full px-8 py-2 rounded-lg font-medium transition flex items-center justify-center gap-2 ${isSent ? "bg-black text-white cursor-default" : "bg-[#242424] text-white hover:bg-black"}`}>
            {isSent ? "успешно отправлено" : "отправить"}
            {!isSent && <span className="text-lg">›</span>}
          </button>
        </div>
      </div>
    </form>
  );

  return (
    <>
      <Header />
      <div className="max-w-6xl mx-auto px-3 sm:px-6 md:px-10 mt-6 md:mt-10">
        <section
          className="relative bg-cover bg-center bg-no-repeat w-full h-[280px] sm:h-[380px] md:h-[450px] rounded-xl overflow-hidden flex flex-col justify-center items-center text-white shadow-lg"
          style={{
            backgroundImage: "url(/greenkamaz.png)",
          }}
        >
          {/* затемнение фона */}
          <div className="absolute inset-0 bg-black/45"></div>

          {/* текст */}
          <div className="relative z-10 text-center max-w-3xl px-4 sm:px-6">
            <h1 className="text-xl sm:text-3xl md:text-5xl font-bold mb-3 leading-snug tracking-tight">
              Каменный уголь марки «Д»
            </h1>
            <p className="text-xs sm:text-base md:text-lg font-medium mb-6 tracking-wide">
              в Ленинске-Кузнецком с доставкой. Есть фасовка в мешках.
            </p>

            <Link to="/catalog">
            <button className="bg-[#242424] text-white px-8 sm:px-10 py-2 rounded-lg font-semibold hover:bg-black transition text-sm sm:text-base">
              в каталог
            </button>
            </Link>

            {/* соц сети */}
            <div className="mt-6 sm:mt-10">
              <p className="text-xs sm:text-base md:text-lg font-semibold mb-3">
                можете связаться с нами через соц. сети
              </p>

              <div className="flex justify-center items-center gap-3 sm:gap-5 flex-wrap">
                <FaVk className="text-xl sm:text-2xl md:text-3xl hover:text-[#242424] cursor-pointer transition" />
                <FaOdnoklassniki className="text-xl sm:text-2xl md:text-3xl hover:text-[#242424] cursor-pointer transition" />
                <FaTelegramPlane className="text-xl sm:text-2xl md:text-3xl hover:text-[#242424] cursor-pointer transition" />
                <span className="text-xs sm:text-sm md:text-base font-medium tracking-wide">или</span>
                <button className="bg-[#242424] text-white px-4 sm:px-6 py-1.5 rounded-md font-semibold hover:bg-black transition text-xs sm:text-sm md:text-base">
                  заказать звонок
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* нижний блок */}
        <div className="relative z-20 flex justify-center -mt-4 sm:-mt-8 md:-mt-10">
          <div className="bg-white shadow-lg rounded-[15px] px-4 sm:px-10 md:px-14 py-2 sm:py-3 md:py-4 font-bold text-[#272E28] text-[10px] sm:text-sm md:text-xl text-center">
            РАБОТАЕМ ДЛЯ ЛЮДЕЙ И ОРГАНИЗАЦИЙ
          </div>
        </div>
      </div>


      {/* Разделитель */}
      <div className="h-5" />

      {/* Блок преимуществ */}
      <div className="max-w-6xl mx-auto sm:w-250 mt-12 px-5 sm:px-4">
        <h2 className="text-2xl sm:text-2xl font-bold text-[#272E28] tracking-[1px] uppercase text-center mb-5">
          Наши преимущества
        </h2>

        <div className="grid grid-cols-1 sm:[min-height:110px] sm:[height:100px] sm:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-15 text-center">
          <div className="border border-[#D3D1CF] rounded-lg p-6 sm:p-8 flex flex-col items-center justify-center shadow-sm bg-white">
            <img src="/blackmoney.svg" className="mb-4 h-20 sm:h-24 " />
            <p className="font-medium text-lg sm:text-[20px]">Любая форма оплаты</p>
          </div>

          <div className="border border-[#D3D1CF] rounded-lg p-6 sm:p-1 flex flex-col items-center justify-center shadow-sm bg-white">
            <img src="/blacklocation.svg" className="mb-4 h-20 sm:h-24" />
            <p className="font-medium text-lg sm:text-[20px]">
              Поставки по Кемеровской области и России
            </p>
          </div>

          <div className="border border-[#D3D1CF] rounded-lg p-6 sm:p-4 flex flex-col items-center justify-center shadow-sm bg-white">
            <img src="/blackgruz.svg" className="mb-4 h-20 sm:h-24" />
            <p className="font-medium text-lg sm:text-[20px]">Четкий контроль веса имеем платформенные весы</p>
          </div>

          <div className="sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row justify-center gap-6 sm:gap-15 mt-5">
            <div className="border border-[#D3D1CF] rounded-lg p-6 sm:p-3 flex flex-col items-center justify-center shadow-sm bg-white w-full sm:w-80">
              <img src="/blackugol.svg" className="mb-4 h-20 sm:h-15" /> <img src="/blackugol2.svg" className="mb-4 h-10 sm:h-10" />
              <p className="font-medium text-lg sm:text-[20px]">Каменный уголь в мешках и россыпью</p>
            </div>

            <div className="border border-[#D3D1CF] rounded-lg p-6 sm:p-1 flex flex-col items-center justify-center shadow-sm bg-white w-full sm:w-80">
              <img src="/moneylikeblack.svg" className="mb-4 h-20 sm:h-24" />
              <p className="font-medium text-lg sm:text-[20px]">Цены первого поставщика</p>
            </div>

            <div className="border border-[#D3D1CF] rounded-lg p-6 sm:p-4 flex flex-col items-center justify-center shadow-sm bg-white w-full  sm:w-80">
              <img src="/tonnaugol.svg" className="mb-4 h-20 sm:h-24" />
              <p className="font-medium text-lg sm:text-[20px]">Поставка угля на экспорт</p>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white py-10 px-1 sm:mt-125">
        {/* Заголовок и описание */}
        <div className="max-w-5xl mx-auto text-center mb-5">
          <h2 className="text-2xl md:text-2xl font-bold text-[#272E28] mb-4">
            ДОСТАВКА ДЛЯ ЛЮДЕЙ И ОРГАНИЗАЦИЙ
          </h2>
          <p className="text-[#272E28]">
            Доставка угля в срок и в полном объеме — «золотое правило» нашей
            компании. Для обеспечения своевременной <br /> и систематической поставки
            рядового и сортового угля для наших клиентов, мы используем собственный <br />
            транспорт. Либо согласовываем поставки с Железной дорогой.
          </p>
        </div>

        {/* Верхний блок */}
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-6 mb-10">
          <div className="bg-white shadow-[0_0_20px_rgba(0,0,0,0.2)] rounded-2xl px-23 py-2 text-center max-w-xl">
            <p className="font-semibold text-[#1F1F1F]">
              Доставка угля населению насыпью и в мешках <br />
              Клиент может присутствовать при отгрузке и <br /> контролировать вес товара
            </p>
          </div>

          {/* Фото ряд */}
          <div className="grid sm:grid-cols-2 gap-20 mt-4">
            <img
              src="/public/kamazsuglem.png"
              alt="Доставка угля в кузове"
              className="w-full h-64 object-cover rounded-lg"
            />
            <img
              src="/public/meshokugli.png"
              alt="Уголь в мешках"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
        </div>

        {/* Нижний блок */}
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
          <div className="bg-white shadow-[0_0_20px_rgba(0,0,0,0.2)] rounded-2xl px-10 py-5 text-center max-w-xl">
            <p className="font-semibold text-[#1F1F1F]">
              Оптовые поставки осуществляются автотранспортом и по Ж/д.
            </p>
          </div>

          {/* Фото ряд */}
          <div className="grid sm:grid-cols-2 gap-20 mt-4">
            <img
              src="/public/scania.png"
              alt="Доставка угля автотранспортом"
              className="w-full h-64 object-cover rounded-lg"
            />
            <img
              src="/public/mnogogruzov.png"
              alt="Поставка по железной дороге"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
        </div>
      </section>


      {/* === Форма: form ОБОРАЧИВАЕТ обе колонки (inputs + картинка/кнопка) === */}
      <section className="bg-white py-16 px-4">
        <h2 className="text-2xl md:text-2xl font-bold text-center text-[#272E28] mb-20 ">
          ОСТАВЬТЕ ЗАЯВКУ НА ДОСТАВКУ УГЛЯ НАСЕЛЕНИЮ
        </h2>

        {/* Форма 1 */}
        {renderForm(formData1, setFormData1, errors1, isSent1, setErrors1, setIsSent1, "/public/k.png")}



        {/* Остальной текст под формой */}
        <div className="max-w-5xl mx-auto text-center sm:mt-36">
          <h3 className="text-xl md:text-2xl font-bold text-[#272E28] mb-4">
            СОТРУДНИЧЕСТВО ДЛЯ ОПТОВЫХ ПОКУПАТЕЛЕЙ <br /> ПО РОССИИ И НА ЭКСПОРТ
          </h3>
          <p className="text-[#272E28] leading-relaxed mb-30">
            Можем организовать отлаженные поставки Каменного угля из Кузбасса. <br />
            Цена на уголь в Кемерово зависит напрямую от объёма и качественных показателей. <br />
            Всю подробную информацию вы можете получить позвонив нашим специалистам
            по телефону, или после <br /> того как заполните онлайн-заявку.
          </p>

          <h3 className="text-xl md:text-2xl font-bold text-[#272E28] mb-12">
            ОСТАВЬТЕ ЗАЯВКУ НА ОПТОВУЮ ПОСТАВКУ <br /> Ж/Д ИЛИ АВТОТРАСПОРТОМ
          </h3>


          {/* Форма 2 */}
          {renderForm(formData2, setFormData2, errors2, isSent2, setErrors2, setIsSent2, "/public/k.png")}

        </div>
      </section >
      <div className="max-w-6xl mx-auto sm:mt-20 px-5">
        <h3 className="text-2xl font-bold text-center text-[#272E28] mt-[-40px] mb-8">ОТЗЫВЫ</h3>
        <Swiper
          modules={[Navigation, EffectCoverflow, Autoplay]}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop
          centeredSlides
          navigation
          slidesPerView={3}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="review-swiper"
        >
          {[
            {
              avatar: '/public/chelovek1.svg',
              name: 'Иван Петров',
              company: 'ООО "СамСофтЛайн"',
              date: '5 марта 2022',
              comment:
                'Компания ООО “СамСофтЛайн” выражает благодарность за качественную и своевременную поставку материала, за внимательный подход к поставленной задаче.',
              rating: 5,
            },
            {
              avatar: '/public/chelovek1.svg',
              name: 'Александр Александрович',
              company: 'ООО "СамСофтЛайн"',
              date: '9 февраля 2021',
              comment:
                'Настоящим письмом выражаем искренюю благодарность за профессионально выполненную  работу. На всех этапах сотруднечиства Компании.',
              rating: 4,
            },
            {
              avatar: '/public/chelovek2.svg',
              name: 'Мария Смирнова',
              company: 'ЗАО "СтройГрупп"',
              date: '18 декабря 2024',
              comment:
                'Компания зарекомендовала себя как надёжный партнёр. Были соблюдены сроки поставки. Отдельно отметим профессионализм сотрудников.',
              rating: 3,
            },
            {
              avatar: '/public/chelovek2.svg',
              name: 'Розалия Петрова',
              company: 'ЗАО "СтройГрупп"',
              date: '30 марта 2023',
              comment:
                'Компания ООО “СамСофтЛайн” выражает благодарность за качественную и своевременную поставку материала, за внимательный подход к поставленной задаче.',
              rating: 5,
            },
            {
              avatar: '/public/chelovek3.svg',
              name: 'Алексей Иванов',
              company: 'ООО "РесурсСтрой"',
              date: '24 июля 2020',
              comment:
                'Благодарим за отличную работу и чёткую организацию логистики. Материалы прибыли вовремя, без замечаний. Рекомендуем!',
              rating: 4,
            },
          ].map((review, index) => (
            <SwiperSlide key={index} className="review-slide transition-all duration-300 ease-in-out scale-100">
              <div className="bg-white p-6 rounded-xl shadow text-center max-w-xs mx-auto text-sm">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-25 h-25 rounded-full mx-auto mt-1 mb-3 object-cover"
                />
                <h4 className="font-semibold text-gray-800">{review.name}</h4>
                <p className="text-gray-500 mb-1">{review.company}</p>
                <p className="text-gray-400 text-xs">{review.date}</p>
                <p className="text-gray-700 mt-3 leading-snug">{review.comment}</p>
                <div className="text-[#242424] text-2xl mt-2">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <span key={i}>{i < review.rating ? '★' : '☆'}</span>
                    ))}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <Footer2 />
      </div>
    </>
  );
};

export default Ugol;
