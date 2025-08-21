import React from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  return (
    <nav className="fixed w-full bg-white/70 backdrop-blur-md z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="font-bold text-xl">Promit Purkayastha</div>
        <ul className="flex space-x-6 text-gray-700 font-medium">
          {["home", "about", "skills", "projects", "education", "contact"].map((item) => (
            <li key={item} className="cursor-pointer hover:text-blue-500">
              <Link to={item} smooth={true} duration={500} offset={-70}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
