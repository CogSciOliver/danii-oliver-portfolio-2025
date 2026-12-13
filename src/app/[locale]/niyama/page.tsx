import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "स्वाध्याय | Evidence of My Discipline",
  description: "Daily practice, self-study and reflection.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NiyamaPage() {
  redirect("https://tally.so/r/RWz8e9");
}
