'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { User, Settings, Bookmark, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function ProfileDropdown() {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const { logout, currentUser } = useAuth();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-7 h-7 bg-gray-200 rounded-full border border-gray-300 overflow-hidden hover:ring-1 hover:ring-black"
            >
                <div className="w-full h-full bg-gradient-to-tr from-yellow-400 to-fuchsia-600"></div>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
                    <Link
                        href="/profile"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center px-4 py-3 hover:bg-gray-50 transition-colors"
                    >
                        <User className="w-5 h-5 mr-3" />
                        <span className="text-sm">Profile</span>
                    </Link>

                    <Link
                        href="/profile"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center px-4 py-3 hover:bg-gray-50 transition-colors"
                    >
                        <Bookmark className="w-5 h-5 mr-3" />
                        <span className="text-sm">Saved</span>
                    </Link>

                    <Link
                        href="/profile"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center px-4 py-3 hover:bg-gray-50 transition-colors"
                    >
                        <Settings className="w-5 h-5 mr-3" />
                        <span className="text-sm">Settings</span>
                    </Link>

                    <div className="border-t border-gray-200"></div>

                    <button
                        onClick={() => {
                            setIsOpen(false);
                            logout();
                        }}
                        className="flex items-center w-full px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                    >
                        <LogOut className="w-5 h-5 mr-3" />
                        <span className="text-sm">Log out</span>
                    </button>
                </div>
            )}
        </div>
    );
}
