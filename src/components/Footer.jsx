import useReveal from './useReveal';

export default function Footer() {
  const ref = useReveal();
  return (
    <footer ref={ref} className="relative bg-[#111] text-gray-300 font-mono text-base px-6 py-10">
      <div className="flex flex-wrap justify-between gap-4">
        <p>Full Stack Development<br />React · Node.js · Java</p>
        <a href="#projects" className="underline">View Work</a>
        <p>Salem, India<br />{new Date().getFullYear()}</p>
      </div>
      <h2 className="fx text-center text-white font-black tracking-tighter py-16" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", fontSize: '20vw', lineHeight: 1 }}>mukesh</h2>
      <div className="flex flex-wrap justify-between gap-4">
        <a href="https://github.com/Mukesh-356">GitHub</a>
        <a href="mailto:mukesh1152006@gmail.com">mukesh1152006@gmail.com</a>
        <a href="https://www.linkedin.com/in/mukesh-a-6ba8602a1">LinkedIn</a>
      </div>
    </footer>
  );
}