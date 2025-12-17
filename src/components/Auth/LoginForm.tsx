'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function LoginForm() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!username || !password) return;

        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            login(username);
            setLoading(false);
        }, 1000);
    };

    return (
        <form className="space-y-4" onSubmit={handleLogin}>
            <div>
                <input
                    type="text"
                    placeholder="Phone number, username, or email"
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

            <div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-1.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                    {loading ? 'Logging in...' : 'Log In'}
                </button>
            </div>

            {/* Divider */}
            <div className="flex items-center my-4">
                <div className="border-t border-gray-300 flex-grow"></div>
                <div className="px-4 text-xs font-semibold text-gray-400 uppercase">OR</div>
                <div className="border-t border-gray-300 flex-grow"></div>
            </div>

            <div className="text-center">
                <button type="button" className="text-sm font-semibold text-blue-900">
                    Log in with Facebook
                </button>
            </div>
            <div className="text-center mt-2">
                <Link href="/forgot-password">
                    <span className="text-xs text-blue-900">Forgot password?</span>
                </Link>
            </div>

        </form>
    );
}
