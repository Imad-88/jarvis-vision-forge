const timelineEvents = [
  { date: "Mar 1", title: "Registration Opens", desc: "Sign up your team and start brainstorming", status: "active" },
  { date: "Mar 15", title: "Registration Closes", desc: "Final deadline for team submissions", status: "upcoming" },
  { date: "Mar 20", title: "Opening Ceremony", desc: "Kickoff with keynote speakers & mentors", status: "upcoming" },
  { date: "Mar 20–22", title: "48-Hour Hackathon", desc: "Build, iterate, and innovate non-stop", status: "upcoming" },
  { date: "Mar 22", title: "Demo Day", desc: "Present your project to the judges", status: "upcoming" },
  { date: "Mar 23", title: "Winners Announced", desc: "Awards ceremony and closing", status: "upcoming" },
];

const TimelineSection = () => {
  return (
    <section id="timeline" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="relative container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="section-label">// Mission Timeline</p>
          <h2 className="section-title">Event Schedule</h2>
        </div>

        <div className="max-w-2xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {timelineEvents.map((event, i) => (
            <div
              key={i}
              className={`relative flex items-start gap-6 mb-10 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 -translate-x-1.5 mt-1.5 border border-primary bg-background z-10">
                {event.status === "active" && (
                  <div className="absolute inset-0 bg-primary animate-pulse-glow" />
                )}
              </div>

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8 md:ml-auto"}`}>
                <span className="font-mono text-xs text-primary/60 uppercase tracking-wider">{event.date}</span>
                <h3 className="font-display text-sm font-semibold text-primary uppercase tracking-wider mt-1">
                  {event.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{event.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
