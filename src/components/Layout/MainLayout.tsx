'use client';

import Navbar from '../Navbar/Navbar';
import Sidebar from '../Sidebar/Sidebar';

interface MainLayoutProps {
    children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
    return (
        <div className="bg-gray-50 min-h-screen">
            <Navbar />
            <main className="pt-16">
                <div className="container mx-auto max-w-5xl flex justify-center px-4 md:px-0">
                    {/* Main Feed Section */}
                    <div className="w-full max-w-xl md:mr-8 py-8">
                        {children}
                    </div>

                    {/* Sidebar Section (Desktop Only) */}
                    <div className="hidden lg:block w-80 py-8">
                        <div className="fixed w-80">
                            <Sidebar />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
