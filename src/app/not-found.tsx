import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap py-28 lg:py-40">
      <h1 className="display text-5xl">This page doesn’t exist</h1>
      <p className="mt-5 text-xl text-soft">
        The link may be old, or the address may have a typo.
      </p>
      <Link href="/" className="btn mt-8">
        Go to the homepage
      </Link>
    </main>
  );
}
