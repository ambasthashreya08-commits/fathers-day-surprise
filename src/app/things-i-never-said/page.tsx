"use client";

import { useState } from "react";

export default function ThingsINeverSaid() {
  const [selected, setSelected] = useState<any>(null);

  const letters = [
    {
      title: "Thank You ❤️",
      content:
        "Thank you for every sacrifice you made without ever asking for anything in return. Thank you for believing in me even when I doubted myself.",
    },
    {
      title: "I'm Sorry 💙",
      content:
        "I'm sorry for the times I was stubborn, impatient, or failed to understand your intentions. Looking back, I see how much love was behind everything you did.",
    },
    {
      title: "I Love You 🥺",
      content:
        "I may not say it often, but I love you more than words can express. You are my biggest blessing, my hero, and my forever safe place.",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-blue-50 py-16 px-4">

      {/* Floating Hearts */}
      {[...Array(25)].map((_, i) => (
        <div
          key={i}
          className="absolute text-3xl opacity-20 animate-pulse"
          style={{
            left: `${(i * 13) % 100}%`,
            top: `${(i * 17) % 100}%`,
          }}
        >
          ❤️
        </div>
      ))}

      {/* Heading */}
      <div className="text-center relative z-10">
        <h1 className="text-6xl font-bold text-slate-800">
          Things I Never Said Out Loud ❤️
        </h1>

        <p className="text-xl text-slate-500 mt-4">
          Words I should have said long ago ✨
        </p>
      </div>

      {/* Envelopes */}
      <div className="relative z-10 max-w-6xl mx-auto mt-16 grid md:grid-cols-3 gap-10">

        {letters.map((letter, index) => (
          <div
            key={index}
            onClick={() => setSelected(letter)}
            className={`
              cursor-pointer
              bg-[#fffdf8]
              rounded-[30px]
              shadow-2xl
              border-2
              border-rose-100
              p-8
              text-center
              hover:scale-105
              hover:-translate-y-2
              transition-all
              duration-300
              ${index === 0 ? "-rotate-2" : ""}
              ${index === 1 ? "rotate-1" : ""}
              ${index === 2 ? "rotate-2" : ""}
            `}
          >

            <div className="text-6xl mb-4">
              ✉️
            </div>

            <div className="text-3xl mb-4">
              🔴
            </div>

            <h2 className="text-3xl font-bold text-slate-800">
              {letter.title}
            </h2>

            <p className="text-slate-500 mt-4 text-lg">
              Tap to open
            </p>

          </div>
        ))}

      </div>

      {/* Popup Letter */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">

          <div className="relative bg-[#fff8e8] border-4 border-amber-200 rounded-3xl shadow-2xl p-8 max-w-xl w-full">

            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 shadow"
            >
              ✕
            </button>

            <h2 className="text-4xl font-bold text-center text-rose-600 mb-8">
              {selected.title}
            </h2>

            <div className="text-slate-700 text-xl leading-10 text-center">

              <p>Dear Dad,</p>

              <p className="mt-6">
                {selected.content}
              </p>

              <p className="mt-8">
                Love,
              </p>

              <p className="text-rose-500 font-bold text-2xl mt-2">
                Shruti&Shreya ❤️
              </p>

            </div>

          </div>

        </div>
      )}

      {/* Continue Button */}
      <div className="text-center mt-20 relative z-10">

        <a href="/memory-jar">
          <button
            className="
              bg-gradient-to-r
              from-rose-500
              via-pink-500
              to-purple-500
              text-white
              px-12
              py-5
              rounded-full
              shadow-2xl
              hover:scale-110
              transition-all
              duration-300
              text-xl
              font-bold
            "
          >
            ❤️ Continue To The Memory Jar →
          </button>
        </a>

      </div>

    </main>
  );
}