'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, CreditCard, Lock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function PurchasePage() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [loading, setLoading] = useState(false);

  const plans = [
    {
      id: 'basic',
      name: 'Basic Access',
      price: 297,
      features: [
        'Core Course Modules (1-5)',
        'Lifetime Access',
        'Community Forum',
        'Email Support'
      ]
    },
    {
      id: 'pro',
      name: 'Pro Master',
      price: 497,
      popular: true,
      features: [
        'All Course Modules (1-8)',
        'Nobel Method Exclusive',
        'Lifetime Access',
        'Private Community',
        '1-on-1 Coaching Call',
        'Priority Support',
        'Bonus Resources'
      ]
    },
    {
      id: 'elite',
      name: 'Elite Nobel',
      price: 997,
      features: [
        'Everything in Pro',
        'Weekly Group Coaching',
        'Done-For-You Templates',
        'Store Review & Audit',
        'Personal Success Manager',
        'VIP Mastermind Access'
      ]
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      const plan = plans.find(p => p.id === selectedPlan);
      localStorage.setItem('purchase', JSON.stringify({
        plan: plan?.name,
        price: plan?.price,
        email: formData.email,
        date: new Date().toISOString()
      }));
      router.push('/thank-you');
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-black text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
            Choose Your Path to Success
          </h1>
          <p className="text-xl text-gray-400">Select the plan that fits your goals</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedPlan(plan.id)}
              className={`relative p-8 rounded-2xl border-2 cursor-pointer transition ${
                selectedPlan === plan.id
                  ? 'border-purple-500 bg-purple-900/20'
                  : 'border-white/10 bg-white/5 hover:border-white/20'
              } ${plan.popular ? 'ring-2 ring-pink-500' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-sm font-bold">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="text-4xl font-bold mb-6">
                ${plan.price}
                <span className="text-lg text-gray-400"> / one-time</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-8 border border-white/10"
        >
          <div className="flex items-center gap-2 mb-6">
            <Lock className="w-5 h-5 text-purple-400" />
            <h2 className="text-2xl font-bold">Secure Checkout</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Card Number</label>
              <input
                type="text"
                name="cardNumber"
                required
                maxLength={19}
                value={formData.cardNumber}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
                placeholder="4242 4242 4242 4242"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Expiry Date</label>
                <input
                  type="text"
                  name="expiry"
                  required
                  maxLength={5}
                  value={formData.expiry}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
                  placeholder="MM/YY"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CVV</label>
                <input
                  type="text"
                  name="cvv"
                  required
                  maxLength={3}
                  value={formData.cvv}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
                  placeholder="123"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <div className="flex justify-between text-lg mb-4">
                <span>Total:</span>
                <span className="text-2xl font-bold text-purple-400">
                  ${plans.find(p => p.id === selectedPlan)?.price}
                </span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  'Processing...'
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    Complete Purchase
                  </>
                )}
              </motion.button>
            </div>

            <p className="text-sm text-gray-400 text-center">
              🔒 Secure payment processing. Your information is encrypted and safe.
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
