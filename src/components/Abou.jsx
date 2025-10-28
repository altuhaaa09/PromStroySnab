import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-coverflow';

const About = () => {

  return (
    <section data-aos="flip-right" className="py-16 px-4 sm:px-6 lg:px-20 mt-16">

      <h2 className="text-3xl font-bold text-center uppercase text-gray-800 mt-[-90px] mb-8">
        О нас
      </h2>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-8 px-4">
        <div className="lg:w-1/2 text-sm sm:text-base md:text-lg text-[#272E28] space-y-4">
          <p>
            Мы рады вас видеть на нашем официальном сайте ООО «ПромСтройСнаб». Наша компания занимается продажей
            пиломатериала, угля, щебня, цемента, песка высокого качества по Кемеровской области.
          </p>
          <p>
            В частности, осуществляем оптовые поставки щебня, песка, отсева и прочего сырья на объекты в
            Ленинске-Кузнецком и Кемеровской области. Ведем активное сотрудничество с производственными, строительными и
            дорожными фирмами, а также с бетонными заводами и другими организациями.
          </p>
          <p>
            Ведем активное сотрудничество с производственными, строительными и дорожными фирмами, а также с бетонными заводами и другими организациями.
          </p>
        </div>
        <div className="lg:w-1/2 w-full mt-4 lg:mt-0">
          <img
            src="/container.png"
            alt="О нас"
            className="rounded-lg shadow w-full max-h-[350px] object-cover"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-14 px-4">
        <h3 className="text-xl font-semibold text-center mb-6 text-gray-800">наши фотографии</h3>
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          loop
          spaceBetween={16}
          slidesPerView={3}
          className="photo-swiper"
        >
          <SwiperSlide>
            <img
              src="/doska.png"
              alt="Доски"
              className="rounded-lg shadow w-full h-40 sm:h-48 md:h-56 object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/pogruzchik.png"
              alt="Погрузчик"
              className="rounded-lg shadow w-full h-40 sm:h-48 md:h-56 object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/cement3.png"
              alt="Цемент"
              className="rounded-lg shadow w-full h-40 sm:h-48 md:h-56 object-cover"
            />
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default About;
