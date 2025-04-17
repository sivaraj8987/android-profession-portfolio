
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Code, Briefcase } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const skills = [
  "Android SDK", "Kotlin", "Java", "MVVM", "Jetpack Components", 
  "Firebase", "SQLite", "Room", "Retrofit", "Material UI", 
  "Git", "Jira", "Postman"
];

const AboutSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section 
      id="about" 
      ref={ref}
      className={`py-16 bg-background transition-all duration-1000 transform 
        ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="section-container">
        <h2 className="text-3xl font-bold mb-6 text-center flex items-center justify-center gap-2">
          <User className="h-8 w-8 text-primary" />
          About Me
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <Card>
              <CardContent className="p-6">
                <img 
                  src="/lovable-uploads/edd10ce5-8d0a-4ad9-84c5-3b2aeaae49c0.png"
                  alt="Sivaraj Rajendran"
                  className="rounded-lg w-full h-auto object-cover"
                />
              </CardContent>
            </Card>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-4">Hi, I'm <span className="text-primary">Sivaraj Rajendran</span></h3>
            <p className="text-muted-foreground mb-6">
              I am a Senior Android Developer with over 14 years of IT experience, including 8+ years 
              specifically in Android app development. My expertise focuses on Android SDK, Kotlin, Java, MVVM,
              Firebase, REST APIs, app optimization, team collaboration, and cross-functional development.
            </p>
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Code className="h-5 w-5 text-primary" />
                <h4 className="text-lg font-medium">Technical Skills</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">{skill}</Badge>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="h-5 w-5 text-primary" />
                <h4 className="text-lg font-medium">Professional Focus</h4>
              </div>
              <p className="text-muted-foreground">
                Building scalable, high-performance Android applications with a focus on clean architecture,
                maintainability, and excellent user experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
