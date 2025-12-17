export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-sm space-y-4">
                {/* Card Container */}
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-200">
                    <div className="text-center mb-6">
                        <h1 className="text-4xl font-bold italic tracking-wider mb-8">SnapFeed</h1>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
