
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {Menu, X, ShoppingCart, Phone} from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { items, toggleCart } = useCart();

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  const navItems = [
    { name: 'Início', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Reservas', path: '/reservas' },
    { name: 'Delivery', path: '/delivery' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Contato', path: '/contato' },
    { name: 'Carreiras', path: '/carreiras' },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
      
          <Link to="/" className="flex items-center space-x-2">
          <img
          src="/logo.png"
          alt="Logo do Restaurante"
          className="h-12 w-auto"
          style={{ width: '65px', height: '65px' }} 
        />

            <div className="text-2xl font-bold text-red-600" style={{ fontFamily: 'Playfair Display', fontWeight: 'bold', fontSize: '16px' }}> Seja Bem-Vindo</div>

            <span className="text-sm text-gray-600" style={{ fontFamily: 'Playfair Display', fontSize: '13px' }}> a nossa cozinha</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-red-600 bg-red-50'
                    : 'text-gray-700 hover:text-red-600 hover:bg-red-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Cart and Phone */}
          <div className="flex items-center space-x-4">
            <a
              href="tel:+5511999999999"
              className="hidden sm:flex items-center space-x-2 text-red-600 hover:text-red-700"
            >
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">(43) 98868-8947</span>
            </a>
            
            <button
              onClick={toggleCart}
              className="relative p-2 text-gray-700 hover:text-red-600 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-red-600 hover:bg-red-50"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'text-red-600 bg-red-50'
                      : 'text-gray-700 hover:text-red-600 hover:bg-red-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href="tel:+5511999999999"
                className="block px-3 py-2 text-red-600 hover:text-red-700 font-medium"
              >
                📞 (11) 99999-9999
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
