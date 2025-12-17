'use client';

import Stories from '../Stories/Stories';
import PostCard from '../Post/PostCard';
import { useFeed } from '@/context/FeedContext';

export default function Feed() {
    const { posts } = useFeed();

    return (
        <div className="w-full">
            <Stories />
            <div className="flex flex-col">
                {posts.map((post) => (
                    <PostCard key={post.id} data={post} />
                ))}
            </div>
            {/* Mock Infinite Scroll Loader */}
            <div className="flex justify-center py-4">
                <div className="w-6 h-6 border-2 border-gray-200 border-t-pink-500 rounded-full animate-spin"></div>
            </div>
        </div>
    );
}
