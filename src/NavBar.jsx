import { useState } from 'react';
import Logo from './NavBar/Logo';
import Menu from './NavBar/Menu';
import ToggleMenu from './NavBar/ToggleMenu';
import {  useNavigate } from "react-router-dom";
import Button from './components/Button';


export default function NavBar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <div className='flex justify-between items-center px-8 py-4 bg-white relative z-50'>
        <Logo/>

        {/* Desktop Menu */}
        <div className="hidden md:block">
          <Menu />
        </div>

             
    
        <Button onClick={() => navigate("/contact")} variant='secondary' className="ml-4">
                  Contact Us
                </Button>

        {/* Hamburger/X Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 relative z-50"
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 bg-gray-900 transition-all duration-300 ease-in-out ${
              isMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          ></span>
          <span
            className={`w-6 h-0.5 bg-gray-900 transition-all duration-300 ease-in-out ${
              isMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          ></span>
          <span
            className={`w-6 h-0.5 bg-gray-900 transition-all duration-300 ease-in-out ${
              isMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          ></span>
        </button>
      </div>

      <ToggleMenu isMenuOpen={isMenuOpen} toggleMenu={toggleMenu}/>
    </>
  );
}