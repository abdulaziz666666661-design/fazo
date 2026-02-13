import React from "react";

const brands = [
  { id: 1, name: "Canon", img: "/public/Layer 48 copy 1.png" },
  { id: 2, name: "Xiaomi", img: "/public/Layer 49 1.png" },
  { id: 3, name: "LG", img: "/public/Layer 47 2.png" },
  { id: 4, name: "Samsung", img: "/public/image 3.png" },
  { id: 5, name: "Artel", img: "/public/image 4.png" },
];

const Brands = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-xl font-semibold mb-6">Бренды</h2>

      <div className="relative">
        {/* Brands row */}
        <div className="flex items-center justify-center gap-6 overflow-x-auto scrollbar-hide">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="min-w-[160px] h-[80px] border rounded-xl bg-white flex items-center justify-center shadow-sm hover:shadow-md transition"
            >
              <img
                src={brand.img}
                alt={brand.name}
                className="max-h-[40px] object-contain   transition"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Brands;
