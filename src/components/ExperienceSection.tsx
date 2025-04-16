
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Senior Support Specialist",
    company: "NielsenIQ",
    period: "Current",
    description: "Providing technical support and expertise for Android applications, troubleshooting complex issues, and collaborating with cross-functional teams to deliver optimal solutions."
  },
  {
    title: "Senior Software Engineer",
    company: "L&T Technology Services",
    period: "Previous",
    description: "Led Android application development using Kotlin and Java, implemented MVVM architecture with Jetpack components, and integrated REST APIs for efficient data handling."
  },
  {
    title: "Associate Tech Lead",
    company: "TechMango & Vijay Global Services",
    period: "Previous",
    description: "Managed development teams, established coding standards, mentored junior developers, and implemented Firebase and SQLite solutions for data management."
  },
  {
    title: "Support Engineer",
    company: "Huawei",
    period: "Previous",
    description: "Provided technical support for HMS Core integration, assisted developers with SDK implementation, and resolved complex compatibility issues."
  },
  {
    title: "Multimedia Developer",
    company: "e-Animedia, Hard-n-Soft, Nanonino",
    period: "Previous",
    description: "Developed interactive Flash applications and multimedia content, focusing on user experience and performance optimization."
  }
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-16 bg-muted/50">
      <div className="container">
        <h2 className="text-3xl font-bold mb-6 text-center flex items-center justify-center gap-2">
          <Briefcase className="h-8 w-8 text-primary" />
          Professional Experience
        </h2>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-start gap-4">
                <div className="bg-muted p-2 rounded-md">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle>{exp.title}</CardTitle>
                  <CardDescription className="flex flex-col md:flex-row md:items-center gap-2">
                    <span>{exp.company}</span>
                    <span className="hidden md:block">•</span>
                    <span>{exp.period}</span>
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{exp.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
