/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Terminos from "./pages/Terminos";
import Privacidad from "./pages/Privacidad";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { 
  MessageSquare, 
  Clock, 
  Users, 
  ChevronRight, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Menu, 
  X,
  Zap,
  Target,
  BarChart3,
  ShieldCheck,
  Building2,
  Calendar,
  Cpu,
  Instagram,
  Linkedin
} from "lucide-react";

// --- Components ---

const Logo = ({ className = "h-8" }: { className?: string }) => {
  return (
    <Link to="/" className={`flex items-center ${className}`}>
      <img 
        src="/logo-upliftai.png" 
        alt="upliftAI Logo" 
        className="h-full w-auto object-contain scale-[1.7] md:scale-[2.4] origin-left transition-transform"
      />
    </Link>
  );
};

const Navbar = ({ onOpenModal }: { onOpenModal: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pt-6 px-4 md:px-6">
        <div 
        className={`max-w-[60rem] mx-auto transition-all duration-500 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl flex items-center justify-between pl-3 pr-2 py-1 md:pl-5 md:pr-2 md:py-1.5 relative ${
          isScrolled ? "shadow-2xl shadow-highlight/5 border-white/20" : ""
        }`}
      >
        <div className="flex items-center z-10 -ml-1 md:-ml-10 shrink-0 md:pr-[80px]">
          <a href="#" className="flex items-center">
            <Logo className="h-8 md:h-[40px]" />
          </a>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center justify-center gap-7 mx-auto">
          <a href="#solucion" className="text-[13.5px] font-medium text-white/70 hover:text-white transition-colors">Solución</a>
          <a href="#como-funciona" className="text-[13.5px] font-medium text-white/70 hover:text-white transition-colors">Cómo funciona</a>
          <a href="#beneficios" className="text-[13.5px] font-medium text-white/70 hover:text-white transition-colors">Beneficios</a>
          <a href="#testimonios" className="text-[13.5px] font-medium text-white/70 hover:text-white transition-colors">Testimonios</a>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2 z-10 shrink-0">
          <button 
            onClick={onOpenModal}
            className="px-5 py-2 rounded-full bg-white text-black font-semibold text-[13.5px] hover:bg-white/90 transition-all active:scale-95 shadow-lg shadow-white/10 whitespace-nowrap"
          >
            Solicitar demo
          </button>
          <a 
            href="https://wa.me/542255414409" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full bg-transparent border border-white/20 text-white font-semibold text-[13.5px] hover:bg-white/10 transition-all active:scale-95 whitespace-nowrap"
          >
            Contactanos
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="md:hidden absolute top-20 left-4 right-4 bg-black/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 flex flex-col gap-8 shadow-2xl"
          >
            <a href="#solucion" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-medium text-white">Solución</a>
            <a href="#como-funciona" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-medium text-white">Cómo funciona</a>
            <a href="#beneficios" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-medium text-white">Beneficios</a>
            <div className="flex flex-col gap-4 pt-4">
              <button 
                onClick={() => { setIsMobileMenuOpen(false); onOpenModal(); }}
                className="w-full py-4 rounded-xl bg-white text-black font-bold text-lg"
              >
                Solicitar demo
              </button>
              <a 
                href="https://wa.me/542255414409" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-4 rounded-xl border border-white/20 text-white font-bold text-lg block text-center"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const BackgroundAtmosphere = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-black">
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.03]" />
      
      {/* Central Shadow Blobs - Color #161523 - MORE VISIBLE */}
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.5, 0.8, 0.5],
          x: [0, 40, -40, 0],
          y: [0, -30, 30, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[65%] bg-[#161523] rounded-full blur-[120px]" 
      />

      {/* Side Ambient Shadows */}
      <motion.div 
        animate={{ 
          x: [-30, 100, -30], 
          opacity: [0.4, 0.6, 0.4]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[10%] -left-[10%] w-[55%] h-[55%] bg-[#32304E]/50 rounded-full blur-[100px]" 
      />
      
      {/* Right Moving Shadow #161523 */}
      <motion.div 
        animate={{ 
          y: [-80, 80, -80],
          x: [0, -50, 0],
          opacity: [0.5, 0.7, 0.5]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] -right-[5%] w-[45%] h-[45%] bg-[#161523] rounded-full blur-[110px]" 
      />

      {/* Left Moving Shadow #161523 */}
      <motion.div 
        animate={{ 
          y: [50, -50, 50],
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] -left-[5%] w-[50%] h-[50%] bg-[#161523] rounded-full blur-[120px]" 
      />
      
      {/* Bottom Right Shadow #161523 */}
      <motion.div 
        animate={{ 
          width: ["35%", "45%", "35%"],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-[10%] -right-[10%] w-[45%] h-[45%] bg-[#161523] rounded-full blur-[90px]" 
      />
    </div>
  );
};

const WhatsAppMockup = () => {
  const [messages, setMessages] = useState([
    { id: 1, type: "client", text: "Hola, busco un 3 ambientes en Güemes para compra, hasta USD 120.000.", time: "10:30" },
    { id: 2, type: "ai", text: "Hola, con gusto te ayudo. ¿Priorizás cochera, balcón o ambas?", time: "10:30" },
    { id: 3, type: "client", text: "Cochera si puede ser.", time: "10:31" },
    { id: 4, type: "ai", text: "Perfecto. Tengo opciones que encajan en Güemes con cochera y dentro de tu presupuesto. Si querés, te muestro las más relevantes y coordinamos una visita.", time: "10:31" }
  ]);

  return (
    <motion.div 
      initial={{ y: 150, opacity: 0, scale: 0.9 }}
      whileInView={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ duration: 1, type: "spring", bounce: 0.3 }}
      viewport={{ once: true, margin: "-100px" }}
      className="relative w-full max-w-[320px] mx-auto md:max-w-[360px]"
    >
      {/* Phone Case */}
      <div className="relative z-10 p-3 bg-[#0a0a0f] rounded-[3rem] border-4 border-white/10 shadow-2xl overflow-hidden aspect-[9/18.5]">
        {/* Screen */}
        <div className="w-full h-full bg-[#161523] rounded-[2.2rem] overflow-hidden flex flex-col border border-white/5">
          {/* Header */}
          <div className="p-4 bg-secondary flex items-center gap-3 border-b border-white/5">
            <div className="w-8 h-8 rounded-full bg-accent/10 border border-white/5 flex items-center justify-center overflow-hidden">
              <img src="/logomark.png" alt="upliftAI" className="w-4 h-4 object-contain scale-[1.8]" />
            </div>
            <div>
              <div className="text-xs font-bold text-white leading-tight">Sara · Asesora virtual</div>
              <div className="text-[10px] text-accent font-medium">En línea</div>
            </div>
          </div>

          {/* Chat area */}
          <div className="flex-1 p-4 flex flex-col gap-3 overflow-y-auto">
            {messages.map((msg, idx) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: msg.type === "client" ? -10 : 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + idx * 0.8 }}
                className={`max-w-[85%] p-3 rounded-2xl text-[13px] leading-relaxed shadow-sm ${
                  msg.type === "client" 
                    ? "bg-secondary text-muted self-start rounded-tl-none" 
                    : "bg-accent text-primary font-medium self-end rounded-tr-none"
                }`}
              >
                {msg.text}
                <div className={`text-[9px] mt-1 text-right ${msg.type === "client" ? "text-accent/60" : "text-primary/60"}`}>
                  {msg.time}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input field area */}
          <div className="p-4 bg-secondary/50 border-t border-white/5 flex items-center gap-2">
            <div className="flex-1 h-8 bg-primary rounded-full px-3 flex items-center text-[11px] text-muted/40">
              Escribe un mensaje...
            </div>
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
              <ArrowRight size={14} className="text-primary" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Device Shadows and Glows */}
      <div className="absolute -inset-4 bg-highlight/5 blur-3xl -z-10 rounded-[4rem]" />
    </motion.div>
  );
};

const SectionHeading = ({ badge, title, subtitle, centered = true, className = "mb-16", titleClassName = "mb-10" }: { badge?: string, title: React.ReactNode, subtitle?: string, centered?: boolean, className?: string, titleClassName?: string }) => (
  <div className={`${centered ? "text-center mx-auto max-w-7xl px-4" : "text-left max-w-2xl"} ${className}`}>
    {badge && (
      <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-bold text-xs tracking-wider uppercase mb-6">
        {badge}
      </span>
    )}
    <h2 className={`text-5xl md:text-7xl font-display font-medium text-white leading-[1.1] ${titleClassName}`}>
      {title}
    </h2>
    {subtitle && (
      <p className="text-lg text-white/70 font-light leading-relaxed max-w-3xl mx-auto">
        {subtitle}
      </p>
    )}
  </div>
);

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 rounded-[2rem] bg-secondary/30 border border-white/5 hover:border-accent/20 transition-all group"
  >
    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
      <Icon size={24} className="text-accent" />
    </div>
    <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
    <p className="text-white/60 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const StepCard = ({ number, title, description }: { number: string, title: string, description: string }) => (
  <div className="relative p-8 flex flex-col items-center text-center">
    <div className="text-7xl font-display font-black text-white/5 absolute -top-4 -left-0 z-0 select-none">
      {number}
    </div>
    <div className="relative z-10">
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const TestimonialCard = ({ quote, author, role }: { quote: string, author: string, role: string }) => (
  <div className="p-8 rounded-[2rem] bg-secondary/20 border border-white/5 flex flex-col justify-between">
    <p className="text-lg text-muted/90 italic mb-8 leading-relaxed">
      "{quote}"
    </p>
    <div>
      <div className="font-bold text-white">{author}</div>
      <div className="text-xs text-accent font-medium uppercase tracking-tighter">{role}</div>
    </div>
  </div>
);

// --- Demo Modal ---

const sendLeadForm = async (data: any) => {
  try {
    await fetch("https://n8n-n8n.1gssxo.easypanel.host/webhook-test/3896b994-9591-4bf7-8f2f-078dd8899fb0", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });
  } catch (error) {
    console.error("Error al enviar lead al webhook:", error);
  }
};

const DemoModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    nombre: "", inmobiliaria: "", ciudad: "", whatsapp: "", consultas: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setFormData({ nombre: "", inmobiliaria: "", ciudad: "", whatsapp: "", consultas: "" });
      setError("");
      setIsSubmitting(false);
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.nombre || !formData.inmobiliaria || !formData.ciudad || !formData.whatsapp || !formData.consultas) {
      setError("Por favor completá todos los campos.");
      return;
    }

    const wppRegex = /^[+0-9\s-]{8,20}$/;
    if (!wppRegex.test(formData.whatsapp)) {
      setError("El número de WhatsApp no parece válido.");
      return;
    }

    setIsSubmitting(true);
    
    try {
      await sendLeadForm(formData);
      
      const numeroDestino = "542255414409";
      const mensaje = `Hola, acabo de solicitar una demo desde la web.\nNombre: ${formData.nombre}\nInmobiliaria: ${formData.inmobiliaria}\nCiudad: ${formData.ciudad}\nWhatsApp: ${formData.whatsapp}\nConsultas por día: ${formData.consultas}\nQuiero ver cómo funcionaría upliftAI en mi inmobiliaria!`;
      
      const url = `https://wa.me/${numeroDestino}?text=${encodeURIComponent(mensaje)}`;
      window.open(url, "_blank");
      
      onClose();
    } catch (err) {
      setError("Hubo un error al procesar la solicitud. Por favor intentá de nuevo.");
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
            onClick={onClose}
          />
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 py-8 pointer-events-none">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg bg-[#0e0d16] border border-white/10 rounded-3xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-full"
            >
              <div className="flex items-start justify-between p-6 border-b border-white/5 shrink-0">
                <div>
                  <h3 className="text-2xl font-bold text-white font-display">Solicitá una demo</h3>
                  <p className="text-white/60 text-sm mt-2 max-w-[90%] leading-relaxed">Completá estos datos y seguí por WhatsApp para coordinarla.</p>
                </div>
                <button onClick={onClose} className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-white/70 transition-colors shrink-0">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto custom-scrollbar">
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center font-medium">{error}</div>}
                  
                  <div>
                    <label className="block text-[11px] font-bold text-white/50 mb-2 uppercase tracking-widest">Nombre</label>
                    <input type="text" value={formData.nombre} onChange={(e) => setFormData({...formData, nombre: e.target.value})} className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-highlight focus:ring-1 focus:ring-highlight transition-all" placeholder="Tu nombre completo" />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-white/50 mb-2 uppercase tracking-widest">Inmobiliaria</label>
                    <input type="text" value={formData.inmobiliaria} onChange={(e) => setFormData({...formData, inmobiliaria: e.target.value})} className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-highlight focus:ring-1 focus:ring-highlight transition-all" placeholder="Nombre de tu empresa" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-white/50 mb-2 uppercase tracking-widest">Ciudad</label>
                      <input type="text" value={formData.ciudad} onChange={(e) => setFormData({...formData, ciudad: e.target.value})} className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-highlight focus:ring-1 focus:ring-highlight transition-all" placeholder="Ubicación" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-white/50 mb-2 uppercase tracking-widest">WhatsApp</label>
                      <input type="tel" value={formData.whatsapp} onChange={(e) => setFormData({...formData, whatsapp: e.target.value})} className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-highlight focus:ring-1 focus:ring-highlight transition-all" placeholder="+54 9..." />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-white/50 mb-2 uppercase tracking-widest">Consultas de WhatsApp x Día</label>
                    <select value={formData.consultas} onChange={(e) => setFormData({...formData, consultas: e.target.value})} className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-highlight focus:ring-1 focus:ring-highlight transition-all appearance-none" style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23FFFFFF%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem top 50%', backgroundSize: '0.65rem auto' }}>
                      <option value="" disabled>Seleccioná una opción</option>
                      <option value="0-10">0-10</option>
                      <option value="10-30">10-30</option>
                      <option value="30-50">30-50</option>
                      <option value="+50">+50</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button type="submit" disabled={isSubmitting} className="w-full py-4 rounded-xl bg-highlight text-primary font-black text-lg hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 mt-4">
                      {isSubmitting ? "Procesando..." : "Continuar por WhatsApp"}
                    </button>
                    <p className="text-[10.5px] text-center text-white/30 mt-4 font-medium uppercase tracking-widest">
                      Tus datos están protegidos y no enviamos spam.
                    </p>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-highlight selection:text-primary">
      <BackgroundAtmosphere />
      <Navbar onOpenModal={() => setIsDemoModalOpen(true)} />

      <Routes>
        <Route path="/terminos" element={<Terminos />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/" element={
          <main className="relative z-10 pt-16">
        
        {/* --- Hero Section --- */}
        <section className="relative px-6 py-4 md:py-8 flex flex-col items-center w-full">
          <div className="min-h-[85vh] flex flex-col items-center justify-center w-full">
            <SectionHeading 
              title={<>No pierdas más consultas por <span className="text-accent">responder tarde</span> en WhatsApp</>}
              subtitle="Implementamos agentes de IA para inmobiliarias que responden igual que un humano, filtran interesados reales y ayudan a convertir conversaciones en visitas."
              centered={true}
              className="mb-20"
              titleClassName="mb-10"
            />
            
            <div className="flex justify-center mt-2">
              <button 
                onClick={() => setIsDemoModalOpen(true)}
                className="group relative overflow-hidden px-16 py-3 rounded-full bg-highlight text-primary font-bold text-[15px] hover:scale-[1.02] transition-transform shadow-[0_0_40px_rgba(227,224,255,0.15)] flex items-center justify-center"
              >
                {/* Capa de iluminación permanente que aparece y se queda */}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/80 transition-colors duration-500 ease-out z-0 pointer-events-none" />
                
                {/* Haz de luz rápido que barre */}
                <div className="absolute inset-0 w-[150%] -translate-x-[150%] bg-gradient-to-r from-transparent via-white to-transparent skew-x-12 group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out z-0 pointer-events-none" />
                <span className="relative z-10 flex items-center gap-2">
                  Solicitar demo <ChevronRight size={18} />
                </span>
              </button>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-6xl mx-auto grid md:grid-cols-2 gap-24 items-center mb-32 mt-20"
          >
            {/* Visual Part */}
            <div className="relative">
              <WhatsAppMockup />
            </div>

            {/* Content Part */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.4 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.15,
                    delayChildren: 0.2
                  }
                }
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-10 md:pl-12"
            >
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: 30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
                }}
                className="flex items-start gap-4 group"
              >
                <div className="p-3 rounded-2xl bg-accent/5 border border-accent/10 group-hover:bg-accent/10 transition-colors">
                  <Zap size={22} className="text-highlight" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Respuesta inmediata</h4>
                  <p className="text-white/50 text-sm leading-relaxed">Responde en segundos mientras el interés del lead está en su punto más alto.</p>
                </div>
              </motion.div>
              
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: 30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
                }}
                className="flex items-start gap-4 group"
              >
                <div className="p-3 rounded-2xl bg-accent/5 border border-accent/10 group-hover:bg-accent/10 transition-colors">
                  <Target size={22} className="text-highlight" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Calificación automática</h4>
                  <p className="text-white/50 text-sm leading-relaxed">Identifica operación, zona, presupuesto y necesidad antes de pasar el lead al equipo.</p>
                </div>
              </motion.div>
              
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: 30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
                }}
                className="flex items-start gap-4 group"
              >
                <div className="p-3 rounded-2xl bg-accent/5 border border-accent/10 group-hover:bg-accent/10 transition-colors">
                  <MessageSquare size={22} className="text-highlight" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Entiende texto y audios</h4>
                  <p className="text-white/50 text-sm leading-relaxed">El agente puede interpretar mensajes escritos y audios para mantener la conversación fluida.</p>
                </div>
              </motion.div>

              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: 30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
                }}
                className="flex items-start gap-4 group"
              >
                <div className="p-3 rounded-2xl bg-accent/5 border border-accent/10 group-hover:bg-accent/10 transition-colors">
                  <BarChart3 size={22} className="text-highlight" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Convertí consultas en visitas automáticamente</h4>
                  <p className="text-white/50 text-sm leading-relaxed">Hace avanzar la consulta hacia una visita o siguiente paso comercial sin dejar conversaciones colgadas.</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* --- Problem Section --- */}
        <section className="px-6 py-24 bg-black relative">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <SectionHeading 
                  badge="EL COSTO DE LA DEMORA"
                  title="Responder tarde también te hace perder ventas"
                  subtitle="En inmobiliaria, el interés del lead dura poco. Si la respuesta tarda, compara opciones, escribe a otra inmobiliaria y la oportunidad se enfría antes del primer contacto."
                  centered={false}
                />
                
                <div className="space-y-6">
                  {[
                    "Consultas fuera de horario que quedan para el día siguiente.",
                    "Leads que escriben a varias inmobiliarias al mismo tiempo.",
                    "Preguntas repetidas que consumen horas del equipo.",
                    "Conversaciones sin seguimiento ni contexto en WhatsApp."
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-white/70">
                      <X size={18} className="text-red-400/60 shrink-0" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-secondary/40 rounded-[2.5rem] p-8 border border-white/5 flex flex-col justify-center">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Lo que pasa cuando tardás en responder</h3>
                  <p className="text-sm text-highlight font-medium">El problema no es solo la demora. Es todo lo que se pierde después.</p>
                </div>

                <div className="space-y-4">
                  <div className="bg-black/40 p-5 rounded-2xl border border-white/5">
                    <h4 className="text-red-400 font-bold mb-1">Menos atención</h4>
                    <p className="text-white/60 text-sm leading-relaxed">El lead sigue buscando mientras tu respuesta no llega.</p>
                  </div>
                  <div className="bg-black/40 p-5 rounded-2xl border border-white/5">
                    <h4 className="text-red-400 font-bold mb-1">Menos control</h4>
                    <p className="text-white/60 text-sm leading-relaxed">La conversación se enfría y queda sin seguimiento.</p>
                  </div>
                  <div className="bg-black/40 p-5 rounded-2xl border border-white/5">
                    <h4 className="text-red-400 font-bold mb-1">Menos visitas</h4>
                    <p className="text-white/60 text-sm leading-relaxed">Lo que empezó como una consulta no llega al siguiente paso comercial.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- How it works --- */}
        <section id="como-funciona" className="px-6 py-32">
          <div className="container mx-auto max-w-[85rem]">
            <SectionHeading 
              badge="Tecnología"
              title="Tecnología del sistema"
              subtitle="IA de última generación integrada con tus herramientas de trabajo diarias."
            />
            
            {/* Block 1: Workflow */}
            <div className="grid lg:grid-cols-[1fr_1.2fr] gap-20 items-center mt-20 mb-40">
              <div className="relative group p-4 rounded-[3rem] bg-white/[0.03] border border-white/5 overflow-hidden shadow-2xl">
                <img 
                  src="/workflow-diagram.png" 
                  alt="upliftAI Workflow" 
                  className="w-full h-auto object-contain rounded-2xl filter brightness-90 group-hover:brightness-100 transition-all duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent pointer-none" />
              </div>

              <div className="grid sm:grid-cols-1 gap-10 lg:pl-10">
                <div className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                    <MessageSquare className="text-highlight w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2">Integrado con tu WhatsApp</h4>
                    <p className="text-white/50 text-sm leading-relaxed">Sara responde directamente en el canal donde hoy entran tus leads inmobiliarios.</p>
                  </div>
                </div>

                <div className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                    <Cpu className="text-highlight w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2">GPT-5.2 como motor de IA</h4>
                    <p className="text-white/50 text-sm leading-relaxed">Usa inteligencia avanzada para entender mensajes, interpretar intención y sostener conversaciones útiles.</p>
                  </div>
                </div>

                <div className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                    <Calendar className="text-highlight w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2">Agenda en Google Calendar</h4>
                    <p className="text-white/50 text-sm leading-relaxed">Coordina y registra visitas automáticamente sin la necesidad de ida y vuelta manual.</p>
                  </div>
                </div>

                <div className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                    <BarChart3 className="text-highlight w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2">Base en Google Sheets</h4>
                    <p className="text-white/50 text-sm leading-relaxed">Toda la información recolectada por el agente se organiza en tiempo real para tu equipo.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Block 2: CRM Dashboard */}
            <div className="grid lg:grid-cols-[1fr_2.2fr] gap-20 items-center">
              <div className="space-y-12 order-2 lg:order-1 lg:max-w-md">
                <div>
                  <h3 className="text-4xl font-bold text-white mb-6">Un panel para no perder el control</h3>
                  <p className="text-white/60 text-lg leading-relaxed mb-8">
                    La IA responde y avanza conversaciones, pero vos y tu equipo siguen teniendo visibilidad total sobre cada lead desde un panel centralizado.
                  </p>
                </div>
                
                <div className="grid gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-white/70">Vista en vivo de cada conversación</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-white/70">Intervención humana inmediata</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-white/70">Historial completo de cada lead</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-white/70">Seguimiento ordenado desde un solo lugar</span>
                  </div>
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: 60, scale: 0.95 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative group p-2 rounded-[2rem] bg-white/[0.03] border border-white/10 overflow-hidden shadow-2xl order-1 lg:order-2"
              >
                <img 
                  src="/crm-dashboard.png" 
                  alt="CRM Dashboard Chatwoot" 
                  className="w-full h-auto object-contain rounded-2xl filter brightness-95 group-hover:brightness-100 transition-all duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-bl from-accent/5 to-transparent pointer-none" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- Benefits --- */}
        <section id="beneficios" className="px-6 py-32 bg-secondary/10 border-y border-white/5">
          <div className="container mx-auto max-w-6xl">
            <SectionHeading 
              badge="Beneficios"
              title="Escalá tu inmobiliaria sin agrandar tu equipo"
              subtitle="Recuperá el control de tu WhatsApp y dejá que la IA haga el trabajo pesado."
            />

            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={Zap}
                title="Inmediatez absoluta"
                description="Respondé incluso cuando tu equipo está descansando o en visitas guiadas."
              />
              <FeatureCard 
                icon={Users}
                title="Mejor Calificación"
                description="Derivá solo leads que realmente califican para lo que estás vendiendo."
              />
              <FeatureCard 
                icon={BarChart3}
                title="Reportes de Leads"
                description="Analizá qué busca la gente en tiempo real y detectá tendencias de mercado."
              />
              <FeatureCard 
                icon={ShieldCheck}
                title="Consistencia de Marca"
                description="Asegurá que cada cliente reciba siempre el mismo nivel de atención premium."
              />
              <FeatureCard 
                icon={Building2}
                title="Fichas Automáticas"
                description="La IA puede enviar PDFs o links de propiedades según lo solicitado."
              />
              <FeatureCard 
                icon={Calendar}
                title="Agenda Inteligente"
                description="Coordiná visitas directamente según la disponibilidad de tus agentes."
              />
            </div>
          </div>
        </section>

        {/* --- Testimonials --- */}
        <section className="px-6 py-32">
          <div className="container mx-auto max-w-6xl">
            <SectionHeading 
              badge="Testimonios"
              title="Lo que dicen nuestros clientes"
            />
            
            <div className="grid md:grid-cols-3 gap-6">
              <TestimonialCard 
                quote="Desde que implementamos upliftAI, no volvimos a perder una sola consulta de fin de semana. Los leads llegan al lunes ya filtrados y listos para visitar."
                author="Martín Rodriguez"
                role="Director General | Propiedades MR"
              />
              <TestimonialCard 
                quote="La velocidad de respuesta es absurda. Los clientes se sorprenden gratamente y eso eleva mucho nuestra imagen de marca. Es como tener 3 secretarias extra."
                author="Sofía Galante"
                role="CEO | Galante Real Estate"
              />
              <TestimonialCard 
                quote="Teníamos el WhatsApp explotado y no dábamos abasto. La IA resolvió el 70% de las preguntas frecuentes, liberando mi tiempo para cerrar ventas."
                author="Javier Werthein"
                role="Broker Inmobiliario"
              />
            </div>
          </div>
        </section>

        {/* --- Final CTA --- */}
        <section className="px-6 py-32 relative overflow-hidden">
          <div className="container mx-auto max-w-4xl bg-highlight rounded-[3rem] p-12 md:p-20 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-medium text-primary mb-8">
              ¿Listo para transformar <br className="hidden md:block" /> tu inmobiliaria?
            </h2>
            <p className="text-primary/70 text-lg mb-12 max-w-xl mx-auto font-medium">
              Agendá una demo hoy y descubrí cómo un agente de IA puede potenciar tus ventas en menos de 48 horas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsDemoModalOpen(true)}
                className="px-10 py-5 rounded-full bg-primary text-highlight font-black text-xl hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Solicitar demo
              </button>
            </div>
          </div>
          
          {/* Accent Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-highlight/10 blur-[100px] -z-10" />
        </section>

          </main>
        } />
      </Routes>

      <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />

      <footer className="px-4 py-8 relative z-10 w-full max-w-6xl mx-auto pb-12">
        <div className="bg-white/[0.02] rounded-3xl border border-white/5 p-8 md:p-12 lg:p-16">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            
            {/* Col 1: Branding (takes up 2 fractional widths to balance perfectly) */}
            <div className="md:col-span-2 flex flex-col justify-start">
              <div className="mb-6 -ml-2 -mt-1">
                <Link to="/">
                  <img 
                    src="/logo-upliftai.png" 
                    alt="upliftAI Logo" 
                    className="h-10 w-auto object-left object-contain"
                  />
                </Link>
              </div>
              <p className="text-[13px] text-white/50 leading-relaxed mb-6 max-w-xs">
                Aceleramos el sector inmobiliario con inteligencia artificial aplicada a la comunicación comercial.
              </p>
              
              <div className="flex gap-4">
                <a href="https://www.instagram.com/getupliftai" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="https://ar.linkedin.com/in/juan-manuel-bidegaray-b5923626a" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

            {/* Col 2: Product */}
            <div className="flex flex-col">
              <h4 className="text-white font-bold mb-6 text-[14px]">Producto</h4>
              <ul className="flex flex-col gap-4 text-[13px] text-white/50">
                <li><a href="/#solucion" className="hover:text-white transition-colors">Agentes IA</a></li>
                <li><a href="/#como-funciona" className="hover:text-white transition-colors">Automatizaciones</a></li>
                <li><a href="/#beneficios" className="hover:text-white transition-colors">Beneficios</a></li>
                <li><button onClick={() => setIsDemoModalOpen(true)} className="hover:text-white transition-colors">Early Access</button></li>
              </ul>
            </div>

            {/* Col 3: Resources */}
            <div className="flex flex-col">
              <h4 className="text-white font-bold mb-6 text-[14px]">Recursos</h4>
              <ul className="flex flex-col gap-4 text-[13px] text-white/50">
                <li><a href="https://wa.me/542255414409" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp Soporte</a></li>
                <li><Link to="/privacidad" className="hover:text-white transition-colors">Privacidad de Datos</Link></li>
                <li><Link to="/terminos" className="hover:text-white transition-colors">Términos Legales</Link></li>
                <li><a href="mailto:contacto@uplift-ai.org" className="hover:text-white transition-colors">Soporte Técnico</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom row: Copyright (spans full width inside inner wrapper) */}
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[11px] text-white/30 hidden md:block">© 2026 upliftAI. Reservados todos los derechos.</p>
            <div className="flex flex-wrap justify-center items-center gap-4 text-[11px] text-white/30">
              <Link to="/terminos" className="hover:text-white transition-colors">Términos</Link>
              <span className="hidden sm:inline">-</span>
              <Link to="/privacidad" className="hover:text-white transition-colors">Privacidad</Link>
              <span className="hidden sm:inline">-</span>
              <a href="mailto:contacto@uplift-ai.org" className="hover:text-white transition-colors">Contacto</a>
            </div>
            <p className="text-[11px] text-white/30 md:hidden text-center mt-2">© 2026 upliftAI. Reservados todos los derechos.</p>
          </div>

        </div>
      </footer>
    </div>
  );
}
