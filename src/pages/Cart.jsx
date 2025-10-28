import React from "react";

const Cart = ({ items, setItems }) => {

  const updateQuantity = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return <div className="text-center mt-20 text-xl">Корзина пуста</div>;
  }

  return (
    <div data-aos="fade-left" className="min-h-screen ">
      <div
        className="relative w-full h-28 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/public/exscavator.png')" }}
      >
        <div className="absolute inset-0"></div>
        <h1 className="relative text-2xl md:text-3xl font-bold text-black tracking-widest drop-shadow-lg">
          КОРЗИНА
        </h1>
      </div>

      <div className="max-w-6xl mx-auto mt-5 p-4 bg-white rounded-2xl">
        <div className="grid grid-cols-12 font-semibold text-black border-b pb-2 mb-4">
          <div className="col-span-5">Товар</div>
          <div className="col-span-2 text-center">Стоимость</div>
          <div className="col-span-2 text-center">Количество</div>
          <div className="col-span-2 text-right">Цена</div>
          <div className="col-span-1"></div>
        </div>

        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-12 items-center gap-4 border-b py-4"
          >
            <div className="col-span-5 flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-xl shadow-2xl"
              />
              <p className="text-[#272E28] text-sm md:text-base font-medium">
                {item.name}
              </p>
            </div>

            <div className="col-span-2 text-center text-black font-medium">
              {item.price.toLocaleString("ru-RU")}{" "}
              <span className="text-sm text-gray-600">{item.unit}</span>
            </div>

            <div className="col-span-2 flex justify-center items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, -1)}
                className="px-3 py-1 rounded-md bg-white hover:bg-gray-200 text-lg font-bold"
              >
                –
              </button>
              <span className="min-w-[30px] text-center text-gray-600 font-semibold">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, 1)}
                className="px-3 py-1 rounded-md bg-white hover:bg-gray-200 text-lg font-bold"
              >
                +
              </button>
            </div>

            <div className="col-span-2 text-right text-[#094200] font-bold">
              {(item.price * item.quantity).toLocaleString("ru-RU")} руб
            </div>

            <div className="col-span-1 text-right">
              <button
                onClick={() => removeItem(item.id)}
                className="text-gray-400 hover:text-red-500 text-3xl font-bold"
              >
                ×
              </button>
            </div>
          </div>
        ))}

        <div className="text-right mt-6">
          <span className="text-2xl font-bold text-[#094200] mr-20">Итого:</span>
          <span className="text-2xl font-bold text-[#094200]">
            {total.toLocaleString("ru-RU")} руб
          </span>
        </div>
      </div>
    </div>
  );
};

export default Cart;
