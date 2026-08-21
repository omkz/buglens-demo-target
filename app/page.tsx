import Link from "next/link";

export default function HomePage() {
  return (
    <main className="card">
      <h1>BugLens Store</h1>
      <p>A small checkout flow for testing.</p>
      <Link className="button" href="/cart">
        Open Cart
      </Link>
    </main>
  );
}
