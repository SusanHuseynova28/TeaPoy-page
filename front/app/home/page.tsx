"use client";
import Head from "next/head";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useState } from "react";
import { GiSofa } from "react-icons/gi";
import CartSidebar from "../_components/SideBar";
import LoginModal from "../_components/LoginModal";

export default function Home() {
  const [isShopHovered, setIsShopHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const SearchIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 100 100"
      className="w-6 h-6 cursor-pointer hover:text-orange-500"
    >
      <path d="M90.14,76.4,76.43,62.71a35.84,35.84,0,0,0,4.9-18.2A36.7,36.7,0,1,0,44.63,81.2a35.75,35.75,0,0,0,17.91-4.69L76.24,90.2a9.9,9.9,0,0,0,13.9,0A9.76,9.76,0,0,0,90.14,76.4Zm-45.51-.09a31.81,31.81,0,1,1,31.8-31.8A31.87,31.87,0,0,1,44.63,76.31Zm42,10.47a5,5,0,0,1-3.42,1.47,4.56,4.56,0,0,1-3.42-1.47l-13-13a35.16,35.16,0,0,0,6.94-6.84L86.61,79.84A5,5,0,0,1,86.61,86.78Z"></path>
      <path d="M47.07,20a2.41,2.41,0,0,1-2.44,2.45,22.06,22.06,0,0,0-22,22,2.45,2.45,0,0,1-4.9,0A26.9,26.9,0,0,1,44.63,17.59,2.41,2.41,0,0,1,47.07,20Z"></path>
    </svg>
  );

  const HeaderIcon = () => (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      className="w-6 h-6 cursor-pointer hover:text-orange-500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M19.7573 7.15129H24.121V7.15856V2.79492"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.1212 7.15152L22.4849 5.51515C20.3127 3.34303 17.3127 2 14 2C7.37212 2 2 7.37212 2 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.2423 20.8483H3.87866V20.8411V25.2047"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.87866 20.8485L5.51503 22.4848C7.68715 24.657 10.6871 26 13.9999 26C20.6278 26 25.9999 20.6279 25.9999 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  const WishlistIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className="w-6 h-6 cursor-pointer hover:text-orange-500"
      viewBox="0 0 100 100"
    >
      <path d="M96.37,26.7,85.54,70a2.76,2.76,0,0,1-2.6,2.06H28.76A2.76,2.76,0,0,1,26.16,70L15.87,28.75H7.2a2.71,2.71,0,1,1,0-5.41H18a2.77,2.77,0,0,1,2.6,2.05l.21.65L31,66.68H80.88L91,26l.22-.65a2.68,2.68,0,1,1,5.2,1.31Z"></path>
      <path d="M34.29,77.51A10.84,10.84,0,1,0,45.12,88.35,10.87,10.87,0,0,0,34.29,77.51Zm0,16.25a5.42,5.42,0,1,1,5.41-5.41A5.36,5.36,0,0,1,34.29,93.76Z"></path>
      <path d="M77.63,77.51A10.84,10.84,0,1,0,88.46,88.35,10.87,10.87,0,0,0,77.63,77.51Zm0,16.25A5.42,5.42,0,1,1,83,88.35,5.36,5.36,0,0,1,77.63,93.76Z"></path>
      <path d="M74.92,26a2.65,2.65,0,0,1-.76,2L57.91,44.25a2.88,2.88,0,0,1-3.9,0L37.75,28a2.73,2.73,0,0,1,3.8-3.91L53.25,35.8V4.38a2.71,2.71,0,1,1,5.42,0V35.8l11.7-11.71A2.66,2.66,0,0,1,74.92,26Z"></path>
    </svg>
  );

  const FiUser = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 100 100"
      className="w-6 h-6 cursor-pointer hover:text-orange-500"
    >
      <path d="M50.47,5.05a21,21,0,1,0,21,21A21,21,0,0,0,50.47,5.05Zm0,36.69A15.63,15.63,0,1,1,66.13,26.08,15.69,15.69,0,0,1,50.47,41.74Z"></path>
      <path d="M85.15,57.29h0a7.81,7.81,0,0,0-7.29-4.93H23.12a7.88,7.88,0,0,0-7.34,5,8.18,8.18,0,0,0,1.68,8.91L43.6,92.94a9.73,9.73,0,0,0,13.76,0L83.47,66.19A8.15,8.15,0,0,0,85.15,57.29ZM79.7,62.45,53.56,89.12a4.28,4.28,0,0,1-3,1.28,4.32,4.32,0,0,1-3.09-1.28L21.29,62.43a2.79,2.79,0,0,1-.58-3.1,2.59,2.59,0,0,1,2.42-1.62H77.87a2.53,2.53,0,0,1,2.44,1.67A2.72,2.72,0,0,1,79.7,62.45Z"></path>
    </svg>
  );

  const HeartIcon = () => (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6 cursor-pointer hover:text-orange-500"
    >
      <path
        d="M14.0049 7.14229C14.2049 6.89288 16.9785 3.53895 20.5819 4.13951C23.3687 4.60224 25.0053 7.15217 25.5453 8.44846C27.3053 12.6721 23.8485 17.9393 17.0384 23.8629C15.295 25.379 12.5916 25.379 10.8482 23.8629C4.06472 17.959 0.704572 12.7639 2.46129 8.54032C3.0013 7.24403 4.63806 4.5333 7.42481 4.07057C11.0282 3.47001 13.8016 6.89288 14.0017 7.14558L14.0049 7.14229Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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

      <header className="fixed w-full z-50 text-white bg-black ">
        <nav className="container flex justify-around items-center gap-24">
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
            <li
              className="relative"
              onMouseEnter={() => setIsShopHovered(true)}
              onMouseLeave={() => setIsShopHovered(false)}
            >
              <button className="hover:text-orange-500 text-sm">SHOP ▾</button>

              {isShopHovered && (
                <div className="absolute rounded-2xl top-6 left-20  transform border -translate-x-1/2 w-[1100px] h-[400px] bg-black text-white z-50 flex ">
                  <div className="w-1/5 flex flex-col items-center  justify-center gap-6">
                    <h3 className="hover:text-orange-500 text-xl  cursor-pointer  ">
                      Furniture
                    </h3>
                    <ul className="grid grid-cols-1 gap-6 text-sm pr-6">
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block w-full transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500"
                          >
                            Writing Desks
                          </Link>
                        </li>
                      </div>
                      <div className="flex gap-3  hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500"
                          >
                            Computer Desks
                          </Link>
                        </li>
                      </div>{" "}
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500"
                          >
                            Office Chairs
                          </Link>
                        </li>
                      </div>{" "}
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500"
                          >
                            File Cabinets
                          </Link>
                        </li>
                      </div>{" "}
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500"
                          >
                            Dining Chairs
                          </Link>
                        </li>
                      </div>
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500"
                          >
                            Wardrobes
                          </Link>
                        </li>
                      </div>
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500"
                          >
                            King Beds
                          </Link>
                        </li>
                      </div>
                    </ul>
                  </div>

                  <div className="w-1/4 flex flex-col items-center justify-center gap-6">
                    <h3 className="text-xl hover:text-orange-500  cursor-pointer mb-6">
                      Decor & Accessories
                    </h3>
                    <ul className="grid grid-cols-1 gap-6 text-sm ">
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 "
                          >
                            Pillows & Throws
                          </Link>
                        </li>
                      </div>
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 "
                          >
                            Wall Clocks
                          </Link>
                        </li>
                      </div>
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500 cursor-pointer"
                          >
                            Wall Art & Mirrors
                          </Link>
                        </li>
                      </div>
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500 cursor-pointer"
                          >
                            Pillows & Throws
                          </Link>
                        </li>
                      </div>
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500 cursor-pointer"
                          >
                            Seasonal Decor
                          </Link>
                        </li>
                      </div>{" "}
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500 cursor-pointer"
                          >
                            Trending Decors
                          </Link>
                        </li>
                      </div>{" "}
                      <div className="flex gap-3 hover:text-orange-500 cursor-pointer">
                        <p>
                          {" "}
                          <GiSofa />
                        </p>
                        <li>
                          <Link
                            href="#"
                            className="block transition-transform duration-300 ease-in-out hover:translate-x-2 px-2 py-1 hover:text-orange-500 cursor-pointer"
                          >
                            Fire Pits
                          </Link>
                        </li>
                      </div>
                    </ul>
                  </div>

                  <div className="w-[35rem] flex gap-6 items-center justify-center">
                    <div className="flex flex-col items-center gap-4">
                      <img
                        src="https://wdt-teapoy.myshopify.com/cdn/shop/files/shop-1-02_555ec476-4523-46a5-9357-e86e9085385b.jpg?v=1722316822&width=533"
                        alt="Bamboo Sofa"
                        className="w-[550px] h-[300px] object-cover  rounded-2xl mb-2"
                      />
                      <span className="text-xl font-medium mt-4 hover:text-orange-500 cursor-pointer">
                        Bamboo Sofa
                      </span>
                    </div>

                    <div className="flex flex-col items-center gap-4">
                      <img
                        src="https://wdt-teapoy.myshopify.com/cdn/shop/files/shop-3-01_81d870e0-f7b5-4151-bd38-48ca3f7b26d3.jpg?v=1722316896&width=533"
                        alt="Ceramic Art Set"
                        className="w-[550px] h-[300px] object-cover rounded-2xl mb-2"
                      />
                      <span className="text-xl font-medium  hover:text-orange-500 cursor-pointer">
                        Ceramic Art Set
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </li>
            <li>
              <Link href="/blog" className="hover:text-orange-500 text-sm">
                BLOG
              </Link>
            </li>
            <div className="relative inline-block text-center group top-0.5">
              <button className="hover:text-orange-500 text-sm mt-6 flex items-center leading-normal">
                PAGES ▾
              </button>

              <div
                className="absolute left-1/2 -translate-x-1/2 mt-2
  hidden group-hover:flex
  w-[150px] h-[100px] rounded-lg border bg-black text-white shadow-lg gap-3
  flex-col justify-center items-center"
              >
                <div className="flex  gap-2 hover:text-orange-500">
                  <GiSofa className="text-md" />
                  <Link
                    href="/about"
                    className="text-sm  hover:text-orange-500"
                  >
                    ABOUT
                  </Link>
                </div>

                <div className="flex gap-2  hover:text-orange-500">
                  <GiSofa className="text-md" />
                  <Link href="/faq" className="text-sm hover:text-orange-500">
                    FAQ
                  </Link>
                </div>
              </div>
            </div>

            <li>
              <Link href="/contact" className="hover:text-orange-500 text-sm">
                CONTACT
              </Link>
            </li>
          </ul>

          <div className="flex text-xl gap-4">
            <SearchIcon />
            <HeartIcon />
            <HeaderIcon />
            <CartSidebar />
            <button onClick={() => setIsLoginOpen(true)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 100 100"
                className="w-7 h-7 cursor-pointer hover:text-orange-500"
              >
                <path d="M50.47,5.05a21,21,0,1,0,21,21A21,21,0,0,0,50.47,5.05Zm0,36.69A15.63,15.63,0,1,1,66.13,26.08,15.69,15.69,0,0,1,50.47,41.74Z"></path>
                <path d="M85.15,57.29h0a7.81,7.81,0,0,0-7.29-4.93H23.12a7.88,7.88,0,0,0-7.34,5,8.18,8.18,0,0,0,1.68,8.91L43.6,92.94a9.73,9.73,0,0,0,13.76,0L83.47,66.19A8.15,8.15,0,0,0,85.15,57.29ZM79.7,62.45,53.56,89.12a4.28,4.28,0,0,1-3,1.28,4.32,4.32,0,0,1-3.09-1.28L21.29,62.43a2.79,2.79,0,0,1-.58-3.1,2.59,2.59,0,0,1,2.42-1.62H77.87a2.53,2.53,0,0,1,2.44,1.67A2.72,2.72,0,0,1,79.7,62.45Z"></path>
              </svg>
            </button>
          </div>
          <LoginModal
            isOpen={isLoginOpen}
            onClose={() => setIsLoginOpen(false)}
          />
        </nav>
      </header>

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
