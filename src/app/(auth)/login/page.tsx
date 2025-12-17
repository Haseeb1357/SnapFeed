import LoginForm from "@/components/Auth/LoginForm";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Login • SnapFeed",
    description: "Login to SnapFeed",
};

export default function LoginPage() {
    return (
        <>
            <LoginForm />
            <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                    Don't have an account?{" "}
                    <Link href="/signup" className="font-semibold text-blue-500">
                        Sign up
                    </Link>
                </p>
            </div>
        </>
    );
}
