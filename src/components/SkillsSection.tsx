
import { Card, CardContent } from "@/components/ui/card";
import { Code, Database, Layout, LineChart } from "lucide-react";

const skills = [
  { 
    name: "Front-end Development", 
    description: "HTML, CSS, JavaScript, React, TypeScript", 
    icon: <Layout className="h-8 w-8 text-primary" />
  },
  { 
    name: "Back-end Development", 
    description: "Node.js, Express, REST APIs, GraphQL", 
    icon: <Database className="h-8 w-8 text-primary" />
  },
  { 
    name: "Programming", 
    description: "Python, Java, C++, Problem Solving", 
    icon: <Code className="h-8 w-8 text-primary" />
  },
  { 
    name: "Data Analysis", 
    description: "SQL, Excel, Data Visualization, Analytics", 
    icon: <LineChart className="h-8 w-8 text-primary" />
  }
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 bg-muted/50">
      <div className="container">
        <h2 className="text-3xl font-bold mb-6 text-center">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
