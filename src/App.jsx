import { useState, useEffect } from 'react';
import Loading from './components/Loading';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';



// refresh always starts from the top
window.history.scrollRestoration = 'manual';

function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => setLoading(false), 3700);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  // Track active section on scroll
  useEffect(() => {
    if (loading) return;
    const sections = ['home', 'about', 'expertise', 'skills', 'projects', 'certifications', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 100;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading]);

  return (
    <div style={{ background: '#f8f8f8', minHeight: '100vh' }}>
      {loading && <Loading />}
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <Home />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;