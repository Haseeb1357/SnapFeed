'use client';

import { Conversation, Message } from '@/utils/mockData';
import MessageBubble from './MessageBubble';
import { Info, Phone, Video, Send, Smile, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

interface ChatWindowProps {
    conversation: Conversation | null;
}

export default function ChatWindow({ conversation }: ChatWindowProps) {
    const [messages, setMessages] = useState<Message[]>(conversation?.messages || []);
    const [inputText, setInputText] = useState('');

    // Update local state when conversation changes
    if (conversation && messages !== conversation.messages) {
        // In a real app with useEffect, we'd sync this. 
        // For this simplified version, we'll force update or just use key prop in parent to reset state.
        // But let's just use the prop directly for rendering initial, and local state for new messages.
    }

    // Actually, better to just rely on parent key change to reset this component's state
    // So we assume 'messages' state is initialized fresh when component mounts for a new conv.

    const handleSend = () => {
        if (!inputText.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            senderId: 'current_user',
            text: inputText,
            timestamp: 'Just now',
            isOwn: true
        };

        setMessages([...messages, newMessage]);
        setInputText('');
    };

    if (!conversation) {
        return (
            <div className="hidden md:flex flex-1 items-center justify-center flex-col text-center p-8 bg-white">
                <div className="w-24 h-24 border-2 border-black rounded-full flex items-center justify-center mb-4">
                    <Send className="w-12 h-12" />
                </div>
                <h2 className="text-xl font-light mb-2">Your Messages</h2>
                <p className="text-gray-500 mb-4">Send private photos and messages to a friend or group.</p>
                <button className="bg-blue-500 text-white px-4 py-1.5 rounded-lg font-semibold hover:bg-blue-600">
                    Send message
                </button>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col h-full bg-white relative w-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100 flex-shrink-0">
                <div className="flex items-center space-x-3 cursor-pointer">
                    <div className="w-8 h-8 relative rounded-full">
                        <Image src={conversation.user.avatar} alt={conversation.user.username} fill className="rounded-full object-cover" />
                    </div>
                    <span className="font-semibold">{conversation.user.name}</span>
                </div>
                <div className="flex items-center space-x-4 text-black">
                    <Phone className="w-6 h-6 cursor-pointer" />
                    <Video className="w-6 h-6 cursor-pointer" />
                    <Info className="w-6 h-6 cursor-pointer" />
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 max-h-[calc(100vh-180px)]">
                {/* If we strictly use 'messages' state, we need to ensure it's seeded from props correctly */}
                {/* For simplicity in this mock, let's merge prop messages + any new ones, but strictly useState is easier if key changes */}
                {messages.map((msg) => (
                    <MessageBubble key={msg.id} message={msg} />
                ))}
            </div>

            {/* Footer */}
            <div className="p-4 flex-shrink-0">
                <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 bg-white">
                    <Smile className="w-6 h-6 text-black cursor-pointer mr-3" />
                    <input
                        type="text"
                        className="flex-1 text-sm outline-none"
                        placeholder="Message..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    {inputText.trim() ? (
                        <button onClick={handleSend} className="text-blue-500 font-semibold text-sm ml-3">Send</button>
                    ) : (
                        <ImageIcon className="w-6 h-6 text-black cursor-pointer ml-3" />
                    )}
                </div>
            </div>
        </div>
    );
}
