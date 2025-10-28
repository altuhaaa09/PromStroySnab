import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const slides = [
  {
    title: 'Песок карьерный',
    discount: 'Скидка 20%',
    price: '550 руб/м³',
    oldPrice: '750 руб/м³',
    image: '/pesok2.png',
  },
  {
    title: 'Щебень вторичный',
    discount: 'Скидка 10%',
    price: '1350 руб/м³',
    oldPrice: '1500 руб/м³',
    image: '/sheben2.png',
  },
  {
    title: 'Цемент вторичный',
    discount: 'Скидка 10%',
    price: '700 руб/т',
    oldPrice: '1000 руб/т',
    image: '/cement2.png',
  },
];

const Section2 = () => {
  return (
    <section data-aos="fade-up-right" className="py-12 bg-white relative">
      <div className="max-w-6xl mx-auto px-1 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold uppercase text-center mb-8 mt-[40px]">
          Акции
        </h2>

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: '.custom-prev',
            nextEl: '.custom-next',
          }}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2 },
          }}
          loop={true}
          className="relative"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <div className=" rounded-2xl relative overflow-hidden shadow-lg p-4 sm:p-6 hover:shadow-2xl transition duration-300 h-[200px] sm:h-[320px] flex flex-col justify-between">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase mt-[10px] text-gray-800">
                    {slide.title}
                  </h3>
                  {slide.discount && (
                    <p className="text-[black] font-semibold mt-1 mb-[-4px] text-sm sm:text-base">
                      {slide.discount}
                    </p>
                  )}
                  <p className="mt-2 text-gray-900 text-xl sm:text-2xl font-bold">
                    {slide.price}{' '}
                    {slide.oldPrice && (
                      <span className="line-through text-gray-400 text-lg ml-2">
                        {slide.oldPrice}
                      </span>
                    )}
                  </p>
                </div>

                <button className="relative z-10 bg-[#7FAD39] mb-[20px] sm:mb-[40px] ml-[10px] text-white px-5 sm:px-6 py-2 rounded-md font-semibold hover:bg-[#699a1e] transition w-max text-sm sm:text-base">
                  купить сейчас
                </button>

                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute bottom-0 right-0 w-full h-full object-contain sm:object-cover opacity-90 z-0 select-none pointer-events-none rounded-tr-2xl rounded-br-2xl"
                />
              </div>
            </SwiperSlide>
          ))}

          <div className="custom-prev absolute top-1/2 left-1 sm:left-0 -translate-y-1/2 z-20 cursor-pointer text-3xl sm:text-4xl font-bold text-gray-600 hover:text-green-600 select-none px-2 sm:px-4">
            &#8249;
          </div>
          <div className="custom-next absolute top-1/2 right-1 sm:right-0 -translate-y-1/2 z-20 cursor-pointer text-3xl sm:text-4xl font-bold text-gray-600 hover:text-green-600 select-none px-2 sm:px-4">
            &#8250;
          </div>
        </Swiper>

        <div data-aos="fade-down-right" className="mt-12 sm:mt-16">
          <h2 className="text-2xl sm:text-3xl font-bold uppercase text-center mb-6">
            Доставка
          </h2>

          <p className="text-center text-base sm:text-lg max-w-4xl mx-auto text-gray-700 leading-relaxed mb-10 px-2">
            Доставка стройматериалов в срок и в полном объёме — "золотое правило"
            нашей компании. Мы используем более 20 единиц грузовой техники,
            поэтому доставка осуществляется на следующий день после оформления
            заказа (для физ. лиц) или поступления оплаты (для юр. лиц).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 flex flex-col items-center shadow-2xl text-center">
              <p className="font-semibold text-xl sm:text-2xl text-gray-800 mb-2">
                Доставка в розницу осуществляется
              </p>
              <p className="font-semibold text-xl sm:text-2xl text-gray-800 mb-4">
                собственным транспортом
              </p>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mb-6">
                <img
                  src="/public/kamaz.svg"
                  alt="Розничная доставка"
                  className="h-25 sm:h-24 md:h-38 object-contain"
                />
                <img
                  src="/public/gruzovik.svg"
                  alt="Розничная доставка"
                  className="h-29 sm:h-20 md:h-38 object-contain"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 flex flex-col items-center shadow-2xl text-center">
              <p className="font-semibold text-xl sm:text-2xl text-gray-800 mb-2">
                Оптовые поставки осуществляются
              </p>
              <p className="font-semibold text-xl sm:text-2xl text-gray-800 mb-4">
                автотранспортом и по Ж/д
              </p>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mb-6">
                <img
                  src="/public/vagon.svg"
                  alt="Ж/Д доставка"
                  className="h-14 sm:h-24 md:w-60 md:h-30 md:mt-7 object-contain"
                />
                <img
                  src="/public/yellowkamaz.svg"
                  alt="Оптовая доставка"
                  className="h-29 sm:h-24 md:h-40 md:w-50 md:mt-[-20px] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section2;
