import { useState } from "react";
import { motion } from "framer-motion";
import { Video, Mic, PenTool, Code, Instagram, Facebook, MessageCircle, Menu, X } from "lucide-react";
import profilePhoto from "@assets/Picsart_26-05-04_08-31-50-243_1777880081499.png";
import profileIcon from "@assets/Picsart_25-12-06_14-11-49-979_1777883607178.jpg";

const LB = "rgb(113, 177, 201)";

type Lang = "en" | "ar" | "fr";

const translations = {
  en: {
    dir: "ltr" as const,
    nav: ["Home", "About", "Skills", "Works", "Services", "Contact"],
    hero: {
      greeting: "Hi There!",
      name: "Nerdsh",
      badge: "Content Creator / Digital Creative",
      desc: "1.5 years of creative work in video editing, design, digital art, and voice acting — all built on mobile.",
      contact: "Contact Me",
    },
    about: {
      heading: "About Me",
      desc1: "I'm Amine Kadi, known as Nerdsh — a content creator and digital creative specializing in design, video editing, and artistic work. My goal is to develop my skills, expand my opportunities, and build a strong presence in freelancing and content creation.",
      desc2: "I work entirely on mobile — proof that creativity isn't about the tools you have, it's about what you do with them.",
      stats: [
        { label: "Experience", value: "1.5 Yrs" },
        { label: "Projects", value: "4+" },
        { label: "Languages", value: "AR / EN" },
        { label: "Device", value: "Mobile" },
      ],
      toolsLabel: "Tools I Use",
      workStyleLabel: "Work Style",
      workStyle: ["Independent & focused", "Committed to deadlines", "Calm under pressure", "Open to revisions"],
    },
    skills: { heading: "Skills" },
    skillNames: ["Video Editing", "Voice Acting", "Drawing", "Programming"],
    works: {
      heading: "Works",
      projects: [
        { number: "01", tag: "Visual Design", title: "Creative Personal Designs", desc: "A collection of designs to improve skills in color theory and visual composition." },
        { number: "02", tag: "Video Editing", title: "Short Video Editing", desc: "Short videos using Alight Motion, focusing on visual rhythm and smooth transitions." },
        { number: "03", tag: "Digital Art", title: "Digital Art", desc: "Digital drawing to refine artistic style and control." },
        { number: "04", tag: "Voice Acting", title: "Voice Samples", desc: "Voice performances in a calm, expressive style in Arabic and English." },
      ],
    },
    services: {
      heading: "Services",
      video: {
        title: "Video Editing",
        items: ["Short-form (YouTube / Reels)", "Creative ideas based on client needs", "Delivery depends on complexity"],
      },
      voice: {
        title: "Voice Acting",
        items: ["Voice type: Calm, expressive", "Languages: Arabic / English", "Samples available upon request"],
      },
      pricing: "Pricing",
      pricingValue: "Starting from $8 – $10",
      pricingNote: "Depending on project complexity",
      quote: "Get a Quote",
    },
    contact: {
      heading: "Contact",
      desc: "Feel free to reach out via any of the platforms below. Ready to discuss your next project.",
      whatsapp: "WhatsApp: +213 798 22 70 26",
      thanks: "Thanks for visiting",
    },
  },
  ar: {
    dir: "rtl" as const,
    nav: ["الرئيسية", "عني", "المهارات", "الأعمال", "الخدمات", "التواصل"],
    hero: {
      greeting: "أهلاً!",
      name: "نيردش",
      badge: "صانع محتوى / مبدع رقمي",
      desc: "سنة ونصف من العمل الإبداعي في مونتاج الفيديو، التصميم، الفن الرقمي، والتمثيل الصوتي — كل ذلك عبر الهاتف فقط.",
      contact: "تواصل معي",
    },
    about: {
      heading: "عني",
      desc1: "أنا أمين كادي، المعروف بـ نيردش — صانع محتوى ومبدع رقمي متخصص في التصميم، مونتاج الفيديو، والعمل الفني. هدفي تطوير مهاراتي وتوسيع فرصي وبناء حضور قوي في العمل الحر وصناعة المحتوى.",
      desc2: "أعمل بالكامل عبر الهاتف — دليل على أن الإبداع لا يتعلق بالأدوات التي تملكها، بل بما تصنعه بها.",
      stats: [
        { label: "الخبرة", value: "١.٥ سنة" },
        { label: "المشاريع", value: "+٤" },
        { label: "اللغات", value: "ع / إ / ف" },
        { label: "الجهاز", value: "موبايل" },
      ],
      toolsLabel: "الأدوات المستخدمة",
      workStyleLabel: "أسلوب العمل",
      workStyle: ["مستقل ومركّز", "ملتزم بالمواعيد", "هادئ تحت الضغط", "منفتح على التعديلات"],
    },
    skills: { heading: "المهارات" },
    skillNames: ["مونتاج الفيديو", "التمثيل الصوتي", "الرسم", "البرمجة"],
    works: {
      heading: "الأعمال",
      projects: [
        { number: "٠١", tag: "تصميم بصري", title: "تصاميم شخصية إبداعية", desc: "مجموعة من التصاميم لتطوير المهارات في نظرية الألوان والتكوين البصري." },
        { number: "٠٢", tag: "مونتاج", title: "مقاطع فيديو قصيرة", desc: "مقاطع فيديو باستخدام Alight Motion مع تركيز على الإيقاع البصري والانتقالات السلسة." },
        { number: "٠٣", tag: "فن رقمي", title: "الفن الرقمي", desc: "رسم رقمي لصقل الأسلوب الفني والتحكم فيه." },
        { number: "٠٤", tag: "تمثيل صوتي", title: "عينات صوتية", desc: "أداءات صوتية بأسلوب هادئ ومعبّر باللغتين العربية والإنجليزية." },
      ],
    },
    services: {
      heading: "الخدمات",
      video: {
        title: "مونتاج الفيديو",
        items: ["فيديوهات قصيرة (يوتيوب / ريلز)", "أفكار إبداعية حسب احتياجات العميل", "وقت التسليم يعتمد على التعقيد"],
      },
      voice: {
        title: "التمثيل الصوتي",
        items: ["نوع الصوت: هادئ ومعبّر", "اللغات: عربي / إنجليزي", "عينات متاحة عند الطلب"],
      },
      pricing: "الأسعار",
      pricingValue: "ابتداءً من $8 – $10",
      pricingNote: "حسب تعقيد المشروع",
      quote: "احصل على عرض",
    },
    contact: {
      heading: "التواصل",
      desc: "لا تتردد في التواصل عبر أي من المنصات أدناه. جاهز لمناقشة مشروعك القادم.",
      whatsapp: "واتساب: +213 798 22 70 26",
      thanks: "شكراً لزيارتك",
    },
  },
  fr: {
    dir: "ltr" as const,
    nav: ["Accueil", "À propos", "Compétences", "Travaux", "Services", "Contact"],
    hero: {
      greeting: "Bonjour !",
      name: "Nerdsh",
      badge: "Créateur de contenu / Créatif digital",
      desc: "1 an et demi de travail créatif en montage vidéo, design, art numérique et doublage — entièrement sur mobile.",
      contact: "Me contacter",
    },
    about: {
      heading: "À propos",
      desc1: "Je suis Amine Kadi, connu sous le nom de Nerdsh — créateur de contenu et créatif digital spécialisé dans le design, le montage vidéo et le travail artistique. Mon objectif est de développer mes compétences, élargir mes opportunités et bâtir une présence solide en freelance.",
      desc2: "Je travaille entièrement sur mobile — preuve que la créativité ne dépend pas des outils qu'on possède, mais de ce qu'on en fait.",
      stats: [
        { label: "Expérience", value: "1,5 An" },
        { label: "Projets", value: "4+" },
        { label: "Langues", value: "AR / EN" },
        { label: "Appareil", value: "Mobile" },
      ],
      toolsLabel: "Outils utilisés",
      workStyleLabel: "Style de travail",
      workStyle: ["Indépendant et concentré", "Respectueux des délais", "Calme sous pression", "Ouvert aux révisions"],
    },
    skills: { heading: "Compétences" },
    skillNames: ["Montage vidéo", "Doublage", "Dessin", "Programmation"],
    works: {
      heading: "Travaux",
      projects: [
        { number: "01", tag: "Design visuel", title: "Designs personnels créatifs", desc: "Une collection de designs pour améliorer les compétences en théorie des couleurs et en composition visuelle." },
        { number: "02", tag: "Montage vidéo", title: "Montage de courtes vidéos", desc: "Courtes vidéos avec Alight Motion, axées sur le rythme visuel et les transitions fluides." },
        { number: "03", tag: "Art numérique", title: "Art numérique", desc: "Dessin numérique pour affiner le style artistique et le contrôle." },
        { number: "04", tag: "Doublage", title: "Échantillons vocaux", desc: "Performances vocales dans un style calme et expressif, en arabe et en anglais." },
      ],
    },
    services: {
      heading: "Services",
      video: {
        title: "Montage vidéo",
        items: ["Format court (YouTube / Reels)", "Idées créatives selon les besoins du client", "Délai selon la complexité"],
      },
      voice: {
        title: "Doublage",
        items: ["Type de voix : Calme, expressif", "Langues : Arabe / Anglais", "Échantillons disponibles sur demande"],
      },
      pricing: "Tarifs",
      pricingValue: "À partir de $8 – $10",
      pricingNote: "Selon la complexité du projet",
      quote: "Obtenir un devis",
    },
    contact: {
      heading: "Contact",
      desc: "N'hésitez pas à me contacter via l'une des plateformes ci-dessous. Prêt à discuter de votre prochain projet.",
      whatsapp: "WhatsApp : +213 798 22 70 26",
      thanks: "Merci de votre visite",
    },
  },
};

const skillIcons = [Video, Mic, PenTool, Code];
const skillScores = [7, 6, 4, 1];

const CONTACTS = {
  instagram: "https://www.instagram.com/amin.lrx28?igsh=MXBwdmQycWlzaWVpNg==",
  facebook: "https://www.facebook.com/takakura.ken.927528",
  whatsapp: "https://wa.me/213798227026",
};

const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ar", label: "ع" },
  { code: "fr", label: "FR" },
];

function Sidebar({ active, onNav, t }: { active: string; t: typeof translations["en"]; onNav: (s: string) => void }) {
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
        {t.nav.map((label, i) => {
          const id = ["Home", "About", "Skills", "Works", "Services", "Contact"][i];
          return (
            <button
              key={id}
              onClick={() => onNav(id)}
              data-testid={`nav-link-${id.toLowerCase()}`}
              className="text-left text-xs font-semibold uppercase tracking-widest px-3 py-2 rounded transition-all"
              style={active === id ? { backgroundColor: LB, color: "white" } : { color: "#6b7280" }}
            >
              {label}
            </button>
          );
        })}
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
  const [lang, setLang] = useState<Lang>("en");

  const t = translations[lang];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className={`flex min-h-screen bg-gray-50 font-sans ${lang === "ar" ? "lang-ar" : ""}`} dir={t.dir}>
      {/* Desktop Sidebar */}
      <div className={`hidden md:flex w-36 lg:w-44 shrink-0 fixed top-0 h-screen z-30 ${t.dir === "rtl" ? "right-0" : "left-0"}`}>
        <Sidebar active={activeNav} onNav={scrollToSection} t={t} />
      </div>

      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-white border-b border-gray-200 flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <img src={profileIcon} alt="logo" className="w-8 h-8 rounded-full border" style={{ borderColor: LB }} />
          <span className="font-bold text-sm uppercase tracking-widest">Nerdsh</span>
        </div>
        <div className="flex items-center gap-2">
          {/* Language switcher mobile */}
          <div className="flex gap-1">
            {LANGS.map(({ code, label }) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                data-testid={`lang-btn-mobile-${code}`}
                className="text-xs font-bold px-2 py-1 rounded transition-all"
                style={lang === code ? { backgroundColor: LB, color: "white" } : { color: "#6b7280" }}
              >
                {label}
              </button>
            ))}
          </div>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="button-mobile-menu">
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-14 left-0 right-0 z-20 bg-white border-b border-gray-200 shadow-md px-4 py-3 flex flex-col gap-2">
          {t.nav.map((label, i) => {
            const id = ["Home", "About", "Skills", "Works", "Services", "Contact"][i];
            return (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="text-left text-xs font-semibold uppercase tracking-widest px-3 py-2 rounded hover-lb-bg transition-all"
                data-testid={`mobile-nav-${id.toLowerCase()}`}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      {/* Main content */}
      <main className={`flex-1 pt-14 md:pt-0 ${t.dir === "rtl" ? "md:mr-36 lg:mr-44" : "md:ml-36 lg:ml-44"}`}>

        {/* HERO */}
        <section id="home" className="min-h-screen flex items-center bg-white px-8 md:px-14 lg:px-20 py-16">
          <div className={`flex flex-col-reverse md:flex-row items-center gap-10 w-full max-w-5xl mx-auto ${t.dir === "rtl" ? "md:flex-row-reverse" : ""}`}>
            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: t.dir === "rtl" ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gray-400 font-semibold uppercase tracking-widest text-sm mb-2" data-testid="text-hero-greeting">{t.hero.greeting}</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-tight mb-3" data-testid="text-hero-name">
                {lang === "ar" ? (
                  <><span style={{ color: LB }}>{t.hero.name}</span></>
                ) : (
                  <>I'm <span style={{ color: LB }}>{t.hero.name}</span></>
                )}
              </h1>
              <div
                className="inline-block text-white text-xs font-bold uppercase tracking-widest px-3 py-1 mb-5"
                style={{ backgroundColor: LB }}
                data-testid="badge-role"
              >
                {t.hero.badge}
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-sm" data-testid="text-hero-desc">
                {t.hero.desc}
              </p>

              {/* Language Switcher */}
              <div className="flex gap-2 mb-4" data-testid="lang-switcher">
                {LANGS.map(({ code, label }) => (
                  <button
                    key={code}
                    onClick={() => setLang(code)}
                    data-testid={`lang-btn-${code}`}
                    className="text-xs font-bold px-3 py-1.5 border rounded transition-all"
                    style={
                      lang === code
                        ? { backgroundColor: LB, color: "white", borderColor: LB }
                        : { backgroundColor: "white", color: "#6b7280", borderColor: "#e5e7eb" }
                    }
                  >
                    {label === "ع" ? "عربي" : label === "EN" ? "English" : "Français"}
                  </button>
                ))}
              </div>

              <button
                onClick={() => scrollToSection("Contact")}
                className="bg-black text-white text-xs font-bold uppercase tracking-widest px-6 py-3 hover-lb-bg transition-all"
                data-testid="button-hero-contact"
              >
                {t.hero.contact}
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
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-10" style={{ backgroundColor: LB }}></div>
                <h2 className="text-3xl md:text-4xl font-black uppercase" data-testid="text-about-heading">{t.about.heading}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <div>
                  <p className="text-gray-600 leading-relaxed mb-6 text-sm" data-testid="text-about-desc">{t.about.desc1}</p>
                  <p className="text-gray-600 leading-relaxed text-sm">{t.about.desc2}</p>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {t.about.stats.map((stat) => (
                      <div key={stat.label} className="bg-white border border-gray-200 p-4" data-testid={`stat-${stat.label}`}>
                        <div className="text-xl font-black num-en" style={{ color: LB }}>{stat.value}</div>
                        <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-white text-xs font-bold uppercase tracking-widest px-3 py-1 inline-block mb-4" style={{ backgroundColor: LB }}>
                    {t.about.toolsLabel}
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
                    <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: LB }}>{t.about.workStyleLabel}</div>
                    <ul className="space-y-2 text-sm text-gray-300">
                      {t.about.workStyle.map((item) => (
                        <li key={item}>— {item}</li>
                      ))}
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
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-10" style={{ backgroundColor: LB }}></div>
                <h2 className="text-3xl md:text-4xl font-black uppercase" data-testid="text-skills-heading">{t.skills.heading}</h2>
              </div>
              <div className="space-y-7 max-w-2xl">
                {t.skillNames.map((name, idx) => {
                  const Icon = skillIcons[idx];
                  return (
                    <div key={name} data-testid={`skill-${idx}`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4" style={{ color: LB } as React.CSSProperties} />
                          <span className="text-sm font-semibold">{name}</span>
                        </div>
                        <span className="text-xs font-bold text-gray-400 num-en">{skillScores[idx] * 10}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: LB }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skillScores[idx] * 10}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: idx * 0.12, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* WORKS */}
        <section id="works" className="py-20 px-8 md:px-14 lg:px-20 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-10" style={{ backgroundColor: LB }}></div>
                <h2 className="text-3xl md:text-4xl font-black uppercase" data-testid="text-works-heading">{t.works.heading}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {t.works.projects.map((p, idx) => (
                  <motion.div
                    key={idx}
                    className="bg-white border border-gray-200 p-6 hover-lb-border hover:shadow-md transition-all cursor-default"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    data-testid={`card-project-${idx}`}
                  >
                    <div className="text-3xl font-black text-gray-100 mb-3">{p.number}</div>
                    <div className="inline-block text-white text-xs font-bold uppercase tracking-widest px-2 py-0.5 mb-3" style={{ backgroundColor: LB }}>{p.tag}</div>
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
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-10" style={{ backgroundColor: LB }}></div>
                <h2 className="text-3xl md:text-4xl font-black uppercase" data-testid="text-services-heading">{t.services.heading}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="border border-gray-200 p-7 hover-lb-border transition-all" data-testid="service-video">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: LB }}>
                      <Video className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-black text-lg uppercase">{t.services.video.title}</h3>
                  </div>
                  <ul className="text-sm text-gray-500 space-y-2">
                    {t.services.video.items.map((item) => (
                      <li key={item} className="flex gap-2"><span className="font-bold" style={{ color: LB }}>—</span>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="border border-gray-200 p-7 hover-lb-border transition-all" data-testid="service-voice">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: LB }}>
                      <Mic className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-black text-lg uppercase">{t.services.voice.title}</h3>
                  </div>
                  <ul className="text-sm text-gray-500 space-y-2">
                    {t.services.voice.items.map((item) => (
                      <li key={item} className="flex gap-2"><span className="font-bold" style={{ color: LB }}>—</span>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-7 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" style={{ backgroundColor: LB }} data-testid="pricing-banner">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-white/70 mb-1">{t.services.pricing}</div>
                  <div className="text-2xl font-black text-white num-en">{t.services.pricingValue}</div>
                  <div className="text-sm text-white/80 mt-1">{t.services.pricingNote}</div>
                </div>
                <button
                  onClick={() => scrollToSection("Contact")}
                  className="bg-black text-white text-xs font-bold uppercase tracking-widest px-6 py-3 hover:bg-white hover:text-black transition-all shrink-0"
                  data-testid="button-services-contact"
                >
                  {t.services.quote}
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20 px-8 md:px-14 lg:px-20 bg-black text-white">
          <div className="max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-1 h-10" style={{ backgroundColor: LB }}></div>
                <h2 className="text-3xl md:text-4xl font-black uppercase" data-testid="text-contact-heading">{t.contact.heading}</h2>
              </div>
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
                <div>
                  <p className="text-gray-400 text-sm mb-6 max-w-sm leading-relaxed">{t.contact.desc}</p>
                  <div className="flex gap-4" data-testid="list-socials">
                    <a href={CONTACTS.instagram} target="_blank" rel="noreferrer" data-testid="link-instagram" className="w-11 h-11 border border-gray-700 flex items-center justify-center hover-lb-bg transition-all">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href={CONTACTS.facebook} target="_blank" rel="noreferrer" data-testid="link-facebook" className="w-11 h-11 border border-gray-700 flex items-center justify-center hover-lb-bg transition-all">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a href={CONTACTS.whatsapp} target="_blank" rel="noreferrer" data-testid="link-whatsapp" className="w-11 h-11 border border-gray-700 flex items-center justify-center hover-lb-bg transition-all">
                      <MessageCircle className="w-5 h-5" />
                    </a>
                  </div>
                  <p className="text-gray-500 text-xs mt-4">{t.contact.whatsapp}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs uppercase tracking-widest text-gray-500 mb-2">{t.contact.thanks}</div>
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
