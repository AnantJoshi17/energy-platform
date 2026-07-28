"use client";

import { signIn } from "next-auth/react";
import { Zap, Activity, Globe } from "lucide-react";
import Link from "next/link";

export default function ClientLandingPage() {
  return (
    <div className="app-container">
      {/* Navbar */}
      <header className="px-6 py-4 flex justify-between items-center border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Valency Energy Logo" className="h-10 w-auto object-contain" />
          <span className="text-xl font-bold text-green-700 dark:text-green-500">Valency Energy</span>
        </div>
        <nav className="flex items-center gap-4">
          <Link
            href="/signin"
            className="text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-2 rounded-lg font-semibold transition-colors shadow-sm"
          >
            Register
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-green-50 text-green-800 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800">
            <Zap className="w-4 h-4 fill-current" /> Live energy marketplace
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
            Peer-to-Peer <span className="text-green-600 dark:text-green-500 bg-gradient-to-r from-green-600 to-teal-500 bg-clip-text text-transparent">Energy Trading</span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Connect directly with producers and consumers. Trade surplus renewable energy in real-time and accelerate the transition to a sustainable grid.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <button
              onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-white dark:bg-gray-100 border-2 border-gray-200 dark:border-gray-700 rounded-full font-semibold text-lg text-black hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-md transition-all w-full sm:w-auto cursor-pointer"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Sign in with Google
            </button>
            {/* <Link
              href="/signin"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-full font-semibold text-lg transition-all shadow-sm hover:shadow-md w-full sm:w-auto"
            >
              Sign in with Credentials
            </Link> */}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-32 px-4">
          <div className="p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-4">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Real-Time Trading</h3>
            <p className="text-gray-600 dark:text-gray-400">Buy and sell energy credits through a live marketplace.</p>
          </div>
          <div className="p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Green Energy</h3>
            <p className="text-gray-600 dark:text-gray-400">Trade verified renewable energy credits and support sustainable power generation.</p>
          </div>
          <div className="p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center mb-4">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Decentralized Grid</h3>
            <p className="text-gray-600 dark:text-gray-400">Peer-to-peer energy transfer across the microgrid without centralized bottlenecks.</p>
          </div>
        </div>
      </main>

      <footer className="py-8 text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-850">
        <p>&copy; 2026 Valency Energy Markets. All rights reserved.</p>
      </footer>
    </div>
  );
}
