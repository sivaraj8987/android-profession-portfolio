
import { Card, CardContent } from "@/components/ui/card";
import { Code, Database, Layout, Smartphone, Bolt, Github, FileCode } from "lucide-react";
import { useInView } from "@/hooks/useInView";
const skills = [
  { 
    name: "Android SDK", 
    description: "Core Android development, UI/UX implementation, Lifecycle management", 
    icon: <Smartphone className="h-8 w-8 text-primary" />
  },
  { 
    name: "Kotlin & Java", 
    description: "Modern Android development with Kotlin and legacy support with Java", 
    icon: <Code className="h-8 w-8 text-primary" />
  },
  { 
    name: "MVVM Architecture", 
    description: "Clean, maintainable code with Model-View-ViewModel pattern", 
    icon: <Layout className="h-8 w-8 text-primary" />
  },
  { 
    name: "Jetpack Components", 
    description: "Navigation, LiveData, ViewModel, Room, WorkManager, DataStore", 
    icon: <Bolt className="h-8 w-8 text-primary" />
  },
  { 
    name: "Database Solutions", 
    description: "Firebase, SQLite, Room, content providers, data persistence", 
    icon: <Database className="h-8 w-8 text-primary" />
  },
  { 
    name: "Development Tools", 
    description: "Git, Jira, Postman, Android Studio, Gradle", 
    icon: <Github className="h-8 w-8 text-primary" />
  },
  { 
    name: "API Integration", 
    description: "Retrofit, Volley, OkHttp, RESTful services, GraphQL", 
    icon: <FileCode className="h-8 w-8 text-primary" />
  }
];

const SkillsSection = () => {
  const { ref, isInView } = useInView();
  return (
    <section 
    id="skills" 
    ref={ref} 
    className={`py-16 transition-all duration-1000 transform 
      ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="section-container">
        <h2 className="text-3xl font-bold mb-6 text-center flex items-center justify-center gap-2">
          <Code className="h-8 w-8 text-primary" />
          Skills & Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center">
          {skills.map((skill, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="flex flex-col items-center text-center p-6">
                <div className="mb-4">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
                <p className="text-muted-foreground">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
