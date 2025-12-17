'use client';

import { USERS } from '@/utils/mockData';
import Image from 'next/image';

export default function Stories() {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4 overflow-x-auto scrollbar-hide">
            <div className="flex space-x-4">
                {/* Your Story */}
                <div className="flex flex-col items-center justify-center flex-shrink-0 cursor-pointer text-center space-y-1">
                    <div className="relative w-16 h-16 rounded-full border-2 border-white ring-2 ring-gray-200 p-0.5">
                        <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                            <span className="text-2xl font-bold text-gray-400">+</span>
                        </div>
                    </div>
                    <p className="text-xs truncate w-16 text-gray-500">Your Story</p>
                </div>

                {/* Other Users */}
                {USERS.map((user) => (
                    <div key={user.id} className="flex flex-col items-center justify-center flex-shrink-0 cursor-pointer text-center space-y-1 group">
                        <div className={`relative w-16 h-16 rounded-full border-2 border-white p-0.5 ${user.hasStory ? 'ring-2 ring-pink-500' : 'ring-1 ring-gray-200'}`}>
                            <div className="w-full h-full relative rounded-full overflow-hidden">
                                <Image
                                    src={user.avatar}
                                    alt={user.username}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-200"
                                />
                            </div>
                        </div>
                        <p className="text-xs truncate w-16 text-black">{user.username}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
