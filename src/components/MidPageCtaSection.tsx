import { Link } from "react-router-dom";

const MidPageCtaSection = () => {
  return (
    <section className="py-20 md:py-24 px-6 bg-secondary/50">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-display font-medium text-foreground mb-6 leading-tight">
          Ready to fix what’s <span className="italic">slowing you down?</span>
        </h2>
        <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
          Streamline operations, simplify workflows, and adopt AI where it saves time — with practical systems that support your business instead of adding complexity.
        </p>
        <Link
          to="/book"
          className="inline-block px-10 py-4 bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity"
        >
          Book an Operations Audit
        </Link>
      </div>
    </section>
  );
};

export default MidPageCtaSection;
