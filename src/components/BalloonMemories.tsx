"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const memories = [
  {
    image: "/images/dad1.jpg",
    note: "Thank you for always supporting me ❤️",
  },
  {
    image: "/images/dad2.jpg",
    note: "One of my favorite memories with you ✨",
  },
  {
    image: "/images/dad3.jpg",
    note: "You taught me strength and patience 💪",
  },
  {
    image: "/images/dad4.jpg",
    note: "Thank you for every sacrifice ❤️",
  },
  {
    image: "/images/dad5.jpg",
    note: "You are my first hero ⭐",
  },
];

export default function BalloonMemories() {
  const [selected, setSelected] = useState<any>(null);

  return (
    <section className="relative min-h-screen py-20">

      <h2 className="text-center text-4xl font-bold mb-16">
        Pop A Memory 🎈
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-10 max-w-5xl mx-auto">

        {memories.map((memory, index) => (
          <motion.div
            key={index}
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3 + index,
              repeat: Infinity,
            }}
            onClick={() => setSelected(memory)}
            className="cursor-pointer text-center text-8xl"
          >
            🎈
          </motion.div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-3xl max-w-sm">

            <Image
              src={selected.image}
              alt=""
              width={350}
              height={350}
              className="rounded-2xl"
            />

            <p className="mt-4 text-center text-lg">
              {selected.note}
            </p>

            <button
              onClick={() => setSelected(null)}
              className="mt-4 w-full bg-pink-500 text-white py-3 rounded-xl"
            >
              Close
            </button>

          </div>

        </div>
      )}
    </section>
  );
}