import Link from "next/link";

export default function About() {
  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>About Us</h1>
      <p>We sell digital products worldwide.</p>
      <Link href="/">Go Back Home</Link>
    </main>
  );
}
