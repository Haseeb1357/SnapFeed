import Feed from "@/components/Feed/Feed";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SnapFeed",
  description: "A fast and responsive Instagram clone",
};

export default function Home() {
  return (
    <Feed />
  );
}
