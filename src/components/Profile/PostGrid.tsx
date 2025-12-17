'use client';

import { Post } from '@/utils/mockData';
import { Heart, MessageCircle } from 'lucide-react';
import Image from 'next/image';

export default function PostGrid({ posts }: { posts: Post[] }) {
    if (posts.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 border-2 border-black rounded-full mb-4 flex items-center justify-center">
                    <div className="w-14 h-14 bg-black rounded-full opacity-10"></div>
                </div>
                <h1 className="text-2xl font-bold">Share Photos</h1>
                <p className="text-sm text-gray-500 mt-2">When you share photos, they will appear on your profile.</p>
                <button className="text-blue-500 font-semibold text-sm mt-4">Share your first photo</button>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-3 gap-1 md:gap-8">
            {posts.map((post) => (
                <div key={post.id} className="relative aspect-square group cursor-pointer">
                    <Image
                        src={post.imageUrl}
                        alt={post.caption}
                        fill
                        className="object-cover"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/30 hidden group-hover:flex items-center justify-center space-x-6">
                        <div className="flex items-center text-white font-bold space-x-1">
                            <Heart className="w-6 h-6 fill-white" />
                            <span>{post.likes}</span>
                        </div>
                        <div className="flex items-center text-white font-bold space-x-1">
                            <MessageCircle className="w-6 h-6 fill-white" />
                            <span>{post.comments}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
