import type { Metadata } from "next";
import ComingSoonPage from "@/components/sections/coming-soon-page";

export const metadata: Metadata = {
  title: "Studio — Coming Soon | SLMN",
  description: "The studio page is coming soon.",
};

export default function StudioPage() {
  return <ComingSoonPage section="studio" />;
}
