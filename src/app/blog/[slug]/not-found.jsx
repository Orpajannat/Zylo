import Link from "next/link";

export default function NotFound() {
  return (
    <main className="bg-[#F7FBFF] px-6 py-24 text-center text-[#173B57]">
      <p className="text-xs font-semibold uppercase tracking-widest text-sky-600">The Zylo journal</p>
      <h1 className="mt-5 text-4xl font-semibold tracking-tight">Article not found</h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500">This article isn’t available. Explore the journal to find your next read.</p>
      <Link href="/blog" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-sky-600 px-6 text-sm font-semibold text-white hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600">Back to the journal</Link>
    </main>
  );
}
