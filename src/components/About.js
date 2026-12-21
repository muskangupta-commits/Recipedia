import React from "react";
import { Link } from "react-router-dom";
import photo from "../assets/Chef PNG - Free Download-Photoroom.png";
import item1 from "../assets/Chinese Chow Mein Noodles Plate With Vegetables HD PNG - Image ID 489178 _ TopPNG-Photoroom.png";
import item2 from "../assets/tasty-burger-isolated-white-background-fresh-hamburger-fastfood-with-beef-cheese_90220-1063.avif";
import item3 from "../assets/download.jpeg";

const About = () => {
  return (
    <div className="bg-slate-50 min-h-[82vh] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <span className="inline-block bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            About Recipedia
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
            It&apos;s not just{" "}
            <span className="text-orange-500">Food</span>, it&apos;s an{" "}
            <span className="text-orange-500">Experience</span>.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Recipedia brings curated local restaurants, transparent ratings, and
            fast ordering into one clean, modern experience. Discover top-rated
            kitchens near you and build your meal effortlessly.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl shadow-sm transition"
            >
              Explore Menu
            </Link>
            <Link
              to="/contact"
              className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold px-6 py-3 rounded-xl transition"
            >
              Contact Us
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
            <div>
              <p className="text-2xl font-extrabold text-slate-900">50+</p>
              <p className="text-xs text-slate-500">Partner Kitchens</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-slate-900">25 min</p>
              <p className="text-xs text-slate-500">Avg. Delivery</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-slate-900">4.5★</p>
              <p className="text-xs text-slate-500">Customer Rating</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col items-center gap-6">
          <img
            src={photo}
            alt="Recipedia Chef"
            className="h-64 object-contain"
          />
          <div className="grid grid-cols-3 gap-3 w-full">
            <img
              src={item1}
              alt="Noodles"
              className="h-24 w-full object-cover rounded-xl bg-slate-100"
            />
            <img
              src={item2}
              alt="Burger"
              className="h-24 w-full object-cover rounded-xl bg-slate-100"
            />
            <img
              src={item3}
              alt="Dish"
              className="h-24 w-full object-cover rounded-xl bg-slate-100"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
