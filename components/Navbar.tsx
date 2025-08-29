'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-[#1c1c3c]/80 to-[#2a2a4d]/80 backdrop-blur-lg shadow-lg py-4 mb-6 border-b border-purple-700">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-purple-400 tracking-wide">
          🎤 VoiceCast
        </h1>

        <div className="space-x-6">
          <Link
            href="/"
            className="text-white hover:text-purple-300 transition-colors duration-200 font-medium"
          >
            Home
          </Link>
          <Link
            href="/convert"
            className="text-white hover:text-purple-300 transition-colors duration-200 font-medium"
          >
            Convert
          </Link>
          <Link
            href="/sign-video"
            className="text-white hover:text-purple-300 transition-colors duration-200 font-medium"
          >
            Sign Language
          </Link>
        </div>
      </div>
    </nav>
  );
}
