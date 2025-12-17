'use client';

import Link from 'next/link';

export default function Sidebar() {
    const suggestions = [
        { username: 'photography_lover', subtitle: 'New to Instagram', id: 1 },
        { username: 'travel_diaries', subtitle: 'Followed by user1 + 2 more', id: 2 },
        { username: 'foodie_heaven', subtitle: 'Suggested for you', id: 3 },
        { username: 'tech_insider', subtitle: 'Followed by dev_guru', id: 4 },
        { username: 'fitness_daily', subtitle: 'Follows you', id: 5 },
    ];

    return (
        <div className="w-80 mt-8 text-sm">
            {/* Current User */}
            <div className="flex items-center justify-between mb-6">
                <Link href="/profile" className="flex items-center">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-yellow-400 to-fuchsia-600 mr-4"></div>
                    <div>
                        <p className="font-bold text-black">current_user</p>
                        <p className="text-gray-500">Antigravity Agent</p>
                    </div>
                </Link>
                <button className="text-blue-500 font-semibold text-xs">Switch</button>
            </div>

            {/* Suggestions Header */}
            <div className="flex items-center justify-between mb-4">
                <p className="text-gray-500 font-semibold">Suggestions For You</p>
                <button className="text-black font-semibold text-xs">See All</button>
            </div>

            {/* Suggestions List */}
            <div className="space-y-4">
                {suggestions.map((user) => (
                    <div key={user.id} className="flex items-center justify-between">
                        <div className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-gray-200 mr-3"></div>
                            <div>
                                <p className="font-semibold text-black hover:underline cursor-pointer">{user.username}</p>
                                <p className="text-gray-400 text-xs truncate w-40">{user.subtitle}</p>
                            </div>
                        </div>
                        <button className="text-blue-500 text-xs font-semibold hover:text-blue-700">Follow</button>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="mt-8 text-xs text-gray-300 space-y-2">
                <p>About · Help · Press · API · Jobs · Privacy · Terms · Locations · Language</p>
                <p>© 2024 SNAPFEED FROM ANTIGRAVITY</p>
            </div>
        </div>
    );
}
