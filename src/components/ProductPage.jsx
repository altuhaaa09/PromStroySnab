import { useParams, Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useState, useEffect } from "react";

const ProductPage = ({ products, addToCart }) => {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id);

  const [selectedImage, setSelectedImage] = useState(product?.image || "");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("characteristics");
  const [addedMessage, setAddedMessage] = useState(""); 

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
      setQuantity(1);
      setActiveTab("characteristics");
      setAddedMessage("");
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return <div className="text-center text-xl mt-10">Товар не найден</div>;
  }

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });

    setAddedMessage(`Добавлено в корзину: ${quantity} шт.`);
    setTimeout(() => setAddedMessage(""), 3000); 
  };

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  const handleAddRecommendedToCart = (rec) => {
    addToCart({ ...rec, quantity: 1 });
    setAddedMessage(`Добавлено в корзину: ${rec.name}`);
    setTimeout(() => setAddedMessage(""), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <img
            src={selectedImage}
            alt={product.name}
            className="w-full rounded-2xl shadow-md"
          />
          <div className="flex gap-2 mt-4">
            {[...Array(4)].map((_, i) => (
              <img
                key={i}
                src={product.image}
                alt={`preview-${i}`}
                className="w-20 h-20 object-cover rounded-md border hover:border-green-500 cursor-pointer"
                onClick={() => setSelectedImage(product.image)}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <h1 className="text-2xl font-bold mb-4">{product.name}</h1>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center border rounded-lg overflow-hidden">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-lg"
              >
                −
              </button>
              <span className="px-4 py-1">{quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-lg"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="bg-[#8BC34A] text-white font-semibold rounded-lg py-2 px-6 flex items-center justify-between gap-3 hover:bg-[#7EB43F] transition"
            >
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold">
                  {product.price.toLocaleString("ru-RU")}
                </span>
                <span className="text-sm">руб/т</span>
              </div>
              <div className="h-6 w-px bg-white opacity-70"></div>
              <FaShoppingCart className="text-xl" />
            </button>
          </div>

          {addedMessage && (
            <div className="mb-4 text-[#7EB43F] font-semibold">{addedMessage}</div>
          )}

          <div className="mt-6 border rounded-lg">
            <div className="flex">
              <button
                onClick={() => setActiveTab("characteristics")}
                className={`w-1/2 py-2 font-semibold ${activeTab === "characteristics"
                    ? "bg-[#8BC34A] text-white"
                    : "bg-gray-100"
                  }`}
              >
                Характеристики
              </button>
              <button
                onClick={() => setActiveTab("description")}
                className={`w-1/2 py-2 font-semibold ${activeTab === "description"
                    ? "bg-[#8BC34A] text-white"
                    : "bg-gray-100"
                  }`}
              >
                Описание
              </button>
            </div>

            <div className="p-4 text-sm leading-relaxed bg-white">
              {activeTab === "characteristics" ? (
                <>
                  <p>
                    <strong>Фракция:</strong> 10–70 мм
                  </p>
                  <p>
                    <strong>Фасовка:</strong> Мешки по 700 кг
                  </p>
                  <p>
                    <strong>Тип:</strong> Каменный уголь, сортовой, марка ДПК
                  </p>
                  <p>
                    <strong>Примерный срок поставки:</strong> 15.02.2023
                  </p>
                </>
              ) : (
                <p>
                  Внезапно, активно развивающиеся страны третьего мира
                  неоднозначны и будут рассмотрены исключительно в разрезе
                  маркетинговых и финансовых предпосылок. Также как
                  укрепление и развитие внутренней структуры однозначно
                  определяет каждого участника как способного принимать
                  собственные решения касательно направлений прогрессивного развития.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-xl font-bold mb-6 text-center">
          РЕКОМЕНДУЕМЫЕ ТОВАРЫ:
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 4)
            .map((rec) => (
              <div
                key={rec.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden flex flex-col"
              >
                <Link to={`/product/${rec.id}`}>
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={rec.image}
                      alt={rec.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>
                <div className="p-4 flex flex-col flex-1 text-center">
                  <h3 className="text-base font-semibold text-black mb-2">
                    {rec.name}
                  </h3>
                  <div className="mt-auto">
                    <button
                      onClick={() => handleAddRecommendedToCart(rec)}
                      className="w-full bg-[#8BC34A] hover:bg-[#7EB43F] text-white font-semibold rounded-lg py-2 px-4 flex justify-between items-center transition"
                    >
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold">
                          {rec.price.toLocaleString("ru-RU")}
                        </span>
                        <span className="text-sm">руб/т</span>
                      </div>
                      <div className="h-6 w-px bg-white opacity-70 mx-3"></div>
                      <FaShoppingCart className="text-xl opacity-90" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
