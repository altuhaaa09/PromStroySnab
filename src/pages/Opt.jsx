import React, { useState } from "react";

const Optovikam = () => {
    const [formData1, setFormData1] = useState({
        name: "", phone: "", mark: "", volume: "", tech: "", address: "", type: "", agree: false
    });
    const [errors1, setErrors1] = useState({});
    const [isSent1, setIsSent1] = useState(false);

    const [formData2, setFormData2] = useState({
        name: "", phone: "", mark: "", volume: "", tech: "", address: "", type: "", agree: false
    });
    const [errors2, setErrors2] = useState({});
    const [isSent2, setIsSent2] = useState(false);

    const [formData3, setFormData3] = useState({
        name: "", phone: "", mark: "", volume: "", tech: "", address: "", type: "", agree: false
    });
    const [errors3, setErrors3] = useState({});
    const [isSent3, setIsSent3] = useState(false);

    const handleChange = (e, setFormData) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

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

    const renderForm = (formData, setFormData, errors, isSent, setErrors, setIsSent, imgSrc, colorTheme) => (
        <form
            onSubmit={(e) => handleSubmit(e, formData, setErrors, setIsSent, setFormData)}
            className={`max-w-4xl mx-auto mb-20 p-6 rounded-xl shadow-lg ${colorTheme.bg}`}
        >
            <div className="grid md:grid-cols-2 gap-10 items-start">
                <div data-aos="fade-right" className="flex flex-col gap-4">
                    <input
                        type="text"
                        name="name"
                        placeholder="ФИО"
                        value={formData.name}
                        onChange={(e) => handleChange(e, setFormData)}
                        className={`w-full border rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 ${colorTheme.ring} ${errors.name ? "border-red-500" : "border-gray-300"}`}
                    />
                    <input
                        type="text"
                        name="phone"
                        placeholder="Телефон"
                        value={formData.phone}
                        onChange={(e) => handleChange(e, setFormData)}
                        className={`w-full border rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 ${colorTheme.ring} ${errors.phone ? "border-red-500" : "border-gray-300"}`}
                    />
                    <div className="flex gap-3">
                        <input
                            type="text"
                            name="mark"
                            placeholder="Марка"
                            value={formData.mark}
                            onChange={(e) => handleChange(e, setFormData)}
                            className={`w-1/2 border rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 ${colorTheme.ring} ${errors.mark ? "border-red-500" : "border-gray-300"}`}
                        />
                        <input
                            type="text"
                            name="volume"
                            placeholder="Объём"
                            value={formData.volume}
                            onChange={(e) => handleChange(e, setFormData)}
                            className={`w-1/2 border rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 ${colorTheme.ring} ${errors.volume ? "border-red-500" : "border-gray-300"}`}
                        />
                    </div>
                    <input
                        type="text"
                        name="tech"
                        placeholder="Технические характеристики"
                        value={formData.tech}
                        onChange={(e) => handleChange(e, setFormData)}
                        className={`w-full border rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 ${colorTheme.ring} ${errors.tech ? "border-red-500" : "border-gray-300"}`}
                    />
                    <div className="flex gap-3">
                        <input
                            type="text"
                            name="address"
                            placeholder="Адрес доставки"
                            value={formData.address}
                            onChange={(e) => handleChange(e, setFormData)}
                            className={`w-1/2 border rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 ${colorTheme.ring} ${errors.address ? "border-red-500" : "border-gray-300"}`}
                        />
                        <input
                            type="text"
                            name="type"
                            placeholder="Тип авто"
                            value={formData.type}
                            onChange={(e) => handleChange(e, setFormData)}
                            className={`w-1/2 border rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 ${colorTheme.ring} ${errors.type ? "border-red-500" : "border-gray-300"}`}
                        />
                    </div>

                    <label className="flex items-start text-sm mt-1">
                        <input
                            type="checkbox"
                            name="agree"
                            checked={formData.agree}
                            onChange={(e) => handleChange(e, setFormData)}
                            className="mt-1 mr-2"
                        />
                        <span className="text-gray-700">
                            Согласен с обработкой моих персональных данных в соответствии с политикой конфиденциальности
                        </span>
                    </label>
                    {errors.agree && <p className="text-red-500 text-sm">Подтвердите согласие</p>}
                </div>

                <div data-aos="fade-left" className="flex flex-col items-center">
                    <img src={imgSrc} alt="Доставка" className="rounded-lg w-full h-72 object-cover mb-3" />
                    <button
                        type="submit"
                        className={`mt-2 w-full px-8 py-2 rounded-lg font-medium transition ${isSent ? colorTheme.sentBtn : colorTheme.btn}`}
                    >
                        {isSent ? "Успешно отправлено" : "Отправить"}
                    </button>
                </div>
            </div>
        </form>
    );

    return (
        <div>
            <h3 data-aos="zoom-in-down" className="text-2xl font-bold text-center text-[#272E28] mt-8 mb-8">
                Оставьте заявку на оптовую поставку для пиломатериалы.
            </h3>

            {renderForm(formData1, setFormData1, errors1, isSent1, setErrors1, setIsSent1, "/p6.png", {
                ring: "focus:ring-[#BF6F3F]",
                btn: "bg-[#BF6F3F] text-white hover:bg-[#d66d2b]",
                sentBtn: "bg-[#BF6F3F] text-white" 
            })}

            <h3 data-aos="zoom-in-down" className="text-2xl font-bold text-center text-[#272E28] mt-8 mb-8">
                Оставьте заявку на оптовую поставку для угля.
            </h3>

            {renderForm(formData2, setFormData2, errors2, isSent2, setErrors2, setIsSent2, "/k.png", {
                ring: "focus:ring-[#111]",
                btn: "bg-[#222] text-white hover:bg-black",
                sentBtn: "bg-black text-white"
            })}

            <h3 data-aos="zoom-in-down" className="text-2xl font-bold text-center text-[#272E28] mt-8 mb-8">
                Оставьте заявку на оптовую поставку для цемента, песка и щебня.
            </h3>

            {renderForm(formData3, setFormData3, errors3, isSent3, setErrors3, setIsSent3, "/public/spc6.png", {
                ring: "focus:ring-[orange]",
                btn: "bg-[#CC7B1A] text-white hover:bg-[#d66d2b]",
                sentBtn: "bg-[#CC7B1A] text-white"
            })}
        </div>
    );
};

export default Optovikam;
