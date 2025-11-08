'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, DollarSign, ShoppingCart, TrendingUp, BarChart, Settings, LogOut, Eye, Trash2, Search } from 'lucide-react';
import Link from 'next/link';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [activeTab, setActiveTab] = useState('overview');
  const [orders, setOrders] = useState([
    { id: 1, customer: 'John Smith', email: 'john@example.com', plan: 'Pro Master', amount: 497, date: '2025-01-07', status: 'completed' },
    { id: 2, customer: 'Sarah Johnson', email: 'sarah@example.com', plan: 'Elite Nobel', amount: 997, date: '2025-01-07', status: 'completed' },
    { id: 3, customer: 'Mike Davis', email: 'mike@example.com', plan: 'Basic Access', amount: 297, date: '2025-01-06', status: 'completed' },
    { id: 4, customer: 'Emily Brown', email: 'emily@example.com', plan: 'Pro Master', amount: 497, date: '2025-01-06', status: 'completed' },
    { id: 5, customer: 'David Wilson', email: 'david@example.com', plan: 'Elite Nobel', amount: 997, date: '2025-01-05', status: 'completed' }
  ]);
  const [searchTerm, setSearchTerm] = useState('');

  const stats = {
    totalRevenue: orders.reduce((sum, order) => sum + order.amount, 0),
    totalOrders: orders.length,
    totalCustomers: orders.length,
    conversionRate: 24.5
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple demo auth - in production, use proper authentication
    if (loginForm.email === 'admin@ecommerce.com' && loginForm.password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Invalid credentials. Use admin@ecommerce.com / admin123');
    }
  };

  const filteredOrders = orders.filter(order =>
    order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.plan.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full"
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
              Admin Portal
            </h1>
            <p className="text-gray-400">Sign in to access your dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-8 border border-white/10">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
                  placeholder="admin@ecommerce.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  required
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
                  placeholder="••••••••"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-bold"
              >
                Sign In
              </motion.button>

              <div className="text-center text-sm text-gray-400">
                <p>Demo credentials:</p>
                <p>admin@ecommerce.com / admin123</p>
              </div>

              <Link href="/" className="block text-center text-purple-400 hover:text-purple-300 text-sm">
                ← Back to Website
              </Link>
            </div>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text">
            Admin Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm hover:text-purple-400 transition">View Site</Link>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="flex items-center gap-2 text-sm hover:text-red-400 transition"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: DollarSign, label: 'Total Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, color: 'from-green-600 to-emerald-600' },
            { icon: ShoppingCart, label: 'Total Orders', value: stats.totalOrders, color: 'from-purple-600 to-pink-600' },
            { icon: Users, label: 'Customers', value: stats.totalCustomers, color: 'from-blue-600 to-cyan-600' },
            { icon: TrendingUp, label: 'Conversion', value: `${stats.conversionRate}%`, color: 'from-orange-600 to-red-600' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-xl p-6 border border-white/10"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-white/10">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart },
            { id: 'orders', label: 'Orders', icon: ShoppingCart },
            { id: 'settings', label: 'Settings', icon: Settings }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 border-b-2 transition ${
                activeTab === tab.id
                  ? 'border-purple-500 text-white'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-xl p-8 border border-white/10">
              <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {orders.slice(0, 3).map(order => (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-black/30 rounded-lg">
                    <div>
                      <div className="font-semibold">{order.customer}</div>
                      <div className="text-sm text-gray-400">{order.plan} - {order.date}</div>
                    </div>
                    <div className="text-xl font-bold text-green-400">${order.amount}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-xl p-8 border border-white/10">
              <h2 className="text-2xl font-bold mb-4">Revenue Breakdown</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Basic Access (297$)</span>
                  <span className="font-bold">1 sale = $297</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Pro Master (497$)</span>
                  <span className="font-bold">2 sales = $994</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Elite Nobel (997$)</span>
                  <span className="font-bold">2 sales = $1,994</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'orders' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-xl p-8 border border-white/10">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">All Orders</h2>
                <div className="relative">
                  <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search orders..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-black/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 px-4">ID</th>
                      <th className="text-left py-3 px-4">Customer</th>
                      <th className="text-left py-3 px-4">Email</th>
                      <th className="text-left py-3 px-4">Plan</th>
                      <th className="text-left py-3 px-4">Amount</th>
                      <th className="text-left py-3 px-4">Date</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map(order => (
                      <tr key={order.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="py-3 px-4">#{order.id}</td>
                        <td className="py-3 px-4">{order.customer}</td>
                        <td className="py-3 px-4 text-gray-400">{order.email}</td>
                        <td className="py-3 px-4">{order.plan}</td>
                        <td className="py-3 px-4 font-bold text-green-400">${order.amount}</td>
                        <td className="py-3 px-4 text-gray-400">{order.date}</td>
                        <td className="py-3 px-4">
                          <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-white/10 rounded-lg transition">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-xl p-8 border border-white/10">
              <h2 className="text-2xl font-bold mb-6">Platform Settings</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Site Name</label>
                  <input
                    type="text"
                    defaultValue="E-Commerce Nobel"
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Support Email</label>
                  <input
                    type="email"
                    defaultValue="support@ecommercenobel.com"
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Payment Gateway</label>
                  <select className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none">
                    <option>Stripe</option>
                    <option>PayPal</option>
                    <option>Both</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-4 bg-black/30 rounded-lg">
                  <div>
                    <div className="font-semibold">Maintenance Mode</div>
                    <div className="text-sm text-gray-400">Temporarily disable the site</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                  </label>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-bold"
                >
                  Save Changes
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
