"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import RoadSVG from "../timeline-components/RoadSVG";

export default function TimelinePage() {
const [selected, setSelected] = useState<any>(null);

const memories = [
{
year: "2005",
image: "/images/dad9.jpeg",
title: "My First Hero ❤️",
note: "You were the first person I looked up to.",
},
{
year: "2006",
image: "/images/dad8.jpeg",
title: "Birthdaysss ✨",
note: "The happiest childhood memories were with you.",
},
{
year: "2023",
image: "/images/dad15.jpeg",
title: "Mom-Dad 💖",
note: "I always knew I could count on you.",
},
{
year: "2023",
image: "/images/dad20.jpeg",
title: "Growing Together 🌸",
note: "As I grew older, I understood your sacrifices.",
},
{
year: "2024",
image: "/images/dad18.jpeg",
title: "Unforgettable Moments ⭐",
note: "The best memories are the ones we shared.",
},
{
year: "2025",
image: "/images/dad17.jpeg",
title: "My Biggest Supporter ❤️",
note: "Thank you for always believing in me.",
},
{
year: "2026",
image: "/images/dad21.jpeg",
title: "Still My Hero 🏆",
note: "No matter how old I become.",
},
];

return ( <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-pink-50 via-rose-50 to-orange-50">

```
  {/* Floating Hearts */}
  {[...Array(40)].map((_, i) => (
    <div
      key={i}
      className="absolute text-3xl opacity-40 animate-pulse"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
    >
      ❤️
    </div>
  ))}

  <div className="relative z-10 max-w-6xl mx-auto px-4 py-10">

    <h1 className="text-center text-6xl font-bold text-rose-600">
      Our Journey Together ❤️
    </h1>

    <p className="text-center text-xl text-slate-600 mt-4 mb-20">
      Every mile, every memory, every moment...
    </p>

    <div className="relative min-h-[2500px]">

      <RoadSVG />

      {memories.map((memory, index) => (
        <div
          key={index}
          className="absolute"
          style={{
            top: `${200 + index * 320}px`,
            left: index % 2 === 0 ? "5%" : "60%",
          }}
        >
          <div
            onClick={() => setSelected(memory)}
            className={`
              cursor-pointer
              bg-white
              p-4
              shadow-2xl
              rounded-lg
              w-[260px]
              hover:scale-105
              transition-all
              ${index % 2 === 0 ? "-rotate-3" : "rotate-3"}
            `}
          >
            <div className="bg-rose-500 text-white px-4 py-1 rounded-full inline-block mb-3">
              {memory.year}
            </div>

            <Image
              src={memory.image}
              alt=""
              width={300}
              height={300}
              className="rounded-lg w-full h-[220px] object-cover"
            />

            <h2 className="text-center font-bold mt-3 text-lg">
              {memory.title}
            </h2>
          </div>
        </div>
      ))}

    </div>

    <div className="text-center pb-20">
      <Link href="/things-i-never-said">
        <button className="bg-rose-500 hover:bg-rose-600 text-white px-10 py-4 rounded-full shadow-xl">
          Continue To More Memories →
        </button>
      </Link>
    </div>

  </div>

  {selected && (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">

      <div className="bg-white rounded-3xl p-5 max-w-md w-full relative">

        <button
          onClick={() => setSelected(null)}
          className="absolute right-3 top-3 bg-slate-100 w-10 h-10 rounded-full"
        >
          ✕
        </button>

        <Image
          src={selected.image}
          alt=""
          width={500}
          height={500}
          className="rounded-2xl w-full max-h-[60vh] object-contain"
        />

        <h2 className="text-center text-3xl mt-4 font-bold text-rose-500">
          {selected.year}
        </h2>

        <p className="text-center text-xl font-semibold mt-3">
          {selected.title}
        </p>

        <p className="text-center mt-4 text-slate-700">
          {selected.note}
        </p>

      </div>

    </div>
  )}
</main>


);
}
