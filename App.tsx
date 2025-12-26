
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MaintenanceBot from './components/MaintenanceBot';
import Logo from './components/Logo';
import { Page } from './types';
import { SERVICES, STATS, PARTNER_LOGOS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, selectedServiceId]);

  const handleServiceSelect = (id: string) => {
    setSelectedServiceId(id);
    setCurrentPage(Page.Services);
  };

  const renderHome = () => (
    <>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-900 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-50"
            alt="Hero Background"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pt-20">
          <div className="max-w-3xl animate-in fade-in slide-in-from-bottom duration-1000">
            <h1 className="text-6xl md:text-8xl font-black text-white leading-tight tracking-tighter mb-6">
              Empowering <br/>
              Technical <br/>
              <span className="text-[#129a9a]">Operations.</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 max-w-xl font-medium leading-relaxed">
              Mepdream Operation Solutions provides end-to-end industrial services in MEP, specialized staffing, and payroll management.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setCurrentPage(Page.Services)}
                className="px-10 py-5 bg-[#129a9a] text-white font-black tracking-widest uppercase text-xs hover:bg-slate-800 transition-all shadow-2xl"
              >
                Our Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Division Pillars */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-slate-900">Expertise <span className="text-[#129a9a]">Divisions</span></h2>
            <p className="text-slate-500 font-bold mt-4">Delivering precision and reliability across every operation.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {SERVICES.map((service) => (
              <div key={service.id} className="group bg-slate-50 border border-slate-100 rounded-sm overflow-hidden hover:shadow-2xl transition-all cursor-pointer" onClick={() => handleServiceSelect(service.id)}>
                <div className="h-64 overflow-hidden relative">
                  <img src={service.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={service.title} />
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors" />
                </div>
                <div className="p-10 space-y-4">
                  <div className="text-5xl">{service.icon}</div>
                  <h3 className="text-2xl font-black text-slate-800 leading-tight group-hover:text-[#129a9a] transition-colors">{service.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed line-clamp-3">{service.description}</p>
                  <button className="text-[#129a9a] font-black text-xs uppercase tracking-widest pt-4 block group-hover:underline">Read More →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-12">Authorized Technology Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-40">
            {PARTNER_LOGOS.map((logo, i) => (
              <img key={i} src={logo} className="h-10 w-auto grayscale" alt="Partner" />
            ))}
          </div>
        </div>
      </section>
    </>
  );

  const renderAbout = () => (
    <div className="pt-24 min-h-screen bg-white">
      {/* Banner Hero */}
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-900/70 z-10" />
        <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2000" className="absolute inset-0 w-full h-full object-cover" alt="About Banner" />
        <div className="relative z-20 text-center px-6 animate-in fade-in zoom-in duration-1000">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter uppercase">Why MEPDREAM?</h1>
          <div className="flex justify-center items-center gap-3 text-white/80 font-bold uppercase tracking-widest text-[10px]">
            <span onClick={() => setCurrentPage(Page.Home)} className="hover:text-white cursor-pointer transition-colors">Home</span>
            <span className="w-1 h-1 bg-[#129a9a] rounded-full" />
            <span className="text-[#129a9a]">Why Choose Us</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24">
        {/* Intro Section - Who We Are */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-[#129a9a]/10 text-[#129a9a] text-[10px] font-black uppercase tracking-widest rounded-full">Who We Are</div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.15] tracking-tight">
              Leading the Way in <span className="text-[#129a9a]">Technical & Integrated</span> Facilities Management.
            </h2>
            <div className="w-20 h-2 bg-[#129a9a] rounded-full" />
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              MEPDREAM Operation Solutions is a premier service provider in India, dedicated to delivering top-tier Technical, MEP (Mechanical, Electrical, and Plumbing), Staffing, and Payroll management solutions.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              We specialize in creating efficient, safe, and productive environments for our clients. By integrating deep technical expertise with advanced management practices, we ensure your infrastructure operates at peak performance, allowing you to focus on your core business goals.
            </p>
            <ul className="space-y-4 pt-4">
              {['Quality Focused Delivery', 'Client Centric Approach', 'Innovative Problem Solving', '24/7 Professional Support'].map(item => (
                <li key={item} className="flex items-center gap-3 text-slate-800 font-bold">
                  <span className="text-[#129a9a]">✔</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-[#129a9a]/10 rounded-sm scale-95 group-hover:scale-100 transition-transform duration-500" />
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000" className="relative rounded-sm shadow-2xl transform transition-transform group-hover:-translate-y-2 duration-500" alt="About Team" />
            <div className="absolute -bottom-8 -right-8 bg-slate-900 p-8 text-white shadow-2xl hidden lg:block rounded-sm">
              <p className="text-4xl font-black text-[#129a9a] mb-1">Pan-India</p>
              <p className="text-xs font-bold uppercase tracking-widest opacity-80">Operational Network</p>
            </div>
          </div>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-32">
          <div className="group bg-slate-50 p-16 rounded-sm border-t-8 border-[#129a9a] space-y-6 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-4xl shadow-sm mb-6 group-hover:scale-110 transition-transform">🎯</div>
            <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Our Mission</h3>
            <p className="text-slate-600 font-medium leading-relaxed text-lg">
              To provide high-quality, reliable, and integrated facility and engineering services that exceed client expectations through continuous improvement, technical innovation, and exceptional human talent.
            </p>
          </div>
          <div className="group bg-slate-50 p-16 rounded-sm border-t-8 border-slate-800 space-y-6 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-4xl shadow-sm mb-6 group-hover:scale-110 transition-transform">👁️</div>
            <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Our Vision</h3>
            <p className="text-slate-600 font-medium leading-relaxed text-lg">
              To be the first-choice partner for organizations seeking world-class technical operation solutions, setting industry benchmarks for safety, transparency, and operational excellence.
            </p>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="text-center mb-20">
          <p className="text-[10px] font-black text-[#129a9a] uppercase tracking-[0.4em] mb-4">Foundation of Excellence</p>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 uppercase tracking-tight">Our Core <span className="text-[#129a9a]">Values</span></h2>
          <div className="w-24 h-1.5 bg-[#129a9a] mx-auto rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { title: "Integrity", text: "We believe in honest communication and ethical practices in every single interaction.", icon: "⚖️" },
            { title: "Transparency", text: "We maintain open and clear processes to build long-term trust with our partners.", icon: "🔍" },
            { title: "Commitment", text: "Our relentless drive to meet client needs and deliver on our promises defines us.", icon: "🤝" },
            { title: "Excellence", text: "We strive for technical perfection and consistent quality in every operation.", icon: "⭐" }
          ].map((value, idx) => (
            <div key={value.title} className="bg-white p-12 border border-slate-100 rounded-sm hover:border-[#129a9a] hover:shadow-[0_20px_40px_rgba(18,154,154,0.1)] transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 text-slate-50 font-black text-6xl group-hover:text-[#129a9a]/5 transition-colors">0{idx+1}</div>
              <div className="text-5xl mb-8 group-hover:translate-y-[-4px] transition-transform">{value.icon}</div>
              <h4 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-widest">{value.title}</h4>
              <p className="text-slate-500 font-medium text-sm leading-relaxed">{value.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="pt-24 min-h-screen bg-white">
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-900/70 z-10" />
        <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=2000" className="absolute inset-0 w-full h-full object-cover" alt="Products Banner" />
        <div className="relative z-20 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter uppercase">Products</h1>
          <div className="flex justify-center items-center gap-3 text-white/80 font-bold uppercase tracking-widest text-[10px]">
            <span onClick={() => setCurrentPage(Page.Home)} className="hover:text-white cursor-pointer transition-colors">Home</span>
            <span className="w-1 h-1 bg-[#129a9a] rounded-full" />
            <span className="text-[#129a9a]">Industrial Equipment</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { 
              title: "Solar Energy Systems", 
              desc: "High-efficiency PV modules and on-grid/off-grid industrial solar solutions.", 
              img: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=600" 
            },
            { 
              title: "Fire Fighting Equipment", 
              desc: "Certified industrial fire extinguishers, alarm systems, and suppression tools.", 
              img: "https://images.unsplash.com/photo-1594911776510-99086e395353?auto=format&fit=crop&q=80&w=600" 
            },
            { 
              title: "Security & Surveillance", 
              desc: "Enterprise-grade IP cameras, access control, and 24/7 monitoring systems.", 
              img: "https://images.unsplash.com/photo-1557597774-9d2739f85a76?auto=format&fit=crop&q=80&w=600" 
            },
            { 
              title: "HVAC Solutions", 
              desc: "Industrial air handling units, chillers, and precision cooling systems.", 
              img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=600" 
            }
          ].map(product => (
            <div key={product.title} className="bg-slate-50 border border-slate-100 rounded-sm overflow-hidden hover:shadow-2xl transition-all group">
              <div className="h-48 overflow-hidden">
                <img src={product.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.title} />
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-xl font-black text-slate-800 group-hover:text-[#129a9a] transition-colors">{product.title}</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{product.desc}</p>
                <button className="w-full py-3 bg-white border border-slate-200 text-slate-800 font-black text-[10px] tracking-widest uppercase hover:bg-[#129a9a] hover:text-white transition-all">Request Quote</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderResources = () => (
    <div className="pt-24 min-h-screen bg-white">
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-900/70 z-10" />
        <img src="https://images.unsplash.com/photo-1454165833767-027ffea9e78a?auto=format&fit=crop&q=80&w=2000" className="absolute inset-0 w-full h-full object-cover" alt="Resources Banner" />
        <div className="relative z-20 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter uppercase">Resources</h1>
          <div className="flex justify-center items-center gap-3 text-white/80 font-bold uppercase tracking-widest text-[10px]">
            <span onClick={() => setCurrentPage(Page.Home)} className="hover:text-white cursor-pointer transition-colors">Home</span>
            <span className="w-1 h-1 bg-[#129a9a] rounded-full" />
            <span className="text-[#129a9a]">Corporate Hub</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Gallery Section */}
          <div className="md:col-span-2 space-y-10">
            <h2 className="text-3xl font-black text-slate-900 border-l-4 border-[#129a9a] pl-4 uppercase tracking-tighter">Project Gallery</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-square bg-slate-100 overflow-hidden rounded-sm group cursor-pointer">
                  <img 
                    src={`https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400&sig=${i}`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0" 
                    alt="Gallery item"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Downloads */}
          <div className="space-y-10">
            <h2 className="text-3xl font-black text-slate-900 border-l-4 border-[#129a9a] pl-4 uppercase tracking-tighter">Downloads</h2>
            <div className="space-y-4">
              {[
                { name: "Company Profile 2025", size: "4.2 MB" },
                { name: "Service Excellence Guide", size: "2.8 MB" },
                { name: "Technical Compliance Doc", size: "1.5 MB" },
                { name: "MEP Maintenance Checklist", size: "0.9 MB" }
              ].map(doc => (
                <div key={doc.name} className="p-6 bg-slate-50 border border-slate-100 rounded-sm flex items-center justify-between hover:bg-[#129a9a]/5 transition-all group cursor-pointer">
                  <div>
                    <p className="font-black text-slate-800 text-sm group-hover:text-[#129a9a] transition-colors">{doc.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{doc.size} • PDF</p>
                  </div>
                  <div className="text-[#129a9a] text-xl">⬇️</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderServices = () => {
    const service = selectedServiceId ? SERVICES.find(s => s.id === selectedServiceId) : SERVICES[0];
    if (!service) return null;

    return (
      <div className="pt-24 min-h-screen bg-white">
        {/* Banner Hero */}
        <div className="relative h-[480px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/60 z-10" />
          <img src={service.image} className="absolute inset-0 w-full h-full object-cover" alt={service.title} />
          <div className="relative z-20 text-center max-w-5xl px-6 animate-in fade-in zoom-in duration-1000">
            <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-tight drop-shadow-2xl">
              {service.title}
            </h1>
            <p className="text-xl md:text-2xl text-slate-100 font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-lg">
              {service.description}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-3 gap-16 lg:gap-24">
          {/* Main Content Column (Left - 66%) */}
          <div className="md:col-span-2 space-y-16">
            <div className="space-y-8">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">Why Choose MEPDREAM for {service.id === 'payroll' ? 'Payroll Management' : service.title}</h2>
              <div className="w-20 h-2 bg-[#129a9a]" />
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                Managing {service.title.toLowerCase()} doesn’t have to be complicated. Our end-to-end solutions turn a time-consuming task into a smooth, accurate, and fully compliant process. From operational efficiency to technical excellence, we handle everything so your team can focus on growing your business.
              </p>
            </div>
            
            <div className="space-y-8">
              <h3 className="text-2xl font-black text-slate-900 border-l-4 border-[#129a9a] pl-4">Our Solutions & Benefits</h3>
              <div className="grid sm:grid-cols-2 gap-8">
                {[
                  "Accurate Processing & Safety Audits",
                  "Dedicated Service Account Managers",
                  "24/7 Technical Support & Monitoring",
                  "Advanced Data Security Systems",
                  "Complete Statutory Compliance",
                  "ISO Certified Workflow Excellence",
                  "Scalable Operational Support",
                  "Transparent Reporting Frameworks"
                ].map(item => (
                  <div key={item} className="flex items-center gap-4 group cursor-default">
                    <div className="w-6 h-6 shrink-0 rounded-full bg-[#129a9a] flex items-center justify-center text-white text-[10px] shadow-sm">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <span className="font-bold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Form (Right - 33%) */}
          <div className="relative">
            <div className="sticky top-32 bg-white p-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-50 rounded-sm">
              <h3 className="text-2xl font-black text-slate-900 mb-10 pb-4 border-b">Get a Quote</h3>
              <form className="space-y-8" onSubmit={e => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Name</label>
                  <input type="text" className="w-full bg-[#f4f7f9] px-6 py-4 border-none rounded-sm outline-none focus:ring-2 focus:ring-[#129a9a]/20 font-bold placeholder:text-slate-300" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
                  <input type="email" className="w-full bg-[#f4f7f9] px-6 py-4 border-none rounded-sm outline-none focus:ring-2 focus:ring-[#129a9a]/20 font-bold placeholder:text-slate-300" placeholder="Email Address" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message</label>
                  <textarea rows={5} className="w-full bg-[#f4f7f9] px-6 py-4 border-none rounded-sm outline-none focus:ring-2 focus:ring-[#129a9a]/20 font-bold placeholder:text-slate-300" placeholder="Explain your requirements..."></textarea>
                </div>
                <button className="w-full py-5 bg-[#129a9a] text-white font-black tracking-widest uppercase text-xs hover:bg-slate-800 transition-all shadow-xl rounded-sm">
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white selection:bg-[#129a9a] selection:text-white">
      <Navbar 
        currentPage={currentPage} 
        onPageChange={setCurrentPage} 
        onServiceSelect={handleServiceSelect}
      />
      
      <main>
        {currentPage === Page.Home && renderHome()}
        {currentPage === Page.About && renderAbout()}
        {currentPage === Page.Products && renderProducts()}
        {currentPage === Page.Resources && renderResources()}
        {currentPage === Page.Services && renderServices()}
        {currentPage === Page.Contact && (
          <div className="pt-40 pb-24 bg-slate-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
              <div className="space-y-10">
                <h1 className="text-6xl font-black text-slate-900 tracking-tighter leading-tight">Expert Technical <br/><span className="text-[#129a9a]">Consultation.</span></h1>
                <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-lg">Connect with our engineering desk for industrial-scale technical support and MEP solutions.</p>
                <div className="space-y-6">
                  <div className="flex items-center gap-6 group">
                    <div className="w-16 h-16 bg-white shadow-md rounded-2xl flex items-center justify-center text-2xl group-hover:bg-[#129a9a] group-hover:text-white transition-all">✉️</div>
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Inquiries</p>
                      <p className="text-xl font-bold text-slate-800">mepdreamoperations.25@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-16 h-16 bg-white shadow-md rounded-2xl flex items-center justify-center text-2xl group-hover:bg-[#129a9a] group-hover:text-white transition-all">📞</div>
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Support Desk</p>
                      <p className="text-xl font-bold text-slate-800">+91 93372 25129</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-16 rounded-sm shadow-2xl border border-slate-100">
                <h2 className="text-3xl font-black mb-10 text-slate-900">Contact Us</h2>
                <form className="space-y-8" onSubmit={e => e.preventDefault()}>
                  <input type="text" className="w-full bg-slate-50 px-8 py-5 border-none rounded-sm outline-none focus:ring-2 focus:ring-[#129a9a] font-bold" placeholder="Full Name" />
                  <input type="email" className="w-full bg-slate-50 px-8 py-5 border-none rounded-sm outline-none focus:ring-2 focus:ring-[#129a9a] font-bold" placeholder="Email Address" />
                  <textarea rows={4} className="w-full bg-slate-50 px-8 py-5 border-none rounded-sm outline-none focus:ring-2 focus:ring-[#129a9a] font-bold" placeholder="How can we help?"></textarea>
                  <button className="w-full py-6 bg-[#129a9a] text-white font-black rounded-sm hover:bg-slate-800 transition-all shadow-xl uppercase tracking-widest text-xs">Submit</button>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2 space-y-8">
              <Logo className="h-16" light={true} />
              <p className="text-slate-400 max-w-sm leading-relaxed font-medium">
                Plot No: 97/P, Suffah Colony, Gopanpally, Cyberabad – 500045, India. Engineering future-ready industrial environments.
              </p>
            </div>
            <div>
              <h4 className="font-black text-[#129a9a] mb-8 text-xs uppercase tracking-widest">Our Services</h4>
              <ul className="space-y-4 text-slate-400 font-bold text-sm">
                {SERVICES.map(s => <li key={s.id} onClick={() => handleServiceSelect(s.id)} className="hover:text-white cursor-pointer transition-colors">{s.title}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-black text-[#129a9a] mb-8 text-xs uppercase tracking-widest">Quick Navigation</h4>
              <ul className="space-y-4 text-slate-400 font-bold text-sm">
                <li onClick={() => setCurrentPage(Page.Home)} className="hover:text-white cursor-pointer">Main Home</li>
                <li onClick={() => setCurrentPage(Page.About)} className="hover:text-white cursor-pointer">About Us</li>
                <li onClick={() => setCurrentPage(Page.Products)} className="hover:text-white cursor-pointer">Products</li>
                <li onClick={() => setCurrentPage(Page.Resources)} className="hover:text-white cursor-pointer">Resources</li>
                <li onClick={() => setCurrentPage(Page.Contact)} className="hover:text-white cursor-pointer">Contact Desk</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-800 text-center text-slate-600 text-[10px] font-black tracking-[0.4em] uppercase">
            © 2025 Mepdream Operation Solution Pvt. Ltd. | All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* Persistent WhatsApp */}
      <a 
        href="https://wa.me/919337225129" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 left-8 z-[100] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform animate-pulse"
      >
        <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.891 11.891-11.891 3.181 0 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.403 0 6.556-5.332 11.891-11.891 11.891-2.012 0-3.986-.511-5.727-1.483l-6.269 1.643zm6.306-3.525l.353.21c1.511.899 3.251 1.374 5.043 1.374 5.585 0 10.133-4.548 10.133-10.133 0-2.704-1.054-5.247-2.967-7.161-1.913-1.912-4.456-2.966-7.161-2.966-5.584 0-10.133 4.548-10.133 10.133 0 2.136.568 4.218 1.644 6.012l.233.391-1.085 3.961 4.053-1.061-.313-.18z" />
        </svg>
      </a>

      <MaintenanceBot />
    </div>
  );
};

export default App;
