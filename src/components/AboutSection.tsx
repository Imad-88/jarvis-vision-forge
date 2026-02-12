import { Eye, Brain, Cpu, Shield } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="section-label">// System Brief</p>
          <h2 className="section-title">About J.A.R.V.I.S</h2>
        </div>

        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-lg text-foreground/80 leading-relaxed">
            Inspired by Tony Stark's legendary AI assistant, <span className="text-primary font-semibold">J.A.R.V.I.S – AI Vision Hackathon</span> challenges 
            engineering students to build next-generation AI systems. Powered by NVIDIA technologies, 
            this hackathon pushes the boundaries of computer vision, healthcare AI, and edge computing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Eye, title: "Computer Vision", desc: "Build systems that see and understand the world" },
            { icon: Brain, title: "Healthcare AI", desc: "Transform patient care with intelligent diagnostics" },
            { icon: Cpu, title: "GPU Computing", desc: "Harness NVIDIA CUDA for parallel processing" },
            { icon: Shield, title: "Edge AI", desc: "Deploy intelligence at the edge, in real-time" },
          ].map((item, i) => (
            <div key={i} className="hud-card p-6 text-center hover:border-primary/50 transition-colors duration-300 group">
              <div className="w-12 h-12 mx-auto mb-4 border border-primary/30 flex items-center justify-center group-hover:border-primary transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-sm font-semibold text-primary mb-2 uppercase tracking-wider">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
