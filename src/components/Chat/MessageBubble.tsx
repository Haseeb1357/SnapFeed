'use client';

import { Message } from '@/utils/mockData';

interface MessageBubbleProps {
    message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
    const { isOwn, text, timestamp } = message;

    return (
        <div className={`flex w-full ${isOwn ? 'justify-end' : 'justify-start'} mb-4`}>
            <div
                className={`max-w-[70%] px-4 py-2 rounded-2xl relative group ${isOwn
                        ? 'bg-blue-500 text-white rounded-br-sm'
                        : 'bg-gray-100 text-black rounded-bl-sm'
                    }`}
            >
                <p className="text-sm">{text}</p>
                <span className={`text-[10px] absolute bottom-0 ${isOwn ? '-left-12' : '-right-12'} opacity-0 group-hover:opacity-100 text-gray-400 transition-opacity`}>
                    {timestamp}
                </span>
            </div>
        </div>
    );
}
