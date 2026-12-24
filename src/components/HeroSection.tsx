import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import headshot from "@/assets/beth-portrait-wide.jpg.asset.json";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative z-10 text-center max-w-3xl mx-auto px-6 py-32">
        <p className="text-sm font-body tracking-[0.35em] uppercase text-taupe mb-6 animate-fade-in-up">
          Welcome
        </p>
        <div className="flex justify-center mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <img
            src={headshot.url}
            alt="Beth Frankos"
            className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover shadow-lg ring-4 ring-background"
          />
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-medium tracking-tight text-foreground leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
          When growth gets messy,
          <br />
          <span className="italic text-gold-dark">fix the systems behind it.</span>
        </h1>
        <div className="w-16 h-px bg-accent mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: "0.3s" }} />
        <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          Streamline operations, fix broken workflows, and use AI where it saves time — without adding more chaos to your week.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
          <Link
            to="/book"
            className="inline-block px-8 py-3.5 bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity"
          >
            Book an Operations Audit
          </Link>
          <a
            href="#services"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-block px-8 py-3.5 border border-primary/30 text-foreground font-body text-sm tracking-widest uppercase rounded-sm hover:bg-primary/5 transition-colors"
          >
            Explore Services
          </a>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
