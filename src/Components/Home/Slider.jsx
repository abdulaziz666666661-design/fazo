import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Wallet } from "lucide-react";

const slides = [
  {
    title: "CASHBACK",
    subtitle: "ОТ КАЖДОЙ ПОКУПКИ",
    desc: (
      <>
        Теперь покупки стали <br />
        еще более <span className="font-semibold text-gray-900">выгодными</span>
      </>
    ),
    bg: "from-red-500 to-red-600",
  },
  {
    title: "СКИДКИ",
    subtitle: "НА ВСЕ ТОВАРЫ",
    desc: (
      <>
        Лучшие предложения <br />
        для <span className="font-semibold text-gray-900">вас</span>
      </>
    ),
    bg: "from-blue-500 to-blue-600",
  },
  {
    title: "РАССРОЧКА",
    subtitle: "БЕЗ ПРОЦЕНТОВ",
    desc: (
      <>
        Удобная оплата <br />
        без <span className="font-semibold text-gray-900">переплат</span>
      </>
    ),
    bg: "from-green-500 to-green-600",
  },
];

const Slider = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const current = slides[activeSlide];

  return (
    <div className="relative w-full bg-gradient-to-r from-gray-50 to-gray-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-8 py-8">
        <div className="relative flex items-center justify-between">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Main Content */}
          <div className="flex-1 flex items-center gap-8 px-12">
            {/* Left Side - Circle */}
            <div className="relative flex-shrink-0">
              <div
                className={`relative w-80 h-80 bg-gradient-to-br ${current.bg} rounded-full flex items-end justify-center overflow-hidden shadow-xl transition-all duration-500`}
              >
                {/* Fake image (keyinchalik rasm qo‘shasan) */}
                <div className="absolute inset-0 flex items-end justify-center">
                  <div className="w-48 h-64 bg-white/20 rounded-t-full"></div>
                </div>
              </div>
            </div>

            {/* Right Side - Text */}
            <div className="flex-1">
              <div className="space-y-5">
                <div>
                  <h2 className="text-6xl font-bold text-red-600 mb-1 tracking-tight">
                    {current.title}
                  </h2>
                  <p className="text-xl text-gray-800 tracking-wide">
                    {current.subtitle}
                  </p>
                </div>

                <p className="text-gray-700 text-base leading-relaxed">
                  {current.desc}
                </p>

                <div className="flex items-center gap-2.5 pt-2">
                  <div className="bg-red-600 p-2.5 rounded-md">
                    <Wallet className="text-white" size={22} />
                  </div>
                  <div className="leading-tight">
                    <div className="text-red-600 font-bold text-base">CASH</div>
                    <div className="text-red-600 font-bold text-base">BACK</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-1.5 mt-6">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeSlide
                  ? "bg-red-600 w-6"
                  : "bg-gray-300 hover:bg-gray-400 w-2"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slider;
