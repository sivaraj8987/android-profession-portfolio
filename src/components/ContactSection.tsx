
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send, Sparkles } from "lucide-react";
import WhatsAppIcon, { WHATSAPP_URL } from "@/components/icons/WhatsAppIcon";
import { useState } from "react";
import { toast } from "@/components/ui/use-toast";
import { useInView } from "@/hooks/useInView";

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { ref, isInView } = useInView();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend or email service
    toast({
      title: "Message sent!",
      description: "Thank you for your message. I will get back to you soon.",
    });
    // Clear form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`relative py-14 md:py-16 transition-all duration-1000 transform ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="section-container">
        <div className="text-center mb-10">
          <span className="section-badge mb-3">
            <Mail className="h-3.5 w-3.5" />
            Let&apos;s Connect
          </span>
          <h2 className="text-3xl md:text-4xl font-bold">
            Contact <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 relative group flex">
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 opacity-20 blur transition-opacity group-hover:opacity-35" />
            <Card className="relative w-full rounded-2xl border-border/70 bg-card/90 backdrop-blur-sm flex flex-col justify-center">
              <CardContent className="p-6 sm:p-7">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="rounded-xl"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your.email@example.com"
                        className="rounded-xl"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can I help you?"
                      className="min-h-[145px] rounded-xl"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-md shadow-emerald-500/20 hover:opacity-95 border-0"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
              <a
                href="mailto:sivaraj4official@gmail.com"
                className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card/85 p-4 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</p>
                  <p className="text-sm font-medium">sivaraj4official@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+919787492903"
                className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card/85 p-4 transition-all hover:-translate-y-0.5 hover:border-cyan-500/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium">+91 9787492903</p>
                </div>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card/85 p-4 transition-all hover:-translate-y-0.5 hover:border-green-500/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-500/15 text-green-600 dark:text-green-400">
                  <WhatsAppIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">WhatsApp</p>
                  <p className="text-sm font-medium">Chat on WhatsApp (+91 9787492903)</p>
                </div>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Maraimalainagar,+Chengalpattu,+TN"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card/85 p-4 transition-all hover:-translate-y-0.5 hover:border-violet-500/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Location</p>
                  <p className="text-sm font-medium">Maraimalainagar, Chengalpattu, TN</p>
                </div>
              </a>
          </div>
        </div>

        <div className="mt-8 mx-auto max-w-3xl text-center rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-violet-500/10 p-5 sm:p-6">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            Open to Work &amp; Freelance
          </div>
          <h3 className="text-xl font-bold mb-1">Get In Touch</h3>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-xl mx-auto">
            I&apos;m open to full-time roles, freelance work, and Android app projects. Feel free to send a message
            or call if you&apos;d like to talk about working together.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
