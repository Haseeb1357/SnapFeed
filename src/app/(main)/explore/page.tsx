'use client';

import ExploreFilter from '@/components/Explore/ExploreFilter';
import PostGrid from '@/components/Profile/PostGrid';
import { useFeed } from '@/context/FeedContext';

export default function ExplorePage() {
    const { posts } = useFeed();

    // In a real app, this would be a separate "Trending" API call.
    // For now, we'll just slice/shuffle the existing posts to "simulate" a discover feed
    // that might be different from the main feed. 
    // Let's just reverse them to make it look a bit different from home.
    const trendingPosts = [...posts].reverse();

    return (
        <div className="md:px-4 py-6 md:py-8 max-w-5xl mx-auto">
            <ExploreFilter />
            <div className="px-1 md:px-0 mt-4">
                <PostGrid posts={trendingPosts} />
            </div>
        </div>
    );
}
