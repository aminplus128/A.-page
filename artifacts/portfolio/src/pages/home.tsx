import { useState } from "react";
import { motion } from "framer-motion";
import { Video, Mic, PenTool, Code, Instagram, Facebook, MessageCircle, Menu, X } from "lucide-react";
import profilePhoto from "@assets/Picsart_26-05-04_08-31-50-243_1777880081499.png";
import profileIcon from "@assets/Picsart_25-12-06_14-11-49-979_1777883607178.jpg";

const LB = "rgb(113, 177, 201)";

const NAV_ITEMS = ["Home", "About", "Skills", "Works", "Services", "Contact"];

const skills = [
  { name: "Video Editing", score: 7, icon: Video },
  { name: "Voice Acting", score: 6, icon: Mic },
  { name: "Drawing", score: 4, icon: PenTool },
  { name: "Programming", score: 1, icon: Code },
];

const projects = [
  {
    id: "design",
    number: "01",
    title: "Creative Personal Designs",
    desc: "A collection of designs to improve skills in color theory and visual composition.",
    tag: "Visual Design",
  },
  {
    id: "video",
    number: "02",
    title: "Short Video Editing",
    desc: "Short videos using Alight Motion, focusing on visual rhythm and smooth transitions.",
    tag: "Video Editing",
  },
  {
    id: "art",
    number: "03",
    title: "Digital Art",
    desc: "Digital drawing to refine artistic style and control.",
    tag: "Digital Art",
  },
  {
    id: "voice",
    number: "04",
    title: "Voice Samples",
    desc: "Voice performances in a calm, expressive style in Arabic and English.",
    tag: "Voice Acting",
  },
];

const CONTACTS = {
  instagram: "https://www.instagram.com/amin.lrx28?igsh=MXBwdmQycWlzaWVpNg==",
  facebook: "https://www.facebook.com/takakura.ken.927528",
  whatsapp: "https://wa.me/213798227026",
};

function Sidebar({ active, onNav }: { active: string; onNav: (s: string) => void }) {
  return (
    <aside className="flex flex-col items-center py-8 px-4 bg-white border-r border-gray-200 h-full">
      <div className="mb-6">
        <img
          src={profileIcon}
          alt="Nerdsh logo"
          className="w-14 h-14 rounded-full object-cover border-2"
          style={{ borderColor: LB }}
          data-testid="img-sidebar-logo"
        />
      </div>
      <nav className="flex flex-col gap-1 w-full flex-1" data-testid="nav-sidebar">
        {NAV_ITEMS.map((item) => (
          <button
            key={item}
            onClick={() => onNav(item)}
            data-testid={`nav-link-${item.toLowerCase()}`}
            className="text-left text-xs font-semibold uppercase tracking-widest px-3 py-2 rounded transition-all"
            style={
              active === item
                ? { backgroundColor: LB, color: "white" }
                : {}
            }
          >
            {active !== item && (
              <span className="text-gray-500 hover:text-black">{item}</span>
            )}
            {active === item && item}
          </button>
        ))}
      </nav>
      <div className="flex flex-col gap-3 mt-6" data-testid="sidebar-socials">
        <a href={CONTACTS.instagram} target="_blank" rel="noreferrer" data-testid="sidebar-link-instagram" className="text-gray-400 hover-lb-text transition-colors">
          <Instagram className="w-4 h-4" />
        </a>
        <a href={CONTACTS.facebook} target="_blank" rel="noreferrer" data-testid="sidebar-link-facebook" className="text-gray-400 hover-lb-text transition-colors">
          <Facebook className="w-4 h-4" />
        </a>
        <a href={CONTACTS.whatsapp} target="_blank" rel="noreferrer" data-testid="sidebar-link-whatsapp" className="text-gray-400 hover-lb-text transition-colors">
          <MessageCircle className="w-4 h-4" />
        </a>
      </div>
    </aside>
  );
}

export default function Home() {
  const [activeNav, setActiveNav] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-36 lg:w-44 shrink-0 fixed top-0 left-0 h-screen z-30">
        <Sidebar active={activeNav} onNav={scrollToSection} />
      </div>

      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-white border-b border-gray-200 flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <img src={profileIcon} alt="logo" className="w-8 h-8 rounded-full border" style={{ borderColor: LB }} />
          <span className="font-bold text-sm uppercase tracking-widest">Nerdsh</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="button-mobile-menu">
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-14 left-0 right-0 z-20 bg-white border-b border-gray-200 shadow-md px-4 py-3 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-left text-xs font-semibold uppercase tracking-widest px-3 py-2 rounded hover-lb-bg transition-all"
              data-testid={`mobile-nav-${item.toLowerCase()}`}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 md:ml-36 lg:ml-44 pt-14 md:pt-0">

        {/* HERO */}
        <section id="home" className="min-h-screen flex items-center bg-white px-8 md:px-14 lg:px-20 py-16">
          <div className="flex flex-col-reverse md:flex-row items-center gap-10 w-full max-w-5xl mx-auto">
            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gray-400 font-semibold uppercase tracking-widest text-sm mb-2" data-testid="text-hero-greeting">Hi There!</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-tight mb-3" data-testid="text-hero-name">
                I'm <span style={{ color: LB }}>Nerdsh</span>
              </h1>
              <div
                className="inline-block text-white text-xs font-bold uppercase tracking-widest px-3 py-1 mb-5"
                style={{ backgroundColor: LB }}
                data-testid="badge-role"
              >
                Content Creator / Digital Creative
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm" data-testid="text-hero-desc">
                1.5 years of creative work in video editing, design, digital art, and voice acting — all built on mobile.
              </p>
              <button
                onClick={() => scrollToSection("Contact")}
                className="bg-black text-white text-xs font-bold uppercase tracking-widest px-6 py-3 hover-lb-bg transition-all"
                data-testid="button-hero-contact"
              >
                Contact Me
              </button>
            </motion.div>

            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative w-52 h-52 md:w-64 md:h-64">
                <div className="absolute inset-0 rounded-full border-4" style={{ borderColor: LB }}></div>
                <img
                  src={profilePhoto}
                  alt="Amine Kadi - Nerdsh"
                  className="w-full h-full rounded-full object-cover"
                  data-testid="img-hero-profile"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-20 px-8 md:px-14 lg:px-20 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-10" style={{ backgroundColor: LB }}></div>
                <h2 className="text-3xl md:text-4xl font-black uppercase" data-testid="text-about-heading">About Me</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <div>
                  <p className="text-gray-600 leading-relaxed mb-6 text-sm" data-testid="text-about-desc">
                    I'm <strong>Amine Kadi</strong>, known as Nerdsh — a content creator and digital creative specializing in design, video editing, and artistic work. My goal is to develop my skills, expand my opportunities, and build a strong presence in freelancing and content creation.
                  </p>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    I work entirely on mobile — proof that creativity isn't about the tools you have, it's about what you do with them.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {[
                      { label: "Experience", value: "1.5 Yrs" },
                      { label: "Projects", value: "4+" },
                      { label: "Languages", value: "AR / EN" },
                      { label: "Device", value: "Mobile" },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-white border border-gray-200 p-4" data-testid={`stat-${stat.label.toLowerCase()}`}>
                        <div className="text-xl font-black" style={{ color: LB }}>{stat.value}</div>
                        <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div
                    className="text-white text-xs font-bold uppercase tracking-widest px-3 py-1 inline-block mb-4"
                    style={{ backgroundColor: LB }}
                  >
                    Tools I Use
                  </div>
                  <div className="grid grid-cols-2 gap-3" data-testid="list-tools">
                    {["Godot", "Alight Motion", "PicsArt", "IbisPaint"].map((tool) => (
                      <div key={tool} className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-3">
                        <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: LB }}></div>
                        <span className="text-sm font-semibold">{tool}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 bg-black text-white p-5">
                    <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LB }}>Work Style</div>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li>— Independent & focused</li>
                      <li>— Committed to deadlines</li>
                      <li>— Calm under pressure</li>
                      <li>— Open to revisions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-20 px-8 md:px-14 lg:px-20 bg-white">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-10" style={{ backgroundColor: LB }}></div>
                <h2 className="text-3xl md:text-4xl font-black uppercase" data-testid="text-skills-heading">Skills</h2>
              </div>

              <div className="space-y-7 max-w-2xl">
                {skills.map((skill, idx) => (
                  <div key={skill.name} data-testid={`skill-${skill.name.toLowerCase().replace(" ", "-")}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <skill.icon className="w-4 h-4" style={{ color: LB } as React.CSSProperties} />
                        <span className="text-sm font-semibold">{skill.name}</span>
                      </div>
                      <span className="text-xs font-bold text-gray-400">{skill.score * 10}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: LB }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.score * 10}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: idx * 0.12, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* WORKS */}
        <section id="works" className="py-20 px-8 md:px-14 lg:px-20 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-10" style={{ backgroundColor: LB }}></div>
                <h2 className="text-3xl md:text-4xl font-black uppercase" data-testid="text-works-heading">Works</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {projects.map((p, idx) => (
                  <motion.div
                    key={p.id}
                    className="bg-white border border-gray-200 p-6 hover-lb-border hover:shadow-md transition-all cursor-default"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    data-testid={`card-project-${p.id}`}
                  >
                    <div className="text-3xl font-black text-gray-100 mb-3">{p.number}</div>
                    <div
                      className="inline-block text-white text-xs font-bold uppercase tracking-widest px-2 py-0.5 mb-3"
                      style={{ backgroundColor: LB }}
                    >
                      {p.tag}
                    </div>
                    <h3 className="text-base font-bold mb-2">{p.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-20 px-8 md:px-14 lg:px-20 bg-white">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-10" style={{ backgroundColor: LB }}></div>
                <h2 className="text-3xl md:text-4xl font-black uppercase" data-testid="text-services-heading">Services</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="border border-gray-200 p-7 hover-lb-border transition-all" data-testid="service-video">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: LB }}>
                      <Video className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-black text-lg uppercase">Video Editing</h3>
                  </div>
                  <ul className="text-sm text-gray-500 space-y-2">
                    <li className="flex gap-2"><span className="font-bold" style={{ color: LB }}>—</span> Short-form (YouTube / Reels)</li>
                    <li className="flex gap-2"><span className="font-bold" style={{ color: LB }}>—</span> Creative ideas based on client needs</li>
                    <li className="flex gap-2"><span className="font-bold" style={{ color: LB }}>—</span> Delivery depends on complexity</li>
                  </ul>
                </div>

                <div className="border border-gray-200 p-7 hover-lb-border transition-all" data-testid="service-voice">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: LB }}>
                      <Mic className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-black text-lg uppercase">Voice Acting</h3>
                  </div>
                  <ul className="text-sm text-gray-500 space-y-2">
                    <li className="flex gap-2"><span className="font-bold" style={{ color: LB }}>—</span> Voice type: Calm, expressive</li>
                    <li className="flex gap-2"><span className="font-bold" style={{ color: LB }}>—</span> Languages: Arabic / English</li>
                    <li className="flex gap-2"><span className="font-bold" style={{ color: LB }}>—</span> Samples available upon request</li>
                  </ul>
                </div>
              </div>

              <div className="px-7 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" style={{ backgroundColor: LB }} data-testid="pricing-banner">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-white/70 mb-1">Pricing</div>
                  <div className="text-2xl font-black text-white">Starting from $8 – $10</div>
                  <div className="text-sm text-white/80 mt-1">Depending on project complexity</div>
                </div>
                <button
                  onClick={() => scrollToSection("Contact")}
                  className="bg-black text-white text-xs font-bold uppercase tracking-widest px-6 py-3 hover:bg-white hover:text-black transition-all shrink-0"
                  data-testid="button-services-contact"
                >
                  Get a Quote
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20 px-8 md:px-14 lg:px-20 bg-black text-white">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-10" style={{ backgroundColor: LB }}></div>
                <h2 className="text-3xl md:text-4xl font-black uppercase" data-testid="text-contact-heading">Contact</h2>
              </div>

              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
                <div>
                  <p className="text-gray-400 text-sm mb-6 max-w-sm leading-relaxed">
                    Feel free to reach out via any of the platforms below. Ready to discuss your next project.
                  </p>
                  <div className="flex gap-4" data-testid="list-socials">
                    <a
                      href={CONTACTS.instagram}
                      target="_blank"
                      rel="noreferrer"
                      data-testid="link-instagram"
                      className="w-11 h-11 border border-gray-700 flex items-center justify-center hover-lb-bg transition-all"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a
                      href={CONTACTS.facebook}
                      target="_blank"
                      rel="noreferrer"
                      data-testid="link-facebook"
                      className="w-11 h-11 border border-gray-700 flex items-center justify-center hover-lb-bg transition-all"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a
                      href={CONTACTS.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      data-testid="link-whatsapp"
                      className="w-11 h-11 border border-gray-700 flex items-center justify-center hover-lb-bg transition-all"
                    >
                      <MessageCircle className="w-5 h-5" />
                    </a>
                  </div>
                  <p className="text-gray-500 text-xs mt-4">WhatsApp: +213 798 22 70 26</p>
                </div>

                <div className="text-right">
                  <div className="text-xs uppercase tracking-widest text-gray-500 mb-2">Thanks for visiting</div>
                  <div className="text-2xl font-black" style={{ color: LB }}>NERDSH</div>
                  <div className="text-xs text-gray-600 mt-2">© {new Date().getFullYear()} Amine Kadi</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

      </main>
    </div>
  );
}
