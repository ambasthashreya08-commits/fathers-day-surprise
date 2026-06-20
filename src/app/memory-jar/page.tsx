"use client";


import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function MemoryJarPage() {
  const [selected, setSelected] = useState<any>(null);

  const memories = [
    { image: "/images/dad1.jpeg", note: "My favorite person ❤️" },
    { image: "/images/dad2.jpeg", note: "Always there for me ✨" },
    { image: "/images/dad3.jpeg", note: "My biggest support 💙" },
    { image: "/images/dad4.jpeg", note: "A beautiful memory 🌸" },
    { image: "/images/dad5.jpeg", note: "My hero forever 🦸" },
    { image: "/images/dad6.jpeg", note: "A smile I'll always cherish 😊" },
    { image: "/images/dad7.jpeg", note: "Best moments together ❤️" },
    { image: "/images/dad8.jpeg", note: "Forever grateful 🌟" },
    { image: "/images/dad9.jpeg", note: "A special day ✨" },
    { image: "/images/dad10.jpeg", note: "My strongest pillar 💪" },
    { image: "/images/dad11.jpeg", note: "Family memories ❤️" },
    { image: "/images/dad12.jpeg", note: "My happy place ☀️" },
    { image: "/images/dad13.jpeg", note: "Pure happiness 😊" },
    { image: "/images/dad14.jpeg", note: "You mean the world to me 🌍" },
    { image: "/images/dad15.jpeg", note: "Always by my side 🤍" },
    { image: "/images/dad16.jpeg", note: "My guiding light ✨" },
    { image: "/images/dad17.jpeg", note: "Unforgettable moments ❤️" },
    { image: "/images/dad18.jpeg", note: "Forever thankful 🙏" },
    { image: "/images/dad19.jpeg", note: "A memory worth keeping 💕" },
    { image: "/images/dad20.jpeg", note: "Dad, my superhero 🦸‍♂️" },
    { image: "/images/dad21.jpeg", note: "Love you always ❤️" },
    { image: "/images/dad22.jpeg", note: "My forever favorite person 💖" },
  ];

  const positions = [
    { top: "6%", left: "2%" },
    { top: "18%", left: "5%" },
    { top: "30%", left: "2%" },
    { top: "45%", left: "5%" },
    { top: "60%", left: "2%" },
    { top: "75%", left: "5%" },

    { top: "8%", right: "2%" },
    { top: "20%", right: "5%" },
    { top: "35%", right: "2%" },
    { top: "50%", right: "5%" },
    { top: "65%", right: "2%" },
    { top: "80%", right: "5%" },

    { top: "12%", left: "18%" },
    { top: "12%", right: "18%" },

    { top: "78%", left: "18%" },
    { top: "78%", right: "18%" },

    { top: "28%", left: "18%" },
    { top: "28%", right: "18%" },

    { top: "55%", left: "18%" },
    { top: "55%", right: "18%" },

    { top: "42%", left: "24%" },
    { top: "42%", right: "24%" },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#12071f] via-[#1d1035] to-[#05010f]">

      {/* Stars */}
      {[...Array(120)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white opacity-70"
          style={{
            width: `${Math.random() * 4 + 1}px`,
            height: `${Math.random() * 4 + 1}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Floating Hearts */}
      {[...Array(20)].map((_, i) => (
        <div
          key={`heart-${i}`}
          className="absolute text-3xl opacity-80"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        >
          ❤️
        </div>
      ))}

      <div className="relative z-10 py-16 px-4">

        <h1 className="text-center text-4xl md:text-7xl font-bold text-white">
          Memory Jar ❤️
        </h1>

        <p className="text-center text-white/80 text-lg md:text-2xl mt-4">
          Every photo holds a beautiful memory
        </p>

        {/* Floating Polaroids */}
        {/* Floating Polaroids */}
<div className="hidden md:block absolute inset-0">
          {memories.map((memory, index) => (
            <div
              key={index}
              className="absolute"
              style={positions[index]}
            >
              <div
  onClick={() => setSelected(memory)}
  className="
    pointer-events-auto
    cursor-pointer
    bg-white
                  p-2
                  rounded-xl
                  shadow-2xl
                  hover:scale-110
                  transition-all
                  duration-300
                "
                style={{
                  transform: `rotate(${
                    index % 2 === 0 ? "-8deg" : "8deg"
                  })`,
                }}
              >
                <Image
                  src={memory.image}
                  alt=""
                  width={120}
                  height={120}
                  className="
                    w-28
                    h-28
                    object-cover
                    rounded-lg
                  "
                />

                <div className="text-center text-xl mt-1">
                  ❤️
                </div>
              </div>
            </div>
          ))}
        </div>
                {/* Memory Jar */}
        <div className="relative mx-auto mt-12 md:mt-24 w-[300px] md:w-[420px] h-[400px] md:h-[560px]">

          {/* Cork Lid */}
          <div
            className="
              absolute
              -top-10
              left-1/2
              -translate-x-1/2
              w-60
              h-20
              rounded-xl
              bg-gradient-to-b
              from-amber-500
              to-amber-800
              shadow-2xl
            "
          />

          {/* Jar Glass */}
          <div
            className="
              absolute
              inset-0
              rounded-[80px]
              border-[10px]
              border-white/30
              bg-white/10
              backdrop-blur-md
              shadow-[0_0_80px_rgba(255,255,255,0.25)]
            "
          />

          {/* Glass Reflection */}
          <div
            className="
              absolute
              left-10
              top-8
              w-8
              h-[450px]
              rounded-full
              bg-white/20
            "
          />

          {/* Photos Inside Jar */}
          {memories.slice(0, 8).map((memory, i) => (
            <button
              key={i}
              onClick={() => setSelected(memory)}
              className="absolute hover:scale-125 transition-all"
              style={{
                left: `${18 + ((i * 9) % 50)}%`,
                top: `${18 + ((i * 8) % 55)}%`,
              }}
            >
              <Image
                src={memory.image}
                alt=""
                width={60}
                height={60}
                className="
                  w-14
                  h-14
                  object-cover
                  rounded-lg
                  border-2
                  border-white
                "
              />
            </button>
          ))}

        </div>

        {/* Quote Card */}
        <div className="max-w-md mx-auto mt-14">
          <div className="bg-[#fff6e8] p-6 rounded-xl shadow-2xl rotate-[-2deg]">

            <p className="text-center text-slate-700 italic text-lg leading-8">
              Some memories are never forgotten...
              <br />
              They are kept in the heart forever ❤️
            </p>

          </div>
        </div>

        {/* Next Button */}
        <div className="relative z-[999] text-center mt-16">
          <a href="/trophy">
            <button
              className="
                bg-gradient-to-r
                from-pink-500
                via-rose-500
                to-orange-400
                text-white
                px-12
                py-5
                rounded-full
                text-xl
                font-bold
                shadow-2xl
                hover:scale-110
                transition-all
              "
            >
              🎁 Next Surprise →
            </button>
          </a>
        </div>

      </div>

      {/* Popup */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">

          <div className="relative bg-white rounded-[40px] max-w-md w-full p-5 shadow-2xl">

            <button
              onClick={() => setSelected(null)}
              className="
                absolute
                top-3
                right-3
                bg-rose-500
                text-white
                w-10
                h-10
                rounded-full
                text-xl
              "
            >
              ✕
            </button>

            <Image
              src={selected.image}
              alt=""
              width={500}
              height={500}
              className="
                w-full
                rounded-3xl
                object-cover
                max-h-[500px]
              "
            />

            <p className="text-center text-2xl font-bold text-rose-600 mt-6">
              {selected.note}
            </p>

          </div>

        </div>
      )}

    </main>
  );
}