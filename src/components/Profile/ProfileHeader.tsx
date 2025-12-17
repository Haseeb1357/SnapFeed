'use client';

import { User } from '@/utils/mockData';
import { Settings, Plus } from 'lucide-react';

interface ProfileHeaderProps {
    user: User;
    postsCount: number;
}

export default function ProfileHeader({ user, postsCount }: ProfileHeaderProps) {
    return (
        <header className="flex flex-col md:flex-row items-center md:items-start md:space-x-24 mb-10 px-4 md:px-0">
            {/* Avatar */}
            <div className="flex-shrink-0 mb-6 md:mb-0">
                <div className="w-20 h-20 md:w-36 md:h-36 rounded-full bg-gradient-to-tr from-yellow-400 to-fuchsia-600 p-1 cursor-pointer">
                    <div className="w-full h-full rounded-full bg-white p-1">
                        <img
                            src={user.avatar}
                            alt={user.username}
                            className="w-full h-full rounded-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Info */}
            <div className="flex flex-col flex-grow items-center md:items-start text-center md:text-left">
                {/* Top Row: Username & Buttons */}
                <div className="flex flex-col md:flex-row items-center mb-4 space-y-3 md:space-y-0 md:space-x-4">
                    <h2 className="text-xl font-light text-black">{user.username}</h2>
                    <div className="flex space-x-2">
                        <button className="bg-gray-100 px-4 py-1.5 rounded-md text-sm font-semibold text-black hover:bg-gray-200">
                            Edit profile
                        </button>
                        <button className="bg-gray-100 px-4 py-1.5 rounded-md text-sm font-semibold text-black hover:bg-gray-200">
                            View archive
                        </button>
                        <button className="p-1.5 text-black hover:bg-gray-100 rounded-full">
                            <Settings className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="flex space-x-8 md:space-x-10 mb-4 text-black">
                    <div><span className="font-semibold">{postsCount}</span> posts</div>
                    <div><span className="font-semibold">348</span> followers</div>
                    <div><span className="font-semibold">192</span> following</div>
                </div>

                {/* Bio Row */}
                <div className="hidden md:block">
                    <div className="font-semibold text-black">{user.name}</div>
                    <div className="text-black">
                        Digital Creator 📸<br />
                        Building the future of AI agents with Google Deepmind.<br />
                        <span className="text-blue-900 font-semibold cursor-pointer">bit.ly/antigravity</span>
                    </div>
                </div>

                {/* Mobile Bio */}
                <div className="md:hidden text-sm mt-3">
                    <div className="font-semibold text-black">{user.name}</div>
                    <div className="text-black">Digital Creator 📸</div>
                </div>
            </div>
        </header>
    );
}
