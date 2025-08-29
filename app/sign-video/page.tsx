'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

const videoMap: Record<string, string> = {
  "hello": "/sign-video/hello.mp4",
  "how are you": "/sign-video/how-r-u.mp4",
  "good morning": "/sign-video/good-morning.mp4",
  "good night": "/sign-video/good-night.mp4",
  "good afternoon": "/sign-video/good-afternoon.mp4",
  "nice to meet you": "/sign-video/nice-to-meet-u.mp4",
  "what is your name": "/sign-video/what-is-your-name.mp4",
};

export default function SignVideoPage() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const phrase = e.target.value;
    const url = videoMap[phrase];
    setVideoUrl(url);
    if (videoRef.current) videoRef.current.load();
  };

  return (
    <div className="min-h-screen bg-[#1c1c3c] text-white p-6">
      <Navbar />

      <h2 className="text-2xl font-bold mb-6">🧏 Sign Language Video Viewer</h2>

     <select
  onChange={handleSelect}
  defaultValue=""
  className="w-full border border-gray-600 bg-[#1c1c3c] text-white rounded p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-purple-500"
>
  <option value="" disabled className="bg-[#1c1c3c] text-gray-400">
    -- Select a phrase --
  </option>
  {Object.keys(videoMap).map((phrase) => (
    <option
      key={phrase}
      value={phrase}
      className="bg-[#1c1c3c] text-white"
    >
      {phrase}
    </option>
  ))}
</select>


      {videoUrl && (
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          controls
          className="w-full max-w-xl rounded shadow mx-auto mb-10"
        />
      )}

      {/* 🎓 Demo Videos Section */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-4">🎓 Demo Sign Language Videos</h3>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex space-x-6 min-w-[600px] sm:min-w-full">
            {/* Basic Demo 1 */}
            <div className="bg-[#2a2a4c] rounded-lg p-4 min-w-[250px] shadow hover:shadow-lg transition">
              <video
                src="/sign-video/hello.mp4"
                controls
                className="rounded w-full mb-2"
              />
              <h4 className="text-white font-medium">👋 Hello</h4>
              <p className="text-sm text-gray-400">Basic greeting in sign language</p>
            </div>

            

            {/* Premium Demo 3 */}
            <div className="bg-[#2a2a4c] rounded-lg p-4 min-w-[250px] shadow hover:shadow-lg transition relative">
              <div className="absolute top-2 right-2 bg-yellow-400 text-black text-xs px-2 py-1 rounded">
                Premium
              </div>
              <video
                src="/sign-video/nice-to-meet-u.mp4"
                controls
                className="rounded w-full mb-2 opacity-70"
              />
              <h4 className="text-white font-medium">🤝 Nice to Meet You</h4>
              <p className="text-sm text-gray-400">Full version available in Pro plan</p>
              <Link href="/billing">
                <button className="mt-3 w-full py-2 text-sm font-medium bg-purple-600 hover:bg-purple-700 text-white rounded transition">
                  Go Premium →
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
