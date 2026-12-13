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
        backgroundColor: "#ffffff",
        color: "#111111",
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <iframe
        src="https://tally.so/embed/RWz8e9"
        title="स्वाध्याय Danii Oliver Niyama"
        loading="eager"
        style={{
          width: "100%",
          flex: 1,
          minHeight: 0,
          border: 0,
          display: "block",
        }}
      />

      <div
        style={{
          padding: "12px",
          textAlign: "center",
          fontSize: "14px",
        }}
      >
        <a
          href="https://tally.so/r/RWz8e9"
          style={{
            color: "#333333",
            textDecoration: "underline",
          }}
        >
          Open Niyama directly
        </a>
      </div>
    </main>
  );
}
