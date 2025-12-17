'use client';

import { useUI } from '@/context/UIContext';
import { useFeed } from '@/context/FeedContext';
import { X, Image as ImageIcon, ArrowLeft } from 'lucide-react';
import { ChangeEvent, useState, useRef } from 'react';
import Image from 'next/image';

export default function CreatePostModal() {
    const { isCreateModalOpen, closeCreateModal } = useUI();
    const { addPost } = useFeed();

    const [step, setStep] = useState<1 | 2>(1);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [caption, setCaption] = useState('');
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (!isCreateModalOpen) return null;

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            setStep(2);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            setStep(2);
        }
    };

    const handleShare = () => {
        if (!selectedFile || !previewUrl) return;
        setLoading(true);

        // Simulate API upload delay
        setTimeout(() => {
            const newPost = {
                id: Date.now().toString(),
                user: {
                    id: 'current_user',
                    username: 'current_user', // Matching sidebar mock
                    name: 'Antigravity Agent',
                    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', // Reusing seed
                    hasStory: false,
                },
                imageUrl: previewUrl, // In real app, this would be the uploaded S3 URL
                caption: caption,
                likes: 0,
                comments: 0,
                timestamp: 'Just now',
            };

            addPost(newPost);
            setLoading(false);
            handleClose();
        }, 1500);
    };

    const handleClose = () => {
        closeCreateModal();
        setStep(1);
        setSelectedFile(null);
        setPreviewUrl(null);
        setCaption('');
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <button onClick={handleClose} className="absolute top-4 right-4 text-white">
                <X className="w-8 h-8" />
            </button>

            <div className="bg-white rounded-xl overflow-hidden w-full max-w-3xl aspect-[1.5/1] flex flex-col md:flex-row h-[70vh] md:h-auto animate-in fade-in zoom-in duration-200">
                {/* Header (Mobile mostly, but kept for structure) */}
                <div className="md:hidden flex items-center justify-between border-b p-3">
                    {step === 2 && <button onClick={() => setStep(1)}><ArrowLeft className="w-6 h-6" /></button>}
                    <span className="font-semibold">Create new post</span>
                    {step === 2 ? (
                        <button onClick={handleShare} className="text-blue-500 font-semibold">{loading ? 'Sharing...' : 'Share'}</button>
                    ) : (
                        <div className="w-6"></div>
                    )}
                </div>

                {/* Left Side: Image / Upload Area */}
                <div
                    className={`bg-white flex flex-col items-center justify-center relative ${step === 2 ? 'w-full md:w-2/3 border-r' : 'w-full h-full'}`}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                >
                    {step === 1 ? (
                        <div className="flex flex-col items-center space-y-4 p-8 text-center h-full justify-center">
                            <ImageIcon className="w-20 h-20 text-gray-800" />
                            <p className="text-xl font-light">Drag photos and videos here</p>
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="bg-blue-500 text-white px-4 py-1.5 rounded-md font-semibold text-sm"
                            >
                                Select from computer
                            </button>
                            <input
                                type="file"
                                ref={fileInputRef}
                                hidden
                                accept="image/*,video/*"
                                onChange={handleFileChange}
                            />
                        </div>
                    ) : (
                        <div className="relative w-full h-full">
                            {/* Desktop Header for Step 2 left side (optional, maybe clearer without) */}
                            {previewUrl && (
                                <Image src={previewUrl} alt="Preview" fill className="object-cover" />
                            )}
                            <button onClick={() => setStep(1)} className="absolute top-4 left-4 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 md:hidden">
                                <ArrowLeft className="w-5 h-5" />
                            </button>
                        </div>
                    )}
                </div>

                {/* Right Side: Caption (Only valid in Step 2 for Desktop, or full modal for Mobile usually) */}
                {step === 2 && (
                    <div className="w-full md:w-1/3 flex flex-col bg-white">
                        <div className="hidden md:flex items-center justify-between border-b p-3">
                            <button onClick={() => setStep(1)} className="text-gray-700">Back</button>
                            <span className="font-semibold">Create new post</span>
                            <button onClick={handleShare} className="text-blue-500 font-semibold hover:text-blue-700 disabled:opacity-50" disabled={loading}>
                                {loading ? 'Sharing...' : 'Share'}
                            </button>
                        </div>

                        <div className="p-4 flex-grow flex flex-col">
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-fuchsia-600"></div>
                                <span className="font-semibold text-sm">current_user</span>
                            </div>
                            <textarea
                                className="w-full h-full resize-none outline-none text-sm placeholder-gray-400"
                                placeholder="Write a caption..."
                                value={caption}
                                onChange={(e) => setCaption(e.target.value)}
                                maxLength={2200}
                            ></textarea>
                            <div className="text-gray-400 text-xs text-right border-t pt-2">
                                {caption.length}/2,200
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
