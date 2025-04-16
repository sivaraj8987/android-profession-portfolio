
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Senior Developer",
    company: "Tech Corp",
    period: "2020 - Present",
    description: "Lead development of web applications using React and Node.js. Collaborated with cross-functional teams to deliver high-quality solutions that meet business requirements."
  },
  {
    title: "Software Engineer",
    company: "Digital Solutions",
    period: "2018 - 2020",
    description: "Developed and maintained web applications. Implemented new features and improved existing functionality. Collaborated with designers and product managers."
  },
  {
    title: "Junior Developer",
    company: "Web Innovations",
    period: "2016 - 2018",
    description: "Assisted in front-end development using HTML, CSS, and JavaScript. Participated in code reviews and testing procedures."
  }
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-16 bg-background">
      <div className="container">
        <h2 className="text-3xl font-bold mb-6 text-center">Work Experience</h2>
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
