"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import Link from "next/link";

export default function TrophyPage() {

  useEffect(() => {
    confetti({
      particleCount: 250,
      spread: 180,
      origin: { y: 0.6 },
    });
  }, []);

  return (
  <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#fff7d6] via-[#fff2b2] to-[#ffe08a]">

    {/* Sparkles */}
    {[...Array(80)].map((_, i) => (
      <div
        key={i}
        className="absolute text-yellow-400 opacity-70"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          fontSize: `${Math.random() * 20 + 10}px`,
        }}
      >
        ✨
      </div>
    ))}

    {/* Floating Hearts */}
    {[...Array(20)].map((_, i) => (
      <div
        key={`heart-${i}`}
        className="absolute text-3xl opacity-70"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
      >
        ❤️
      </div>
    ))}

    <div className="relative z-10 flex flex-col items-center py-12 px-6">

      {/* Trophy */}
      <div className="text-[140px] animate-bounce">
        🏆
      </div>

      {/* Heading */}
      <h1 className="text-7xl font-extrabold text-amber-700 text-center drop-shadow-lg">
        World's Best Dad
      </h1>

      <p className="text-3xl text-slate-700 mt-4">
        Awarded To
      </p>

      {/* Name Card */}
      <div
        className="
          mt-6
          px-12
          py-5
          rounded-3xl
          bg-white/80
          backdrop-blur-md
          shadow-2xl
          border
          border-white
        "
      >
        <h2 className="text-5xl font-bold text-slate-800">
          Daddy ❤️
        </h2>
      </div>

      {/* Description */}
      <p className="max-w-3xl text-center text-2xl text-slate-700 mt-10 leading-10">
        For unconditional love, endless sacrifices,
        constant support, and being the greatest
        father anyone could ever ask for.
      </p>

      {/* Certificate */}
      <div
        className="
          mt-14
          w-full
          max-w-4xl
          bg-white/60
          backdrop-blur-lg
          rounded-[40px]
          p-10
          shadow-[0_20px_80px_rgba(0,0,0,0.15)]
          border
          border-white
        "
      >
        <h2 className="text-center text-5xl font-bold text-amber-700">
          Certificate of Appreciation
        </h2>

        <p className="text-center text-2xl mt-8 text-slate-700">
          Presented to
        </p>

        <h3 className="text-center text-6xl font-bold text-rose-500 mt-4">
          Naveen Kumar❤️
        </h3>

        <p className="text-center text-xl text-slate-700 leading-10 mt-10">
          Thank you for every lesson,
          every sacrifice,
          every smile,
          and every dream you helped me achieve.
          <br />
          <br />
          This award is presented with love,
          admiration and gratitude.
        </p>

        <div className="mt-12 flex justify-between text-lg text-slate-600">
          <span>Presented By: Shruti&Shreya ❤️</span>
          <span>Father's Day 2026</span>
        </div>
      </div>

      {/* Button */}
      <div className="mt-14">
        <a href="/final">
          <button
            className="
              bg-gradient-to-r
              from-amber-500
              via-orange-500
              to-rose-500
              text-white
              px-12
              py-5
              rounded-full
              text-2xl
              font-bold
              shadow-2xl
              hover:scale-110
              transition-all
            "
          >
            🎁 Final Surprise →
          </button>
        </a>
      </div>

    </div>
  </main>
);
}