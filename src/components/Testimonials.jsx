// Testimonials.jsx
export default function Testimonials() {
  const testimonials = [
    {
      name: "Christene Jackson",
      role: "Founder, Lagos Tech Hub",
      quote: "If you’re not using testimonials, you’re missing out on a golden opportunity to turn visitors and potential buyers into casual customers.",
      avatar: "https://placehold.co/80x80/1e40af/ffffff?text=CJ",
      rotate: "-5deg"
    },
    {
      name: "Adewale Okonkwo",
      role: "Founder, Lagos Manufacturing Ltd",
      quote: "XORA cut our monthly financial reporting from 3 days to just 2 hours. The dashboard is so clean and fast.",
      avatar: "https://placehold.co/80x80/1e40af/ffffff?text=AO",
      rotate: "4deg"
    },
    {
      name: "Chinedu Eze",
      role: "Managing Director, Enugu Retail Chain",
      quote: "The expense module alone saved us over ₦4.2 million in the first quarter by catching duplicate payments.",
      avatar: "https://placehold.co/80x80/1e40af/ffffff?text=CE",
      rotate: "-4deg"
    },
    {
      name: "Ifeoma Nwosu",
      role: "Accountant, Kano Agro-Processing",
      quote: "Onboarding took 18 minutes. My team was live and productive on day one.",
      avatar: "https://placehold.co/80x80/1e40af/ffffff?text=IN",
      rotate: "5deg"
    },
    {
      name: "Tunde Adebayo",
      role: "CEO, Port Harcourt Construction",
      quote: "Cash flow visibility changed how we run the business. I now know exactly where every naira is going.",
      avatar: "https://placehold.co/80x80/1e40af/ffffff?text=TA",
      rotate: "-5deg"
    },
    {
      name: "Zainab Mohammed",
      role: "Finance Manager, Ibadan Healthcare Clinic",
      quote: "The clean design and mobile-friendly interface made it easy for our non-tech staff to adopt immediately.",
      avatar: "https://placehold.co/80x80/1e40af/ffffff?text=ZM",
      rotate: "4deg"
    }
  ];

  return (
    <section className="py-16 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white px-5 py-2 rounded-2xl shadow-sm border border-black/10">
            <span className="text-xs font-medium tracking-widest text-black">TESTIMONIALS</span>
            <span className="text-lg">🙂</span>
          </div>
          <h2 className="text-4xl font-semibold text-black mt-6">
            Real businesses. Real results.
          </h2>
        </div>

        {/* Grid - 3 columns on desktop, more compact cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-6 shadow-sm border border-black/5 
                         hover:shadow-xl transition-all duration-500 ease-out 
                         flex flex-col items-center text-center testimonial-card h-full"
              style={{ '--rotate': t.rotate }}
            >
              {/* Avatar */}
              <div className="w-20 h-20 p-1 bg-white rounded-full border border-black/10 mb-6 avatar-container">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              {/* Name & Role */}
              <div className="mb-6 text-center">
                <h3 className="name text-lg font-bold text-blue-700 group-hover:text-white transition-colors">
                  {t.name}
                </h3>
                <p className="username text-xs text-black/40 group-hover:text-neutral-200 mt-1 transition-colors">
                  {t.role}
                </p>
              </div>

              {/* Quote */}
              <p className="quote text-slate-700 text-[15px] leading-relaxed mb-8 flex-1 group-hover:text-white transition-colors">
                "{t.quote}"
              </p>

              {/* Icon */}
              <div className="icon-container p-2.5 bg-white rounded-full border border-black/20 transition-all group-hover:bg-white group-hover:border-black/30">
                <img
                  src="https://placehold.co/24x24/000000/ffffff?text=★"
                  alt="icon"
                  className="w-6 h-6"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}