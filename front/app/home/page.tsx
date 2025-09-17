"use client";
import Head from "next/head";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { FiSearch, FiHeart, FiUser } from "react-icons/fi";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { TbArrowsShuffle } from "react-icons/tb";
import { useState } from "react";

export default function Home() {
  const [isShopHovered, setIsShopHovered] = useState(false);
  const SearchIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 100 100"
      className="w-7 h-7 cursor-pointer hover:text-orange-500"
    >
      <path d="M90.14,76.4,76.43,62.71a35.84,35.84,0,0,0,4.9-18.2A36.7,36.7,0,1,0,44.63,81.2a35.75,35.75,0,0,0,17.91-4.69L76.24,90.2a9.9,9.9,0,0,0,13.9,0A9.76,9.76,0,0,0,90.14,76.4Zm-45.51-.09a31.81,31.81,0,1,1,31.8-31.8A31.87,31.87,0,0,1,44.63,76.31Zm42,10.47a5,5,0,0,1-3.42,1.47,4.56,4.56,0,0,1-3.42-1.47l-13-13a35.16,35.16,0,0,0,6.94-6.84L86.61,79.84A5,5,0,0,1,86.61,86.78Z"></path>
      <path d="M47.07,20a2.41,2.41,0,0,1-2.44,2.45,22.06,22.06,0,0,0-22,22,2.45,2.45,0,0,1-4.9,0A26.9,26.9,0,0,1,44.63,17.59,2.41,2.41,0,0,1,47.07,20Z"></path>
    </svg>
  );

  return (
    <div>
      <Head>
        <title>Teapoy - Enjoy Style And Comfort</title>
        <meta
          name="description"
          content="Teapoy - Craftsmanship and quality furniture"
        />
        <link
          rel="icon"
          href="https://wdt-teapoy.myshopify.com/cdn/shop/files/logo.svg?v=1719825267&width=320"
        />
      </Head>

      <header className="fixed w-full z-50 text-white bg-black">
        <nav className="container flex justify-around items-center">
          <img
            src="https://wdt-teapoy.myshopify.com/cdn/shop/files/logo.svg?v=1719825267&width=320"
            alt="Teapoy"
            className="w-[170px] h-24"
          />

          <ul className="hidden md:flex space-x-8 font-medium flex gap-16 relative">
            <li>
              <Link
                href="/"
                className="hover:text-orange-500 text-sm text-orange-500"
              >
                HOME
              </Link>
            </li>
            <li>
              <Link
                href="/collections"
                className="hover:text-orange-500 text-sm"
              >
                COLLECTIONS
              </Link>
            </li>

            {/* SHOP Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setIsShopHovered(true)}
              onMouseLeave={() => setIsShopHovered(false)}
            >
              <button className="hover:text-orange-500 text-sm">SHOP ▾</button>

              {isShopHovered && (
                <div className="absolute top-full left-0 w-[800px] bg-white text-black shadow-lg rounded-md py-2 z-50">
                  <div className="px-10 py-2 border-b border-gray-200 ">
                    <h3 className="font-semibold">Furniture</h3>
                    <ul className="mt-2 space-y-1">
                      <li>
                        <Link
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Writing Desks
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Computer Desks
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Office Chairs
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          File Cabinets
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Dining Chairs
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Wardrobes
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          King Beds
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="px-4 py-2 border-b border-gray-200 ">
                    <h3 className="font-semibold ">Decor & Accessories</h3>
                    <ul className="mt-2 space-y-1">
                      <li>
                        <a
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Pillows & Throws
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Wall Clocks
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Wall Art & Mirrors
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Seasonal Decor
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Trending Decors
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Fire Pits
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="px-4 py-2">
                    <h3 className="font-semibold">Special Collection</h3>
                    <ul className="mt-2 space-y-1">
                      <li>
                        <a
                          href="#"
                          className="block px-2 py-1 hover:bg-gray-100 hover:text-orange-500"
                        >
                          Bamboo Sofa
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </li>

            <li>
              <Link href="/blog" className="hover:text-orange-500 text-sm">
                BLOG
              </Link>
            </li>

            <button className="hover:text-orange-500 text-sm">PAGES ▾</button>

            <li>
              <Link href="/contact" className="hover:text-orange-500 text-sm">
                CONTACT
              </Link>
            </li>
          </ul>

          {/* Icons */}
          <div className="flex text-xl gap-4">
            <SearchIcon />
            <FiHeart className="cursor-pointer w-6 h-6 hover:text-orange-500" />
            <TbArrowsShuffle className="cursor- w-6 h-6 hover:text-orange-500" />
            <HiOutlineShoppingCart className="cursor-pointer w-6 h-6 hover:text-orange-500" />
            <FiUser className="cursor-pointer hover:text-orange-500 w-6 h-6" />
          </div>
        </nav>
      </header>

      {/* Swiper */}
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper h-screen"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div
            className="w-full h-full bg-cover bg-center flex items-center justify-center"
            style={{
              backgroundImage:
                "url('https://wdt-teapoy.myshopify.com/cdn/shop/files/slider-img-2.jpg?v=1719824824')",
            }}
          >
            <div className="container mx-auto px-4 py-16 md:py-32">
              <div className="max-w-2xl bg-white bg-opacity-90 p-8 md:p-12 rounded-lg shadow-lg">
                <p className="text-sm uppercase tracking-wider text-gray-600 mb-2">
                  CRAFTSMANSHIP
                </p>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                  Enjoy Style And Comfort
                </h1>
                <p className="text-gray-700 mb-8 leading-relaxed">
                  Consectetur a erat nam at. Facilisis magna etiam tempor orci.
                  Sem et tortor consequat id. Fermentum egestas tellus. Nunc eu
                  hendrerit turpis. Fusce non lectus sem. In pellentesque nunc
                  non Donec pretium gravida neque et placerat.
                </p>
                <Link
                  href="/shop"
                  className="bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors"
                >
                  SHOP NOW
                </Link>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div
            className="w-full h-full bg-cover bg-center flex items-center justify-center"
            style={{
              backgroundImage:
                "url('https://wdt-teapoy.myshopify.com/cdn/shop/files/Rectangle_38937_1.jpg?v=1722592848&width=2000')",
            }}
          >
            <div className="container mx-auto px-4 py-16 md:py-32">
              <div className="max-w-2xl bg-white bg-opacity-90 p-8 md:p-12 rounded-lg shadow-lg">
                <p className="text-sm uppercase tracking-wider text-gray-600 mb-2">
                  QUALITY
                </p>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                  Premium Furniture Collection
                </h1>
                <p className="text-gray-700 mb-8 leading-relaxed">
                  Our furniture is crafted with attention to detail and quality
                  materials. Each piece is designed to provide both style and
                  comfort for your home. Discover our exclusive collection
                  today.
                </p>
                <Link
                  href="/collections"
                  className="bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors"
                >
                  VIEW COLLECTION
                </Link>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div
            className="w-full h-full bg-cover bg-center flex items-center justify-center"
            style={{
              backgroundImage:
                "url('https://wdt-teapoy.myshopify.com/cdn/shop/files/slider-img-03_ceb10e02-b97b-4d28-bf36-b6e94130fdbf.jpg?v=1719906493')",
            }}
          >
            <div className="container mx-auto px-4 py-16 md:py-32">
              <div className="max-w-2xl bg-white bg-opacity-90 p-8 md:p-12 rounded-lg shadow-lg">
                <p className="text-sm uppercase tracking-wider text-gray-600 mb-2">
                  DESIGN
                </p>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                  Modern Interior Solutions
                </h1>
                <p className="text-gray-700 mb-8 leading-relaxed">
                  Transform your living space with our modern furniture designs.
                  We offer innovative solutions that combine functionality with
                  aesthetic appeal to create the perfect atmosphere in your
                  home.
                </p>
                <Link
                  href="/designs"
                  className="bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors"
                >
                  EXPLORE DESIGNS
                </Link>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
