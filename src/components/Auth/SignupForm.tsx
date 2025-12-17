'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function SignupForm() {
    const [email, setEmail] = useState('');
    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !username || !password || !fullName) return;

        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            login(username);
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="space-y-4">
            <div className="text-center mb-4">
                <h2 className="text-gray-500 font-semibold text-sm">Sign up to see photos and videos from your friends.</h2>
                <button className="w-full mt-4 flex justify-center py-1.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 focus:outline-none">
                    Log in with Facebook
                </button>
            </div>

            <div className="flex items-center my-4">
                <div className="border-t border-gray-300 flex-grow"></div>
                <div className="px-4 text-xs font-semibold text-gray-400 uppercase">OR</div>
                <div className="border-t border-gray-300 flex-grow"></div>
            </div>

            <form className="space-y-2" onSubmit={handleSignup}>
                <div>
                    <input
                        type="email"
                        placeholder="Mobile Number or Email"
                        required
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-sm placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-gray-400 focus:border-gray-400 sm:text-xs bg-gray-50"
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Full Name"
                        required
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-sm placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-gray-400 focus:border-gray-400 sm:text-xs bg-gray-50"
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Username"
                        required
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-sm placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-gray-400 focus:border-gray-400 sm:text-xs bg-gray-50"
                    />
                </div>
                <div>
                    <input
                        type="password"
                        placeholder="Password"
                        required
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-sm placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-gray-400 focus:border-gray-400 sm:text-xs bg-gray-50"
                    />
                </div>

                <div className="text-xs text-gray-500 text-center my-4">
                    People who use our service may have uploaded your contact information to Instagram. <span className="font-semibold cursor-pointer">Learn More</span>
                    <br /><br />
                    By signing up, you agree to our <span className="font-semibold cursor-pointer">Terms</span> , <span className="font-semibold cursor-pointer">Privacy Policy</span> and <span className="font-semibold cursor-pointer">Cookies Policy</span> .
                </div>

                <div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex justify-center py-1.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                    >
                        {loading ? 'Signing up...' : 'Sign Up'}
                    </button>
                </div>
            </form>
        </div>
    );
}
