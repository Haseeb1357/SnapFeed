'use client';

import Link from 'next/link';
import { Home, Search, Compass, Clapperboard, MessageCircle, Heart, PlusSquare, Menu } from 'lucide-react';
import { useUI } from '@/context/UIContext';
import ThemeToggle from '@/components/ThemeToggle';
import ProfileDropdown from '@/components/ProfileDropdown';

export default function Navbar() {
  const { openCreateModal } = useUI();
  return (
    <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="flex items-center justify-between max-w-5xl px-4 mx-auto h-16">
        {/* Logo */}
        <div className="flex-shrink-0 cursor-pointer">
          <Link href="/">
            <h1 className="text-2xl font-bold italic tracking-wider">SnapFeed</h1>
          </Link>
        </div>

        {/* Search Bar (Hidden on mobile) */}
        <div className="hidden md:block w-64 text-center">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="w-4 h-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search"
              className="w-full py-1.5 pl-10 pr-4 text-sm bg-gray-100 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-300 placeholder-gray-500"
            />
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-6 text-black">
          <Link href="/">
            {/* Home is filled when active normally, outline for now */}
            <Home className="w-6 h-6 hover:scale-105 transition-transform" />
          </Link>

          <Link href="/explore">
            <Compass className="w-6 h-6 hover:scale-105 transition-transform" />
          </Link>

          <Link href="/reels">
            <Clapperboard className="w-6 h-6 hover:scale-105 transition-transform" />
          </Link>

          <button onClick={openCreateModal}>
            <PlusSquare className="w-6 h-6 hover:scale-105 transition-transform" />
          </button>


          <div className="relative">
            <Link href="/messages">
              <MessageCircle className="w-6 h-6 hover:scale-105 transition-transform" />
              <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                3
              </div>
            </Link>
          </div>

          <button>
            <Heart className="w-6 h-6 hover:scale-105 transition-transform" />
          </button>

          <ThemeToggle />

          <ProfileDropdown />
        </div>
      </div>
    </nav>
  );
}
