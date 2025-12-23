
import React, { useState } from 'react';
import Header from './components/Header';
import ServiceCard from './components/ServiceCard';
import WhatsAppButton from './components/AIAssistant';

const App: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    details: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = "https://wa.me/351921389999?text=Olá!%20Vim%20pelo%20site%20ia4all.eu%20e%20gostaria%20de%20saber%20mais%20sobre%20as%20vossas%20soluções%20de%20IA.";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = encodeURIComponent(`New Project Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Company: ${formData.company}\n` +
      `Email: ${formData.email}\n\n` +
      `Project Details:\n${formData.details}`
    );
    
    const mailtoLink = `mailto:hello@ia4all.eu?subject=${subject}&body=${body}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }, 800);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="scroll-section relative pt-16 pb-24 px-6 lg:pt-32 lg:pb-40 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-neon/10 rounded-full blur-[120px] animate-pulse-slow"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <div className="flex-1 flex flex-col gap-10 text-center lg:text-left z-10">
                <div className="inline-flex self-center lg:self-start items-center gap-3 px-4 py-1.5 rounded-full bg-accent-neon/10 text-accent-neon text-[10px] font-black uppercase tracking-[0.3em] border border-accent-neon/20 shadow-lg shadow-accent-neon/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-neon animate-pulse"></span>
                  Neural Network Active
                </div>
                
                {/* Título Redesenhado */}
                <h1 className="flex flex-col gap-1">
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-extralight tracking-tight text-text-subtle uppercase">
                    Elevate <span className="font-black text-text-light tracking-tighter">Business</span>
                  </span>
                  <span className="text-5xl sm:text-6xl lg:text-8xl font-black leading-none uppercase">
                    <span className="text-text-light">with </span>
                    <span className="relative inline-block group">
                      <span className="relative z-10 bg-gradient-to-r from-white via-accent-neon to-accent-neon bg-clip-text text-transparent tech-noir-glow-text italic tracking-tighter transition-all duration-700">
                        Fluid AI
                      </span>
                      <span className="absolute -bottom-2 left-0 w-full h-2 bg-accent-neon/10 -skew-x-12 group-hover:bg-accent-neon/20 transition-all"></span>
                    </span>
                  </span>
                </h1>

                <p className="text-lg sm:text-xl text-text-subtle leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
                  IA4ALL.EU delivers bespoke cognitive architectures. We turn raw data into strategic machinery through high-fidelity GenAI integrations.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start pt-4">
                  <a href="#contact" className="w-full sm:w-auto bg-accent-neon hover:bg-white text-background-dark-deep text-[10px] font-black uppercase tracking-[0.2em] h-14 px-10 rounded-md transition-all hover:-translate-y-1 shadow-xl shadow-accent-neon/20 border border-accent-neon flex items-center justify-center gap-3 group">
                    Deploy Solution
                    <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">bolt</span>
                  </a>
                  <a href="#services" className="w-full sm:w-auto bg-background-dark-deep border border-accent-neon/30 hover:bg-accent-neon/10 text-accent-neon text-[10px] font-black uppercase tracking-[0.2em] h-14 px-10 rounded-md transition-all flex items-center justify-center shadow-inner group">
                    The Ecosystem
                    <span className="material-symbols-outlined text-base ml-2 group-hover:rotate-45 transition-transform">north_east</span>
                  </a>
                </div>
              </div>

              <div className="flex-1 w-full max-w-[600px] lg:max-w-none relative group animate-float">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-accent-neon/20 to-purple-500/5 rounded-full blur-3xl -z-10 opacity-60"></div>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-accent-neon/30 bg-background-dark-deep/50 tech-noir-block group">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] ease-linear group-hover:scale-110"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200')" }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark-deep via-transparent to-accent-neon/5"></div>
                  <div className="scanline-overlay"></div>
                  <div className="absolute bottom-6 left-6 right-6 bg-background-dark-deep/80 backdrop-blur-xl p-5 rounded-xl border border-accent-neon/20 flex items-center gap-5 shadow-2xl transform transition-all group-hover:translate-y-[-10px] duration-500 tech-noir-block">
                    <div className="bg-accent-neon/20 p-3 rounded-lg text-accent-neon border border-accent-neon/30">
                      <span className="material-symbols-outlined animate-spin-slow">hub</span>
                    </div>
                    <div>
                      <p className="text-[9px] font-black uppercase text-accent-neon tracking-[0.2em] opacity-80">Sync Status</p>
                      <p className="text-sm font-bold text-text-light tech-noir-glow-text uppercase">Processing Logic...</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="scroll-section py-20 px-6 bg-background-dark-deep border-y border-accent-neon/20" id="services">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-black mb-4 text-text-light uppercase tracking-tighter">Core Services</h2>
                <p className="text-lg text-text-subtle font-light">Comprehensive AI architectures tailored for enterprise evolution.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              <ServiceCard 
                icon="terminal"
                title="Custom Development"
                description="Tailored software architecture built for your specific needs, focusing on scalability and performance."
                benefits={["Web Applications", "API Development"]}
              />
              <ServiceCard 
                icon="psychology"
                title="GenAI Solutions"
                description="Leverage LLMs and generative models to automate creativity, content generation, and data analysis."
                benefits={["Fine-tuning LLMs", "RAG Pipelines"]}
                isFeatured={true}
              />
              <ServiceCard 
                icon="hub"
                title="Integrations"
                description="Seamlessly connect modern AI tools into your existing legacy tech stack with minimal disruption."
                benefits={["Legacy System Bridge", "Cloud Migration"]}
              />
            </div>
          </div>
        </section>

        {/* GenAI Section */}
        <section className="scroll-section py-20 px-6 bg-background-dark-deep border-b border-accent-neon/10" id="genai">
           <div className="max-w-[1280px] mx-auto text-center">
             <span className="text-accent-neon font-black uppercase tracking-[0.4em] text-[10px] mb-4 block tech-noir-glow-text">Intelligence Ecosystem</span>
             <h2 className="text-3xl md:text-5xl font-black mb-12 text-text-light uppercase tracking-tighter">Generative Frontiers</h2>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['NLP Systems', 'Vision Models', 'Auto-Content', 'Predictive Ops'].map(item => (
                  <div key={item} className="p-8 tech-noir-block bg-background-dark-deep/50 hover:border-accent-neon transition-all hover:-translate-y-1 group">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle group-hover:text-accent-neon transition-colors">{item}</p>
                  </div>
                ))}
             </div>
           </div>
        </section>

        {/* IA Act Section */}
        <section className="scroll-section py-24 px-6 bg-background-dark-deep border-t border-accent-neon/20" id="ia-act">
          <div className="max-w-[1280px] mx-auto">
            <div className="bg-background-dark-deep/50 p-8 md:p-16 rounded-2xl border border-accent-neon/20 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-neon/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
              <div className="relative z-10 flex flex-col md:flex-row gap-16 items-start">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-3 mb-6 px-4 py-1.5 bg-accent-neon/10 text-accent-neon text-[10px] font-black uppercase tracking-widest rounded border border-accent-neon/20">
                    <span className="material-symbols-outlined text-sm">gavel</span>
                    Regulatory Framework
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black mb-8 text-text-light uppercase tracking-tighter">Bespoke Responsible AI</h2>
                  <p className="text-text-subtle text-lg leading-relaxed mb-6 font-light">
                    Aligned with the <strong className="text-text-light">EU IA Act</strong>, ia4all.eu integrates governance into the very fabric of our neural architectures.
                  </p>
                  <p className="text-text-subtle text-lg leading-relaxed mb-10 font-light">
                    We don't just build models; we build trust through rigorous risk assessment and radical transparency.
                  </p>
                  <div className="flex flex-wrap gap-8">
                    {['Risk Audit', 'Privacy First', 'Bias Control'].map(tag => (
                      <div key={tag} className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-accent-neon shadow-[0_0_8px_rgba(0,240,255,1)]"></span>
                        <span className="text-xs font-black uppercase tracking-widest text-text-light">{tag}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="md:w-1/3 w-full">
                  <div className="bg-background-dark-deep/80 backdrop-blur-xl border border-accent-neon/20 rounded-xl p-8 shadow-2xl text-center">
                    <div className="w-20 h-20 rounded-full bg-accent-neon/10 border border-accent-neon/30 flex items-center justify-center mx-auto mb-6 shadow-glow">
                       <svg className="w-10 h-10 text-accent-neon" fill="none" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 10L32 30H8L20 10Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                        <circle cx="20" cy="22" fill="currentColor" r="2.5"></circle>
                      </svg>
                    </div>
                    <h3 className="text-xl font-black text-text-light mb-2 uppercase tracking-tight">EU Compliance</h3>
                    <p className="text-[10px] text-text-subtle mb-8 uppercase tracking-[0.2em]">High-Risk System Advisory</p>
                    <a 
                      className="inline-flex items-center justify-center gap-3 bg-accent-neon/10 hover:bg-accent-neon text-accent-neon hover:text-background-dark-deep text-[10px] font-black uppercase tracking-[0.2em] py-4 px-8 rounded-md transition-all group border border-accent-neon/30 w-full" 
                      href={whatsappUrl} 
                      target="_blank"
                    >
                      Audit Request
                      <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">chat</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="scroll-section py-20 px-6" id="contact">
          <div className="max-w-[1280px] mx-auto">
            <div className="bg-background-dark-deep rounded-2xl p-8 md:p-16 flex flex-col lg:flex-row gap-16 text-text-light relative overflow-hidden border border-accent-neon/20 shadow-2xl shadow-accent-neon/5">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-neon/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              <div className="flex-1 z-10">
                <h2 className="text-4xl md:text-6xl font-black mb-8 text-text-light tech-noir-glow-text uppercase tracking-tighter">Ready to <br/>Innovate?</h2>
                <p className="text-text-subtle text-lg mb-12 max-w-md font-light italic">"The future isn't predicted, it's engineered."</p>
                <div className="flex flex-col gap-8">
                  <div className="flex items-center gap-5 group">
                    <div className="w-14 h-14 rounded-lg bg-accent-neon/5 flex items-center justify-center text-accent-neon border border-accent-neon/20 group-hover:bg-accent-neon group-hover:text-background-dark-deep transition-all duration-500">
                      <span className="material-symbols-outlined text-2xl">mail</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-text-subtle mb-1">Transmission</p>
                      <p className="font-bold text-xl text-text-light tracking-tight">hello@ia4all.eu</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-1 bg-background-dark-deep/40 backdrop-blur-2xl p-10 rounded-xl border border-accent-neon/10 z-10">
                {submitted ? (
                  <div className="h-full flex flex-col items-center justify-center py-12 animate-in fade-in zoom-in duration-700 text-center">
                    <div className="w-24 h-24 rounded-full bg-accent-neon/20 flex items-center justify-center mb-8 border border-accent-neon shadow-[0_0_30px_rgba(0,240,255,0.4)]">
                      <span className="material-symbols-outlined text-5xl text-accent-neon">sensors</span>
                    </div>
                    <h3 className="text-2xl font-black text-text-light mb-3 uppercase tracking-tight">Signal Received</h3>
                    <p className="text-text-subtle max-w-xs uppercase text-[10px] tracking-[0.2em]">Redirecting to secure terminal...</p>
                    <button onClick={() => setSubmitted(false)} className="mt-10 text-[10px] text-accent-neon hover:text-white font-black uppercase tracking-[0.3em] transition-colors underline underline-offset-8">New Transmission</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-text-subtle ml-1">Identity</label>
                        <input required name="name" value={formData.name} onChange={handleInputChange} className="bg-background-dark-deep/80 border border-accent-neon/20 rounded-md px-5 h-14 text-text-light focus:outline-none focus:border-accent-neon transition-all" placeholder="YOUR NAME" type="text"/>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-text-subtle ml-1">Entity</label>
                        <input name="company" value={formData.company} onChange={handleInputChange} className="bg-background-dark-deep/80 border border-accent-neon/20 rounded-md px-5 h-14 text-text-light focus:outline-none focus:border-accent-neon transition-all" placeholder="COMPANY" type="text"/>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-text-subtle ml-1">Terminal</label>
                      <input required name="email" value={formData.email} onChange={handleInputChange} className="bg-background-dark-deep/80 border border-accent-neon/20 rounded-md px-5 h-14 text-text-light focus:outline-none focus:border-accent-neon transition-all" placeholder="EMAIL ADDRESS" type="email"/>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-text-subtle ml-1">Manifesto</label>
                      <textarea required name="details" value={formData.details} onChange={handleInputChange} className="bg-background-dark-deep/80 border border-accent-neon/20 rounded-lg px-5 py-4 text-text-light focus:outline-none focus:border-accent-neon transition-all resize-none" placeholder="PROJECT DETAILS..." rows={4}></textarea>
                    </div>
                    <button disabled={isSubmitting} className={`mt-4 bg-accent-neon hover:bg-white text-background-dark-deep font-black uppercase tracking-[0.3em] h-14 rounded-md transition-all flex items-center justify-center gap-3 shadow-2xl shadow-accent-neon/20 ${isSubmitting ? 'opacity-50 scale-95 cursor-wait' : 'hover:scale-[1.02] active:scale-[0.98]'}`} type="submit">
                      {isSubmitting ? 'SYNCHRONIZING...' : 'INITIALIZE'}
                      <span className="material-symbols-outlined text-sm">rocket_launch</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background-dark-deep border-t border-accent-neon/10 py-16 px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-4 group">
             <div className="w-10 h-10 flex items-center justify-center text-accent-neon">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 10L32 30H8L20 10Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                <circle cx="20" cy="22" fill="currentColor" r="2.5"></circle>
              </svg>
            </div>
            <div className="flex items-center tracking-tighter">
              <span className="text-2xl font-black text-accent-neon tech-noir-glow-text">IA</span>
              <span className="text-xl font-extralight text-text-light ml-1 uppercase tracking-[0.2em]">4ALL</span>
              <span className="ml-2 px-1.5 py-0.5 rounded border border-accent-neon/20 text-[8px] font-black text-accent-neon/40 uppercase tracking-widest">.EU</span>
            </div>
          </div>
          <p className="text-[10px] text-text-subtle uppercase tracking-[0.4em] font-medium">
            © 2024 IA4ALL.EU • HIGH-FIDELITY COGNITIVE ENGINEERING
          </p>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
};

export default App;
