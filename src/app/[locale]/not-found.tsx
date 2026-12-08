import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page wrap">
      <p className="kicker">SERPENTINE</p>
      <h1>Kjo faqe s’u gjet.</h1>
      <p className="lede">This page was not found.</p>
      <div className="actions">
        <Link className="button" href="/sq">
          Shqip
        </Link>
        <Link className="button quiet" href="/en">
          English
        </Link>
      </div>
    </div>
  );
}
