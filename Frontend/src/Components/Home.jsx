import React from "react";
import Footer from "./Footer";
import List from "./List";
import { Link } from "react-router-dom";
import { ReactTyped } from "react-typed"; 
import bg from "../Images/bg3.png";

export default function Home() {
  return (
    <div className="w-full h-screen bg-[#171b26]">
      <div className="grid md:grid-cols-2 w-full h-full">
        {/* ✅ Left Section */}
        <div className="flex flex-col justify-center items-center md:items-start text-white px-6 md:px-12">
          <p className="text-sm sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">
            Invest with Confidence
          </p>

          <h1 className="font-bold grad_text text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mt-3 text-center md:text-left">
            Grow With CryptoFolio
          </h1>

          {/* ✅ Typed Text */}
          <div className="flex justify-center md:justify-start mt-4 text-base md:text-xl lg:text-2xl xl:text-3xl">
            <p className="mr-2">we are</p>
            <ReactTyped
              strings={["Simple", "Secure", "Innovative"]}
              typeSpeed={50}
              backSpeed={40}
              loop
            />
          </div>

          <p className="mt-4 text-sm sm:text-lg md:text-xl lg:text-2xl">
            Trade with confidence in the world of crypto
          </p>

          {/* ✅ Button */}
          <div className="grad_bg mt-6 px-6 py-2 rounded-md font-semibold text-white text-sm md:text-base lg:text-lg cursor-pointer">
            <Link to="/market">Explore the Market</Link>
          </div>
        </div>

        {/* ✅ Right Section (Image fills height) */}
        <div
          className="hidden md:block w-full h-full bg-center bg-contain bg-no-repeat"
          style={{ backgroundImage: `url(${bg})` }}
        ></div>
      </div>

      <List />
      {/* <Footer /> */}
    </div>
  );
}
