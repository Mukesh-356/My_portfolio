import './fx.css';

const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function Home() {
  return (
    <section id="home" className="relative h-screen overflow-hidden flex items-center bg-[#e2e2e8]">
      <div className="absolute right-0 bottom-0" style={{ height: 'calc(100% - 80px)', maskImage: 'linear-gradient(to right, transparent, #000 30%)' }}>
        <img src="/ChatGPT Image Jun 19, 2026, 11_02_30 AM.png" alt="Mukesh A"
          className="h-full w-auto" style={{ maskImage: 'linear-gradient(to bottom, transparent, #000 15%)' }} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#8f0715]/90 via-[#8f0715]/60 to-[#8f0715]/30" />
      <div className="relative max-w-7xl w-full px-6 lg:px-10 text-white">
        <h1 className="font-black leading-tight" style={{ fontFamily: 'Syne', fontSize: 'clamp(2.4rem,5vw,4rem)' }}>
          Hi, I'm a<br />Full Stack Developer
        </h1>
        <p className="mt-4 max-w-md">I build fast, scalable and modern web applications using React, Node.js and Tailwind CSS.</p>
        <div className="flex flex-wrap gap-4 mt-8">
          <button onClick={() => go('projects')} className="px-7 py-3 rounded-full bg-white text-black text-xs font-bold">View My Work</button>
          <button onClick={() => go('contact')} className="px-7 py-3 rounded-full border border-white/50 text-xs font-bold">Contact Me</button>
        </div>
      </div>
    </section>
  );
}