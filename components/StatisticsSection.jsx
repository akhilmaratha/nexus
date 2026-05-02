const stats = [
  { label: "Students", value: "50K+" },
  { label: "Courses", value: "1,000+" },
  { label: "Satisfaction", value: "98%" },
  { label: "Live Support", value: "24/7" },
];

export default function StatisticsSection() {
  return (
    <section className="border-y border-neutral-200 bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 sm:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="text-center">
            <p className="text-3xl font-bold text-neutral-900 sm:text-4xl">{item.value}</p>
            <p className="mt-2 text-sm font-medium text-neutral-600">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
