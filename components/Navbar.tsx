
import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import Logo from './Logo';
import { SERVICES } from '../constants';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  onServiceSelect: (serviceId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange, onServiceSelect }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', page: Page.Home },
    { name: 'About', page: Page.About },
    { 
      name: 'Services', 
      isServices: true,
      items: SERVICES.map(s => ({ name: s.title, id: s.id }))
    },
    { 
      name: 'Products', 
      page: Page.Products,
      items: [
        { name: 'Solar Energy Systems' },
        { name: 'Fire Fighting Equipment' },
        { name: 'Security & Surveillance' },
        { name: 'HVAC Solutions' }
      ]
    },
    { 
      name: 'Resources', 
      page: Page.Resources,
      items: [
        { name: 'Project Gallery' },
        { name: 'Corporate Brochure' },
        { name: 'Case Studies' }
      ]
    },
    { name: 'Careers', page: Page.Contact },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-sm py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="cursor-pointer transition-transform hover:scale-105" 
            onClick={() => onPageChange(Page.Home)}
          >
            <Logo className={isScrolled ? "h-14" : "h-20"} showText={true} light={false} />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative group py-2"
                onMouseEnter={() => setOpenMenu(link.name)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button 
                  onClick={() => link.page && onPageChange(link.page)}
                  className={`flex items-center gap-1.5 font-bold text-[13px] tracking-tight transition-colors ${
                    currentPage === link.page ? 'text-[#129a9a]' : 'text-slate-800'
                  } hover:text-[#129a9a] group-hover:text-[#129a9a]`}
                >
                  {link.name}
                  {link.items && (
                    <span className="text-[8px] transform group-hover:rotate-180 transition-transform mt-0.5">▼</span>
                  )}
                </button>

                {/* Dropdowns */}
                {link.items && (
                  <div className={`absolute left-0 mt-3 w-80 bg-white shadow-2xl rounded-sm overflow-hidden transition-all duration-300 origin-top transform border-t-[3px] border-[#129a9a] ${
                    openMenu === link.name ? 'opacity-100 scale-y-100 translate-y-0' : 'opacity-0 scale-y-0 -translate-y-4 pointer-events-none'
                  }`}>
                    {link.items.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          if (link.isServices && 'id' in item) {
                            onServiceSelect(item.id as string);
                          } else if (link.page) {
                            onPageChange(link.page);
                          }
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-6 py-4 text-[13px] font-bold text-slate-700 hover:bg-[#129a9a] hover:text-white transition-all border-b border-slate-50 last:border-0"
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            <button 
              onClick={() => onPageChange(Page.Contact)}
              className="ml-4 px-6 py-3 bg-[#129a9a] text-white font-black text-xs tracking-widest uppercase hover:bg-slate-800 transition-all shadow-md rounded-sm"
            >
              ENQUIRE NOW
            </button>

            {/* Language Switcher */}
            <div className="flex items-center gap-2 border border-slate-200 p-1.5 px-3 rounded-sm ml-2 bg-slate-50 cursor-pointer group hover:bg-white transition-all">
              <img src="https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/1200px-Flag_of_India.svg.png" className="w-5 h-3.5 object-cover rounded-px" alt="India" />
              <span className="text-[10px] font-black text-slate-800">▼</span>
            </div>
          </div>

          {/* Mobile Menu */}
          <button className="lg:hidden p-2 text-slate-800">
             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"/></svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
