// src/pages/HeroSection.jsx
import HeroSectionLeft from "../components/HeroSectionLeft";
import HeroSectionRightUi from "../components/HeroSectionRightUi";

export default function HeroSection() {
  return (
    <section className="min-h-screen w-full bg-white flex items-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8 py-20 lg:py-0">

          {/* ── Left: Text + CTA ── */}
          <div className="flex-1 flex justify-start">
            <HeroSectionLeft />
          </div>

          {/* ── Right: Analytics UI Graphic ── */}
          <div className="flex-1 flex justify-end items-center">
            <div className="w-full max-w-[540px] overflow-visible">
              <div
                className="origin-top-right scale-90 sm:scale-95 lg:scale-100"
                style={{ width: 540, height: 420 }}
              >
                <HeroSectionRightUi />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}