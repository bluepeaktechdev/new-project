import React, { useState } from "react";
import { BsBasketFill } from "react-icons/bs";
import { FaRegUserCircle } from "react-icons/fa";
import logo from "../assets/header-logo.svg";
import { MdMenu } from "react-icons/md";

const Navbar = () => {

  const [showMobileNav, setShownMobileNav] = useState(false)

  const toggleMobileNav = () => {
    setShownMobileNav(true);
  }
  return (
    <>
   
      <nav className="lg:flex justify-between p-5 items-center">
        <div>
          <img src={logo} alt="logo" />
        </div>
        
          <ul className="hidden lg:flex gap-10 cursor-pointer">
            <li className="hover:text-red-500">Home </li>
            <li className="hover:text-red-500">Shop </li>
            <li className="hover:text-red-500">Blog </li>
            <li className="hover:text-red-500">About </li>
            <li className="hover:text-red-500">Careers </li>
            <li className="hover:text-red-500">FAQ's </li>
            <li className="hover:text-red-500">Contact</li>
          </ul>
        
        <div className="hover:text-pink-600 ">
          <div className="hidden lg:flex items-center gap-7 px-3 ">
            <FaRegUserCircle className="relative text-xl cursor-pointer" />
            <div className="hover:cursor-pointer  relative text-xl">
              <BsBasketFill className="" />
              <span className="bg-black text-white hover:bg-pink-600 -right-2 -top-3 text-[10px] size-[15px] flex justify-center items-center rounded-full absolute shadow-black shadow-2xl">
                0
              </span>
            </div >
          </div>
           <div className="lg:hidden flex justify-end"> <MdMenu  onClick={toggleMobileNav}/></div>
        </div>
      </nav>
    


    {/* Mobile Nav */}
    {showMobileNav && (

     <nav className="lg:hidden absolute flex h-fit z-50 bg-white text-black px-4 w-full">
          <ul className=" gap-10 cursor-pointer space-y-6">
            <li className="hover:text-red-500">Home </li>
            <li className="hover:text-red-500">Shop </li>
            <li className="hover:text-red-500">Blog </li>
            <li className="hover:text-red-500">About </li>
            <li className="hover:text-red-500">Careers </li>
            <li className="hover:text-red-500">FAQ's </li>
            <li className="hover:text-red-500">Contact</li>
          </ul>
       
      </nav>
      )}
    </>

  );
};

export default Navbar;
