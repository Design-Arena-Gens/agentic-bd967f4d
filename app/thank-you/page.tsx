'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Mail, Download, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import confetti from 'canvas-confetti';

export default function ThankYouPage() {
  const [purchaseData, setPurchaseData] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem('purchase');
    if (data) {
      setPurchaseData(JSON.parse(data));
    }

    // Confetti celebration
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
    }, 250);

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });
    }, 400);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl w-full"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text"
          >
            Welcome to the Nobel Circle! 🎉
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-300 mb-8"
          >
            Your journey to e-commerce mastery starts now
          </motion.p>
        </div>

        {purchaseData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-8 border border-white/10 mb-8"
          >
            <h2 className="text-2xl font-bold mb-4">Order Confirmation</h2>
            <div className="space-y-3 text-gray-300">
              <div className="flex justify-between">
                <span>Plan:</span>
                <span className="font-semibold text-white">{purchaseData.plan}</span>
              </div>
              <div className="flex justify-between">
                <span>Amount:</span>
                <span className="font-semibold text-white">${purchaseData.price}</span>
              </div>
              <div className="flex justify-between">
                <span>Email:</span>
                <span className="font-semibold text-white">{purchaseData.email}</span>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/5 rounded-2xl p-8 border border-white/10 mb-8"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-400" />
            What Happens Next?
          </h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="font-bold mb-1 flex items-center gap-2">
                  <Mail className="w-4 h-4" /> Check Your Email
                </h3>
                <p className="text-gray-400">
                  We've sent your login credentials and course access details to {purchaseData?.email}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="font-bold mb-1 flex items-center gap-2">
                  <Download className="w-4 h-4" /> Access Your Dashboard
                </h3>
                <p className="text-gray-400">
                  Log in to your personal dashboard to start learning immediately
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="font-bold mb-1 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4" /> Start Module 1
                </h3>
                <p className="text-gray-400">
                  Begin with the foundations and progress at your own pace
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-center space-y-4"
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-lg font-semibold inline-flex items-center gap-2"
            >
              Return to Home <ArrowRight />
            </motion.button>
          </Link>

          <p className="text-sm text-gray-400">
            Need help? Contact us at support@ecommercenobel.com
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 p-6 bg-gradient-to-r from-green-900/20 to-emerald-900/20 rounded-xl border border-green-500/20"
        >
          <p className="text-center text-green-400 font-semibold">
            🎁 BONUS: Check your email for exclusive launch resources worth $497!
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
