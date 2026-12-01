'use client';
import Link from "next/link";
import { PawPrint, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FFF9F4] px-6">
      <div className="max-w-2xl w-full text-center">

        {/* Illustration */}
        <div className="relative flex justify-center mb-8">
          <div className="bg-[#FFE9D6] rounded-full w-56 h-56 md:w-72 md:h-72 flex items-center justify-center">
            <PawPrint
              size={120}
              className="text-[#F28C52]"
              strokeWidth={1.5}
            />
          </div>

          <span className="absolute top-4 right-1/4 text-4xl">🐶</span>
          <span className="absolute bottom-4 left-1/4 text-3xl">🐾</span>
        </div>

        {/* Content */}
        <h1 className="text-8xl md:text-9xl font-extrabold text-[#F28C52]">
          404
        </h1>

        <h2 className="text-2xl md:text-4xl font-bold text-[#263238] mt-4">
          Oops! This Page Went Missing
        </h2>

        <p className="text-gray-500 mt-5 max-w-md mx-auto leading-7">
          Looks like this page wandered off like a curious little pet.

          Dont worry, let;s help you find your way back home!
          Dont worry, lets help you find your way back home!

        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Link
            href="/"
            className="flex items-center gap-2 bg-[#F28C52] hover:bg-[#E8793E] text-white font-semibold px-7 py-3 rounded-xl transition duration-300 shadow-md"
          >
            <Home size={20} />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 border border-gray-300 hover:bg-white text-gray-700 font-semibold px-7 py-3 rounded-xl transition duration-300"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </div>

        {/* Footer */}
        <p className="mt-12 text-sm text-gray-400">
          <PawPrint size={14} className="inline mr-1" />
          EverythingPet — Because Every Pet Matters.
        </p>
      </div>
    </main>
  );
}