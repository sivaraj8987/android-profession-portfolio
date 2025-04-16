
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import { ArrowDown, Download, Smartphone } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="min-h-[calc(100vh-4rem)] flex items-center bg-background">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="flex flex-col justify-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Hi, I'm <span className="text-primary">Sivaraj Rajendran</span>
                </h1>
                <p className="text-xl md:text-2xl mb-6 text-muted-foreground">
                  Senior Android Developer
                </p>
                <p className="text-muted-foreground mb-8">
                  Experienced in building scalable, high-performance Android applications 
                  using Kotlin, Java, Jetpack, and Firebase with over 14 years of IT experience.
                </p>
                <div className="flex gap-4">
                  <Button asChild className="flex items-center gap-2">
                    <a href="/Resume_Sivaraj_Android_Developer_2025.pdf" download>
                      <Download className="h-4 w-4" />
                      View Resume
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href="#projects">
                      <Smartphone className="h-4 w-4 mr-2" />
                      View Projects
                    </a>
                  </Button>
                </div>
              </div>
              <div className="hidden lg:flex items-center justify-center">
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/20">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1587&auto=format&fit=crop" 
                    alt="Sivaraj Rajendran"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
              <a href="#about" aria-label="Scroll down">
                <ArrowDown className="h-8 w-8" />
              </a>
            </div>
          </div>
        </section>
        
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
