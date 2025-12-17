'use client';

import PostGrid from '@/components/Profile/PostGrid';
import ProfileHeader from '@/components/Profile/ProfileHeader';
import ProfileTabs from '@/components/Profile/ProfileTabs';
import { useFeed } from '@/context/FeedContext';
import { User, USERS } from '@/utils/mockData';

export default function ProfilePage() {
    const { posts } = useFeed();

    // In a real app, we would fetch user by ID/Username from URL
    // For now, we mock the "current user"
    const currentUser: User = {
        id: 'current_user',
        username: 'current_user',
        name: 'Antigravity Agent',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
        hasStory: false
    };

    // Filter posts for this user (including ones we just created in UI)
    const userPosts = posts.filter(post => post.user.username === currentUser.username);

    // If no posts yet, show some mock posts for the "current_user" to make it look populated for demo?
    // Or just show created ones. Let's start with created ones + maybe one static one if empty.
    // Actually, let's filter specifically for 'current_user' which we use in CreatePostModal.

    return (
        <div className="md:px-4 py-8">
            <ProfileHeader user={currentUser} postsCount={userPosts.length} />
            <ProfileTabs />
            <PostGrid posts={userPosts} />
        </div>
    );
}
