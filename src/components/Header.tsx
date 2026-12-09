
import { useState } from "react";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import { Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (!element) return;

  const header = document.querySelector("header");
  const headerHeight = header ? header.getBoundingClientRect().height : 64;
  const paddingTop = parseFloat(window.getComputedStyle(element).paddingTop) || 0;
  const visibleTopGap = 24;
  const offset = headerHeight - Math.max(0, paddingTop - visibleTopGap);

  let elementTop = 0;
  let current: HTMLElement | null = element;
  while (current) {
    elementTop += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }

  window.scrollTo({
    top: Math.max(0, elementTop - offset),
    behavior: 'smooth'
  });
};

const Header = () => {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="section-container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 via-cyan-500 to-violet-500 text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition-transform group-hover:scale-105">
            SR
          </span>
          <span className="hidden sm:inline bg-gradient-to-r from-foreground to-foreground/75 bg-clip-text">
            Sivaraj Rajendran
          </span>
        </Link>

        <div className="hidden md:flex">
          <NavigationMenu>
            <NavigationMenuList className="space-x-1 rounded-full border border-border/60 bg-card/70 px-2 py-1 shadow-sm">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.id}>
                  <NavigationMenuLink
                    className="inline-flex h-8 items-center justify-center rounded-full px-3.5 text-sm font-medium text-muted-foreground transition-all hover:bg-gradient-to-r hover:from-emerald-500/15 hover:to-cyan-500/15 hover:text-foreground"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    href={`#${item.id}`}
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full border-border/70 bg-card/70 hover:border-emerald-500/50 hover:bg-emerald-500/10"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-[1.15rem] w-[1.15rem] text-amber-400" />
            ) : (
              <Moon className="h-[1.15rem] w-[1.15rem] text-violet-600" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden rounded-full" aria-label="Open navigation menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2.5 text-left">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 via-cyan-500 to-violet-500 text-xs font-bold text-white">
                    SR
                  </span>
                  <span>Sivaraj Rajendran</span>
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      scrollToSection(item.id);
                    }}
                    className="rounded-xl px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-emerald-500/10 hover:text-foreground"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
