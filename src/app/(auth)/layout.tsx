import AuthLayout from "@/components/Auth/AuthLayout";

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <AuthLayout>{children}</AuthLayout>;
}
