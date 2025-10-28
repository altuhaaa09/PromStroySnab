import React from "react";
import Footer6 from "../components/Footer6.jsx";
import Header from "../components/Header.jsx";
import { motion } from "framer-motion";
import { FaPhone, FaVk, FaOdnoklassniki, FaTelegramPlane, FaRegCalendarAlt, FaClipboardList } from "react-icons/fa";
import { MdLocationOn, MdWarehouse } from "react-icons/md";
import About from './components/About.jsx';

const ContactsPage = () => {
  return (
    <div data-aos="flip-left">
      <Header />
      <About  />
    </div>
  );
};

export default ContactsPage;
