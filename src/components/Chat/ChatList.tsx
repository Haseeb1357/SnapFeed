'use client';

import { Conversation } from '@/utils/mockData';
import Image from 'next/image';

interface ChatListProps {
    conversations: Conversation[];
    activeId: string | null;
    onSelect: (id: string) => void;
}

export default function ChatList({ conversations, activeId, onSelect }: ChatListProps) {
    return (
        <div className="flex flex-col h-full overflow-y-auto border-r border-gray-200 w-full md:w-1/3 lg:w-1/4 bg-white">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                <h2 className="font-bold text-xl flex items-center">
                    current_user
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </h2>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
            </div>

            <div className="flex-1 overflow-y-auto">
                {conversations.map((conv) => (
                    <div
                        key={conv.id}
                        onClick={() => onSelect(conv.id)}
                        className={`flex items-center px-4 py-3 cursor-pointer hover:bg-gray-50 ${activeId === conv.id ? 'bg-gray-100' : ''}`}
                    >
                        <div className="w-12 h-12 relative rounded-full flex-shrink-0 mr-3">
                            <Image src={conv.user.avatar} alt={conv.user.username} fill className="rounded-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="font-semibold text-sm truncate">{conv.user.name}</div>
                            <div className={`text-sm truncate ${conv.unreadCount ? 'font-bold text-black' : 'text-gray-500'}`}>
                                {conv.lastMessage}
                            </div>
                        </div>
                        {conv.unreadCount && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full ml-2"></div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
