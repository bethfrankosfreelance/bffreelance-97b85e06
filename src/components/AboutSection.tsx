const AboutSection = () => {
  return (
    <section className="py-24 md:py-32 px-6 bg-secondary/50">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-sm font-body tracking-[0.35em] uppercase text-taupe mb-6">
          About Beth
        </p>
        <h2 className="text-3xl md:text-4xl font-display font-medium text-foreground mb-10">
          A business builder focused on
          <br />
          <span className="italic">stronger execution.</span>
        </h2>
        <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
          Beth Frankos brings executive operations leadership experience and doctoral-level research in business strategy and organizational efficiency. She designs simple, low-friction systems that reduce cognitive load for founders and their teams.
        </p>
        <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">
          Her approach is practical: map the work, remove unnecessary steps, and make responsibilities clear. You get honest guidance and systems your team can use without adding more complexity.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
