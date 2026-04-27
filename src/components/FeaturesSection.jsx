// src/components/FeaturesSection.jsx

const features = [
  {
    title: "Smart Invoicing & Sales",
    bg: "bg-zinc-100/60",
    icon: "📄",
    points: [
      "Create professional invoices in seconds",
      "Real-time status tracking (Sent, Paid, Overdue)",
      "Customer portal and automated reminders",
      "Two-column create page with instant totals",
    ],
  },
  {
    title: "Expense Management",
    bg: "bg-white",
    icon: "💳",
    points: [
      "Instant expense logging with categories",
      "Receipt upload and auto-classification",
      "Approval workflows and spending insights",
      "Clean table view with inline editing",
    ],
  },
  {
    title: "Banking & Cash Flow",
    bg: "bg-zinc-100/60",
    icon: "🏦",
    points: [
      "Connect multiple bank accounts",
      "Real-time transaction import and reconciliation",
      "Cash balance and flow visibility",
      "Card-style account overview with live balances",
    ],
  },
  {
    title: "Reports & Insights",
    bg: "bg-white",
    icon: "📊",
    points: [
      "Instant expense logging with categories",
      "Receipt upload and auto-classification",
      "Approval workflows and spending insights",
      "Clean table view with inline editing",
    ],
  },
];

function FeatureCard({ title, bg, icon, points }) {
  return (
    <div
      className={`${bg} rounded-xl shadow-[0px_2px_10px_0px_rgba(0,0,0,0.12)] p-5 flex flex-col gap-3 w-full max-w-[200px] hover:shadow-[0px_6px_20px_0px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all duration-200`}
    >
      {/* Icon */}
      <div className="w-9 h-9 bg-neutral-200 rounded-md flex items-center justify-center text-base">
        {icon}
      </div>

      {/* Title */}
      <p className="text-black text-sm font-semibold font-['Inter']">{title}</p>

      {/* Feature Points */}
      <ul className="flex flex-col gap-1">
        {points.map((point, i) => (
          <li key={i} className="flex items-start gap-1.5">
            <span className="mt-[3px] w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
            <span className="text-black/70 text-[8px] font-normal font-['Inter'] leading-snug">
              {point}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA Link */}
      <button className="mt-1 flex items-center gap-1.5 text-blue-600 text-[10px] font-semibold font-['Inter'] hover:gap-2.5 transition-all duration-150 w-fit">
        <span>Start Free Onboarding</span>
        <span>→</span>
      </button>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section className="w-full px-6 lg:px-36 py-16 flex flex-col items-center gap-10">
      {/* Header Text */}
      <div className="flex flex-col items-center gap-4 max-w-4xl text-center">
        <h2 className="text-black/90 text-5xl lg:text-6xl font-semibold font-['Instrument_Sans'] leading-tight">
          Built for speed. Designed for clarity.
        </h2>
        <p className="text-black/70 text-xl lg:text-2xl font-normal font-['Inter'] leading-relaxed">
          XORA replaces spreadsheets and complex ERPs with a simple, modern
          financial system. Manage invoices, track expenses, reconcile bank
          accounts, and generate reports — all in one intuitive interface that
          your team will actually love using every day.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="flex flex-wrap justify-center gap-6 w-full">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}