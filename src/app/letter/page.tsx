"use client";

import Image from "next/image";

export default function LetterPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-blue-50 py-12 px-4">

      {/* Floating Hearts */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute text-3xl opacity-20 animate-pulse"
          style={{
            left: `${(i * 11) % 100}%`,
            top: `${(i * 17) % 100}%`,
          }}
        >
          ❤️
        </div>
      ))}

      {/* Main Card */}
      <div className="relative z-10 max-w-2xl mx-auto">

        <div className="relative bg-[#fffdf8] rounded-[40px] shadow-2xl border-4 border-rose-100 p-8 md:p-12">

          {/* Decorative Corners */}
          <div className="absolute top-4 left-4 text-3xl">
            🌸
          </div>

          <div className="absolute top-4 right-4 text-3xl">
            🌸
          </div>

          <div className="absolute bottom-4 left-4 text-3xl">
            ❤️
          </div>

          <div className="absolute bottom-4 right-4 text-3xl">
            ❤️
          </div>

          {/* Photo */}
          <div className="flex justify-center">
            <Image
              src="/images/dad1.jpeg"
              alt="Dad"
              width={150}
              height={150}
              className="
                w-36
                h-36
                rounded-full
                object-cover
                border-[8px]
                border-white
                shadow-2xl
              "
            />
          </div>

          {/* Title */}
          <h1 className="text-center text-6xl font-bold text-slate-800 mt-8">
            Dear Dad ❤️
          </h1>

          <p className="text-center text-sky-500 text-3xl italic mt-4">
            for my dad ✨
          </p>

          <p className="text-center italic text-slate-500 mt-4 text-lg">
            "A father's love is forever."
          </p>

          <div className="my-8 border-t border-dashed border-rose-300"></div>

          {/* Letter Content */}
          <div className="space-y-8 text-center text-slate-700 leading-9 text-xl">

            <p>
              Today is yours.
            </p>

            <p>
              Thank you for every lesson,
              every sacrifice,
              every early morning,
              every encouragement,
              and every moment you stood beside me.
            </p>

            <p>
              You have always been my strength,
              my guide,
              and my biggest supporter.
            </p>

            <p>
              Everything I am today is because
              of your love,
              patience,
              hard work,
              and belief in me.
            </p>

            <p>
              No matter how old I become,
              I will always be your little girl ❤️
            </p>

          </div>

          <div className="my-8 border-t border-dashed border-rose-300"></div>

          {/* Scroll Message */}
          <div className="text-center mt-10">

            <div className="text-center mt-10">

  <p className="text-rose-500 text-2xl font-semibold">
    The story doesn't end here...
  </p>

  <p className="text-slate-500 mt-3 text-lg">
    Continue the journey ❤️
  </p>

  <div className="text-5xl mt-5 animate-bounce">
    ↓
  </div>

  <a href="/timeline">
    <button
      className="
        mt-8
        bg-gradient-to-r
        from-rose-500
        to-pink-500
        text-white
        px-10
        py-4
        rounded-full
        shadow-xl
        hover:scale-105
        transition-all
        text-lg
        font-semibold
      "
    >
      📖 Open Our Scrapbook →
    </button>
  </a>

</div>

          </div>

        </div>

      </div>
    </main>
  );
}