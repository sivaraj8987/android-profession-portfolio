
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Code, Briefcase, Award } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const skills = [
  { name: "Android SDK", tone: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" },
  { name: "Kotlin", tone: "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300" },
  { name: "Java", tone: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300" },
  { name: "Jetpack Compose", tone: "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300" },
  { name: "Clean Architecture", tone: "border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300" },
  { name: "MVVM / MVP", tone: "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300" },
  { name: "Room & Realm", tone: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300" },
  { name: "Retrofit & Volley", tone: "border-pink-500/30 bg-pink-500/10 text-pink-700 dark:text-pink-300" },
  { name: "Firebase & HMS", tone: "border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-300" },
  { name: "CI/CD Pipelines", tone: "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300" },
  { name: "JUnit / Espresso / Mockito", tone: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300" },
  { name: "Claude & GitHub Copilot", tone: "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300" },
];

const AboutSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section
      id="about"
      ref={ref}
      className={`relative py-14 md:py-16 transition-all duration-1000 transform ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="section-container">
        <div className="text-center mb-12">
          <span className="section-badge mb-3">
            <User className="h-3.5 w-3.5" />
            Introduction
          </span>
          <h2 className="text-3xl md:text-4xl font-bold">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-emerald-500 via-cyan-500 to-violet-500 opacity-30 blur-lg transition-opacity group-hover:opacity-55" />
              <Card className="relative overflow-hidden rounded-2xl border-border/60 bg-card/90 backdrop-blur-sm">
                <CardContent className="p-3">
                  <img
                    src={`${import.meta.env.BASE_URL}sivaraj-profile.jpg`}
                    alt="Sivaraj Rajendran"
                    className="rounded-xl w-full h-auto object-cover object-top"
                  />
                </CardContent>
              </Card>
              <div className="absolute -bottom-4 right-4 flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-card/95 backdrop-blur-md px-4 py-2.5 shadow-xl">
                <Award className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-sm font-bold leading-none">10+ Years</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">Android Specialist</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                Hi, I&apos;m <span className="gradient-text">Sivaraj Rajendran</span>
              </h3>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                I&apos;m a Senior Android Developer with 16+ years of IT experience and over 10 years building Android
                apps. I work mostly with Kotlin, Java, Jetpack Compose, MVVM, Clean Architecture, and Firebase. Over the
                years, I&apos;ve built healthcare, delivery, and enterprise apps, fixed tough bugs in older codebases,
                helped manage CI/CD builds, and worked closely with product and backend teams. I also use tools like
                Claude and GitHub Copilot to speed up everyday coding and testing.
              </p>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card/75 p-5 shadow-sm">
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/15 text-violet-600 dark:text-violet-400">
                  <Code className="h-4 w-4" />
                </span>
                <h4 className="text-lg font-semibold">Main Skills</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill.name}
                    variant="outline"
                    className={`text-xs sm:text-sm font-medium px-3 py-1 transition-transform hover:-translate-y-0.5 ${skill.tone}`}
                  >
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-emerald-500/5 via-cyan-500/5 to-violet-500/5 p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                  <Briefcase className="h-4 w-4" />
                </span>
                <h4 className="text-lg font-semibold">What I Focus On</h4>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Writing clean, easy-to-maintain Android code that runs smoothly for users and helps teams ship
                updates faster.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
