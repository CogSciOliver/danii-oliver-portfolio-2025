
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "स्वाध्याय | Evidence of My Discipline",
  description: "Daily practice, self-study and reflection.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NiyamaPage() {
  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "rgba(255, 255, 255, 0.2);",
        height: "100dvh",
        bottom: "calc(80px + env(safe-area-inset-bottom, 0px))",
      }}
    >
      <iframe
        src="https://tally.so/r/RWz8e9?transparentBackground=1"
        title="स्वाध्याय Danii Oliver Niyama"
        style={{
          width: "100%",
          height: "100%",
          border: 0,
          display: "block",
        }}
      />
      <div>

      </div>
    </main>
  );
}
