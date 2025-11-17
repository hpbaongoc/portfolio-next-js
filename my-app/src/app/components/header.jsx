// components/Header.jsx
"use client";
import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] =  useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Phát hiện cuộn chuột
  useEffect(() => {
    const handleScroll = () => {
      // Nếu cuộn qua 50px, đặt isScrolled=true
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Thay đổi class dựa trên trạng thái cuộn (isScrolled)
  const navClass = isScrolled 
    ? 'bg-white/95 backdrop-blur-sm shadow-lg text-gray-800' // Khi cuộn
    : 'bg-transparent text-white'; // Khi ở trên cùng

  const linkClass = isScrolled
    ? 'text-gray-600 hover:text-purple-600'
    : 'text-white/90 hover:text-white';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navClass}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className={`text-2xl font-bold tracking-wider ${isScrolled ? 'text-purple-600' : 'text-white'}`}>
            HPBN
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className={`font-medium transition-colors ${linkClass}`}>Trang chủ</a>
            <a href="#about" className={`font-medium transition-colors ${linkClass}`}>Giới thiệu</a>
            <a href="#skills" className={`font-medium transition-colors ${linkClass}`}>Kỹ năng</a>
            <a href="#projects" className={`font-medium transition-colors ${linkClass}`}>Dự án</a>
            <a href="#contact" className={`font-medium transition-colors ${linkClass}`}>Liên hệ</a>
          </div>
          
          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? (
              <svg className={`w-6 h-6 ${isScrolled ? 'text-gray-800' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              <svg className={`w-6 h-6 ${isScrolled ? 'text-gray-800' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>
        
        {/* Mobile Menu Links */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden pb-4 ${isScrolled ? 'bg-white' : 'bg-transparent'}`}>
          <a href="#home" className={`block py-2 ${linkClass}`} onClick={toggleMenu}>Trang chủ</a>
          <a href="#about" className={`block py-2 ${linkClass}`} onClick={toggleMenu}>Giới thiệu</a>
          <a href="#skills" className={`block py-2 ${linkClass}`} onClick={toggleMenu}>Kỹ năng</a>
          <a href="#projects" className={`block py-2 ${linkClass}`} onClick={toggleMenu}>Dự án</a>
          <a href="#contact" className={`block py-2 ${linkClass}`} onClick={toggleMenu}>Liên hệ</a>
        </div>
      </div>
    </nav>
  );
};

export default Header;