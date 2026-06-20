import { useState } from "react";
import { FaHandsHelping, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <FaHandsHelping className="text-3xl text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-800">
            NayePankh
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium text-gray-700">
          <li><a href="#home" className="hover:text-blue-600">Home</a></li>
          <li><a href="#about" className="hover:text-blue-600">About</a></li>
          <li><a href="#mission" className="hover:text-blue-600">Mission</a></li>
          <li><a href="#programs" className="hover:text-blue-600">Programs</a></li>
          <li><a href="#volunteer" className="hover:text-blue-600">Volunteer</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
        </ul>

        {/* Desktop Donate Button */}
        <button className="hidden md:block bg-blue-600 hover:bg-blue-700 hover:scale-105 duration-300 text-white px-5 py-2 rounded-full shadow-lg">
          Donate
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-blue-600"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">

          <ul className="flex flex-col text-center">

            <li>
              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="block py-4 hover:bg-blue-50"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="block py-4 hover:bg-blue-50"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#mission"
                onClick={() => setMenuOpen(false)}
                className="block py-4 hover:bg-blue-50"
              >
                Mission
              </a>
            </li>

            <li>
              <a
                href="#programs"
                onClick={() => setMenuOpen(false)}
                className="block py-4 hover:bg-blue-50"
              >
                Programs
              </a>
            </li>

            <li>
              <a
                href="#volunteer"
                onClick={() => setMenuOpen(false)}
                className="block py-4 hover:bg-blue-50"
              >
                Volunteer
              </a>
            </li>

            <li>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block py-4 hover:bg-blue-50"
              >
                Contact
              </a>
            </li>

            <li className="p-4">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-full">
                Donate
              </button>
            </li>

          </ul>

        </div>
      )}
    </nav>
  );
}

export default Navbar;