import MainLayout from "@/components/Layout/MainLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
    return <MainLayout>{children}</MainLayout>;
}
