import BrandMark from "../components/BrandMark";

type AccessResolvingViewProps = {
  title?: string;
  message?: string;
};

export default function AccessResolvingView({
  title = "Resolving dashboard access",
  message = "Checking your sign-in and authorization state...",
}: AccessResolvingViewProps) {
  return (
    <main id="app-shell" className="page-shell">
      <section className="panel hero-panel">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
          <BrandMark size={36} />
          <p className="eyebrow" style={{ margin: 0 }}>
            HelloFirebase
          </p>
        </div>
        <h1 id="app-title">{title}</h1>
        <p>{message}</p>
      </section>
    </main>
  );
}
