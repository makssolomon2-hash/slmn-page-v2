import type { Metadata } from "next";
import ComingSoonPage from "@/components/sections/coming-soon-page";

export const metadata: Metadata = {
  title: "Music — Coming Soon | SLMN",
  description: "The music page is coming soon.",
};

export default function MusicPage() {
  return <ComingSoonPage section="music" />;
}
