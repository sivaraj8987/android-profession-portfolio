
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const experiences = [
  {
    title: "Senior Android Developer",
    company: "Teamlease Digital Pvt Ltd",
    period: "May 2025 - Present",
    description: "Responsibilities to work with Cognizant Projects"
  },
  {
    title: "Senior Support Specialist",
    company: "NielsenIQ",
    period: "Jan 2023 - Jan 2025",
    description: "Providing technical support and expertise for Android applications, troubleshooting complex issues, and collaborating with cross-functional teams to deliver optimal solutions."
  },
  {
    title: "Senior Software Engineer",
    company: "L&T Technology Services Limited",
    period: "Mar 2020 - Jan 2023",
    description: "Led Android application development using Kotlin and Java, implemented MVVM architecture with Jetpack components, and integrated REST APIs for efficient data handling."
  },
  {
    title: "Associate Tech Lead",
    company: "TechMango Technology Services",
    period: "Apr 2018 - Mar 2020",
    description: "Managed development teams, established coding standards, mentored junior developers, and implemented Firebase and SQLite solutions for data management."
  },
  {
    title: "Associate Tech Lead",
    company: "Vijay Global Services",
    period: "Apr 2014 - Mar 2018",
    description: "Oversaw technical projects, coordinated with cross-functional teams, and ensured high-quality software development and delivery."
  },
  {
    title: "Flash and HTML5 Programmer",
    company: "e-Animedia Solutions Private Ltd.",
    period: "Dec 2013 - Mar 2014",
    description: "Developed interactive multimedia content using Flash and HTML5, focusing on user experience and performance optimization."
  },
  {
    title: "New Media Programmer",
    company: "Hard-n-Soft Technologies Private Ltd.",
    period: "Jan 2011 - Nov 2013",
    description: "Created innovative digital media solutions, worked on cross-platform development, and maintained high standards of code quality."
  },
  {
    title: "Flash Programmer and Designer",
    company: "Nanonino Inc.",
    period: "Aug 2010 - Jan 2011",
    description: "Designed and developed interactive Flash-based applications, focusing on creative and engaging user interfaces."
  }
];

const ExperienceSection = () => {
  const { ref, isInView } = useInView();
  return (
    <section
      id="experience"
      ref={ref}
      className={`py-16 transition-all duration-1000 transform 
        ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="section-container">
        <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3">
          <Briefcase className="h-8 w-8 text-primary" />
          Professional Experience
        </h2>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center gap-4 pb-3">
                <div className="bg-muted p-2 rounded-md">
                  <Briefcase className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-1">{exp.title}</CardTitle>
                  <CardDescription className="flex flex-col md:flex-row md:items-center gap-2 text-sm">
                    <span>{exp.company}</span>
                    <span className="hidden md:block">•</span>
                    <span className="text-muted-foreground">{exp.period}</span>
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground text-base">{exp.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
