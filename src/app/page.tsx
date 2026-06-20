import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#e8f3ff] via-[#f7fbff] to-[#eef9f0]">

      {/* Floating Hearts */}
      {[...Array(25)].map((_, i) => (
        <div
          key={i}
          className="absolute text-3xl opacity-50 animate-pulse"
          style={{
            left: `${(i * 13) % 100}%`,
            top: `${(i * 17) % 100}%`,
          }}
        >
          ❤️
        </div>
      ))}

      {/* Dotted Background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(#b7c7dd 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 pt-10">

        {/* Heading */}
        <h1 className="text-center text-[52px] font-serif font-bold text-slate-800 leading-tight">
          a little something
          <br />
          for you
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-[30px] italic text-sky-500">
          happy father's day ✦
        </p>

        <p className="mt-3 text-lg text-slate-500 text-center">
          A small journey made with love ❤️
        </p>

        {/* Cover Photo */}
        <div className="mt-8">
          <Image
            src="/images/dad1.jpeg"
            alt="Dad"
            width={180}
            height={180}
            className="
              rounded-full
              object-cover
              border-[8px]
              border-white
              shadow-2xl
            "
          />
        </div>

        {/* Tap Hint */}
        <p className="mt-8 text-2xl font-semibold text-rose-500 animate-bounce">
          💌 Tap The Envelope 💌
        </p>

        {/* Envelope */}
        <Link href="/letter">
          <div className="mt-8 cursor-pointer hover:scale-105 transition-all duration-500">

            <div className="relative w-[450px] h-[320px]">

              {/* Glow */}
              <div className="absolute inset-0 bg-pink-200 blur-3xl opacity-30 rounded-full" />

              {/* Shadow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] h-8 bg-black/10 rounded-full blur-lg" />

              {/* Envelope Body */}
              <div className="absolute bottom-0 w-full h-[240px] bg-[#f8efe6] border-[4px] border-[#d8bfa8] rounded-[30px]" />

              {/* Left Fold */}
              <div
                className="absolute bottom-0 left-0 w-1/2 h-[240px]"
                style={{
                  clipPath: "polygon(0 0,100% 50%,0 100%)",
                  background: "#f1dfcf",
                }}
              />

              {/* Right Fold */}
              <div
                className="absolute bottom-0 right-0 w-1/2 h-[240px]"
                style={{
                  clipPath: "polygon(100% 0,0 50%,100% 100%)",
                  background: "#f1dfcf",
                }}
              />

              {/* Top Flap */}
              <div
                className="absolute top-0 left-0 w-full h-[150px]"
                style={{
                  clipPath: "polygon(0 0,50% 100%,100% 0)",
                  background: "#e5cbb4",
                  borderTopLeftRadius: "25px",
                  borderTopRightRadius: "25px",
                }}
              />

              {/* Wax Seal */}
              <div className="absolute left-1/2 top-[95px] -translate-x-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-red-400 to-rose-700 border-4 border-red-300 shadow-xl flex items-center justify-center text-3xl font-bold text-white">
                ❤️
              </div>
            </div>

          </div>
        </Link>

        <p className="mt-8 text-xl text-slate-600">
          Your surprise awaits inside ✨
        </p>

      </div>

      {/* Floating Gift */}
      <div className="fixed bottom-8 right-8 text-6xl animate-bounce">
        🎁
      </div>

    </main>
  );
}