
import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
  return (
    <section id="about" className="py-16 bg-background">
      <div className="container">
        <h2 className="text-3xl font-bold mb-6 text-center">About Me</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <Card>
              <CardContent className="p-6">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1587&auto=format&fit=crop"
                  alt="Profile"
                  className="rounded-lg w-full h-auto object-cover"
                />
              </CardContent>
            </Card>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-4">Hi, I'm <span className="text-primary">Your Name</span></h3>
            <p className="text-muted-foreground mb-4">
              I am a passionate professional with expertise in [Your Field]. With [X] years of experience, 
              I specialize in delivering high-quality solutions that meet client needs and business objectives.
            </p>
            <p className="text-muted-foreground">
              I am dedicated to continuous learning and staying current with industry trends. 
              My goal is to leverage my skills and experience to create meaningful impact through my work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
