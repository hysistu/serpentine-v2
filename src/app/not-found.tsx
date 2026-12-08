export default function NotFound() {
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", padding: "2rem" }}>
      <div>
        <h1>SERPENTINE</h1>
        <p>Kjo faqe s’u gjet. / This page was not found.</p>
        <p>
          <a href="/sq">Shqip</a>
          {" · "}
          <a href="/en">English</a>
        </p>
      </div>
    </main>
  );
}
