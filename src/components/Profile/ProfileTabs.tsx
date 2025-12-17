'use client';

import { Grid, Bookmark, SquareUser } from 'lucide-react';

export default function ProfileTabs() {
    return (
        <div className="border-t border-gray-200">
            <div className="flex justify-center space-x-12">
                <button className="flex items-center space-x-2 py-4 border-t border-black -mt-px text-black">
                    <Grid className="w-3 h-3" />
                    <span className="text-xs font-semibold tracking-widest hidden md:inline">POSTS</span>
                </button>
                <button className="flex items-center space-x-2 py-4 text-gray-400 hover:text-gray-600">
                    <Bookmark className="w-3 h-3" />
                    <span className="text-xs font-semibold tracking-widest hidden md:inline">SAVED</span>
                </button>
                <button className="flex items-center space-x-2 py-4 text-gray-400 hover:text-gray-600">
                    <SquareUser className="w-3 h-3" />
                    <span className="text-xs font-semibold tracking-widest hidden md:inline">TAGGED</span>
                </button>
            </div>
        </div>
    );
}
