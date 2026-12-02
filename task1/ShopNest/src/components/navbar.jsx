import React, { useState } from 'react';
import {
  FaShoppingBag,
  FaSearch,
  FaUser,
  FaHeart,
  FaShoppingCart,
  FaBars,
  FaTimes
} from 'react-icons/fa';

const Navbar = ({ cartCount = 0, onCartClick }) => {

  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', link: '#home' },
    { name: 'Categories', link: '#categories' },
    { name: 'Deals', link: '#deals' },
    { name: 'About', link: '#about' },
    { name: 'Contact', link: '#contact' }
  ];

  return (
    <nav className="w-full bg-white shadow-md px-5 py-4">

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <FaShoppingBag className="text-purple-600 text-2xl" />
          <span className="text-2xl font-bold text-purple-600">
            ShopNest
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="text-gray-700 hover:text-purple-600 font-medium"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Search */}
        <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search products..."
            className="bg-transparent outline-none px-3 w-36"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">

          <button className="hidden sm:block hover:text-purple-600">
            <FaUser size={19} />
          </button>

          <button className="hidden sm:block hover:text-purple-600">
            <FaHeart size={19} />
          </button>

          <button
            onClick={onCartClick}
            className="relative hover:text-purple-600"
          >
            <FaShoppingCart size={21} />
            <span className="absolute -top-3 -right-3 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-xl text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div className="md:hidden mt-5 border-t pt-4 flex flex-col gap-4">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 hover:text-purple-600 font-medium"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}

    </nav>
  );
};

export default Navbar;