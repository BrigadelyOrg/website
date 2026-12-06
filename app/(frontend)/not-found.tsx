import Link from "next/link";

/** 404 page for the marketing site and blog, rendered inside the site Header and Footer. */
export default function NotFound() {
  return (
    <main>
      <section className="bg-[#F5F5F5] px-6 pb-24 pt-40 md:pb-32 lg:pt-44">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-primary-dark">
            404
          </p>
          <h1 className="mt-6 font-sans text-5xl font-bold leading-[1.1] tracking-[-0.01em] text-[#0A0A0A] md:text-6xl">
            This page could not be <span className="text-[#0a8754]">found.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md font-sans text-lg leading-relaxed text-gray-600">
            The link may be broken, or the page may have moved.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-lg bg-[#0a8754] px-5 py-3 font-sans text-[15px] font-semibold text-white transition duration-200 hover:bg-[#076b43]"
            >
              Go to the home page
            </Link>
            <Link
              href="/blog"
              className="rounded-lg border border-[#0A0A0A]/20 px-5 py-3 font-sans text-[15px] font-semibold text-[#0A0A0A] transition duration-200 hover:border-[#0A0A0A]/50"
            >
              Read the blog
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
