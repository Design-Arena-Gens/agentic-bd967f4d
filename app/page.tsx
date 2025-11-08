'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ShoppingCart, Zap, TrendingUp, Award, ChevronRight, Lock, Users, BarChart } from 'lucide-react';
import Link from 'next/link';

const Scene3D = dynamic(() => import('@/components/Scene3D'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-gradient-to-b from-purple-900/20 to-black" />
});

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text"
          >
            E-Commerce Nobel
          </motion.div>
          <div className="flex gap-6 items-center">
            <Link href="/admin" className="text-sm hover:text-purple-400 transition">Admin</Link>
            <Link href="/purchase">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold"
              >
                Get Started
              </motion.button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section with 3D */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Suspense fallback={<div className="w-full h-full bg-gradient-to-b from-purple-900/20 to-black" />}>
            <Scene3D />
          </Suspense>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 text-transparent bg-clip-text">
              The Secret of E-Commerce Nobel
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Master the hidden strategies that transform ordinary stores into thriving empires
            </p>
            <Link href="/purchase">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-lg font-semibold inline-flex items-center gap-2 shadow-2xl shadow-purple-500/50"
              >
                Unlock the Secrets <ChevronRight />
              </motion.button>
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-white/50"
          >
            ↓
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-black via-purple-950/20 to-black">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text"
          >
            What You'll Master
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShoppingCart, title: "Store Setup", desc: "Build profitable stores from scratch" },
              { icon: Zap, title: "Rapid Growth", desc: "Scale your business exponentially" },
              { icon: TrendingUp, title: "Marketing Mastery", desc: "Drive targeted traffic that converts" },
              { icon: Award, title: "Nobel Strategies", desc: "Secret techniques of top sellers" }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="p-6 bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl border border-white/10 backdrop-blur-sm"
              >
                <feature.icon className="w-12 h-12 mb-4 text-purple-400" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Modules */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-5xl font-bold text-center mb-16"
          >
            Course Curriculum
          </motion.h2>

          <div className="space-y-4">
            {[
              "Module 1: E-Commerce Foundations & Market Research",
              "Module 2: Building Your Profitable Store",
              "Module 3: Product Selection & Sourcing Secrets",
              "Module 4: Conversion Optimization Masterclass",
              "Module 5: Marketing & Traffic Generation",
              "Module 6: Scaling to 7-Figures",
              "Module 7: Automation & Systems",
              "Module 8: The Nobel Method - Exclusive Strategies"
            ].map((module, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-xl border border-white/10 flex items-center gap-4 hover:border-purple-500/50 transition"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center font-bold">
                  {i + 1}
                </div>
                <span className="text-lg">{module}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-black via-purple-950/20 to-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Users, value: "10,000+", label: "Students Enrolled" },
              { icon: BarChart, value: "$50M+", label: "Combined Revenue" },
              { icon: Award, value: "98%", label: "Success Rate" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-3xl p-12 border border-white/10"
        >
          <Lock className="w-16 h-16 mx-auto mb-6 text-purple-400" />
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your E-Commerce Empire?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of successful entrepreneurs who've unlocked the Nobel secrets
          </p>
          <Link href="/purchase">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-xl font-semibold inline-flex items-center gap-2 shadow-2xl shadow-purple-500/50"
            >
              Get Instant Access <ChevronRight />
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 E-Commerce Nobel. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
