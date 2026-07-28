"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { LayoutDashboard, ArrowRightLeft, History, LogOut, Globe } from "lucide-react";

export default function DashboardLayout({ children }) {
  const { data: session } = useSession();
  const pathname = usePathname();

  const navigation = [
    { name: "Live Auctions", href: "/dashboard", icon: Globe },
    { name: "Overview", href: "/dashboard/overview", icon: LayoutDashboard },
    { name: "Transaction History", href: "/dashboard/history", icon: History },
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      {/* Fixed Sidebar */}
      <div className="hidden md:flex w-64 flex-col fixed inset-y-0 left-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-10">
        <div className="flex items-center h-16 px-6 border-b border-gray-200 dark:border-gray-800">
          <Link href="/dashboard/overview" className="text-xl font-bold text-green-800 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors">
            Valency Energy
          </Link>
        </div>
        <div className="flex flex-col flex-1 overflow-y-auto">
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={"group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors " + (
                    isActive
                      ? "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100"
                  )}
                >
                  <Icon className={"mr-3 flex-shrink-0 h-5 w-5 transition-colors " + (
                    isActive ? "text-green-700 dark:text-green-400" : "text-gray-400 group-hover:text-gray-500 dark:group-hover:text-gray-300"
                  )} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="flex items-center w-full px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            <LogOut className="mr-3 flex-shrink-0 h-5 w-5 text-gray-400 group-hover:text-gray-500 dark:group-hover:text-gray-300" />
            Sign out
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:pl-64">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex-1 flex">
            <Link href="/dashboard/overview" className="text-lg font-semibold text-gray-900 dark:text-gray-100 md:hidden hover:text-green-700 dark:hover:text-green-300 transition-colors">
              Valency Energy
            </Link>
          </div>
          <div className="ml-4 flex items-center md:ml-6">
            {session?.user ? (
              <div className="flex items-center gap-3">
                <span className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {session.user.name}
                </span>
                <img
                  className="h-9 w-9 rounded-full border-2 border-green-500/50 object-cover"
                  src={session.user.image || "https://ui-avatars.com/api/?name=" + encodeURIComponent(session.user.name || "User")}
                  alt="User profile"
                  referrerPolicy="no-referrer"
                />
              </div>
            ) : (
              <div className="h-9 w-9 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="py-6 px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
