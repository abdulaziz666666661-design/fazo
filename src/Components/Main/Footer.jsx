import { Instagram, Send, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] text-white border-t-4 border-violet-600">
      <div className="max-w-7xl mx-auto px-5 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-6">
           <img src="/public/Frame (1).png" alt="" />
          </div>

          <div className="text-gray-400 text-sm space-y-2 mb-4">
            <p className="font-semibold text-white">Grafik ishlari keng markazi</p>
            <p>Понедельник - Суббота: 9:00-18:00</p>
          </div>

          <div className="mb-5">
            <h4 className="text-sm font-semibold mb-1">Клиент-центр:</h4>
            <p className="text-base font-semibold">+998 (71) 205-89-83</p>
          </div>

          {/* Social */}
          <div className="flex gap-3">
            <a className="w-9 h-9 rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center hover:-translate-y-1 transition" href="#">
              <Instagram size={18} />
            </a>
            <a className="w-9 h-9 rounded-full bg-sky-500 flex items-center justify-center hover:-translate-y-1 transition" href="#">
              <Send size={18} />
            </a>
            <a className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-violet-600 hover:-translate-y-1 transition" href="#">
              <Facebook size={18} />
            </a>
            <a className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-600 hover:-translate-y-1 transition" href="#">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Category */}
        <div>
          <h3 className="text-base font-semibold mb-5">Категория</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            {["Ноутбуки", "Игровые кресла", "Телефоны", "Наушники", "Модули памяти"].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-violet-400 hover:pl-1 transition-all">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* General */}
        <div>
          <h3 className="text-base font-semibold mb-5">Общее</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            {[
              "Новости",
              "О нас",
              "Наши партнеры",
              "Политика конфиденциальности",
              "Правила программы лояльности",
              "Контакты",
            ].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-violet-400 hover:pl-1 transition-all">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Buyers */}
        <div>
          <h3 className="text-base font-semibold mb-5">Покупателям</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            {[
              "Покупка в рассрочку",
              "Доставка и оплата",
              "Правила покупки с cashback",
              "Возврат и обмен",
              "Правила пользования купонами",
            ].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-violet-400 hover:pl-1 transition-all">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-5 pt-6 pb-4 border-t border-white/10 text-center text-xs text-gray-400">
        © 2024 Fazlo. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
};

export default Footer;
