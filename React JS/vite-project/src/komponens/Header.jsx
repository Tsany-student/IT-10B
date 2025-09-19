import React from 'react';

function Header() {
  return (
    <header className="fixed top-0 w-full bg-white dark:bg-gray-800 shadow z-50 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">Portofolio</h1>
        <div className="flex items-center space-x-4">
          <nav className="hidden md:flex space-x-6">
            <a href="#home" className="hover:text-primary">Home</a>
            <a href="#projects" className="hover:text-primary">Projects</a>
            <a href="#contact" className="hover:text-primary">Contact</a>
          </nav>
          <button id="darkToggle" className="p-2 rounded-full bg-gray-200 dark:bg-gray-600 transition-colors duration-500">
            🌙
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;