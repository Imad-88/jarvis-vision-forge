import { Trophy, Award, Star, Medal } from "lucide-react";

const prizes = [
  { icon: Trophy, title: "Grand Prize", amount: "₹50,000", desc: "Best overall project" },
  { icon: Award, title: "Runner Up", amount: "₹25,000", desc: "Second place team" },
  { icon: Star, title: "Best Healthcare AI", amount: "₹10,000", desc: "Top healthcare innovation" },
  { icon: Medal, title: "Best Edge AI", amount: "₹10,000", desc: "Best edge deployment" },
];

const SponsorSection = () => {
  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-4">
        {/* NVIDIA Sponsor */}
        <div className="hud-card p-8 md:p-12 text-center mb-20 max-w-2xl mx-auto">
          <p className="section-label">// Powered By</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[hsl(83,100%,45%)] mb-4" style={{ textShadow: '0 0 20px hsla(83,100%,45%,0.4)' }}>
            NVIDIA
          </h2>
          <p className="text-foreground/70 text-sm max-w-md mx-auto">
            Accelerating AI innovation with world-class GPU technology, CUDA computing, and cutting-edge AI frameworks.
          </p>
        </div>
      </div>
    </section>
  );
};

const PrizeSection = () => {
  return (
    <section id="prizes" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="section-label">// Reward Matrix</p>
          <h2 className="section-title">Prize Pool</h2>
          <p className="font-display text-2xl text-accent mt-4 glow-text-red font-bold">₹1,00,000+</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {prizes.map((prize, i) => (
            <div key={i} className="hud-card p-6 text-center hover:border-primary/50 transition-all duration-300 group">
              <prize.icon className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-display text-sm font-semibold text-primary uppercase tracking-wider mb-1">
                {prize.title}
              </h3>
              <p className="font-display text-2xl font-bold text-foreground mb-1">{prize.amount}</p>
              <p className="text-xs text-muted-foreground">{prize.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { SponsorSection, PrizeSection };
