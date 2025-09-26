"use client";
import { useState } from "react";
import Link from "next/link";


interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log(data);

      if (res.ok) {
        alert("Login successful!");
        onClose();
      } else {
        alert(data.message || "Login failed");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/50 z-50">
      <div className="bg-black flex flex-col justify-center gap-10 items-center rounded-2xl shadow-lg w-[680px] min-h-[450px] relative p-4">
        <h2 className="text-5xl text-white">Sign In</h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 w-full justify-center items-center"
        >
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded-full border border-gray-300 text-white text-center w-[600px] h-[60px] bg-transparent focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="p-3 rounded-full border border-gray-300 text-white text-center w-[600px] h-[60px] bg-transparent focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex justify-between items-center w-full max-w-[600px] px-8">
            <div className="hover:text-orange-500 cursor-pointer text-white transition-colors">
              Forget your password?
            </div>
            <Link href="/signup">
            <div className="hover:text-orange-500 cursor-pointer text-white transition-colors">
              Signup
            </div>
            </Link>
          </div>

          <button
            type="submit"
            className="bg-orange-500 text-white flex justify-center items-center rounded-full hover:bg-white hover:text-black transition-all w-[120px] h-[50px] focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
          >
            SIGN IN
          </button>
        </form>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-200 w-[40px] h-[40px] rounded-full bg-orange-500 hover:bg-white hover:text-black text-2xl transition-colors flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white"
        >
          ✖
        </button>
       
      </div>
    </div>

  );
}
