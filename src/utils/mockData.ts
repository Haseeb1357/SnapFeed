export interface User {
    id: string;
    username: string;
    name: string;
    avatar: string;
    hasStory: boolean;
}

export interface Post {
    id: string;
    user: User;
    imageUrl: string;
    caption: string;
    likes: number;
    comments: number;
    timestamp: string;
    isLiked?: boolean;
}

export const USERS: User[] = [
    { id: '1', username: 'nature_explorer', name: 'Nature Explorer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', hasStory: true },
    { id: '2', username: 'urban_life', name: 'Urban Life', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka', hasStory: true },
    { id: '3', username: 'tech_geek', name: 'Tech Geek', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zack', hasStory: false },
    { id: '4', username: 'art_gallery', name: 'Art Gallery', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Milo', hasStory: true },
    { id: '5', username: 'foodie_central', name: 'Foodie Central', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Liliana', hasStory: true },
    { id: '6', username: 'fitness_guru', name: 'Fitness Guru', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sky', hasStory: false },
    { id: '7', username: 'travel_bug', name: 'Travel Bug', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eden', hasStory: true },
    { id: '8', username: 'music_vibes', name: 'Music Vibes', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo', hasStory: true },
];

export const POSTS: Post[] = [
    {
        id: '101',
        user: USERS[0],
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=80',
        caption: 'Nothing beats a morning hike in the mountains! 🏔️ #nature #hiking #peace',
        likes: 1245,
        comments: 45,
        timestamp: '2 hours ago',
    },
    {
        id: '102',
        user: USERS[1],
        imageUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&auto=format&fit=crop&q=80',
        caption: 'City lights and late nights. 🌃✨ #urbanphotography #nightlife',
        likes: 890,
        comments: 23,
        timestamp: '5 hours ago',
    },
    {
        id: '103',
        user: USERS[4],
        imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80',
        caption: 'Best pizza in town! 🍕🤤 Who wants a slice?',
        likes: 2100,
        comments: 156,
        timestamp: '1 day ago',
    },
    {
        id: '104',
        user: USERS[2],
        imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
        caption: 'The future is now. AI is changing everything 🤖💡 #technology #innovation',
        likes: 567,
        comments: 34,
        timestamp: '1 day ago',
    },
    {
        id: '105',
        user: USERS[3],
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&auto=format&fit=crop&q=80',
        caption: 'New abstract piece finished! What do you think? 🎨 #art #abstract #creativity',
        likes: 423,
        comments: 28,
        timestamp: '2 days ago',
    },
    {
        id: '106',
        user: USERS[5],
        imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop&q=80',
        caption: 'No pain, no gain! 💪🔥 #fitness #motivation #workout',
        likes: 892,
        comments: 67,
        timestamp: '2 days ago',
    },
    {
        id: '107',
        user: USERS[6],
        imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop&q=80',
        caption: 'Lost in paradise 🌴🌊 #travel #beach #wanderlust',
        likes: 1834,
        comments: 91,
        timestamp: '3 days ago',
    },
    {
        id: '108',
        user: USERS[7],
        imageUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&auto=format&fit=crop&q=80',
        caption: 'Music is life 🎵🎧 Drop your favorite song! #music #vibes',
        likes: 756,
        comments: 112,
        timestamp: '3 days ago',
    },
];
export interface Notification {
    id: string;
    type: 'like' | 'comment' | 'follow';
    user: User;
    postImage?: string;
    time: string;
    read: boolean;
}

export const NOTIFICATIONS: Notification[] = [
    {
        id: '1',
        type: 'like',
        user: USERS[1],
        postImage: 'https://images.unsplash.com/photo-1501854140884-074bf6f243e4?w=800&auto=format&fit=crop&q=60',
        time: '2h',
        read: false,
    },
    {
        id: '2',
        type: 'comment',
        user: USERS[2],
        postImage: 'https://images.unsplash.com/photo-1449824913929-49aa71156699?w=800&auto=format&fit=crop&q=60',
        time: '5h',
        read: true,
    },
    {
        id: '3',
        type: 'follow',
        user: USERS[3],
        time: '1d',
        read: true,
    },
    {
        id: '4',
        type: 'like',
        user: USERS[4],
        postImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=60',
        time: '2d',
        read: true,
    },
    {
        id: '5',
        type: 'follow',
        user: USERS[5],
        time: '3d',
        read: true,
    },
];

export interface Message {
    id: string;
    senderId: string;
    text: string;
    timestamp: string;
    isOwn: boolean;
}

export interface Conversation {
    id: string;
    user: User;
    lastMessage: string;
    unreadCount?: number;
    messages: Message[];
}

export const CONVERSATIONS: Conversation[] = [
    {
        id: '1',
        user: USERS[0], // nature_explorer
        lastMessage: 'The photos turned out great!',
        unreadCount: 2,
        messages: [
            { id: 'm1', senderId: '1', text: 'Hey! Did you see the hiking pics?', timestamp: '10:30 AM', isOwn: false },
            { id: 'm2', senderId: 'current_user', text: 'Yes! They look amazing.', timestamp: '10:32 AM', isOwn: true },
            { id: 'm3', senderId: '1', text: 'The photos turned out great!', timestamp: '10:33 AM', isOwn: false },
        ]
    },
    {
        id: '2',
        user: USERS[2], // tech_geek
        lastMessage: 'Did you check the new AI tool?',
        messages: [
            { id: 'm4', senderId: 'current_user', text: 'Yo, seen the new release?', timestamp: 'Yesterday', isOwn: true },
            { id: 'm5', senderId: '3', text: 'Did you check the new AI tool?', timestamp: 'Yesterday', isOwn: false },
        ]
    },
    {
        id: '3',
        user: USERS[4], // foodie_central
        lastMessage: 'See you at 7!',
        messages: [
            { id: 'm6', senderId: '5', text: 'Pizza tonight?', timestamp: 'Mon', isOwn: false },
            { id: 'm7', senderId: 'current_user', text: 'Absolutely.', timestamp: 'Mon', isOwn: true },
            { id: 'm8', senderId: '5', text: 'See you at 7!', timestamp: 'Mon', isOwn: false },
        ]
    }
];
