'use client';

import Navbar from '@/components/Navbar';
import { useRouter } from 'next/navigation';

const plans = [
  {
    title: 'Free',
    price: '₹0',
    features: [
      'Basic voices only',
      'Limited sign language videos',
      'Text-to-speech up to 1,000 characters/day',
    ],
    button: 'Current Plan',
    disabled: true,
  },
  {
    title: 'Pro',
    price: '₹299/month',
    features: [
      'Access to emotional voices',
      'Full sign language video library',
      '10,000 characters/day TTS limit',
      'Priority support',
    ],
    button: 'Upgrade to Pro',
    disabled: false,
    action: 'upgrade',
  },
  {
    title: 'Enterprise',
    price: 'Contact us',
    features: [
      'Custom voice & sign language models',
      'Unlimited usage',
      'Dedicated support',
      'API Access',
    ],
    button: 'Contact Sales',
    disabled: false,
    action: 'email',
  },
];

export default function BillingPage() {
  const router = useRouter();

  const handleAction = (plan: any) => {
    if (plan.action === 'upgrade') {
      router.push('/billing/confirm-payment');
    } else if (plan.action === 'email') {
      window.location.href = 'mailto:support@voicecast.app';
    }
  };

  return (
    <div className="bg-[#0f0f1c] min-h-screen text-white">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-center mb-10">🧾 Choose Your Plan</h1>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="bg-[#1c1c3c] border border-gray-700 rounded-lg p-6 shadow hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-semibold text-center mb-4">{plan.title}</h2>
              <p className="text-3xl font-bold text-center text-purple-400 mb-6">{plan.price}</p>

              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    ✅ <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                disabled={plan.disabled}
                onClick={() => handleAction(plan)}
                className={`w-full py-2 rounded font-medium ${
                  plan.disabled
                    ? 'bg-gray-500 text-white cursor-not-allowed'
                    : 'bg-purple-600 hover:bg-purple-700 text-white transition'
                }`}
              >
                {plan.button}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-400 mt-10 text-sm">
          Need a custom plan?{' '}
          <a href="mailto:support@voicecast.app" className="text-purple-300 underline">
            Contact us
          </a>
        </p>
      </div>
    </div>
  );
}
