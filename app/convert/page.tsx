"use client";
import Navbar from "@/components/Navbar";
import React, { useState } from "react";
import axios from "axios";
import Link from "next/link";
import "./voice.css";

export const VOICES = [
  { id: "P1bg08DkjqiVEzOn76yG", name: "Raju (A desi expressive Indian accent)" },
  { id: "2zRM7PkgwBPiau2jvVXc", name: "Viraj (Suspenseful narrator)" },
  { id: "En6h099lt2QcramUUkvb", name: "Monika Sogam (Indian English accent)" },
  { id: "9BWtsMINqrJLrRacOk9x", name: "Aria (African-American accent)" },
  { id: "EXAVITQu4vr4xnSDxMaL", name: "Sarah (Warm young adult female)" },
  { id: "TX3LPaxmHKxFdv7VOQHJ", name: "Callum (Warm young adult male)" },

];

export default function ConvertPage() {
  const [text, setText] = useState("");
  const [selectedVoiceId, setSelectedVoiceId] = useState(VOICES[0].id);
  const [loading, setLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const generateSpeech = async () => {
    if (!text || !selectedVoiceId) return;
    setLoading(true);
    setAudioUrl(null);

    try {
      const response = await axios.post("/api/convert", {
        text,
        voiceId: selectedVoiceId,
      });

      const { audioUrl } = response.data;
      if (audioUrl) {
        new Audio(audioUrl).play();
        setAudioUrl(audioUrl);
      } else {
        alert("No audio received");
      }
    } catch (error) {
      console.error("TTS generation failed", error);
      alert("Speech generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 py-10 text-white">
        <h1 className="text-4xl font-bold text-purple-400 mb-6 text-center">
          🎙️ VoiceCast TTS
        </h1>

        <p className="text-sm text-gray-400 text-center mb-4">
          🔒 More voices with emotions coming soon.{" "}
          <Link href="/billing" className="text-purple-300 underline">
            Go Premium →
          </Link>
        </p>

        <textarea
          className="w-full p-4 border border-gray-600 bg-[#1c1c3c] rounded-lg mb-4 text-lg"
          rows={4}
          placeholder="Type something to speak..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="mb-4 flex flex-col sm:flex-row gap-4 items-center">
          <label className="text-gray-300 font-medium">Select Voice:</label>
          <div className="relative w-full">
            <select
              value={selectedVoiceId}
              onChange={(e) => setSelectedVoiceId(e.target.value)}
              className="w-full appearance-none border border-gray-600 bg-[#1c1c3c] text-white rounded-lg px-4 py-2 pr-10"
              style={{ backgroundColor: "#1c1c3c", color: "white" }}
            >
              {VOICES.map((voice) => (
                <option
                  key={voice.id}
                  value={voice.id}
                  className="bg-[#1c1c3c] text-white"
                >
                  {voice.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 text-white">
              ▼
            </div>
          </div>
        </div>

        <button
          onClick={generateSpeech}
          disabled={loading}
          className="bg-purple-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-purple-700 transition duration-300 w-full"
        >
          {loading ? "Generating..." : "🔊 Generate Speech"}
        </button>

        {audioUrl && (
          <div className="mt-6">
            <h2 className="text-lg font-medium text-gray-200 mb-2">Audio Output:</h2>
            <audio controls className="w-full rounded-lg">
              <source src={audioUrl} type="audio/mpeg" />
            </audio>
            <a
              href={audioUrl}
              download="tts-output.mp3"
              className="inline-block mt-3 text-purple-300 hover:underline"
            >
              ⬇️ Download MP3
            </a>
          </div>
        )}
      </div>
    </>
  );
}
