import React from "react";
import { AppleIcon } from "lucide-react";
import { SearchIcon } from "lucide-react";
import { CarTaxiFront } from "lucide-react";
const Navbar = () => {
  return (
    <nav className="bg-black text-white px-10 justify-center items-center ">
      <div className="px-4 py-auto justify-center items-center h-10">
        <div className="flex">
          <div>
            <ul className=" flex space-x-20 mx-10 sm:mx-10 lg:mx-40 ml-20">
              <div>
                <AppleIcon />
              </div>
              <li className="mx-10">
                <a href="/mac">Mac</a>
              </li>
              <li className="mx-10">
                <a href="/mac">ipad</a>
              </li>
              <li className="mx-10">
                <a href="/mac">iphone</a>
              </li>
              <li className="mx-10">
                <a href="/mac">watch</a>
              </li>
              <li>
                <a href="/mac">Tv</a>
              </li>
              <li className="mx-10">
                <a href="/mac">music</a>
              </li>
              <li className="mx-10">
                <a href="/mac">support</a>
              </li>

              <data value="" className="mx-10">
                <SearchIcon />
              </data>
              <data value="" className="mx-10">
                <CarTaxiFront />
              </data>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
