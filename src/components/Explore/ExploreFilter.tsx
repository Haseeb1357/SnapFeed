'use client';

import { Search } from 'lucide-react';

const CATEGORIES = [
    "For You", "Nature", "Travel", "Architecture",
    "Technology", "Art", "Food", "Decor",
    "Fashion", "Music", "Sports"
];

export default function ExploreFilter() {
    return (
        <div className="flex flex-col space-y-4 mb-6">
            {/* Mobile Search Bar (Visible only on small screens) */}
            <div className="md:hidden relative mx-4 mt-2">
                <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                <input
                    type="text"
                    placeholder="Search"
                    className="w-full bg-gray-100 rounded-md py-2 pl-10 pr-4 text-sm focus:outline-none"
                />
            </div>

            {/* Categories Chips */}
            <div className="flex overflow-x-auto no-scrollbar space-x-2 px-4 pb-2">
                {CATEGORIES.map((cat, index) => (
                    <button
                        key={cat}
                        className={`whitespace-nowrap px-5 py-1.5 rounded-lg text-sm font-semibold border transition-colors
                ${index === 0 ? 'bg-black text-white border-black' : 'bg-white text-black border-gray-300 hover:bg-gray-100'}
            `}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
    );
}
