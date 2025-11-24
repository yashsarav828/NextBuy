import React, { useState } from "react";
import { IoPersonSharp } from "react-icons/io5";
import { FaGrinHearts, FaShoppingBag } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const bag = useSelector((store) => store.bag);

  return (
    <header className="w-full bg-white border-b border-gray-300 px-4 py-3">
      <div className="flex items-center justify-between gap-4 max-w-[1400px] mx-auto">

        <div className='flex flex-col'>
        <Link className='text-xl font-bold' to='/NextBuy'>NextBuy 🛍️
</Link>
        <span className='text-sm'>Explore items</span>
        </div>

        {/* NAVIGATION (hidden on mobile) */}
        <nav className="hidden md:flex space-x-6">
          {["Women", "Kids", "Home & Living", "Beauty", "Men"].map((item) => (
            <a
              key={item}
              className="tracking-wide font-semibold py-7 border-b-4 border-white hover:border-[#f54e77] text-[#282c3f]"
              href="#"
            >
              {item}
            </a>
          ))}

          <a
            className="tracking-wide font-semibold py-7 border-b-4 border-white hover:border-[#f54e77] text-[#282c3f]"
            href="#"
          >
            Studio{" "}
            <sup className="text-[#ff3f6c] text-[10px] font-bold">New</sup>
          </a>
        </nav>

        {/* SEARCH BAR */}
        <div className="flex items-center bg-[#f5f5f6] w-full md:w-[35%] rounded-md px-3 py-1">
          <span className="text-gray-500 text-sm mr-2">Search</span>
          <input
            className="flex-grow bg-transparent outline-none text-sm text-[#696e79]"
            placeholder="Search for products, brands and more"
          />
        </div>

        {/* ICONS */}
        <div className="flex min-w-[150px] justify-between gap-4">

          <div className="flex flex-col items-center text-sm">
            <IoPersonSharp className="text-xl" />
            <span>Profile</span>
          </div>

          <div className="flex flex-col items-center text-sm">
            <FaGrinHearts className="text-xl" />
            <span>Wishlist</span>
          </div>

          <Link to="/bag" className="flex flex-col items-center relative text-sm">
            <FaShoppingBag className="text-xl" />
            <span>Bag</span>

            {/* BAG COUNT BADGE */}
            <span className="absolute -top-2 right-0 bg-[#f16565] text-white text-xs font-bold rounded-full px-[6px] py-[1px]">
              {bag.length}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
