import { ScanEye, HeartPulse, Zap, Lock } from "lucide-react";

const tracks = [
  {
    icon: ScanEye,
    title: "Computer Vision",
    desc: "Object detection, image segmentation, real-time video analytics, and visual understanding using NVIDIA TensorRT and DeepStream.",
    tags: ["OpenCV", "YOLO", "TensorRT"],
  },
  {
    icon: HeartPulse,
    title: "Healthcare AI",
    desc: "Medical imaging analysis, drug discovery acceleration, patient monitoring systems, and clinical decision support.",
    tags: ["MONAI", "Clara", "BioNeMo"],
  },
  {
    icon: Zap,
    title: "Edge AI & IoT",
    desc: "Deploy AI models on Jetson devices, real-time inference at the edge, smart city and autonomous systems.",
    tags: ["Jetson", "TensorRT", "ONNX"],
  },
  {
    icon: Lock,
    title: "Privacy-Preserving Vision",
    desc: "Federated learning for vision tasks, differential privacy, secure multi-party computation for sensitive visual data.",
    tags: ["Federated", "Encryption", "Privacy"],
  },
];

const ThemesSection = () => {
  return (
    <section id="themes" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="relative container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="section-label">// Mission Parameters</p>
          <h2 className="section-title">Themes & Tracks</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {tracks.map((track, i) => (
            <div key={i} className="hud-card p-8 hover:border-primary/50 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-primary/30 flex items-center justify-center flex-shrink-0 group-hover:border-primary transition-colors">
                  <track.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-primary mb-2 uppercase tracking-wider">
                    {track.title}
                  </h3>
                  <p className="text-sm text-foreground/70 mb-4 leading-relaxed">{track.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {track.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 border border-primary/20 text-primary/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThemesSection;
