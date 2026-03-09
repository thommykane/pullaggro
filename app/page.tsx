import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        padding: "2rem 1.5rem",
        textAlign: "center",
        maxWidth: "900px",
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      <h1 style={{ marginBottom: "0.5rem", color: "var(--neon-blue-bright)" }}>
        Welcome to Pull Aggro
      </h1>
      <p style={{ color: "var(--neon-blue-dim)", marginBottom: "2rem" }}>
        Gaming · News · Community · Discussion
      </p>

      <div
        className="glass-panel"
        style={{
          border: "2px solid var(--neon-blue)",
          borderRadius: "12px",
          padding: "2rem 2.5rem",
          marginBottom: "2rem",
          textAlign: "left",
          background: "var(--glass-dark)",
          boxShadow:
            "0 0 20px rgba(0, 212, 255, 0.2), 0 0 40px rgba(0, 212, 255, 0.1), inset 0 0 60px rgba(0, 212, 255, 0.02)",
        }}
      >
        <h2
          style={{
            fontWeight: 700,
            textDecoration: "underline",
            marginBottom: "1rem",
            color: "var(--neon-blue-bright)",
            fontSize: "1.35rem",
          }}
        >
          Welcome
        </h2>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7, color: "#fff" }}>
          Your home for gaming news, discussions, and community.
        </p>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7, color: "#fff" }}>
          Pull Aggro is built for players who want to stay on top of the latest
          news, share opinions, and connect with others who love RPGs, MMORPGs,
          shooters, strategy games, and more.
        </p>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7, color: "#fff" }}>
          Browse categories by genre, vote on posts, follow your favorite boards,
          and build your feed around what matters to you.
        </p>

        <h2
          style={{
            fontWeight: 700,
            textDecoration: "underline",
            marginBottom: "1rem",
            color: "var(--neon-blue-bright)",
            fontSize: "1.35rem",
          }}
        >
          How to Use Pull Aggro
        </h2>

        <p style={{ marginBottom: "0.5rem", lineHeight: 1.7, color: "#fff" }}>
          <strong>1. Create Your Account</strong>
        </p>
        <p style={{ marginBottom: "1.25rem", lineHeight: 1.7, color: "#fff", paddingLeft: "1rem" }}>
          Sign up and set up your profile. Once you&apos;re in, the full community opens up.
        </p>

        <p style={{ marginBottom: "0.5rem", lineHeight: 1.7, color: "#fff" }}>
          <strong>2. Explore Categories</strong>
        </p>
        <p style={{ marginBottom: "1.25rem", lineHeight: 1.7, color: "#fff", paddingLeft: "1rem" }}>
          Use the sidebar to browse Latest (news, videos, trending) and Community
          boards by genre: RPG, MMORPG, Shooter, Action &amp; Adventure, Strategy,
          Simulation, Survival, Sports, Racing, Fighting, and Indie Games.
        </p>

        <p style={{ marginBottom: "0.5rem", lineHeight: 1.7, color: "#fff" }}>
          <strong>3. Follow &amp; Post</strong>
        </p>
        <p style={{ marginBottom: "1.25rem", lineHeight: 1.7, color: "#fff", paddingLeft: "1rem" }}>
          Follow categories you care about, create posts, and vote on content.
          Community feedback determines visibility.
        </p>

        <div style={{ textAlign: "center" }}>
          <Link
            href="/register"
            style={{
              display: "inline-block",
              padding: "0.75rem 2rem",
              background: "var(--neon-blue)",
              border: "1px solid var(--neon-blue-bright)",
              borderRadius: "8px",
              color: "#000",
              fontWeight: 700,
              fontSize: "1rem",
              textDecoration: "none",
            }}
          >
            Join
          </Link>
        </div>
      </div>
    </main>
  );
}
