import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Nexus gave me a clear learning path and practical projects that helped me switch careers in under six months.",
    name: "Aarav Mehta",
    role: "Frontend Developer",
  },
  {
    quote:
      "The course quality is consistently strong, and the platform is simple enough to stay focused on learning.",
    name: "Maya Joseph",
    role: "Product Analyst",
  },
  {
    quote:
      "I used Nexus with my team for upskilling. The progress tracking and support made adoption effortless.",
    name: "Rohan Kapoor",
    role: "Engineering Manager",
  },
];

function Stars() {
  return (
    <div className="mb-4 flex items-center gap-1 text-blue-600">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={16} fill="currentColor" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-neutral-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">Loved by Learners and Teams</h2>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-600">
            Real stories from students and professionals building skills with Nexus.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <Stars />
              <p className="text-sm leading-7 text-neutral-700">"{item.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                  {item.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">{item.name}</p>
                  <p className="text-sm text-neutral-500">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
