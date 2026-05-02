import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Beginner",
    price: "INR 799",
    period: "/month",
    features: ["Access to beginner tracks", "Weekly live sessions", "Community support"],
    cta: "Start Beginner",
  },
  {
    name: "Professional",
    price: "INR 1,999",
    period: "/month",
    features: ["Everything in Beginner", "Project reviews", "Career guidance", "Priority support"],
    cta: "Choose Professional",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Team onboarding", "Admin analytics", "Dedicated success manager", "Custom learning paths"],
    cta: "Talk to Sales",
  },
];

export default function PricingPlans() {
  return (
    <section id="pricing" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">Simple Pricing for Every Stage</h2>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-600">
            Choose a plan that matches your goals, from first steps to enterprise scale.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`rounded-xl border p-6 shadow-sm transition-shadow hover:shadow-md ${
                plan.highlighted
                  ? "border-blue-600 bg-blue-50/40"
                  : "border-neutral-200 bg-white"
              }`}
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">{plan.name}</p>
              <div className="mt-4 flex items-end gap-1">
                <p className="text-4xl font-bold text-neutral-900">{plan.price}</p>
                {plan.period && <p className="pb-1 text-neutral-500">{plan.period}</p>}
              </div>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-neutral-700">
                    <Check size={16} className="mt-0.5 text-blue-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/register"
                className={`mt-8 inline-block w-full rounded-lg px-5 py-3 text-center text-sm font-semibold transition-colors ${
                  plan.highlighted
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "border border-blue-600 text-blue-600 hover:bg-blue-50"
                }`}
              >
                {plan.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
