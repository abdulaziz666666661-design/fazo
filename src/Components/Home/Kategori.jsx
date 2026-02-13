import React, { useState } from 'react';
import { ChevronRight, Wifi, Monitor, Camera, Server, Laptop, Printer, ShoppingBag, Home, Smartphone, Phone } from 'lucide-react';

const Kategori = () => {
  const [selectedCategory, setSelectedCategory] = useState('network');

  const mainCategories = [
    { id: 'mobile', label: 'Точки доступа, планшеты', icon: Smartphone },
    { id: 'laptops', label: 'Ноутбуки', icon: Laptop },
    { id: 'network', label: 'Сетевое оборудование', icon: Wifi },
    { id: 'surveillance', label: 'Видеонаблюдение', icon: Camera },
    { id: 'computers', label: 'Компьютеры', icon: Monitor },
    { id: 'office', label: 'Техника для офиса', icon: Printer },
    { id: 'accessories', label: 'Аксессуары', icon: ShoppingBag },
    { id: 'home', label: 'Товары для дома', icon: Home },
    { id: 'peripherals', label: 'Периферийные устройства', icon: Server },
    { id: 'voip', label: 'IP Телефония', icon: Phone },
  ];

  const subcategories = [
    'Коммутаторы',
    'Точки доступа Wi-Fi',
    'Медиаконвертеры',
    'ADSL роутеры',
    'Сетевые адаптеры',
    'Wi-Fi роутеры и модем/адаптеры',
    'Инжекторы',
    'Повторители сигнала',
    'Прочее сетевое оборудование',
    'Сетевой кабель, Ethernet',
  ];

  return (
    <div className="min-h-screen bg-gray-100 z-50 px-25 py-15">
      <div className="flex h-screen">
        {/* Left Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200">
          <div className="py-2">
            {mainCategories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`
                    w-full flex items-center justify-between px-4 py-2.5 text-sm
                    ${isActive 
                      ? 'bg-gray-100 text-gray-900' 
                      : 'text-gray-700 hover:bg-gray-50'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} className="text-gray-600" />
                    <span>{category.label}</span>
                  </div>
                  <ChevronRight size={14} className="text-gray-400" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 bg-white">
          {/* Header */}
          <div className="border-b border-gray-200 px-8 py-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Сетевое оборудование
            </h2>
          </div>

          {/* Content Grid */}
          <div className="flex">
            {/* Subcategories List */}
            <div className="flex-1 px-8 py-6">
              <div className="space-y-0">
                {subcategories.map((subcat, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2.5 text-sm text-gray-700 hover:text-blue-600 cursor-pointer border-b border-gray-100 last:border-b-0"
                  >
                    <span>{subcat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Product Card */}
            <div className="w-130 p-18">
            <img src="/public/Group 460.png" alt="" />
              
                
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Kategori;