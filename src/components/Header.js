import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from "../assets/recipedia-logo.png";
import UserContext from "../utils/UserContext";

const Header = () => {
  const [btnText, setBtnText] = useState("Login");
  const [isOpen, setIsOpen] = useState(false);

  const cartItems = useSelector((store) => store.cart.items);
  const totalCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );
  const { name } = useContext(UserContext);

  const BtnTxt = () => {
    setBtnText((prev) => (prev === "LogOut" ? "Login" : "LogOut"));
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white sticky top-0 z-50 w-full">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src={logo}
            alt="Recipedia Logo"
            className="h-10 w-auto rounded-lg"
          />
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-orange-400 transition-colors">
            Recipedia
          </span>
        </Link>

        {/* Navigation Links */}
        <nav
          className={`md:flex md:items-center gap-7 ${
            isOpen
              ? "fixed top-0 right-0 w-[75%] sm:w-[60%] h-screen bg-white p-6 shadow-2xl flex flex-col items-start z-50 overflow-auto"
              : "hidden"
          } md:static md:bg-transparent`}
        >
          {/* Close button (mobile view) */}
          <button
            className="md:hidden absolute top-4 right-4 text-3xl font-bold text-slate-600"
            onClick={toggleMenu}
            aria-label="Close navigation menu"
          >
            &times;
          </button>

          <Link
            className="text-slate-800 md:text-slate-200 hover:text-orange-400 font-medium transition-colors"
            to="/"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            className="text-slate-800 md:text-slate-200 hover:text-orange-400 font-medium transition-colors"
            to="/about"
            onClick={() => setIsOpen(false)}
          >
            About Us
          </Link>
          <Link
            className="text-slate-800 md:text-slate-200 hover:text-orange-400 font-medium transition-colors"
            to="/contact"
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </Link>
          <Link
            className="text-slate-800 md:text-slate-200 hover:text-orange-400 font-medium transition-colors flex items-center gap-1.5"
            to="/cart"
            onClick={() => setIsOpen(false)}
          >
            <span className="bg-orange-500/15 text-orange-500 md:text-orange-300 border border-orange-500/30 px-2.5 py-1 rounded-full text-sm font-semibold">
              Cart ({totalCount})
            </span>
          </Link>

          {name && btnText === "LogOut" && (
            <span className="hidden lg:inline-block text-xs text-slate-300 bg-slate-800 px-2.5 py-1 rounded-full">
              Hi, {name}
            </span>
          )}

          <Link to="/login" onClick={() => setIsOpen(false)}>
            <button
              onClick={BtnTxt}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1.5 rounded-lg font-medium transition-colors shadow-sm"
            >
              {btnText}{" "}
              <span
                className={`inline-block w-2 h-2 rounded-full ml-1 ${
                  btnText === "LogOut" ? "bg-emerald-300" : "bg-slate-200"
                }`}
              />
            </button>
          </Link>
        </nav>

        {/* Hamburger Menu */}
        <div
          className="md:hidden flex flex-col gap-[6px] cursor-pointer"
          onClick={toggleMenu}
        >
          <div
            className={`h-[3px] w-6 bg-white transition-transform ${
              isOpen ? "rotate-45 translate-y-[6px]" : ""
            }`}
          />
          <div
            className={`h-[3px] w-6 bg-white transition-opacity ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <div
            className={`h-[3px] w-6 bg-white transition-transform ${
              isOpen ? "-rotate-45 -translate-y-[6px]" : ""
            }`}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
