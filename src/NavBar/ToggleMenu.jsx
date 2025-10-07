import React from 'react'

export default function ToggleMenu({ isMenuOpen, toggleMenu }) {
  return (
    <div>
      {/* Full Screen Mobile Menu */}
      <div
        className={`fixed inset-0 bg-white z-40 md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full  space-y-8 px-8">
          {/* Menu Items */}
          <nav className="flex flex-col items-center space-y-4 text-[20px]">
            <a
              href="#menu"
              className="text-gray-900 hover:text-green-900 transition"
              onClick={toggleMenu}
            >
              Home
            </a>
            <a
              href="#about"
              className="text-gray-900 hover:text-green-900 transition"
              onClick={toggleMenu}
            >
              Service
            </a>
            <a
              href="#case-studies"
              className="text-gray-900 hover:text-green-900 transition"
              onClick={toggleMenu}
            >
              Resources
            </a>
            <a
              href="#services"
              className="text-gray-900 hover:text-green-900 transition"
              onClick={toggleMenu}
            >
              About us
            </a>

            <a
              href="#services"
              className="text-gray-900 hover:text-green-900 transition"
              onClick={toggleMenu}
            >
                Case Studies
            </a>
          </nav>

          {/* Contact Button in Mobile Menu */}
          <button
            className="bg-green-900 text-white px-8 py-3 hover:bg-green-800 transition mt-8"
            onClick={toggleMenu}
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  )
}

