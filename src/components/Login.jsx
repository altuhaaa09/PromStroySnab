import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate(); 
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username.trim() === "" || password.trim() === "") {
      setError(true);
      setSuccess(false);
    } else {
      setError(false);
      setSuccess(true);

      setUsername("");
      setPassword("");

      setTimeout(() => setSuccess(false), 2000);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-[url('https://www.stu21.ru/sites/default/files/styles/servcie_bgimage/public/2025-05/2.jpeg.jpg?itok=ehLkYSii')] bg-cover bg-center">
      
      <button
        onClick={() => navigate("/")} 
        className="absolute top-5 left-5 bg-white/80 text-[#7FAD39] px-4 py-2 rounded-lg hover:bg-white transition"
      >
        Назад
      </button>

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-10 w-[400px] text-center shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-8">Login</h2>

        <form className="flex flex-col space-y-5" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Имя пользователя"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={`w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 ${
              error && username.trim() === ""
                ? "border-2 border-red-500"
                : "focus:ring-[#7FAD39]"
            }`}
          />

          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 ${
              error && password.trim() === ""
                ? "border-2 border-red-500"
                : "focus:ring-[#7FAD39]"
            }`}
          />

          <div className="flex items-center justify-between text-sm text-white/80">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="accent-[#7FAD39]" />
              <span>Запомнить меня</span>
            </label>
            <a href="#" className="hover:underline">
              Забыли пароль?
            </a>
          </div>

          <button
            type="submit"
            className={`w-full font-semibold py-3 rounded-lg transition-all duration-300 ${
              success
                ? "bg-[#7FAD39] text-white"
                : "bg-white/90 hover:bg-white text-[#7FAD39]"
            }`}
          >
            {success ? "Успешно вошли" : "Войти"}
          </button>

          <p className="text-sm text-white/80 mt-4">
            Нет аккаунта?{" "}
            <a href="#" className="font-semibold hover:underline text-white">
              Зарегистрироваться
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
