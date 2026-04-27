// src/components/PricingSection.jsx

const plans = [
  {
    name: "Starter",
    price: 25,
    tagline: "Ideal for early-stage businesses",
    theme: "light",
    recommended: false,
    features: [
      "Basic accounting & invoicing",
      "Expense tracking",
      "One bank account",
      "Basic reports (P&L)",
      "Email support",
    ],
  },
  {
    name: "Growth",
    price: 59,
    tagline: "Ideal for growing SMEs",
    theme: "blue",
    recommended: true,
    features: [
      "Basic accounting & invoicing",
      "Expense tracking",
      "Unlimited bank accounts",
      "Advanced cash-flow forecasting",
      "Full reports (Balance Sheet + Cash Flow)",
      "Team collaboration (up to 5 users)",
      "Priority support",
      "Email support",
    ],
  },
  {
    name: "Business",
    price: 99,
    tagline: "For scaling operations",
    theme: "light",
    recommended: false,
    features: [
      "Basic accounting & invoicing",
      "Expense tracking",
      "One bank account",
      "Basic reports (P&L)",
      "Email support",
    ],
  },
  {
    name: "Enterprise",
    price: 199,
    tagline: "Ideal for large organizations",
    theme: "dark",
    recommended: false,
    features: [
      "Basic accounting & invoicing",
      "Expense tracking",
      "One bank account",
      "Basic reports (P&L)",
      "Email support",
    ],
  },
];

const CheckIcon = ({ color }) => (
  <svg
    className="w-3.5 h-3.5 shrink-0 mt-[1px]"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="7" cy="7" r="7" fill={color === "white" ? "rgba(255,255,255,0.2)" : "rgba(37,99,235,0.12)"} />
    <path
      d="M4 7l2 2 4-4"
      stroke={color === "white" ? "#fff" : "#2563eb"}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function PricingCard({ plan }) {
  const isBlue = plan.theme === "blue";
  const isDark = plan.theme === "dark";
  const isLight = plan.theme === "light";

  const cardBg = isBlue
    ? "bg-blue-700 shadow-[6px_5px_20px_0px_rgba(10,70,246,0.30)]"
    : isDark
    ? "bg-gray-950 shadow-[0px_2px_10px_0px_rgba(0,0,0,0.25)]"
    : "bg-neutral-100/60 shadow-[0px_2px_10px_0px_rgba(0,0,0,0.12)]";

  const titleColor = isLight ? "text-black" : "text-white";
  const priceColor = isLight ? "text-black" : "text-white";
  const priceSubColor = isLight ? "text-black/40" : isBlue ? "text-white/70" : "text-white/60";
  const taglineColor = isLight ? "text-black/40" : isBlue ? "text-white/70" : "text-white/50";
  const featureColor = isLight ? "text-black/60" : "text-white/90";
  const checkColor = isLight ? "blue" : "white";
  const ctaColor = isLight ? "text-blue-700 hover:text-blue-800" : "text-white hover:text-white/80";
  const dividerColor = isLight ? "bg-black/10" : "bg-white/20";

  return (
    <div
      className={`${cardBg} rounded-2xl p-6 flex flex-col gap-4 w-full max-w-[200px] relative transition-transform duration-200 hover:-translate-y-1`}
    >
      {/* Recommended Badge */}
      {plan.recommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-emerald-300 text-black text-[9px] font-semibold font-['Inter'] px-2.5 py-1 rounded-full whitespace-nowrap">
            ✦ Recommended
          </span>
        </div>
      )}

      {/* Plan Name */}
      <p className={`${titleColor} text-xs font-bold font-['Inter'] text-center mt-1`}>
        {plan.name}
      </p>

      {/* Price */}
      <div className="flex flex-col items-center">
        <div className="flex items-start">
          <span className={`${priceSubColor} text-xs font-normal font-['Inter'] mt-2`}>$</span>
          <span className={`${priceColor} text-4xl font-bold font-['Inter'] leading-none`}>
            {plan.price}
          </span>
          <span className={`${priceSubColor} text-xs font-normal font-['Inter'] mt-2`}>/mo</span>
        </div>
        <p className={`${taglineColor} text-[9px] font-normal font-['Inter'] mt-1`}>
          {plan.tagline}
        </p>
      </div>

      {/* Divider */}
      <div className={`w-full h-px ${dividerColor}`} />

      {/* Features */}
      <ul className="flex flex-col gap-2">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2">
            <CheckIcon color={checkColor} />
            <span className={`${featureColor} text-[8px] font-normal font-['Inter'] leading-snug`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        className={`mt-auto flex items-center justify-center gap-1.5 ${ctaColor} text-[10px] font-semibold font-['Inter'] transition-all duration-150 group`}
      >
        <span>Get Started</span>
        <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
      </button>
    </div>
  );
}

export default function PricingSection() {
  return (
    <section className="w-full px-6 lg:px-36 py-16 flex flex-col items-center gap-10">
      {/* Header */}
      <div className="flex flex-col items-center gap-4 max-w-4xl text-center">
        <h2 className="text-black/90 text-5xl lg:text-6xl font-semibold font-['Instrument_Sans'] leading-tight">
          Simple pricing that grows with your business
        </h2>
        <p className="text-black/70 text-xl lg:text-2xl font-normal font-['Inter'] leading-relaxed">
          Choose the plan that fits your current needs. Upgrade anytime. All
          plans include the full core ERP — no hidden fees.
        </p>
      </div>

      {/* Cards */}
      <div className="flex flex-wrap justify-center items-end gap-6 w-full">
        {plans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} />
        ))}
      </div>
    </section>
  );
}