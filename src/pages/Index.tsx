
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import CredentialsSection from "@/components/CredentialsSection";
import ContactSection from "@/components/ContactSection";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { ArrowDown, Cpu, Download, Flame, Layers, ShieldCheck, Smartphone, Sparkles } from "lucide-react";

const floatingSkills = [
  {
    label: "Kotlin & Compose",
    icon: Sparkles,
    iconColor: "text-emerald-500",
    borderColor: "border-emerald-500/30",
    position: "-top-3 -left-2 sm:-left-6",
    delay: "0s",
  },
  {
    label: "Clean Arch & MVVM",
    icon: Layers,
    iconColor: "text-violet-500",
    borderColor: "border-violet-500/30",
    position: "top-2 -right-2 sm:-right-8",
    delay: "0.7s",
  },
  {
    label: "Android SDK & AOSP",
    icon: Smartphone,
    iconColor: "text-teal-500",
    borderColor: "border-teal-500/30",
    position: "top-1/2 -translate-y-1/2 -left-4 sm:-left-12",
    delay: "1.4s",
  },
  {
    label: "CI/CD & Testing",
    icon: ShieldCheck,
    iconColor: "text-cyan-500",
    borderColor: "border-cyan-500/30",
    position: "top-1/2 -translate-y-1/2 -right-3 sm:-right-9",
    delay: "2.1s",
  },
  {
    label: "Firebase & HMS",
    icon: Flame,
    iconColor: "text-amber-500",
    borderColor: "border-amber-500/30",
    position: "-bottom-3 left-2 sm:-left-3",
    delay: "2.8s",
  },
  {
    label: "Copilot & Claude",
    icon: Cpu,
    iconColor: "text-rose-500",
    borderColor: "border-rose-500/30",
    position: "-bottom-2 -right-2 sm:-right-6",
    delay: "3.5s",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center py-16 lg:py-20">
          {/* Colorful Ambient Aurora Backdrop */}
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
          <div className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-emerald-400/25 blur-3xl dark:bg-emerald-500/20" />
          <div className="pointer-events-none absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full bg-cyan-400/25 blur-3xl dark:bg-cyan-500/20" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/20" />

          <div className="section-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-300 backdrop-blur-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  Open to Android Roles &amp; Consulting
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-5">
                  <span className="gradient-text">Sivaraj Rajendran</span>
                </h1>

                <p className="text-xl md:text-2xl font-semibold mb-4 text-foreground/90 flex flex-wrap items-center gap-2">
                  <span>Senior Android Developer</span>
                  <span className="text-emerald-500">•</span>
                  <span className="bg-gradient-to-r from-cyan-500 to-violet-500 bg-clip-text text-transparent">
                    Kotlin, Jetpack Compose &amp; Java
                  </span>
                </p>

                <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
                  I build reliable, fast Android apps using{" "}
                  <span className="font-semibold text-foreground">Kotlin</span>,{" "}
                  <span className="font-semibold text-foreground">Jetpack Compose</span>,{" "}
                  <span className="font-semibold text-foreground">MVVM</span>, and{" "}
                  <span className="font-semibold text-foreground">Clean Architecture</span>. With over 16 years in IT and 10+ years focused on Android, I enjoy turning ideas into clean, easy-to-use mobile apps.
                </p>

                <div className="flex flex-wrap gap-4 mb-10">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25 hover:opacity-95 border-0 px-7"
                  >
                    <a href={`${import.meta.env.BASE_URL}Resume_Sivaraj_Rajendran.pdf`} download className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Download Resume
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    asChild
                    className="rounded-full border-violet-500/40 bg-card/70 backdrop-blur-sm hover:border-violet-500 hover:bg-violet-500/10 px-7"
                  >
                    <a href="#projects" className="flex items-center gap-2">
                      <Smartphone className="h-4 w-4 text-violet-500" />
                      View Projects
                    </a>
                  </Button>
                </div>

                {/* Highlight Stats */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg">
                  <div className="rounded-2xl border border-emerald-500/25 bg-card/80 backdrop-blur-md p-3.5 shadow-sm">
                    <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">16+</p>
                    <p className="text-xs text-muted-foreground">Years in IT</p>
                  </div>
                  <div className="rounded-2xl border border-cyan-500/25 bg-card/80 backdrop-blur-md p-3.5 shadow-sm">
                    <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">10+</p>
                    <p className="text-xs text-muted-foreground">Years in Android</p>
                  </div>
                  <div className="rounded-2xl border border-violet-500/25 bg-card/80 backdrop-blur-md p-3.5 shadow-sm">
                    <p className="text-2xl font-bold text-violet-600 dark:text-violet-400">4</p>
                    <p className="text-xs text-muted-foreground">Awards Won</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center py-6 sm:px-8">
                <div className="relative flex items-center justify-center">
                  {/* Glowing multi-color halo */}
                  <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-emerald-500 via-cyan-500 to-violet-500 opacity-30 blur-2xl animate-pulse" />

                  <div className="relative rounded-full p-1.5 bg-gradient-to-tr from-emerald-500 via-cyan-400 to-violet-500 shadow-2xl">
                    <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full overflow-hidden bg-background">
                      <img
                        src={`${import.meta.env.BASE_URL}sivaraj-profile.jpg`}
                        alt="Sivaraj Rajendran"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Floating colorful skill chips */}
                  {floatingSkills.map((chip) => {
                    const Icon = chip.icon;
                    return (
                      <div
                        key={chip.label}
                        className={`animate-float-slow pointer-events-none absolute flex items-center gap-1.5 rounded-full border bg-card/90 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold shadow-lg whitespace-nowrap ${chip.borderColor} ${chip.position}`}
                        style={{ animationDelay: chip.delay }}
                      >
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${chip.iconColor}`} />
                        <span>{chip.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="hidden md:flex justify-center mt-12">
              <a
                href="#about"
                aria-label="Scroll down"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-card/80 backdrop-blur-md text-muted-foreground shadow-sm transition-all hover:border-emerald-500/50 hover:text-emerald-500 animate-bounce"
              >
                <ArrowDown className="h-5 w-5" />
              </a>
            </div>
          </div>
        </section>

        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default Index;
