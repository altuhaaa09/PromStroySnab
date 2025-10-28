import React from "react";

const Section3 = () => {
  const features = [
    { img: "/public/home.svg", title: "Наличие больших складских площадей;" },
    { img: "/public/money.svg", title: "Любая форма оплаты" },
    { img: "/public/gramota.svg", title: "Грамотная система логистики;" },
    { img: "/public/gruz.svg", title: "Четкое соблюдение сроков отгрузки;" },
    { img: "/public/blitz.svg", title: "Обширная география развозки;" },
    { img: "/public/material.svg", title: "Собственные карьерные запасы материалов." },
  ];

  return (
    <section className="bg-white py-12 px-4 sm:px-6 md:px-10 lg:px-50 w-full text-center">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 uppercase mb-5 w-full">
        ОПТОВИКАМ
      </h2>

      <div className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-8 w-full">
        <p>1. Работаем по предварительно заключенному договору.</p>
        <p>2. Гарантированно выполняем свои обязательства перед клиентами.</p>
        <p>
          3. Можем организовать отлаженные поставки пиломатериала, угля и
          нерудных материалов на объекты с <br /> целью обеспечения бесперебойной
          работы.
        </p>
      </div>

      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 uppercase mb-10 w-full">
        ДРУГИЕ ПРЕИМУЩЕСТВА ООО «ПРОМСТРОЙСНАБ»:
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-10 w-full">
        {features.map((feature, i) => (
          <div
            key={i}
            className="border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition duration-150 p-4 sm:p-6 flex flex-col items-center w-full"
          >
            <img
              src={feature.img}
              alt={feature.title}
              className="h-16 sm:h-20 md:h-24 mb-4 object-contain w-full max-w-[200px]"
            />
            <p className="text-gray-800 text-sm sm:text-base md:text-lg font-medium w-full">
              {feature.title}
            </p>
          </div>
        ))}
      </div>

      <button className="bg-[#7FAD39] hover:bg-[#699a1e] text-white font-bold text-sm sm:text-base md:text-lg px-4 sm:px-12 md:px-20 py-2 rounded-lg transition leading-5 w-full max-w-[600px]">
        Для заключения договора на поставку <br /> свяжитесь с нами
      </button>
    </section>
  );
};

export default Section3;
