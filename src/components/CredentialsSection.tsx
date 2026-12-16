import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, GraduationCap, Trophy, Sparkles } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const awards = [
  {
    title: "Subject Matter Expert (SME)",
    org: "Nielsen IQ",
    year: "2024",
    description: "Recognized at Nielsen IQ for solving the highest number of critical mobile production issues.",
    accent: "border-emerald-500/30 hover:border-emerald-500/50",
    iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    badgeClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  },
  {
    title: "Spot Award for Achievement",
    org: "L&T Technology Services",
    year: "2x Winner",
    description: "Received two Spot Awards from L&T Technology Services management for project delivery.",
    accent: "border-violet-500/30 hover:border-violet-500/50",
    iconBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
    badgeClass: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
  },
  {
    title: "Client SLA Excellence Commendation",
    org: "Huawei Technologies",
    year: "2021",
    description: "Appreciated by Huawei Technologies for steady, on-time technical support with zero SLA misses across 3 regions.",
    accent: "border-cyan-500/30 hover:border-cyan-500/50",
    iconBg: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
    badgeClass: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
  },
  {
    title: "Engineering Tooling Innovation",
    org: "Huawei DTSE Management",
    year: "Appreciation",
    description: "Recognized by Huawei DTSE management for building an internal productivity idea using Android Studio live templates.",
    accent: "border-amber-500/30 hover:border-amber-500/50",
    iconBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    badgeClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  },
];

const education = [
  {
    degree: "Master of Computer Applications (M.C.A.)",
    university: "Bharathiar University",
    college: "Erode Arts & Science College, Erode",
    period: "August 2007 - April 2010",
    score: "Score: 76.44%",
    accent: "from-emerald-500 to-cyan-500",
  },
  {
    degree: "Bachelor of Science in Computer Science (B.Sc. CS)",
    university: "Bharathidasan University",
    college: "His Highness. The Rajah's College, Pudukkottai",
    period: "June 2004 - April 2007",
    score: "Score: 69.33%",
    accent: "from-violet-500 to-indigo-500",
  },
];

const CredentialsSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section
      id="awards"
      ref={ref}
      className={`relative py-14 md:py-16 transition-all duration-1000 transform ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="section-container space-y-16">
        {/* Accomplishments & Awards */}
        <div>
          <div className="text-center mb-12">
            <span className="section-badge mb-3">
              <Trophy className="h-3.5 w-3.5" />
              Recognition
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">
              Accomplishments &amp; <span className="gradient-text">Awards</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {awards.map((award) => (
              <Card
                key={award.title}
                className={`rounded-2xl bg-card/85 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${award.accent}`}
              >
                <CardHeader className="flex flex-row items-start gap-4 pb-3">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${award.iconBg}`}>
                    <Award className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CardTitle className="text-lg">{award.title}</CardTitle>
                      <Badge variant="outline" className={`rounded-full text-xs ${award.badgeClass}`}>
                        {award.year}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-foreground/80">{award.org}</p>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 pl-[76px]">
                  <p className="text-sm text-muted-foreground leading-relaxed">{award.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Education History */}
        <div>
          <div className="text-center mb-10">
            <span className="section-badge mb-3">
              <GraduationCap className="h-3.5 w-3.5" />
              Academic Background
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">
              Education <span className="gradient-text">History</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {education.map((edu) => (
              <Card
                key={edu.degree}
                className="overflow-hidden rounded-2xl border-border/70 bg-card/85 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${edu.accent}`} />
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="text-lg leading-snug">{edu.degree}</CardTitle>
                    <Badge variant="secondary" className="shrink-0 rounded-full flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-primary" />
                      {edu.score}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-1 text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground/90">{edu.university}</p>
                  <p>{edu.college}</p>
                  <p className="pt-1 text-xs font-medium text-primary">{edu.period}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CredentialsSection;
