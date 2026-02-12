const RegisterSection = () => {
  return (
    <section id="register" className="py-24 relative">
      <div className="container mx-auto px-4 text-center">
        <div className="hud-card hud-corner max-w-xl mx-auto p-12">
          <p className="section-label">// Enlist Now</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary glow-text mb-4">
            Ready to Suit Up?
          </h2>
          <p className="text-foreground/70 mb-8 max-w-md mx-auto">
            Join hundreds of innovators building the future of AI. Registration is free and open to all students.
          </p>
          <a
            href="https://forms.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-jarvis-red text-sm inline-block"
          >
            Register Your Team
          </a>
          <p className="font-mono text-xs text-muted-foreground mt-6">
            // Deadline: March 15, 2026
          </p>
        </div>
      </div>
    </section>
  );
};

export default RegisterSection;
