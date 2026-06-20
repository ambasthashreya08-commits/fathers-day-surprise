"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function FinalPage() {
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 250,
        spread: 180,
        origin: { y: 0.6 },
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-black flex items-center justify-center px-6">

      {/* Stars */}
      <div className="absolute inset-0">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-3xl animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      {/* Main Card */}
      <div className="relative z-10 max-w-4xl text-center">

        <div className="text-8xl mb-6">
          💖
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-10">
          One Last Thing...
        </h1>

        <div className="bg-white/10 backdrop-blur-lg rounded-[40px] p-8 md:p-12 shadow-2xl border border-white/20">

          <p className="text-xl md:text-3xl text-white leading-relaxed">

            No matter how old I become,

            <br />
            <br />

            I will always be your little girl.

            <br />
            <br />

            Thank you for every lesson,
            every sacrifice,
            every smile,
            and every dream you helped me achieve.

            <br />
            <br />

            You taught me strength,
            kindness,
            patience,
            and courage.

            <br />
            <br />

            You are my first hero,
            my biggest supporter,
            and one of the greatest blessings of my life.

            <br />
            <br />

            Happy Father's Day Daddy ❤️

          </p>

        </div>

        <div className="mt-12 text-7xl">
  👨‍👧
</div>

<p className="mt-6 text-white/80 text-lg">
  Made with love, just for you ❤️
  From your kids Shruti & Shreya!!
</p>

<a href="/">
  <button className="mt-8 bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full shadow-xl transition-all hover:scale-105">
    🏠 Back To Beginning
  </button>
</a>

      </div>

    </main>
  );
}