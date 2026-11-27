import type { Metadata } from "next";
import ComingSoonPage from "@/components/sections/coming-soon-page";

export const metadata: Metadata = {
  title: "Development — Coming Soon | SLMN",
  description: "The development portfolio is coming soon.",
};

export default function DevelopmentPage() {
  return <ComingSoonPage section="development" />;
}
