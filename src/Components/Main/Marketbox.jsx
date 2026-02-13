import React from "react";

const Marketbox = () => {
  const deals = [
    {
      id: 1,
      title: "Телефон TECNO Spark 6 Go KESJ 3/64GB Ice Jadeite",
      oldPrice: "1 373 000 сум",
      newPrice: "1 304 000 сум",
      daysLeft: "27",
      hoursLeft: "21",
      minutesLeft: "32",
      secondsLeft: "05",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      title: "Умные часы Maylou RT-LS055",
      oldPrice: "1 529 000 сум",
      newPrice: "350 000 сум",
      daysLeft: "27",
      hoursLeft: "21",
      minutesLeft: "32",
      secondsLeft: "05",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      title: "TP-LINK TL-WR940N 450M (черный)",
      oldPrice: "1 629 000 сум",
      newPrice: "1 350 000 сум",
      daysLeft: "27",
      hoursLeft: "21",
      minutesLeft: "32",
      secondsLeft: "05",
      image: "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=400&h=400&fit=crop",
    },
    {
      id: 4,
      title: "Умные часы Maylou RT-LS055",
      oldPrice: "1 529 000 сум",
      newPrice: "350 000 сум",
      daysLeft: "27",
      hoursLeft: "21",
      minutesLeft: "32",
      secondsLeft: "05",
      image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop",
    },
    {
      id: 5,
      title: "Клавиатура 2E Gaming KG330",
      oldPrice: "1 529 000 сум",
      newPrice: "350 000 сум",
      daysLeft: "27",
      hoursLeft: "21",
      minutesLeft: "32",
      secondsLeft: "05",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
    },
    {
      id: 6,
      title: "Наушники Panasonic RP-HJE125ER-R",
      oldPrice: "159 000 сум",
      newPrice: "79 000 сум",
      daysLeft: "27",
      hoursLeft: "21",
      minutesLeft: "32",
      secondsLeft: "05",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    },
    {
      id: 7,
      title: "Телефон TECNO POP 4 BC2c 2/32GB Ice Lake Green",
      oldPrice: "1 529 000 сум",
      newPrice: "350 000 сум",
      daysLeft: "27",
      hoursLeft: "21",
      minutesLeft: "32",
      secondsLeft: "05",
      image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
    },
    {
      id: 8,
      title: "Motorola Smartwatch",
      oldPrice: "350 000 сум",
      newPrice: "200 000 сум",
      daysLeft: "35",
      hoursLeft: "18",
      minutesLeft: "45",
      secondsLeft: "12",
      image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop",
    },
    
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className=" to-orange-400 text-gray-500 text-center   mb-8 shadow-md">
          <h1 className="text-3xl font-bold tracking-wide uppercase">
            Горящие предложения
          </h1>
        </div>

        {/* Grid - 4 columns x 2 rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{deals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col h-full relative"
            >
              {/* Sale Badge - Top Right */}
              <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold w-12 h-12 rounded-full flex items-center justify-center z-10">
                -{Math.round(
                  ((parseInt(deal.oldPrice.replace(/\D/g, "")) -
                    parseInt(deal.newPrice.replace(/\D/g, ""))) /
                    parseInt(deal.oldPrice.replace(/\D/g, ""))) *
                    100
                )}
                %
              </div>

              {/* Image */}
              <div className="bg-gray-50 h-48 flex items-center justify-center p-6 overflow-hidden">
                <img 
                  src={deal.image} 
                  alt={deal.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-grow">
                {/* Prices */}
                <div className="text-center mb-3">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <span className="text-gray-400 line-through text-sm">
                      {deal.oldPrice}
                    </span>
                    <span className="text-red-500 font-bold text-xl">
                      {deal.newPrice}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-bold text-gray-800 text-center text-sm mb-4">
                  {deal.title}
                </h3>

                {/* Timer */}
                <div className="mt-auto">
                  <p className="text-xs text-gray-500 text-center mb-3">
                    Предложение заканчивается через:
                  </p>
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    <div className="text-center">
                      <div className="bg-gray-100 border border-gray-300 rounded py-2 px-1">
                        <span className="text-lg font-bold text-gray-800">
                          {deal.daysLeft}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 mt-1 block">дней</span>
                    </div>
                    <div className="text-center">
                      <div className="bg-gray-100 border border-gray-300 rounded py-2 px-1">
                        <span className="text-lg font-bold text-gray-800">
                          {deal.hoursLeft}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 mt-1 block">часов</span>
                    </div>
                    <div className="text-center">
                      <div className="bg-gray-100 border border-gray-300 rounded py-2 px-1">
                        <span className="text-lg font-bold text-gray-800">
                          {deal.minutesLeft}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 mt-1 block">минут</span>
                    </div>
                    <div className="text-center">
                      <div className="bg-gray-100 border border-gray-300 rounded py-2 px-1">
                        <span className="text-lg font-bold text-gray-800">
                          {deal.secondsLeft}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 mt-1 block">секунд</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-center gap-6 pt-3 border-t border-gray-200">
                    <button className="text-red-500 hover:text-red-600 transition-colors">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                      </svg>
                    </button>
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                    </button>
                    <button className="text-gray-400 hover:text-blue-500 transition-colors">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9h10v2H7z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marketbox;