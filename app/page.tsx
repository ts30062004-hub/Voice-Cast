// app/page.tsx (Homepage)
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#1c1c3c] to-[#2d2d5c] text-white">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-24 text-center px-4">
        <h1 className="text-5xl font-bold mb-4">🎤 VoiceCast</h1>
        <p className="text-lg max-w-2xl text-gray-300 mb-8">
          Convert your text to lifelike speech or generate sign language videos to bridge communication gaps.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/convert">
            <Button className="bg-purple-600 hover:bg-purple-700 text-lg px-6 py-3">Try Text-to-Speech</Button>
          </Link>
          <Link href="/sign-video">
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-lg px-6 py-3">Explore Sign Language</Button>
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 px-8 md:px-16 py-16">
        <div className="bg-white/10 rounded-xl p-6 shadow-md">
          <h2 className="text-2xl font-semibold mb-3">🗣️ How Text-to-Speech Works</h2>
          <p className="text-gray-300 mb-4">Simply enter your text, choose a voice, and hear it spoken out loud with realistic AI-generated voices.</p>
          <ul className="list-disc ml-6 text-gray-400">
            <li>Choose from multiple voice styles</li>
            <li>Instant playback and download</li>
            <li>Powered by ElevenLabs API</li>
          </ul>
        </div>

        <div className="bg-white/10 rounded-xl p-6 shadow-md">
          <h2 className="text-2xl font-semibold mb-3">🧏 How Sign Language Video Helps</h2>
          <p className="text-gray-300 mb-4">For those who rely on visual language, see pre-recorded sign videos matching common phrases.</p>
          <ul className="list-disc ml-6 text-gray-400">
            <li>Type or select a phrase</li>
            <li>Play its corresponding sign video</li>
            <li>Expanding phrase library</li>
          </ul>
        </div>
      </section>

      {/* Why Use This */}
      <section className="bg-[#1a1a30] py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">🌟 Why Use VoiceCast?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: '🧏', title: 'Accessibility', desc: 'Make content accessible to all users.' },
            { icon: '🌐', title: 'Language Inclusion', desc: 'Bridge communication gaps easily.' },
            { icon: '🎧', title: 'Natural Voices', desc: 'High-quality, emotional AI voices.' },
            { icon: '🎥', title: 'Visual Language', desc: 'Support for hearing-impaired users.' },
          ].map((item, i) => (
            <div key={i} className="bg-white/10 rounded-lg p-6">
              <div className="text-3xl mb-2">{item.icon}</div>
              <h3 className="font-semibold text-xl mb-1">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#141425] text-gray-400 text-sm text-center py-6 mt-12">
        Built with ❤️ using Next.js, Tailwind, ElevenLabs & Sign Language Avatar.
      </footer>
    </main>
  );
}
