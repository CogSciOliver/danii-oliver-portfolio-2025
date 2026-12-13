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
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "24px",
        padding: "48px 24px",
        textAlign: "center",
      }}
    >
      <h1>स्वाध्याय</h1>
      <h2>Evidence of My Discipline</h2>

      <p>Daily practice, self-study and reflection.</p>

      <a
        href="https://tally.so/r/RWz8e9"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          backgroundColor: "#ffffff",
          color: "#111111",
          padding: "16px 32px",
          borderRadius: "12px",
          fontWeight: 600,
          textDecoration: "none",
        }}
      >
        Record My Practice
      </a>
    </main>
  );
}
