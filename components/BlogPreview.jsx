import Link from "next/link";

const posts = [
  {
    title: "How to Build a Consistent Learning Habit",
    excerpt: "A practical routine to stay consistent and make measurable progress every week.",
    date: "April 10, 2026",
  },
  {
    title: "Top Skills Employers Expect in 2026",
    excerpt: "A focused breakdown of technical and professional skills companies value most.",
    date: "March 25, 2026",
  },
  {
    title: "From Beginner to Job-Ready: A 90-Day Plan",
    excerpt: "A realistic roadmap to move from fundamentals to portfolio-ready projects.",
    date: "March 08, 2026",
  },
];

export default function BlogPreview() {
  return (
    <section id="resources" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">Latest from Nexus Resources</h2>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-600">
            Practical guides and insights to help you learn smarter and progress faster.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.title}
              className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="h-40 bg-neutral-100" />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">{post.date}</p>
                <h3 className="mt-3 text-lg font-semibold text-neutral-900">{post.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{post.excerpt}</p>
                <Link href="#" className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700">
                  Read article
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
