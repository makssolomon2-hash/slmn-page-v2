import type { Metadata } from "next";
import ComingSoonPage from "@/components/sections/coming-soon-page";

export const metadata: Metadata = {
  title: "Video — Coming Soon | SLMN",
  description: "The video library is coming soon.",
};

export default function VideoPage() {
  return <ComingSoonPage section="video" />;
}
