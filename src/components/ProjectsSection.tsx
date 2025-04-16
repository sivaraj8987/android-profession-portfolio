
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "E-commerce Platform",
    description: "A full-stack e-commerce platform with product catalog, shopping cart, and payment processing.",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
    tech: "React, Node.js, MongoDB, Stripe",
    github: "#",
    demo: "#"
  },
  {
    title: "Task Management App",
    description: "A productivity application that helps users organize tasks, set priorities, and track progress.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    tech: "React, Redux, Firebase",
    github: "#",
    demo: "#"
  },
  {
    title: "Data Visualization Dashboard",
    description: "An interactive dashboard that visualizes complex data sets using charts and filters.",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
    tech: "React, D3.js, Express",
    github: "#",
    demo: "#"
  }
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-16 bg-muted/50">
      <div className="container">
        <h2 className="text-3xl font-bold mb-6 text-center">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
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
              <CardContent>
                <p className="text-muted-foreground">{project.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" size="sm" asChild>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    Code
                  </a>
                </Button>
                <Button size="sm" asChild>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Demo
                  </a>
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
