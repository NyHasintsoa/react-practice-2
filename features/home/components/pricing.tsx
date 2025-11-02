import { cn } from "@/libs/utils";
import { CheckIcon } from "lucide-react";

const tiers = [
  {
    name: "Hobby",
    id: "tier-hobby",
    href: "#",
    priceMonthly: "$29",
    description:
      "The perfect plan if you're just getting started with our product.",
    features: [
      "25 products",
      "Up to 10,000 subscribers",
      "Advanced analytics",
      "24-hour support response time",
    ],
    featured: false,
  },
  {
    name: "Enterprise",
    id: "tier-enterprise",
    href: "#",
    priceMonthly: "$99",
    description: "Dedicated support and infrastructure for your company.",
    features: [
      "Unlimited products",
      "Unlimited subscribers",
      "Advanced analytics",
      "Dedicated support representative",
      "Marketing automations",
      "Custom integrations",
    ],
    featured: true,
  },
];

export default function PricingSection() {
  return (
    <div className="relative px-6 lg:px-8">
      <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 items-center gap-y-6 sm:mt-20 sm:gap-y-0 lg:max-w-4xl lg:grid-cols-2">
        {tiers.map((tier, tierIdx) => (
          <div
            key={tier.id}
            className={cn(
              tier.featured
                ? "bg-base-100 ring-primary"
                : "bg-base-100 ring-base-300",
              tier.featured
                ? "shadow-xl"
                : tierIdx === 0
                  ? "rounded-t-3xl sm:rounded-b-none lg:rounded-tr-none lg:rounded-bl-3xl"
                  : "sm:rounded-t-none lg:rounded-tr-3xl lg:rounded-bl-none",
              "rounded-3xl p-8 ring-1 sm:p-10",
              "transition-all duration-300 hover:shadow-2xl",
            )}
          >
            <h3
              id={tier.id}
              className={cn(
                tier.featured ? "text-primary" : "text-primary",
                "text-lg font-semibold",
              )}
            >
              {tier.name}
            </h3>
            <p className="mt-4 flex items-baseline gap-x-2">
              <span
                className={cn(
                  tier.featured ? "text-base-content" : "text-base-content",
                  "text-5xl font-bold tracking-tight",
                )}
              >
                {tier.priceMonthly}
              </span>
              <span
                className={cn(
                  tier.featured
                    ? "text-base-content/70"
                    : "text-base-content/70",
                  "text-base",
                )}
              >
                /month
              </span>
            </p>
            <p
              className={cn(
                tier.featured ? "text-base-content/80" : "text-base-content/80",
                "mt-6 text-base",
              )}
            >
              {tier.description}
            </p>
            <ul
              role="list"
              className={cn(
                tier.featured ? "text-base-content/80" : "text-base-content/80",
                "mt-8 space-y-3 text-sm sm:mt-10",
              )}
            >
              {tier.features.map((feature) => (
                <li key={feature} className="flex gap-x-3">
                  <CheckIcon
                    aria-hidden="true"
                    className={cn(
                      tier.featured ? "text-primary" : "text-primary",
                      "h-6 w-5 flex-none",
                    )}
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href={tier.href}
              aria-describedby={tier.id}
              className={cn(
                tier.featured
                  ? "btn btn-primary text-primary-content hover:btn-primary-focus"
                  : "btn btn-outline btn-primary hover:btn-primary hover:text-primary-content",
                "mt-8 block rounded-md px-3.5 py-2.5 text-center text-sm font-semibold sm:mt-10",
              )}
            >
              Get started today
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
