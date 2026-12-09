
import { Github, Linkedin, Mail } from "lucide-react";
import WhatsAppIcon, { WHATSAPP_URL } from "@/components/icons/WhatsAppIcon";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/60 bg-card/60 backdrop-blur-md py-8">
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 opacity-70" />
      <div className="section-container flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 via-cyan-500 to-violet-500 text-xs font-bold text-white">
            SR
          </span>
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Sivaraj Rajendran. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="mailto:sivaraj4official@gmail.com"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-background/80 text-muted-foreground transition-all hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-500"
            aria-label="Email"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-background/80 text-muted-foreground transition-all hover:border-green-500/50 hover:bg-green-500/10 hover:text-green-500"
            aria-label="WhatsApp"
            title="Chat on WhatsApp"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/sivaraj8987"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-background/80 text-muted-foreground transition-all hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-500"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/sivaraj-rajendran-1084a587"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-background/80 text-muted-foreground transition-all hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-500"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
