import { useState, useEffect } from 'react';

const Header = ({ activeSection, setActiveSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const isDarkSection = activeSection === 'home' || activeSection === 'contact';
  
  // Adaptive header styles
  const headerBg = scrolled
    ? (isDarkSection ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.85)')
    : (activeSection === 'home' ? 'transparent' : (isDarkSection ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.85)'));

  const headerBorder = scrolled
    ? (isDarkSection ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.06)')
    : 'none';

  const logoColor = isDarkSection ? 'white' : 'black';
  const navColorDefault = isDarkSection ? 'rgba(255, 255, 255, 0.65)' : 'rgba(17, 24, 39, 0.65)';
  const navColorActive = isDarkSection ? 'white' : 'black';

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-md"
      style={{
        background: headerBg,
        borderBottom: headerBorder,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between" style={{ height: 72 }}>
        {/* Logo */}
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-0.5 font-black text-2xl tracking-tight transition-colors duration-500"
          style={{
            color: logoColor,
            fontFamily: "'Syne', sans-serif",
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          Mukesh<span style={{ color: '#ff2a2a' }}>.</span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 relative py-1"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                color: activeSection === item.id ? navColorActive : navColorDefault,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {item.label}
              {activeSection === item.id && (
                <span
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                  style={{ background: '#ff2a2a' }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Hire Me Button */}
        <div className="hidden lg:flex items-center">
          <button
            onClick={() => scrollTo('contact')}
            className="px-6 py-2.5 rounded-full text-xs font-bold tracking-wider transition-all duration-300 transform hover:-translate-y-0.5"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              backgroundColor: isDarkSection ? 'rgba(255, 255, 255, 0.1)' : '#111827',
              color: 'white',
              border: isDarkSection ? '1px solid rgba(255, 255, 255, 0.2)' : 'none',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = '#ff2a2a';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(255, 42, 42, 0.3)';
              e.currentTarget.style.borderColor = 'transparent';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = isDarkSection ? 'rgba(255, 255, 255, 0.1)' : '#111827';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.borderColor = isDarkSection ? 'rgba(255, 255, 255, 0.2)' : 'none';
            }}
          >
            Hire Me
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2 transition-colors duration-500"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="block w-6 h-0.5 rounded transition-all duration-300"
              style={{
                background: logoColor,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="transition-all duration-500"
          style={{
            background: isDarkSection ? '#0a0a0a' : '#ffffff',
            borderTop: isDarkSection ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.06)',
            padding: '1rem 1.5rem',
          }}
        >
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="block w-full text-left py-3 font-semibold text-sm transition-colors duration-300"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                color: activeSection === item.id ? navColorActive : navColorDefault,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                borderBottom: isDarkSection ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.04)',
              }}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('contact')}
            className="w-full mt-4 py-3 rounded-full text-xs font-bold tracking-wider text-white bg-[#ff2a2a] transition-all duration-300"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              cursor: 'pointer',
            }}
          >
            Hire Me
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;