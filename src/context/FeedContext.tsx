'use client';

import { Post, POSTS } from '@/utils/mockData';
import { createContext, useContext, useState, ReactNode } from 'react';

interface FeedContextType {
    posts: Post[];
    addPost: (post: Post) => void;
}

const FeedContext = createContext<FeedContextType | undefined>(undefined);

export function FeedProvider({ children }: { children: ReactNode }) {
    const [posts, setPosts] = useState<Post[]>(POSTS);

    const addPost = (post: Post) => {
        setPosts((prev) => [post, ...prev]);
    };

    return (
        <FeedContext.Provider value={{ posts, addPost }}>
            {children}
        </FeedContext.Provider>
    );
}

export function useFeed() {
    const context = useContext(FeedContext);
    if (context === undefined) {
        throw new Error('useFeed must be used within a FeedProvider');
    }
    return context;
}
