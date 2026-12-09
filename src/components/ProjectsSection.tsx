
import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  ArrowUpRight,
  Car,
  CheckCircle2,
  Code,
  CreditCard,
  Factory,
  Layers,
  Monitor,
  Shirt,
  Smartphone,
  Store,
  Users,
} from "lucide-react";
import { useInView } from "@/hooks/useInView";

const projects = [
  {
    title: "CVS Healthcare",
    category: "Healthcare",
    badgeClass: "bg-violet-500/90 text-white",
    overlayGradient: "from-violet-600/40 via-transparent to-transparent",
    headerBg: "from-violet-500/20 via-purple-500/15 to-indigo-500/20",
    borderHover: "hover:border-violet-500/50",
    description: "Built healthcare app screens using Kotlin, Java, Jetpack Compose, and XML with MVVM, Clean Architecture, and Hilt. Also worked on CI/CD build automation and quick feature prototyping.",
    tech: "Kotlin, Java, Jetpack Compose, XML, MVVM, Clean Architecture, Hilt, CI/CD",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=2072&auto=format&fit=crop",
  },
  {
    title: "Health Reminder",
    category: "Healthcare",
    badgeClass: "bg-emerald-500/90 text-white",
    overlayGradient: "from-emerald-600/40 via-transparent to-transparent",
    headerBg: "from-emerald-500/20 via-teal-500/15 to-cyan-500/20",
    borderHover: "hover:border-emerald-500/50",
    description: "Built a medication and daily activity reminder app using Java, Kotlin, and MVVM. Added Huawei Mobile Services (HMS) features like Notification, Maps, and Awareness Kit.",
    tech: "Java, Kotlin, MVVM, HMS Notification, Maps, Awareness Kit",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "United Health Exchange (UHX)",
    category: "MedTech B2B",
    badgeClass: "bg-cyan-500/90 text-white",
    overlayGradient: "from-cyan-600/40 via-transparent to-transparent",
    headerBg: "from-cyan-500/20 via-sky-500/15 to-blue-500/20",
    borderHover: "hover:border-cyan-500/50",
    description: "Built a B2B pharmacy marketplace app connecting buyers and sellers, using Java Architecture Components, Room DB, and Retrofit for API calls.",
    tech: "Java, Architecture Components, Room DB, Retrofit",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Fooddoo",
    category: "Food Delivery",
    badgeClass: "bg-amber-500/90 text-white",
    overlayGradient: "from-amber-600/40 via-transparent to-transparent",
    headerBg: "from-amber-500/20 via-orange-500/15 to-rose-500/20",
    borderHover: "hover:border-amber-500/50",
    description: "Built a live food delivery app with a Java backend, custom Material UI screens, SQLite, Retrofit, Google Maps, and Firebase push notifications (FCM).",
    tech: "Java, Material UI, SQLite, Retrofit, Google Maps SDK, FCM",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=2080&auto=format&fit=crop",
  },
  {
    title: "98.6 Fever Watch / Helyxon",
    category: "IoT & HealthTech",
    badgeClass: "bg-rose-500/90 text-white",
    overlayGradient: "from-rose-600/40 via-transparent to-transparent",
    headerBg: "from-rose-500/25 via-pink-500/15 to-amber-500/20",
    borderHover: "hover:border-rose-500/50",
    description: "Built a Bluetooth (BLE) app for continuous fever tracking in children with live temperature updates and alerts.",
    tech: "Android, BLE, IoT, Real-time Alerts",
    icon: Activity,
    iconColor: "text-rose-500",
  },
  {
    title: "TVS Tyre Building Automation",
    category: "Industrial",
    badgeClass: "bg-teal-500/90 text-white",
    overlayGradient: "from-teal-600/40 via-transparent to-transparent",
    headerBg: "from-teal-500/25 via-emerald-500/15 to-cyan-500/20",
    borderHover: "hover:border-teal-500/50",
    description: "Built a set of 15 separate apps using SQLite and push notifications to help track and update factory floor work.",
    tech: "Android, SQLite, Push Notifications, 15-App Suite",
    icon: Factory,
    iconColor: "text-teal-500",
  },
  {
    title: "Smart Laundry",
    category: "Services",
    badgeClass: "bg-sky-500/90 text-white",
    overlayGradient: "from-sky-600/40 via-transparent to-transparent",
    headerBg: "from-sky-500/25 via-cyan-500/15 to-blue-500/20",
    borderHover: "hover:border-sky-500/50",
    description: "Built an app for clients in Norway to book dry cleaning or washing, pick fabric types, and check order history.",
    tech: "Android, Booking Flow, Order Tracking",
    icon: Shirt,
    iconColor: "text-sky-500",
  },
  {
    title: "The StarMall",
    category: "Shopping",
    badgeClass: "bg-purple-500/90 text-white",
    overlayGradient: "from-purple-600/40 via-transparent to-transparent",
    headerBg: "from-purple-500/25 via-fuchsia-500/15 to-pink-500/20",
    borderHover: "hover:border-purple-500/50",
    description: "Built a social shopping app where store owners can share products and earn money.",
    tech: "Android, Social Network, E-Commerce",
    icon: Store,
    iconColor: "text-purple-500",
  },
  {
    title: "I Remember You",
    category: "Social",
    badgeClass: "bg-fuchsia-500/90 text-white",
    overlayGradient: "from-fuchsia-600/40 via-transparent to-transparent",
    headerBg: "from-fuchsia-500/20 via-violet-500/15 to-purple-500/20",
    borderHover: "hover:border-fuchsia-500/50",
    description: "Built an app that lets users send quick custom messages with one click to stay in touch with friends and family.",
    tech: "Java, Volley, FCM",
    image: "https://images.unsplash.com/photo-1606327054629-64c8b0fd6e4f?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "dCLOUD",
    category: "Education",
    badgeClass: "bg-indigo-500/90 text-white",
    overlayGradient: "from-indigo-600/40 via-transparent to-transparent",
    headerBg: "from-indigo-500/20 via-blue-500/15 to-cyan-500/20",
    borderHover: "hover:border-indigo-500/50",
    description: "Built a student progress, attendance, and chart report tracking app for Ace Creative Learning.",
    tech: "Android, Java, SQLite, Reports",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=2074&auto=format&fit=crop",
  },
  {
    title: "iVictory",
    category: "Productivity",
    badgeClass: "bg-lime-600/90 text-white",
    overlayGradient: "from-lime-600/40 via-transparent to-transparent",
    headerBg: "from-lime-500/25 via-emerald-500/15 to-teal-500/20",
    borderHover: "hover:border-lime-500/50",
    description: "Built a daily habit tracking and reminder app.",
    tech: "Android, Habit Tracking, Reminders",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
  },
  {
    title: "Xcellapay Card & NextStep Card",
    category: "FinTech",
    badgeClass: "bg-blue-600/90 text-white",
    overlayGradient: "from-blue-600/40 via-transparent to-transparent",
    headerBg: "from-blue-500/25 via-indigo-500/15 to-cyan-500/20",
    borderHover: "hover:border-blue-500/50",
    description: "Built a US-based app for checking card transactions, managing alerts, and setting spending limits.",
    tech: "Android, FinTech, Transaction Alerts, Card Controls",
    icon: CreditCard,
    iconColor: "text-blue-500",
  },
  {
    title: "Introduce'em",
    category: "Social",
    badgeClass: "bg-pink-500/90 text-white",
    overlayGradient: "from-pink-600/40 via-transparent to-transparent",
    headerBg: "from-pink-500/25 via-rose-500/15 to-violet-500/20",
    borderHover: "hover:border-pink-500/50",
    description: "Built a social network app with a feed and layout similar to Facebook.",
    tech: "Android, Social Feed, Custom UI",
    icon: Users,
    iconColor: "text-pink-500",
  },
  {
    title: "Mahindra With You Hamesha",
    category: "Automotive",
    badgeClass: "bg-orange-500/90 text-white",
    overlayGradient: "from-orange-600/40 via-transparent to-transparent",
    headerBg: "from-orange-500/20 via-amber-500/15 to-rose-500/20",
    borderHover: "hover:border-orange-500/50",
    description: "Built a vehicle info and service tracking app with Google Maps, SQLite offline storage, and JSON services.",
    tech: "Android SDK, Java, Google Maps, SQLite, JSON",
    image: "https://images.unsplash.com/photo-1571987502227-9231b837d92a?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Toyota Make My Car",
    category: "Web App",
    badgeClass: "bg-cyan-600/90 text-white",
    overlayGradient: "from-cyan-600/40 via-transparent to-transparent",
    headerBg: "from-cyan-500/25 via-indigo-500/15 to-violet-500/20",
    borderHover: "hover:border-cyan-500/50",
    description: "Built a web app for Toyota genuine accessories and moved the code from ActionScript 2.0 to 3.0.",
    tech: "Flash, ActionScript 2.0 to 3.0, Web",
    icon: Car,
    iconColor: "text-cyan-500",
  },
];

const otherAndroidProjects = [
  { name: "Garson Staff & Customer Platform", tone: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" },
  { name: "Nearest Location Finder", tone: "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300" },
  { name: "YrReport", tone: "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300" },
  { name: "HUP", tone: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300" },
  { name: "Sernita", tone: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300" },
  { name: "Mahindra Small CV", tone: "border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300" },
  { name: "Mahindra Farm Vehicles", tone: "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300" },
  { name: "Mahindra XUV & Rexton", tone: "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300" },
  { name: "KYC", tone: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300" },
];

const otherFlashProjects = [
  { name: "Mahindra Product Information System KIOSK", tone: "border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-300" },
  { name: "Mahindra 360 (Executable Versions)", tone: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300" },
  { name: "Mahindra XUV & Rexton (Windows Tablet PC)", tone: "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300" },
  { name: "Human Resource Project (TANMIA)", tone: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" },
  { name: "Toyota Sales Society Flash Quiz Engine", tone: "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300" },
];

const ProjectsSection = () => {
  const { ref, isInView } = useInView();
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  return (
    <section
      id="projects"
      ref={ref}
      className={`relative py-14 md:py-16 transition-all duration-1000 transform ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/[0.03] to-transparent" />
      <div className="section-container relative z-10">
        <div className="text-center mb-12">
          <span className="section-badge mb-3">
            <Smartphone className="h-3.5 w-3.5" />
            Projects
          </span>
          <h2 className="text-3xl md:text-4xl font-bold">
            Apps &amp; <span className="gradient-text">Projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const FallbackIcon = project.icon ?? Smartphone;
            return (
              <Card
                key={index}
                className={`group overflow-hidden rounded-2xl border-border/70 bg-card/90 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl flex flex-col ${project.borderHover}`}
              >
                <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${project.headerBg}`}>
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${project.overlayGradient}`} />
                    </>
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center bg-grid-pattern">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border/60 bg-card/85 shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                        <FallbackIcon className={`h-8 w-8 ${project.iconColor ?? "text-primary"}`} />
                      </div>
                    </div>
                  )}
                  <span
                    className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-md backdrop-blur-sm ${project.badgeClass}`}
                  >
                    {project.category}
                  </span>
                </div>
                <CardHeader className="p-5 pb-2.5">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {project.tech.split(",").map((techItem) => (
                      <Badge key={techItem.trim()} variant="secondary" className="text-[11px] font-medium">
                        {techItem.trim()}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow px-5 pb-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                </CardContent>
                <CardFooter className="flex justify-end border-t border-border/50 px-5 py-2.5">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="flex items-center gap-1.5 rounded-full hover:bg-primary/10 hover:text-primary"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Code className="h-4 w-4" />
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Other Android & Flash Projects */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="rounded-2xl border-border/70 bg-card/85 backdrop-blur-sm overflow-hidden">
            <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <CardTitle className="text-lg">Other Android Projects</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    More Android apps I worked on
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {otherAndroidProjects.map((item) => (
                  <Badge
                    key={item.name}
                    variant="outline"
                    className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium ${item.tone}`}
                  >
                    {item.name}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border/70 bg-card/85 backdrop-blur-sm overflow-hidden">
            <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-orange-500 to-violet-500" />
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                  <Monitor className="h-4 w-4" />
                </span>
                <div>
                  <CardTitle className="text-lg">Other Flash &amp; Desktop Projects</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    KIOSK, Windows Tablet PC, and Flash apps
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {otherFlashProjects.map((item) => (
                  <Badge
                    key={item.name}
                    variant="outline"
                    className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium ${item.tone}`}
                  >
                    {item.name}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={selectedProject !== null} onOpenChange={(open) => !open && setSelectedProject(null)}>
        {selectedProject && (
          <DialogContent className="sm:max-w-lg rounded-2xl">
            <DialogHeader>
              <div className="mb-2">
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${selectedProject.badgeClass}`}>
                  {selectedProject.category}
                </span>
              </div>
              <DialogTitle className="text-2xl">{selectedProject.title}</DialogTitle>
              <DialogDescription className="text-base pt-1">{selectedProject.description}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className={`h-52 overflow-hidden rounded-xl border border-border/60 bg-gradient-to-br ${selectedProject.headerBg}`}>
                {selectedProject.image ? (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-grid-pattern">
                    {(() => {
                      const ModalIcon = selectedProject.icon ?? Smartphone;
                      return <ModalIcon className={`h-14 w-14 ${selectedProject.iconColor ?? "text-primary"}`} />;
                    })()}
                  </div>
                )}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Tech Stack &amp; Scope
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.split(",").map((techItem) => (
                    <Badge key={techItem.trim()} variant="secondary" className="px-3 py-1">
                      {techItem.trim()}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
