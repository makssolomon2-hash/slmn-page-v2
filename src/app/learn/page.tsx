import type { Metadata } from "next";
import ComingSoonPage from "@/components/sections/coming-soon-page";

export const metadata: Metadata = {
  title: "Learn — Coming Soon | SLMN",
  description: "The learning library is coming soon.",
};

export default function LearnPage() {
  return <ComingSoonPage section="learn" />;
}
