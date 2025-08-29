'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';

export default function ConfirmPaymentPage() {
  const router = useRouter();

  useEffect(() => {
    // Simulate storing premium flag
    localStorage.setItem('isPremiumUser', 'true');
  }, []);

  return (
    <div className="bg-[#0f0f1c] text-white min-h-screen">
      <Navbar />
      <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
        <h1 className="text-4xl font-bold text-green-400 mb-4">✅ Payment Successful</h1>
        <p className="text-lg text-gray-300 mb-6">
          You've been upgraded to <span className="text-purple-400 font-semibold">Pro</span>! Premium features will be unlocked soon.
        </p>

        <div className="bg-[#1c1c3c] p-6 rounded-lg shadow max-w-lg w-full space-y-3">
          <p className="text-sm text-gray-400">
            🧪 <strong>Note:</strong> This is a simulated payment. No money has been charged.
          </p>
          <p className="text-sm text-gray-400">
            🚀 You will soon be able to access emotional voices and avatar-based sign language.
          </p>
        </div>

        <button
          onClick={() => router.push('/')}
          className="mt-8 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded font-medium transition"
        >
          ⬅️ Go to Home
        </button>
      </div>
    </div>
  );
}
