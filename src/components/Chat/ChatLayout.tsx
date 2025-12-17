'use client';

import { CONVERSATIONS } from '@/utils/mockData';
import ChatList from './ChatList';
import ChatWindow from './ChatWindow';
import { useState } from 'react';

export default function ChatLayout() {
    const [activeId, setActiveId] = useState<string | null>(null);

    const activeConversation = activeId
        ? CONVERSATIONS.find(c => c.id === activeId) || null
        : null;

    return (
        <div className="flex bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm h-[calc(100vh-120px)] mx-auto max-w-5xl">
            {/* 
        Responsive behavior:
        - Mobile: Show List if no activeId, else Window (with back button logic needed ideally, but simple toggle for now)
        - Desktop: Always show both
      */}
            <div className={`${activeId ? 'hidden md:flex' : 'flex'} w-full md:w-1/3 lg:w-1/4 h-full`}>
                <ChatList
                    conversations={CONVERSATIONS}
                    activeId={activeId}
                    onSelect={setActiveId}
                />
            </div>

            <div className={`${!activeId ? 'hidden md:flex' : 'flex'} w-full md:w-2/3 lg:w-3/4 h-full bg-white`}>
                {/* On mobile, we might want a back button in ChatWindow header to clear activeId, but ChatWindow is generic. 
              Ideally we pass a 'onBack' prop or handle it in specific mobile header wrapper.
              For MVP, let's just make ChatWindow accept 'onBack' and use it on mobile.
          */}
                {/* Note: ChatWindow didn't define onBack, let's just assume desktop/tablet usage primarily or add it later. 
              Actually, let's stick to the plan of a simple desktop layout that collapses. 
              If I select a chat on mobile, I need a way to go back.
              I will add a simple Back button wrapper here if mobile.
          */}
                {activeId && (
                    <div className="md:hidden absolute top-4 left-4 z-50">
                        <button onClick={() => setActiveId(null)} className="p-2 bg-gray-100 rounded-full">
                            Back
                        </button>
                    </div>
                )}
                <ChatWindow key={activeId} conversation={activeConversation} />
            </div>
        </div>
    );
}
