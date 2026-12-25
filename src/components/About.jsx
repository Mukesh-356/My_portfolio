import useReveal from './useReveal';

const icons = ['react', 'nodejs', 'mongodb', 'java'];

export default function About() {
  const ref = useReveal();
  return (
    <section id="about" ref={ref} className="relative bg-[#ec1630] pt-10 pb-40 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-[280px_1fr] gap-14 items-center">
        <div className="drop mx-auto">
          <div>
          <div className="swing">
          <div className="w-2 h-16 bg-black mx-auto" />
          <div className="bg-gray-950 p-3 rounded-2xl shadow-2xl w-60">
            <img src="/ChatGPT Image Jun 19, 2026, 11_02_30 AM.png" alt="Mukesh A" className="h-72 w-full object-cover object-top rounded-lg" />
          </div>
          </div>
          </div>
        </div>
        <div className="fx text-white">
          <h2 className="text-4xl font-black text-black mb-4">Hello!</h2>
          <p className="font-semibold leading-relaxed">Hi, my name is <b className="text-black">MUKESH A</b>, a passionate full-stack developer based in Salem, Tamil Nadu, dedicated to crafting clean, functional and scalable web applications.</p>
          <div className="flex flex-wrap gap-8 mt-8">
            {icons.map(n => (
              <img key={n} className="w-12 h-12 hover:scale-125 transition" alt={n}
                src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${n}/${n}-original.svg`} />
            ))}
          </div>
          <a href="https://drive.google.com/file/d/1Sx67kpOJG7dUgOTCzrwZbt4NA10qXgi3/view?usp=drive_link" target="_blank" rel="noreferrer"
            className="inline-block mt-8 px-6 py-3 rounded-full bg-gray-900 text-xs font-bold">Download CV</a>
        </div>
      </div>
      <span className="absolute top-8 right-12 text-4xl text-black/40 animate-pulse">✦</span>
      <span className="absolute bottom-32 left-12 text-4xl text-black/40 animate-pulse">✦</span>
      <svg className="absolute bottom-0 left-0 w-full h-24" viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path fill="#fff" d="M0 40C240 0 480 90 760 60S1200 0 1440 60V100H0Z" />
      </svg>
    </section>
  );
}