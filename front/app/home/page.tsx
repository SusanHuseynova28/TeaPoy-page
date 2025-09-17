"use client";
import Head from "next/head";
import Link from "next/link"; 
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function Home() {
  return (
    <div>
      <Head>
        <title>Teapoy - Enjoy Style And Comfort</title>
        <meta
          name="description"
          content="Teapoy - Craftsmanship and quality furniture"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header */}
      <header className="fixed w-full z-50 bg-white bg-opacity-90 shadow-md">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-gray-800">TEAPOY</div>
            <div className="hidden md:flex space-x-8">
              <Link
                href="/"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                HOME
              </Link>
              <Link
                href="/collections"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                COLLECTIONS
              </Link>
              <Link
                href="/shop"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                SHOP •
              </Link>
              <Link
                href="/blog"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                BLOG
              </Link>
              <Link
                href="/pages"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                PAGES •
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                CONTACT
              </Link>
            </div>
            <div className="md:hidden">
              <button className="text-xl text-gray-700">☰</button>
            </div>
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
