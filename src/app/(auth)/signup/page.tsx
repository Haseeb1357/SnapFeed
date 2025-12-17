import SignupForm from "@/components/Auth/SignupForm";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Signup • SnapFeed",
    description: "Sign up for SnapFeed",
};

export default function SignupPage() {
    return (
        <>
            <SignupForm />
            <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                    Have an account?{" "}
                    <Link href="/login" className="font-semibold text-blue-500">
                        Log in
                    </Link>
                </p>
            </div>
        </>
    );
}
