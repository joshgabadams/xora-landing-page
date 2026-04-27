// src/components/HeroLeft.jsx
import Button from "./Button";

export default function HeroLeft() {
  return (
    <div className="flex flex-col gap-6 max-w-[613px] w-full">
      {/* Headline */}
      <h1 className="text-5xl lg:text-6xl font-semibold font-['Instrument_Sans'] leading-tight">
        <span className="text-blue-700">XORA</span>
        <span className="text-black/90">
          {" "}— Lightweight Financial Management &amp; ERP System
        </span>
      </h1>

      {/* Subheading */}
      <p className="text-black/70 text-xl lg:text-2xl font-normal font-['Inter'] leading-relaxed">
        The all-in-one finance platform built for small and mid-sized businesses
        in Nigeria and Africa.
      </p>

      {/* CTA Button */}
      <div className="mt-2">
        <Button
          variant="primary"
          size="large"
          onClick={() => console.log("Get Started clicked")}
          className="group w-fit"
        >
          Get Started
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </Button>
      </div>
    </div>
  );
}