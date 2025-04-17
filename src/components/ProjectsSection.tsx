
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Code, Smartphone } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const projects = [
  {
    title: "Health Reminder",
    description: "A health tracking application with reminder functionalities to help users maintain their wellness routines.",
    tech: "Kotlin, HMS APIs, MVVM",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "United Health Exchange (UHX)",
    description: "Healthcare platform that enables patients to connect with providers and manage their health records seamlessly.",
    tech: "Java, Retrofit, Room",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Fooddoo",
    description: "Food delivery application with real-time tracking and menu management features for restaurants and customers.",
    tech: "Java, FCM, Maps, SQLite",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=2080&auto=format&fit=crop"
  },
  {
    title: "I Remember You",
    description: "Memory and reminder application with social sharing capabilities and personalized notifications.",
    tech: "Java, Volley, FCM",
    image: "https://images.unsplash.com/photo-1606327054629-64c8b0fd6e4f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "dCLOUD",
    description: "Academic tracking system for students and institutions to monitor progress and performance metrics.",
    tech: "Android, Java, SQLite",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=2074&auto=format&fit=crop"
  },
  {
    title: "Mahindra With You Hamesha",
    description: "Vehicle service tracking application for Mahindra owners to schedule and monitor maintenance services.",
    tech: "Android SDK, Java, REST APIs",
    image: "https://images.unsplash.com/photo-1571987502227-9231b837d92a?q=80&w=2070&auto=format&fit=crop"
  }
];

const ProjectsSection = () => {
  const { ref, isInView } = useInView();
  return (
    <section 
    id="projects" 
    ref={ref}
    className={`py-16 transition-all duration-1000 transform 
      ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
      <div className="section-container">
        <h2 className="text-3xl font-bold mb-6 text-center flex items-center justify-center gap-2">
          <Smartphone className="h-8 w-8 text-primary" />
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.tech}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{project.description}</p>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button size="sm" variant="ghost" className="flex items-center gap-1">
                  <Code className="h-4 w-4" />
                  <span>Details</span>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
