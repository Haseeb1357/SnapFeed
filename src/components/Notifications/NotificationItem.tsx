'use client';

import { Notification } from '@/utils/mockData';
import Image from 'next/image';

interface NotificationItemProps {
    notification: Notification;
}

export default function NotificationItem({ notification }: NotificationItemProps) {
    const { type, user, postImage, time } = notification;

    return (
        <div className="flex items-center justify-between py-3">
            <div className="flex items-center space-x-3">
                {/* User Avatar */}
                <div className="w-11 h-11 rounded-full relative overflow-hidden flex-shrink-0">
                    <Image src={user.avatar} alt={user.username} fill className="object-cover" />
                </div>

                {/* Text */}
                <div className="text-sm">
                    <span className="font-semibold">{user.username}</span>
                    {' '}
                    <span className="text-black">
                        {type === 'like' && 'liked your photo.'}
                        {type === 'comment' && 'commented: "Great shot!"'}
                        {type === 'follow' && 'started following you.'}
                    </span>
                    <span className="text-gray-400 ml-1.5">{time}</span>
                </div>
            </div>

            {/* Action / Content */}
            <div className="ml-4">
                {type === 'follow' ? (
                    <button className="bg-blue-500 text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-blue-600">
                        Follow
                    </button>
                ) : postImage ? (
                    <div className="w-11 h-11 relative rounded overflow-hidden">
                        <Image src={postImage} alt="Post" fill className="object-cover" />
                    </div>
                ) : null}
            </div>
        </div>
    );
}
