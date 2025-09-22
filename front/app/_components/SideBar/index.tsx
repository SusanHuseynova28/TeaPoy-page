"use client";
import { useState, useEffect } from "react";

const CartSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const sidebar = document.getElementById("cart-sidebar");
      if (sidebar && !sidebar.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      {/* Açma butonu */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 transition-colors"
        aria-label="Open cart"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          className="w-6 h-6 hover:text-orange-500 transition-colors"
          viewBox="0 0 100 100"
        >
          <path d="M96.37,26.7,85.54,70a2.76,2.76,0,0,1-2.6,2.06H28.76A2.76,2.76,0,0,1,26.16,70L15.87,28.75H7.2a2.71,2.71,0,1,1,0-5.41H18a2.77,2.77,0,0,1,2.6,2.05l.21.65L31,66.68H80.88L91,26l.22-.65a2.68,2.68,0,1,1,5.2,1.31Z"></path>
          <path d="M34.29,77.51A10.84,10.84,0,1,0,45.12,88.35,10.87,10.87,0,0,0,34.29,77.51Zm0,16.25a5.42,5.42,0,1,1,5.41-5.41A5.36,5.36,0,0,1,34.29,93.76Z"></path>
          <path d="M77.63,77.51A10.84,10.84,0,1,0,88.46,88.35,10.87,10.87,0,0,0,77.63,77.51Zm0,16.25A5.42,5.42,0,1,1,83,88.35,5.36,5.36,0,0,1,77.63,93.76Z"></path>
          <path d="M74.92,26a2.65,2.65,0,0,1-.76,2L57.91,44.25a2.88,2.88,0,0,1-3.9,0L37.75,28a2.73,2.73,0,0,1,3.8-3.91L53.25,35.8V4.38a2.71,2.71,0,1,1,5.42,0V35.8l11.7-11.71A2.66,2.66,0,0,1,74.92,26Z"></path>
        </svg>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40">
          <div className="absolute top-0 left-0 h-full right-96 bg-white/40  transition-opacity duration-300"></div>
        </div>
      )}

      {/* Sidebar */}
      <div
        id="cart-sidebar"
        className={`fixed top-0 right-0 h-full bg-black text-white z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } w-96`}
      >
        <div className="flex flex-col h-full">
          {/* X button aşağıda */}
          <div className="flex justify-end mt-6 mr-4">
            <button
              onClick={() => setIsOpen(false)}
              className="text-white w-[30px] h-[30px] bg-orange-500 rounded-full flex justify-center items-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex flex-col items-center justify-center flex-grow p-6 gap-6 text-center">
            <p className="text-gray-300 text-lg mb-6"></p>
            <h2 className="text-5xl font-serif">Your Cart Is Empty</h2>
            <button className="bg-orange-500 text-md text-white w-[230px] h-[50px] rounded-full hover:bg-white hover:text-black transition-colors">
              CONTINUE SHOPPING
            </button>

            <p className="mb-2 text-2xl">Have An Account?</p>
            <div className="flex gap-2 text-sm">
              <div className="hover:text-orange-500">Log in</div>
              <button className="">to check out faster.</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
