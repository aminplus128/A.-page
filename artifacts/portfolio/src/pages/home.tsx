import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Video, Mic, PenTool, Code, Send, Instagram, Facebook, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <div className="noise-overlay"></div>
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 p-6 mix-blend-difference flex justify-between items-center">
        <div className="font-display font-bold text-2xl tracking-tighter uppercase text-white" data-testid="text-logo">NARDSH</div>
        <Button variant="outline" className="rounded-none border-white text-white hover:bg-white hover:text-black font-mono uppercase text-xs" data-testid="button-nav-contact">
          Available for work
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center px-6 md:px-12 lg:px-24 z-10 pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.png" 
            alt="Abstract creative background" 
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
            data-testid="img-hero-bg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Badge variant="outline" className="mb-6 rounded-none border-primary text-primary font-mono bg-primary/10 px-3 py-1" data-testid="badge-role">
              CONTENT CREATOR / DIGITAL CREATIVE
            </Badge>
            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-display font-bold leading-[0.85] tracking-tighter mb-6 text-white" data-testid="text-hero-name">
              <span className="block">AMINE</span>
              <span className="block text-transparent" style={{ WebkitTextStroke: "2px #8B5CF6" }}>KADI</span>
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col md:flex-row gap-6 md:items-end mt-12"
          >
            <p className="max-w-md text-lg md:text-xl text-muted-foreground font-light leading-relaxed" data-testid="text-hero-desc">
              1.5 years building an underground aesthetic. Design, video editing, and digital art crafted entirely on mobile.
            </p>
            <Button className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-mono w-fit" data-testid="button-hero-explore">
              Explore my world <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-card border-y border-border relative z-10" data-testid="section-skills">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-8" data-testid="text-skills-heading">Raw<br/>Proficiency</h2>
              <p className="text-muted-foreground font-mono mb-8 max-w-sm">No excuses. High-tier creative output generated through resourcefulness and constraint.</p>
              
              <div className="flex flex-wrap gap-3" data-testid="list-tools">
                {["Godot", "Alight Motion", "PicsArt", "IbisPaint"].map(tool => (
                  <Badge key={tool} variant="secondary" className="rounded-none font-mono py-1.5 px-3 bg-secondary/10 text-secondary border border-secondary/20">
                    {tool}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-8 justify-center">
              {[
                { name: "Video Editing", score: 7, icon: Video, color: "bg-primary" },
                { name: "Voice Acting", score: 6, icon: Mic, color: "bg-secondary" },
                { name: "Drawing", score: 4, icon: PenTool, color: "bg-white" },
                { name: "Programming", score: 1, icon: Code, color: "bg-muted" },
              ].map((skill, idx) => (
                <div key={skill.name} className="group" data-testid={`skill-bar-${skill.name.toLowerCase().replace(' ', '-')}`}>
                  <div className="flex justify-between items-end mb-2 font-mono text-sm">
                    <span className="flex items-center gap-2 text-white">
                      <skill.icon className="w-4 h-4" /> {skill.name}
                    </span>
                    <span className="text-muted-foreground">{skill.score}/10</span>
                  </div>
                  <div className="h-2 w-full bg-muted relative overflow-hidden">
                    <motion.div 
                      className={`absolute top-0 left-0 h-full ${skill.color}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.score * 10}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: idx * 0.1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-32 px-6 md:px-12 lg:px-24 relative z-10" data-testid="section-projects">
        <h2 className="text-5xl md:text-7xl font-display font-bold mb-16 text-center" data-testid="text-projects-heading">Selected<br/>Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <Card className="rounded-none border-border bg-transparent overflow-hidden group cursor-pointer" data-testid="card-project-design">
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <img src="/images/projects-design.png" alt="Creative Design" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                <div className="font-mono text-xs text-primary mb-2">01 — VISUAL COMPOSITION</div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">Creative Personal Designs</h3>
                <p className="text-muted-foreground text-sm font-light opacity-0 transition-opacity duration-300 group-hover:opacity-100">Exploring color theory and structured visual chaos.</p>
              </div>
            </div>
          </Card>

          <Card className="rounded-none border-border bg-transparent overflow-hidden group cursor-pointer" data-testid="card-project-video">
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <img src="/images/projects-video.png" alt="Video Editing" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                <div className="font-mono text-xs text-secondary mb-2">02 — ALIGHT MOTION</div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">Short Video Editing</h3>
                <p className="text-muted-foreground text-sm font-light opacity-0 transition-opacity duration-300 group-hover:opacity-100">Focusing on visual rhythm and smooth transitions.</p>
              </div>
            </div>
          </Card>

          <Card className="rounded-none border-border bg-transparent overflow-hidden group cursor-pointer md:col-span-2" data-testid="card-project-art">
            <div className="relative aspect-[21/9] overflow-hidden bg-muted">
              <img src="/images/projects-art.png" alt="Digital Art" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                <div className="font-mono text-xs text-white mb-2">03 — IBISPAINT</div>
                <h3 className="text-3xl font-display font-bold text-white mb-2">Digital Art</h3>
                <p className="text-muted-foreground text-sm font-light max-w-md opacity-0 transition-opacity duration-300 group-hover:opacity-100">Refining artistic style and control through raw digital drawing techniques.</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Services & Pricing */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-primary text-primary-foreground relative z-10" data-testid="section-services">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 text-black mix-blend-overlay">Services<br/>& Rates</h2>
            <p className="text-xl font-mono opacity-90 mb-12">Starting from $8–10 depending on complexity.</p>
            
            <div className="space-y-8">
              <div className="border-l-4 border-black pl-6 py-2" data-testid="service-video">
                <h3 className="text-2xl font-display font-bold mb-2">Video Editing</h3>
                <ul className="space-y-2 font-mono text-sm opacity-80">
                  <li>— Short-form (YouTube / Reels)</li>
                  <li>— Creative ideas based on client needs</li>
                  <li>— Delivery depends on complexity</li>
                </ul>
              </div>
              <div className="border-l-4 border-black pl-6 py-2" data-testid="service-voice">
                <h3 className="text-2xl font-display font-bold mb-2">Voice Acting</h3>
                <ul className="space-y-2 font-mono text-sm opacity-80">
                  <li>— Voice type: Calm, expressive</li>
                  <li>— Languages: Arabic / English</li>
                  <li>— Samples available upon request</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="bg-black/10 p-8 md:p-12 flex flex-col justify-center border border-black/20">
            <h3 className="font-mono text-xl mb-6 text-black uppercase font-bold tracking-widest">Work Protocol</h3>
            <ul className="space-y-6 font-sans text-lg">
              <li className="flex items-start gap-4">
                <div className="mt-1 w-2 h-2 bg-black rounded-full" />
                <p>Prefers working independently to maintain creative focus.</p>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 w-2 h-2 bg-black rounded-full" />
                <p>Strict commitment to deadlines. No excuses.</p>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 w-2 h-2 bg-black rounded-full" />
                <p>Handles pressure calmly and efficiently.</p>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 w-2 h-2 bg-black rounded-full" />
                <p>Open to revisions. The final product must be right.</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="py-32 px-6 md:px-12 lg:px-24 bg-card border-t border-border relative z-10" data-testid="section-contact">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-6xl md:text-8xl font-display font-bold mb-8 uppercase" data-testid="text-contact-heading">Let's Build.</h2>
          <p className="text-xl text-muted-foreground font-mono mb-12 max-w-2xl mx-auto">
            Ready to elevate your content? Reach out via social channels to discuss your project requirements.
          </p>
          
          <div className="flex justify-center gap-6 mb-24" data-testid="list-socials">
            <Button variant="outline" size="icon" className="w-16 h-16 rounded-none border-primary text-primary hover:bg-primary hover:text-white" asChild>
              <a href="#" data-testid="link-instagram"><Instagram className="w-8 h-8" /></a>
            </Button>
            <Button variant="outline" size="icon" className="w-16 h-16 rounded-none border-secondary text-secondary hover:bg-secondary hover:text-white" asChild>
              <a href="#" data-testid="link-facebook"><Facebook className="w-8 h-8" /></a>
            </Button>
            <Button variant="outline" size="icon" className="w-16 h-16 rounded-none border-white text-white hover:bg-white hover:text-black" asChild>
              <a href="#" data-testid="link-whatsapp"><MessageCircle className="w-8 h-8" /></a>
            </Button>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 text-sm font-mono text-muted-foreground">
            <span>© {new Date().getFullYear()} AMINE KADI (NARDSH)</span>
            <div className="flex gap-4 mt-4 md:mt-0">
              <span className="text-secondary">GOAL: 100K YT SUBS</span>
              <span className="text-primary">MOBILE ONLY</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
