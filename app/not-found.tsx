import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-shell flex min-h-screen flex-col items-start justify-center pt-24">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-hot">404</p>
      <h1 className="font-display text-5xl font-bold uppercase leading-none md:text-8xl">Page Not Found</h1>
      <p className="mt-6 max-w-xl text-base leading-8 text-white/62">
        This portfolio page is not available. Return to the selected works and keep exploring.
      </p>
      <Link
        href="/works"
        className="mt-9 rounded-full bg-hot px-7 py-4 text-sm font-bold uppercase text-white shadow-glow transition hover:scale-[1.03]"
      >
        View Works
      </Link>
    </main>
  );
}
