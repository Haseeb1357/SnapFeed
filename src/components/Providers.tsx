'use client';

import { FeedProvider } from '@/context/FeedContext';
import { UIProvider } from '@/context/UIContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import CreatePostModal from '@/components/Post/CreatePostModal';

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <ThemeProvider>
                <UIProvider>
                    <FeedProvider>
                        {children}
                        <CreatePostModal />
                    </FeedProvider>
                </UIProvider>
            </ThemeProvider>
        </AuthProvider>
    );
}
