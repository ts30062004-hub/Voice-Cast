'use client';
import Navbar from '@/components/Navbar';
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function VoiceSelectionPage() {
  const [voices, setVoices] = useState<any[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/api/voices')
      .then(res => {
        const voiceList = res.data?.voices || [];
        setVoices(voiceList);
        setSelected(localStorage.getItem('selectedVoiceId'));
      })
      .catch(err => {
        console.error("Error fetching voices:", err);
        setVoices([]);
      });
  }, []);

  const selectVoice = (id: string) => {
    localStorage.setItem('selectedVoiceId', id);
    setSelected(id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center text-purple-800 mb-6">Choose Your Voice</h1>

      {voices.length === 0 ? (
        <p className="text-center text-gray-500">No voices found. Please try again later.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {voices.map((v: any) => (
            <div
              key={v.voice_id}
              className={`border rounded-md p-4 cursor-pointer transition duration-200 ${
                selected === v.voice_id ? 'bg-purple-100 border-purple-500 shadow-md' : 'bg-white hover:shadow'
              }`}
              onClick={() => selectVoice(v.voice_id)}
            >
              <h2 className="text-lg font-semibold">{v.name}</h2>
              <p className="text-sm text-gray-500">ID: {v.voice_id}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
