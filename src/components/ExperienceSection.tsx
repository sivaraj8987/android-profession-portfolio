
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Calendar } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const experiences = [
  {
    title: "Senior Android Developer",
    company: "Teamlease Digital Pvt Ltd (Client: Cognizant | Project: CVS Healthcare)",
    period: "May 2025 - Sep 2026",
    dotColor: "bg-emerald-500 ring-emerald-500/30",
    accentBorder: "hover:border-emerald-500/40",
    highlights: [
      "Built screens and features for the CVS Healthcare Android app using Kotlin and Jetpack Compose.",
      "Used MVVM and Clean Architecture so the code is easy to test and maintain.",
      "Found and fixed tough bugs in older app modules to make the app faster and more stable.",
      "Used AI tools like ChatGPT and GitHub Copilot to quickly test ideas and speed up daily coding.",
      "Helped manage CI/CD pipelines for automated testing, builds, and releases.",
    ],
  },
  {
    title: "Senior Support Specialist",
    company: "Nielsen IQ (NIQ)",
    period: "Jan 2023 - Jan 2025",
    dotColor: "bg-cyan-500 ring-cyan-500/30",
    accentBorder: "hover:border-cyan-500/40",
    highlights: [
      "Handled production support and app updates for NIQ's Android data collection apps across 5 global regions.",
      "Worked with field teams, supervisors, and engineers to track down and fix tricky production issues.",
      "Shared practical ideas to improve app features and error tracking during release calls.",
    ],
  },
  {
    title: "Senior Software Engineer",
    company: "L&T Technology Services Limited",
    period: "Mar 2020 - Jan 2023",
    dotColor: "bg-violet-500 ring-violet-500/30",
    accentBorder: "hover:border-violet-500/40",
    highlights: [
      "Worked on the Android Open-Source Project (AOSP) layer for rugged Zebra devices and fixed issues in CTS and GTS test suites.",
      "Moved core OS patches to newer Android versions and resolved failing test cases.",
      "Supported Huawei Technologies teams globally on HMS Core, AGC libraries, and developer integration issues.",
    ],
  },
  {
    title: "Associate Tech Lead",
    company: "TechMango Technology Services / Vijay Global Services",
    period: "Apr 2014 - Mar 2020",
    dotColor: "bg-indigo-500 ring-indigo-500/30",
    accentBorder: "hover:border-indigo-500/40",
    highlights: [
      "Led Android app projects from planning and design through coding and release.",
      "Worked with clients to understand requirements and teamed up with backend developers on REST APIs and JSON.",
      "Published and updated apps on the Google Play Store while following Play Store guidelines.",
    ],
  },
  {
    title: "Flash and HTML5 Programmer",
    company: "e-Animedia Solutions Private Ltd.",
    period: "Dec 2013 - Apr 2014",
    dotColor: "bg-amber-500 ring-amber-500/30",
    accentBorder: "hover:border-amber-500/40",
    highlights: [
      "Built interactive multimedia content using Flash and HTML5 focused on smooth user experience.",
    ],
  },
  {
    title: "New Media Programmer",
    company: "Hard-n-Soft Technologies Private Ltd.",
    period: "Jan 2011 - Dec 2013",
    dotColor: "bg-rose-500 ring-rose-500/30",
    accentBorder: "hover:border-rose-500/40",
    highlights: [
      "Built digital media projects and cross-platform apps while keeping the code clean.",
    ],
  },
  {
    title: "Flash Programmer and Designer",
    company: "Nanonino Inc.",
    period: "Aug 2010 - Jan 2011",
    dotColor: "bg-teal-500 ring-teal-500/30",
    accentBorder: "hover:border-teal-500/40",
    highlights: [
      "Designed and built interactive Flash apps and UI screens.",
    ],
  },
];

const ExperienceSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section
      id="experience"
      ref={ref}
      className={`relative py-14 md:py-16 transition-all duration-1000 transform ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="section-container">
        <div className="text-center mb-12">
          <span className="section-badge mb-3">
            <Briefcase className="h-3.5 w-3.5" />
            Work History
          </span>
          <h2 className="text-3xl md:text-4xl font-bold">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto pl-7 sm:pl-10">
          {/* Colorful vertical timeline line */}
          <div className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-emerald-500 via-cyan-500 via-violet-500 to-amber-500 opacity-70" />

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline node */}
                <span
                  className={`absolute -left-[25px] sm:-left-[33px] top-6 h-4 w-4 rounded-full ring-4 ${exp.dotColor} shadow-md`}
                />

                <Card
                  className={`rounded-2xl border-border/70 bg-card/85 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${exp.accentBorder}`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div>
                        <CardTitle className="text-xl mb-1">{exp.title}</CardTitle>
                        <CardDescription className="text-sm font-medium text-foreground/80">
                          {exp.company}
                        </CardDescription>
                      </div>
                      <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-muted/90 px-3 py-1 text-xs font-medium text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5 text-primary" />
                        {exp.period}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-1.5 text-muted-foreground text-sm sm:text-base leading-relaxed list-disc pl-5">
                      {exp.highlights.map((item, itemIdx) => (
                        <li key={itemIdx}>{item}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
