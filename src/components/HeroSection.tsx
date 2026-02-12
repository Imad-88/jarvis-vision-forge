import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>

      {/* Scan line overlay */}
      <div className="absolute inset-0 scan-line pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.5em] text-primary/60 mb-6 animate-fade-in-up">
          // Initializing J.A.R.V.I.S Protocol
        </p>

        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-primary glow-text leading-tight mb-6 animate-fade-in-up animation-delay-200">
          AI VISION<br />
          <span className="text-foreground">HACKATHON</span>
        </h1>

        <p className="font-body text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto mb-4 animate-fade-in-up animation-delay-400">
          Build the Intelligence Behind the Suit
        </p>

        <p className="font-mono text-sm text-muted-foreground max-w-xl mx-auto mb-10 animate-fade-in-up animation-delay-600">
          A student hackathon focused on AI, Computer Vision, GPU-accelerated computing & healthcare innovation
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-800">
          <a href="#register" className="btn-jarvis-red text-sm">
            Register Now
          </a>
          <a href="#about" className="btn-jarvis text-sm">
            Learn More
          </a>
        </div>

        {/* HUD decorative elements */}
        <div className="mt-16 flex justify-center gap-8 text-primary/40 font-mono text-xs">
          <span className="animate-pulse-glow">◆ NVIDIA POWERED</span>
          <span>|</span>
          <span className="animate-pulse-glow">◆ 48HR HACKATHON</span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline animate-pulse-glow">◆ ₹1L+ PRIZES</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
