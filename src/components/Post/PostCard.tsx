'use client';

import { Post } from '@/utils/mockData';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PostCard({ data }: { data: Post }) {
    const [liked, setLiked] = useState(data.isLiked || false);
    const [likeCount, setLikeCount] = useState(data.likes);
    const [showHeartOverlay, setShowHeartOverlay] = useState(false);

    const toggleLike = () => {
        if (liked) {
            setLikeCount(prev => prev - 1);
        } else {
            setLikeCount(prev => prev + 1);
        }
        setLiked(!liked);
    };

    const handleDoubleClick = () => {
        if (!liked) {
            setLiked(true);
            setLikeCount(prev => prev + 1);
        }
        setShowHeartOverlay(true);
        setTimeout(() => setShowHeartOverlay(false), 1000);
    };

    return (
        <div className="bg-white border border-gray-200 rounded-lg mb-4 text-sm">
            {/* Header */}
            <div className="flex items-center justify-between p-3">
                <div className="flex items-center space-x-3">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-offset-2 ring-pink-500 cursor-pointer">
                        <Image src={data.user.avatar} alt={data.user.username} fill className="object-cover" />
                    </div>
                    <span className="font-semibold cursor-pointer hover:underline text-black">{data.user.username}</span>
                    <span className="text-gray-400 text-xs">• {data.timestamp}</span>
                </div>
                <button>
                    <MoreHorizontal className="w-5 h-5 text-black" />
                </button>
            </div>

            {/* Image */}
            <div
                className="relative w-full aspect-square bg-black overflow-hidden cursor-pointer"
                onDoubleClick={handleDoubleClick}
            >
                <Image src={data.imageUrl} alt="Post content" fill className="object-cover" />

                {/* Heart Overlay Animation */}
                <AnimatePresence>
                    {showHeartOverlay && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1.2 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="absolute inset-0 flex items-center justify-center pointer-events-none"
                        >
                            <Heart className="w-24 h-24 text-white fill-white drop-shadow-lg" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Actions */}
            <div className="p-3">
                <div className="flex items-center justify-between mb-3 text-black">
                    <div className="flex items-center space-x-4">
                        <button onClick={toggleLike} className="hover:opacity-60 transition-opacity">
                            <Heart
                                className={`w-6 h-6 transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-black'}`}
                            />
                        </button>
                        <button className="hover:opacity-60 transition-opacity">
                            <MessageCircle className="w-6 h-6" />
                        </button>
                        <button className="hover:opacity-60 transition-opacity">
                            <Send className="w-6 h-6" />
                        </button>
                    </div>
                    <button className="hover:opacity-60 transition-opacity">
                        <Bookmark className="w-6 h-6" />
                    </button>
                </div>

                {/* Likes */}
                <p className="font-bold mb-1 text-black">{likeCount.toLocaleString()} likes</p>

                {/* Caption */}
                <div className="mb-1 text-black">
                    <span className="font-bold mr-2 hover:underline cursor-pointer">{data.user.username}</span>
                    <span>{data.caption}</span>
                </div>

                {/* Comments */}
                {data.comments > 0 && (
                    <button className="text-gray-500 text-sm mb-1">View all {data.comments} comments</button>
                )}

                {/* Add Comment */}
                <div className="flex items-center mt-2 border-t pt-3">
                    <input
                        type="text"
                        placeholder="Add a comment..."
                        className="w-full text-sm outline-none text-black placeholder-gray-500"
                    />
                    <button className="text-blue-500 font-semibold text-xs ml-2 hover:text-blue-700">Post</button>
                </div>
            </div>
        </div>
    );
}
