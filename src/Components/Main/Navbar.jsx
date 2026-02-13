import React, { useState } from 'react';
import { Search, User, Heart, RefreshCw, ShoppingCart, ChevronDown, Menu } from 'lucide-react';
import {  Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  const [selectedCategory, setSelectedCategory] = useState('Все категории');

  return (
    <div className="w-full">
      {/* Top Bar */}
      <div className="bg-[#E53935] text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-1 hover:opacity-80">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              <span>ТАШКЕНТ</span>
            </a>
            <a href="#" className="hover:opacity-80">Наши магазины</a>
            <a href="#" className="hover:opacity-80">БДВ продажи</a>
            <a href="#" className="hover:opacity-80">Покупка и рассрочку</a>
            <a href="#" className="hover:opacity-80">Способы оплаты</a>
            <a href="#" className="hover:opacity-80">Гарантия на товары</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+998951235588" className="flex items-center gap-2 hover:opacity-80">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 10.999h2C22 5.869 18.127 2 12.99 2v2C17.052 4 20 6.943 20 10.999z"/>
                <path d="M13 8c2.103 0 3 .897 3 3h2c0-3.225-1.775-5-5-5v2zm3.422 5.443a1.001 1.001 0 0 0-1.391.043l-2.393 2.461c-.576-.11-1.734-.471-2.926-1.66-1.192-1.193-1.553-2.354-1.66-2.926l2.459-2.394a1 1 0 0 0 .043-1.391L6.859 3.513a1 1 0 0 0-1.391-.087l-2.17 1.861a1 1 0 0 0-.29.649c-.015.25-.301 6.172 4.291 10.766C11.305 20.707 16.323 21 17.705 21c.202 0 .326-.006.359-.008a.992.992 0 0 0 .648-.291l1.86-2.171a.997.997 0 0 0-.086-1.391l-4.064-3.696z"/>
              </svg>
              <span>+998 95 123 55 88</span>
            </a>
            <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
              <span>Рус</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                <div className="text-3xl font-bold">
                  <img src="/public/Frame.png" alt="" />
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <div className="relative">
                  <button className="px-4 py-2.5 bg-white border-r border-gray-300 flex items-center gap-2 hover:bg-gray-50 whitespace-nowrap">
                    <span className="text-sm text-gray-700">{selectedCategory}</span>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Телефоны и бытовая"
                  className="flex-1 px-4 py-2.5 outline-none text-sm"
                />
                <button className="bg-[#E53935] hover:bg-[#D32F2F] text-white px-6 py-2.5 flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  <span className="font-medium">Поиск</span>
                </button>
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-6">
              <a href="#" className="flex flex-col items-center gap-1 text-gray-700 hover:text-[#E53935] transition-colors">
                <User className="w-6 h-6" />
                <span className="text-xs">Войти</span>
              </a>
              <a href="#" className="relative flex flex-col items-center gap-1 text-gray-700 hover:text-[#E53935] transition-colors">
                <Heart className="w-6 h-6" />
                <span className="text-xs">Избранное</span>
              </a>
              <a href="#" className="relative flex flex-col items-center gap-1 text-gray-700 hover:text-[#E53935] transition-colors">
                <RefreshCw className="w-6 h-6" />
                <span className="text-xs">Сравнение</span>
              </a>
              <a href="#" className="relative flex flex-col items-center gap-1 text-gray-700 hover:text-[#E53935] transition-colors">
                <ShoppingCart className="w-6 h-6" />
                <span className="text-xs">Корзина</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="bg-white ">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-0">
            {/* Categories Button */}
            <button className="bg-[#E53935] hover:bg-[#D32F2F] text-white px-15 py-3 flex items-center gap-2 rounded-lg">
              <Menu className="w-5 h-5" />
              <NavLink to="kategori">Категории</NavLink>
            </button>

            {/* Navigation Links */}
            <nav className="flex items-center">
              <Link to="/"className="px-5 py-3 text-sm text-gray-700 hover:text-[#E53935] hover:bg-gray-50 transition-colors border-r border-gray-200">
                Наши магазины
              </ Link>
              <a href="#"  className="px-5 py-3 text-sm text-gray-700 hover:text-[#E53935] hover:bg-gray-50 transition-colors border-r border-gray-200">
                Мониторы
              </a>
              <a href="#" className="px-5 py-3 text-sm text-gray-700 hover:text-[#E53935] hover:bg-gray-50 transition-colors border-r border-gray-200">
                Телефоны, планшеты
              </a>
              <a href="#" className="px-5 py-3 text-sm text-gray-700 hover:text-[#E53935] hover:bg-gray-50 transition-colors border-r border-gray-200">
                Ноутбуки
              </a>
              <a href="#" className="px-5 py-3 text-sm text-gray-700 hover:text-[#E53935] hover:bg-gray-50 transition-colors border-r border-gray-200">
                Комплектующие
              </a>
              <a href="#" className="px-5 py-3 text-sm text-gray-700 hover:text-[#E53935] hover:bg-gray-50 transition-colors border-r border-gray-200">
                Сетевое оборудование
              </a>
              <a href="#" className="px-5 py-3 text-sm text-gray-700 hover:text-[#E53935] hover:bg-gray-50 transition-colors">
                Оргтехника
              </a>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;