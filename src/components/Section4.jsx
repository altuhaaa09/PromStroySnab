import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-coverflow';

const Section4 = () => {
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const slides = document.querySelectorAll('.review-slide');
      slides.forEach(slide => {
        slide.classList.remove('scale-100', 'scale-110');
        slide.classList.add('scale-100');
      });
      const active = document.querySelector('.swiper-slide-active.review-slide');
      if (active) active.classList.add('scale-110');
    });

    const swiperContainer = document.querySelector('.review-swiper .swiper-wrapper');
    if (swiperContainer) {
      observer.observe(swiperContainer, { childList: true, subtree: true });
    }

    setTimeout(() => {
      const active = document.querySelector('.swiper-slide-active.review-slide');
      if (active) active.classList.add('scale-110');
    }, 300);

    return () => observer.disconnect();
  }, []);

  return (
    <section data-aos="fade-up-right" className="py-16 px-4 sm:px-6 lg:px-20">
      <h2 className="text-3xl font-bold text-center uppercase text-gray-800 mt-[-50px] mb-8">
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

      <div className="max-w-6xl mx-auto mt-20 px-5">
        <h3 className="text-2xl font-bold text-center text-gray-800 mt-[-40px] mb-8">ОТЗЫВЫ</h3>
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
                <div className="text-[#7FAD39] text-2xl mt-2">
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
      </div>
    </section>
  );
};

export default Section4;
