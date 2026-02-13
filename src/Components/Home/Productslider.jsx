import React, { useState, useRef } from "react";

const ProductSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  const products = [
    {
      id: 1,
      name: "Apple iPhone X 64 ГБ",
      description: "Совершенно новый дисплей Super Retina с диагональю 5,8 дюйма, который удобно лежит в руке и потрясающе выглядит — это и есть iPhone.",
      oldPrice: "2 290 990 Сум",
      newPrice: "1 250 900 Сум",
      images: [
        "/public/892 1.png"
      ],
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      description: "Революционная камера с искусственным интеллектом, мощный процессор и потрясающий дисплей Dynamic AMOLED 2X.",
      oldPrice: "3 500 000 Сум",
      newPrice: "2 890 000 Сум",
      images: [
        "data:image/jpeg;base64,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",
      ],
    },
    {
      id: 3,
      name: "Xiaomi 14 Pro 256 ГБ",
      description: "Flagship камера Leica, мощный Snapdragon 8 Gen 3 и премиум дизайн по доступной цене.",
      oldPrice: "2 800 000 Сум",
      newPrice: "2 100 000 Сум",
      images: [
        "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxIPEBAQDxIPEBAPDw8NDw8PEA8PDg4NFREWFhYRFRUYHSggGBolGxUVITEhJSkrLi4uFx8zODMtNygtMCsBCgoKDg0OFQ8PFS0dFR0tLSsrLS0rKy0tLSstLS0rKy0rKy0rKysrLS0rLS0tKy0rLS0rNy0tNys3Ny0rKysrK//AABEIAOEA4QMBIgACEQEDEQH/xAAcAAEAAQUBAQAAAAAAAAAAAAAABwECBAUGAwj/xABQEAACAQIBBQcNDAkEAgMAAAAAAQIDEQQFEhMhYQYUMUFRcbIHCCIyM1Ryc4GRlLHSFRYXIyQ0QlOTobTRQ1JidIKSs8Hwo8LD8aThRIOi/8QAGAEBAQEBAQAAAAAAAAAAAAAAAAECAwT/xAAZEQEBAQEBAQAAAAAAAAAAAAAAEQECQQP/2gAMAwEAAhEDEQA/AJxAAAAw8q5QjhqUqs03ZqMYRtnTm3ZRV9XlepK7epAZgI8xW6nFTbtOFJX1RpQUrLkcpp53PaPMjElujxa/+RP+Sj7IEnAiyW6fGd8S/ko+yeUt1eM74l/JR9ksEsAiKW6/G98P7Ol7J5S3ZY7vh/Z0vZEExAhiW7XH98f6dL2Tylu5yh3x/pUvyEE2Agyv1QMfCMpSxFoxWc3oqWpfynN1+rHlFtqFXNXE9FSlPy6rLms+cg+lwfMfwuZT75qfY4P2B8LmU++an2OD9gs0r6cB8x/C5lTvmp9jhPYLfhdyp3zP7HCewJo+ngfMPwu5V75n9jhPYHwu5V74n9jhPYE0fTwPmJdVzKnfNT7HCewV+FzKffNX7HB+wJo+nAfMfwuZU75qfY4P2DMyd1bMoUpp1HTxEL9lCtShTbXIp07We1pkg+kAaXchulo5UwsMVh7pSbhUpy7ejVXbU5eda+NNM3QAAAAAAAAA4/qhVHbDR4s6rU8sYqK+6pI7A4rqjuzwvNX/AOMDlqUM58iWtvk/yxjZSyrCguxg5cKzuDXx3f8AbXbYWY7F6HDykuFtWfI3LN8uvNfkI7yjladR627LgjfUlybSo6t7qJN64q37MoOXmcUvvRkLKTmrxm9WprNSlF8jVtRwOLz6baknFxaT1p2dk7XWq+tXXCr2ZnZHyhJu74pRpy2wkpWvzSjq8NlHR4jGT/Xf3GsxGLn+vLztHpiKhu9xOuOUnZPNyfWWv9qMl/nMTRzVLKck7T7KPG/pLbtM+Ur6+JnNqetG6wjtC3JZLmsijE3RfN5+Em9qUZO3nUX5DjoQsjscvfN6nP8A7JnLKBrhNeOaVzD2zC7RnRlj5gzDI0ZVQA8k1m5ubrvfO8//AK82088wydGNGSDGzBmGRow6ZRjZpRwuZOYUzCQTL1uNd5uNpfRccNWS5J3qQk/Kox8xNRCHW6dvjPE0P6tUm84OgAAAAAAAAcN1TZW3r/8Af/xncnB9VJ2WF56//GBwmVezoqNr/SUb2znGpnKN9ubbykaZUw06E7PXFpThOzSnTfaz8tnzNNPWmiRcXWsqfNLpM0eUsEqqaXK5ZjWdDOfDJLhi3xtNXsr3Kjja2UJThGn9GLk0r31yd3536kbnJOElTpxc7qVecK0Y6tWHgpZs3snKerZTvwSV/SjkxU5Z2bRbXA5RlUSfLmTbi/KmZNSo7ylKUpzk7ynOTlOTta7b1sC6vVMR4ydNTUJzgqkHCajNw0lN8MZJPso7HqLK9a13yazAWJzs7skrJy7L6T/MovU9ZvsM9T8nqOVoVby/zhOnw71eb1EHhlx/J6nOuhM0MaepcyN5lp/J6nOuhM1sKepcyN8eprH0ZcqZkqkXKmdGWLohozMVIrogMPRh0zN0Q0QGC6RR0jNdIo6YGC6ZbozOdItdMCTet17fGeJof1apNxCPW7d0xviaP9WqTced0AAAAAAAACP+qw7LCc9f1QJAI16rVd5+HhqzYxc1y50m0+ggI9x9TXBfsvzZzNTlXKcEtHC7a1Sd+xb/ALrbx8OpOx7ZRq9nCK4WoJc7qHHVazvyc+oqNlv/AF60mj2lXTScXeLdtfDGVr5re1a1zPku9HWrLVm34Nd3fXsMzAdxqyfAqlCK8Nqq/UpecDIq1DW1aOvhPedQtppPPv8ARg5J8jTQFtHVZLl8rfKdNQlq8xy1J60dJh5avMBZld/J6vk6EyynS1LmXqK5Ufyer5OhMzaNDUuZeo3x6msVUi9UjKqKMFnSaiuV/wCazWV8qrgpqy/Wlw+Y3UZao/8AfEVzFyr1+o1MsY3wtvnKb6Yo2+bH9Zff+RTMXLH1es1O+mN9MUbfRf8Aa1osdI1kcY1wNrmbMijlW3bq65Vql+TFGS6RY6Rm0JRqK8GmuPlXOuIudAo7Prd+6Y3xVH+rVJtIL632q1isTBWtPD5z5bwrtK387J0PO2AAAAAAAAEXdV12q0fFx6VQlEivqxP42h4uPSqARflineKlyXUvB5f85TSZShCtaXaVv0j4KdaXHUTXayfC09V7tNXzV0rkYNXAwbutWzi8xUc1h8nOUlnzp04ccnLP1bIwu2/MtqM3HV4OMKVBSVGndrPUVUqVZJZ9SdrpN2ikk2koxV27yltHgY7PMUeCjyL/ADyAc9K5SE2s7U+yi48nGvyN+8FHkX+eQslgo7F5ANLh4O6fHxLlZv6EM2KWxFlLDxhrXDyvhL3IDzyi/k9XydCoZuNypChGKXZVM1WiuBauGT4jAxz+T1vJ0Khobt6+G/Lw3N8eprJxOLnVlnTd3xckVyJcR5Z5ZYWNxlfnDPLLFbCC7OGeW2FhCrs8Z5ZYWEHtRxEoSzotprjXq2nS5KyvGtaE7QqcX6s+bkew5SwEKlrqA/Pa/wC7VPxCJ3IF63t/K6v7pL+siejg6AAAAAAAABFvVopNSw1TVaScFy3jnN32dmvvJSIt6ttdNYWFneLnNviammkv/wAPzgRhnFrkeecUcjSPRyLHIsci1yAvciyUi1yLHIgucixso2WNlDGP5PW/h6FQ1MaZtMT83rfw9CoWQw2pcyN/P1OmAqZVUjYrDF6wp1jLWKkV0RtVhC7ehYRqNENEbfehR4QQjUOkU0ZtnhSx4UkI1WjGjNk8MWPDEEjdbzRbxFeeq0MKovlvOs7W/kf3E7EGdbzWSxGJhZ3nh4yT4koVpJ3/AJ15iczzOgAAAAAAAARJ1bn8ZQ8CPrqEtkU9XSklHCT+lKVSD5LRV102BFDkUzixstbNI9HItcixyLWwL3ItbLblGyCrZa2UbLWwLsQ/iK38PQqG+pYHsVq4l6jn6z+Irfw9CoSZh8ndhHV9GPqOvy9TXMLAbC+OB2HU+5+wuWT9h2iOYWBLlgdh06wBdvDYaVy+8SjwJ1O8NhR4HYByjwJ5ywJ1rwBY8n7CDkJYEseB2HXvJ2wt9zdhmIxuoB89r/utT8REnkg/rf6SeKxsnwwpZq5LSxE79BE4HkbAAAAAAAACK+rw/isF4yt0YkqEU9XvuWB8ZW6MQIfuUuW3KXKi65S5bcpcC5so2WNlLgVbKNlLlGwPSp3Cv/D0KhOGGoLMh4EeiiDZv4itzR6FQnvCv4uHgQ6KOvy9TXnoENAjJuUudqjH0K5CuhR73FxR4aFcg0K5D3uLiqx3QRTQIybi4oxd7oLDK5lFY8IqOT6gK+VZQ8CP4isTWQp1AvnWUfAX4iqTWeNsAAAAAAAAIn6vz+KwPjK/RiSwRL1wHcsD4yv0YAQ5co2W3BUVuUuUuUbAuuUuWtlLgXNltylylwPVv4mvzR6NQnLDVuwh4EeiiDP0Nfmj0ahMWHr9hDwI+o6fP0bbTDTGt04051RstMNMazTjTgbPTDTGs0404Gz0w0xrNONOBs9MI1tZrdOVVcDXdQH51lDwI/iKpNhCXW/v5VlDxcfxFUm08rQAAAAAAAARJ1wL+KwPjK/RgS2RF1wb+KwHjK/RgBDVyly24uVFWylyhQCtw2UKXAqClylwPb9DW5l0Zkj0cb2Mdf0Y+ojePca/MujMysmbp3ZQr8SSVSK1fxL8jfHUEgb92jfu05uGOUleLTT4GndMu33tO1R0W/do37tOd33tG+9oo6Lfu0b92nO77Y33tFHRb92jfu053fe0pvvaKOj37tKrG7TmpYyybbslrbbSSRp8obp828aPZS4M99ouZcfq5yb1CJH63z5zj/FQ/EVSbyDOt0leti2+F4ei3zutUJzPM0AAAAAAAAEQ9cL3PAeMxHRgS8RB1w3c8B4zEdGAELgpcrTWc0lZXdrylGEVzyk0ktrZUChkY3J9WgoOrGMVVTlBqpSqZyVrvsJO3bLhsYtwKtlLlAFAUAR7w7lW8FdGZpUbmHcq3grozNdSwzYVbh68qbvCTjy24HzrjNnQyy/px8sfyf5nlQyfdpWbb1JK7bfMb3B7k6k7OUMxft3T83D57G8oxKeUIS+klz9j6z2Va/Br5tZt6e5CC7ZX+5HtHcnSX6NeW7N5uo0ele0OtY6H3sw/Uj5jzluTpP8ARx8l0Wjm6mUIR4ZLydl6jEr5Z/Uj5ZcHmR1VTchTfBG33o12L3IzjrjBTX7OqXmZnaOSxOJnU7eTfIuCK5keDNtiMm5raalFrhi001zpmFUwtjnuKmLrcu7Yv92o/wBWoToQX1ufdsX+7Uf61QnQyAAAAAAAABD/AFw/c8n+HiOjTJgId64jtMn+HiejTAhYZud2LcY31Z0r5sb8bsm7FD0oUXUlGEbZ02opvgTfGyo327B3nGWdGV6uIjJKE4uE04NxblN53bLWlFefVzput0lRPQJKzUG1rk82m1FwirparcvZcqT4dKABQAVKAAe0O5VvBXRmdNkDcfVrKM6t6NNpNXXxs1si+DnfmZzEO51vB/2zJkw9dZkPAj6kXkeOT8jUcOrUoJO1nN65y55f24DM0KLd8Ib4Ni7RIaNFmnKadAX6Ncg0SLNONOUemiRXQo89OV3wiDxx2S6VeObVhGS4m9Uo80lrRxmW9xc4Xnh71YcLg7aWK2cUvuexnc74QVdXA1nW7K1fGbMPSW1fHVCcyEOt/wDneUPFR/EVSbzkoAAAAAAAAQ51xPaZP8PE+qmTGQ91xMHo8ny4lUxMXzuMGvUwIUKxk0002mtaadmnsZaCo9KlaU7Z8pyte2dKUrX5LnmAAAAAApcD2h3Ot4P+2RIlHKHYx1/RXqI4UrU6m1W8ubI22Dypnwi767JNckktZrg12fuhtHuhtOS3+N/nSI633Q2j3Q2nJb/2ld/7SwdZ7obR7obTkt/7Rv8A2kg633Q2j3Q2nJb/ABv8Qdb7obSqyhtOR3+WVsp5kXJvg1875BBIPW+fOsdtowf/AJFQnEgzrck5VsbLkw+HUvClVqy/sTmcGgAAAAAAAA5vd9uWjlXByoXUKsJKtQnK+bGqk1aVtea02tl767HSAD5VyluEynh5OM8FiZWbSnRhp6clyqUL/fYwHubxveeM9GreyfXIA+Rfe5je88Z6NW9ke93G95430av7J9dAD5F97uN7zxvo1b2SnvdxveeN9GreyfXYA+RHudxveeN9Fr+yW+97G95430Wv7J9egD5C97+M1p4PHWfJha+rb2p4x3KY1O6w2NjtjhcQ/uUb/cfYYA+Qfe1j/qMd6HivYHvax/1GO9CxXsH18C3R8g+9vH/UY70PFewPe3j/AKjHeh4r2D6+Auj5A97eP+ox3oeK9ge9vHfUY70PFewfX4F0fIHvbx31OO9DxXsj3t476nHeh4r2T6/Auj5A97eO+ox3oeK9k98JuDyniZKNPCYyTfHVo1MPTX8dWyR9cAXRxvUv3F+4+EdOcozxNeaq4ice0TUbRpRfC4xV9b45M7IAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/2Q==",
      ],
    },
    {
      id: 4,
      name: "Google Pixel 8 Pro",
      description: "Чистый Android, лучшая камера с AI и мгновенные обновления прямо от Google.",
      oldPrice: "3 200 000 Сум",
      newPrice: "2 650 000 Сум",
      images: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMB14CZPlqWgQO1zs-uGap3nvBY5TEMsY4Zg&s",
      ],
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + products.length) % products.length);
  };

  const currentProduct = products[currentSlide];

  return (
    <div className="w-full bg-gray-50 py-12 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Main Slider Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8  p-8 lg:p-12 lg:px-15 items-center">
            
            {/* Left Side - Product Info */}
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
                {currentProduct.name}
              </h2>
              <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
                {currentProduct.description}
              </p>
            </div>

            {/* Center - Product Images */}
            <div className="lg:col-span-4 flex items-center justify-center">
              <div className="flex  items-center">
                {currentProduct.images.map((image, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-300 ${
                      index === 0 || index === 3
                        ? "w-46 h-40 opacity-60"
                        : "w-40 h-32"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${currentProduct.name} - ${index + 1}`}
                      
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Price & Button */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end space-y-4">
              <div className="text-right">
                <p className="text-gray-400 line-through text-sm lg:text-base mb-1">
                  {currentProduct.oldPrice}
                </p>
                <p className="text-3xl lg:text-4xl font-bold text-red-500">
                  {currentProduct.newPrice}
                </p>
              </div>
              <button className="px-6 py-2.5 border-2 border-red-500 text-red-500 rounded-lg font-medium hover:bg-red-500 hover:text-white transition-all duration-300">
                Показать еще
              </button>
            </div>
          </div>

          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-all duration-300 z-10"
            aria-label="Previous"
          >
            <svg
              className="w-5 h-5 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-all duration-300 z-10"
            aria-label="Next"
          >
            <svg
              className="w-5 h-5 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "w-8 bg-red-500"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductSlider;