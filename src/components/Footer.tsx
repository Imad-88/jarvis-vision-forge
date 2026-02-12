import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-display text-sm font-bold text-primary glow-text tracking-wider">
              J.A.R.V.I.S – AI Vision Hackathon
            </p>
            <p className="font-mono text-xs text-muted-foreground mt-1">
              // Powered by NVIDIA • Built by Students
            </p>
          </div>

          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: "#" },
              { icon: Twitter, href: "#" },
              { icon: Linkedin, href: "#" },
              { icon: Instagram, href: "#" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                className="w-9 h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/50 text-center">
          <p className="font-mono text-xs text-muted-foreground">
            © 2026 J.A.R.V.I.S Hackathon. All systems operational.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
