import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";

// AOS
import AOS from "aos";
import "aos/dist/aos.css";

// Компоненты
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Section1 from "./components/Section1.jsx";
import Section2 from "./components/Section2.jsx";
import Section3 from "./components/Section3.jsx";
import Section4 from "./components/Section4.jsx";
import Footer from "./components/Footer.jsx";
import Opt from "./pages/Opt.jsx";
import Cart from "./pages/Cart.jsx";
import Footerr from "./components/Footerr.jsx";
import Pilomaterialy from "./pages/Pilomaterialy.jsx";
import Ugol from "./pages/Ugol.jsx";
import Sheben from "./pages/Sheben.jsx";
import Pesok from "./pages/Pesok.jsx";
import Cement from "./pages/Cement.jsx";
import Catalog from "./pages/Catalog.jsx";
import Contacts from "./pages/Contacts.jsx";
import Footer6 from "./components/Footer6.jsx";
import Footer5 from "./components/Footer5.jsx";
import Abou from "./components/Abou.jsx";
import ProductPage from "./components/ProductPage";
import products from "./data/products.js";
import Login from "./components/Login.jsx"; // ✅ добавлено

// AOS обёртка
function AppWrapper({ children }) {
  useEffect(() => {
    AOS.init({ duration: 1400, once: true });

    const refreshAOS = () => AOS.refresh();
    window.addEventListener("load", refreshAOS);
    window.addEventListener("resize", refreshAOS);

    return () => {
      window.removeEventListener("load", refreshAOS);
      window.removeEventListener("resize", refreshAOS);
    };
  }, []);

  return children;
}

// ОСНОВНОЕ ПРИЛОЖЕНИЕ
function App() {
  const [cartItems, setCartItems] = useState(() => {
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (productToAdd) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === productToAdd.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + productToAdd.quantity }
            : item
        );
      } else {
        return [...prevItems, productToAdd];
      }
    });
  };

  return (
    <Router>
      <Routes>
        {/* 🌍 Главная */}
        <Route
          path="/"
          element={
            <>
              <Header cartItems={cartItems} />
              <Hero />
              <Section1 />
              <Section2 />
              <Section3 />
              <Section4 />
              <Footer />
            </>
          }
        />

        {/* 🔐 Страница Login с Header */}
        <Route
          path="/login"
          element={
            <>
              <Login />
            </>
          }
        />


        {/* 🛒 Остальные страницы */}
        <Route
          path="/product/:id"
          element={
            <>
              <Header cartItems={cartItems} />
              <ProductPage products={products} addToCart={addToCart} />
              <Footer5 />
            </>
          }
        />
        <Route
          path="/catalog"
          element={
            <>
              <Header cartItems={cartItems} />
              <Catalog />
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <Header cartItems={cartItems} />
              <Abou />
              <Footer5 />
            </>
          }
        />
        <Route
          path="/pilomaterialy"
          element={
            <>
              <Pilomaterialy />
            </>
          }
        />
        <Route
          path="/ugol"
          element={
            <>
              <Ugol />
            </>
          }
        />
        <Route
          path="/sheben"
          element={
            <>
              <Sheben />
            </>
          }
        />
        <Route
          path="/pesok"
          element={
            <>
              <Pesok />
            </>
          }
        />
        <Route
          path="/cement"
          element={
            <>
              <Cement />
            </>
          }
        />
        <Route
          path="/contacts"
          element={
            <>
              <Header cartItems={cartItems} />
              <Contacts />
              <Footer6 />
            </>
          }
        />
        <Route
          path="/opt"
          element={
            <>
              <Header cartItems={cartItems} />
              <Opt />
              <Footer5 />
            </>
          }
        />
        <Route
          path="/cart"
          element={
            <>
              <Header cartItems={cartItems} />
              <Cart items={cartItems} setItems={setCartItems} />
              <Footerr />
            </>
          }
        />

        {/* 🚫 Страница 404 */}
        <Route
          path="*"
          element={
            <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-700">
              <h1 className="text-6xl font-bold">404</h1>
              <p className="mt-4 text-xl font-medium">Страница не найдена 😔</p>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppWrapper>
      <App />
    </AppWrapper>
  </StrictMode>
);
