
import { Card, CardContent } from "@/components/ui/card";
import { Code, Database, GitBranch, Layers, Smartphone, Sparkles } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const skills = [
  {
    name: "Languages & SDK",
    description: "Android SDK, Kotlin, Java, Jetpack Compose, HTML, CSS, JavaScript, XML, JSON",
    icon: Smartphone,
    accentBar: "from-emerald-400 to-teal-500",
    iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    borderHover: "hover:border-emerald-500/40",
  },
  {
    name: "Architecture & UI",
    description: "Clean Architecture, MVVM, MVP, MVC, Android Jetpack Components, Material Design",
    icon: Layers,
    accentBar: "from-cyan-400 to-sky-500",
    iconBg: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
    borderHover: "hover:border-cyan-500/40",
  },
  {
    name: "Storage & Networking",
    description: "SQLite, Room, Realm, RESTful APIs, Retrofit, Volley",
    icon: Database,
    accentBar: "from-violet-400 to-purple-500",
    iconBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
    borderHover: "hover:border-violet-500/40",
  },
  {
    name: "Tools & Platforms",
    description: "Android Studio, Application Profiler, Huawei Mobile Services (HMS), Firebase APIs, Google APIs",
    icon: Code,
    accentBar: "from-amber-400 to-orange-500",
    iconBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    borderHover: "hover:border-amber-500/40",
  },
  {
    name: "DevOps & Testing",
    description: "CI/CD Pipelines, Gradle, Git, TDD, Unit & UI Testing (JUnit, Espresso, Mockito)",
    icon: GitBranch,
    accentBar: "from-indigo-400 to-blue-500",
    iconBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
    borderHover: "hover:border-indigo-500/40",
  },
  {
    name: "AI & Modern Dev",
    description: "AI-Assisted Development, Prompt Engineering, Vibe-coding, GitHub Copilot, Claude",
    icon: Sparkles,
    accentBar: "from-rose-400 to-pink-500",
    iconBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
    borderHover: "hover:border-rose-500/40",
  },
];

const SkillsSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section
      id="skills"
      ref={ref}
      className={`relative py-14 md:py-16 transition-all duration-1000 transform ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/[0.03] to-transparent" />
      <div className="section-container relative z-10">
        <div className="text-center mb-12">
          <span className="section-badge mb-3">
            <Code className="h-3.5 w-3.5" />
            What I Work With
          </span>
          <h2 className="text-3xl md:text-4xl font-bold">
            Skills &amp; <span className="gradient-text">Tools</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <Card
                key={skill.name}
                className={`group relative overflow-hidden rounded-2xl border-border/70 bg-card/85 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${skill.borderHover}`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${skill.accentBar}`} />
                <CardContent className="flex flex-col items-center text-center p-6">
                  <div
                    className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${skill.iconBg}`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{skill.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
