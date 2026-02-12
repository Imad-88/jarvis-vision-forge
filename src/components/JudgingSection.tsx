import { CheckCircle, XCircle } from "lucide-react";

const criteria = [
  { name: "Innovation & Creativity", weight: "25%" },
  { name: "Technical Complexity", weight: "25%" },
  { name: "Impact & Practicality", weight: "20%" },
  { name: "Use of NVIDIA Tech", weight: "15%" },
  { name: "Presentation & Demo", weight: "15%" },
];

const rules = [
  "Open to all undergraduate and postgraduate students",
  "Teams of 2–4 members",
  "At least one NVIDIA technology must be used",
  "All code must be written during the hackathon",
  "Pre-trained models are allowed, pre-built solutions are not",
  "Projects must be submitted via GitHub with documentation",
];

const JudgingSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Judging Criteria */}
          <div>
            <p className="section-label">// Evaluation Protocol</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary glow-text mb-8">Judging Criteria</h2>
            <div className="space-y-4">
              {criteria.map((c, i) => (
                <div key={i} className="hud-card p-4 flex items-center justify-between">
                  <span className="text-sm text-foreground/80">{c.name}</span>
                  <span className="font-mono text-sm text-primary font-bold">{c.weight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Eligibility */}
          <div>
            <p className="section-label">// Access Requirements</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary glow-text mb-8">Eligibility & Rules</h2>
            <div className="space-y-3">
              {rules.map((rule, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-foreground/80">{rule}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JudgingSection;
