import useReveal from './useReveal';

const cards = [
  ['Frontend Development', 'Responsive, interactive interfaces with React, JavaScript and Tailwind CSS.'],
  ['Backend Development', 'Secure REST APIs, authentication and database integrations.'],
  ['AI & Machine Learning', 'Intelligent applications using computer vision, NLP and LLMs.'],
  ['Cloud & Deployment', 'Deploying apps with Docker, GitHub Actions and cloud platforms.'],
];
const jobs = [
  {
    role: 'AI Data Engineer', company: 'DivineCore Technologies Pvt Ltd', when: 'Aug 2026 – Oct 2026',
    points: [
      'Developed web application features based on tasks assigned by the team.',
      'Performed data tuning work and completed assigned tasks over the three-month role.',
    ],
    tech: [],
  },
  {
    role: 'Full Stack Developer Intern (MERN)', company: 'Echo Digital Works', when: 'Mar 2026 – Jul 2026',
    points: [
      'Built and maintained end-to-end features using React.js, Node.js and Express.js within an agile team.',
      'Developed and consumed REST APIs with MongoDB persistence and JWT-based secure access control.',
      'Participated in code reviews and unit/integration testing, and helped troubleshoot deployments.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
  },
  {
    role: 'Web Developer Intern', company: 'Yuga Yatra Private Limited', when: 'Oct 2025 – Dec 2025',
    points: [
      'Developed responsive web applications using React.js, JavaScript, HTML and CSS.',
      'Collaborated with cross-functional teams to design and optimize user-friendly web solutions.',
      'Improved application performance and user experience through component-based architecture.',
    ],
    tech: ['React.js', 'JavaScript', 'HTML', 'CSS'],
  },
];

export default function Experience() {
  const ref = useReveal();
  return (
    <section id="expertise" ref={ref} className="bg-white py-24 overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-6">
        <svg className="hidden md:block absolute inset-x-0 top-32 w-full h-[900px] pointer-events-none" viewBox="0 0 1000 900" preserveAspectRatio="none">
          <path d="M320 120C520 200 640 20 760 100S150 250 260 400S800 420 750 570S250 650 350 780" fill="none" stroke="#555" strokeDasharray="7 7" />
        </svg>
        <div className="relative grid md:grid-cols-2 gap-y-10">
          <div className="fx">
            <h2 className="text-5xl font-black text-gray-900 leading-tight">Building<br />Modern Digital<br />Solutions with<br />Code &amp; AI</h2>
            <p className="text-gray-500 mt-5 max-w-sm">Combining full-stack development, AI and cloud technologies to create scalable digital experiences.</p>
          </div>
          {cards.map(([t, d], i) => (
            <div key={t} className={`hang justify-self-center ${i % 2 ? 'md:col-start-1' : 'md:col-start-2'}`} style={{ '--r': i % 2 ? '-6deg' : '6deg' }}>
              <div>
                <i className="text-xs">0{i + 1}</i>
                <h3 className="font-black text-lg my-2">{t}</h3>
                <p className="text-xs leading-relaxed">{d}</p>
              </div>
            </div>
          ))}
          <p className="fx hand self-center justify-self-center">Turning ideas into reality!</p>
        </div>
        <h2 className="fx text-3xl font-black mt-24 mb-8">Professional Journey</h2>
        <div className="relative pl-8 md:pl-12 border-l-2 border-[#ec1630]/25 space-y-8">
          {jobs.map(job => (
            <div key={job.company} className="fx relative">
              <span className="absolute top-8 -left-[41px] md:-left-[57px] w-4 h-4 rounded-full bg-[#ec1630] ring-8 ring-[#ec1630]/15" />
              <div className="bg-white border border-gray-200 rounded-3xl p-7 md:p-9 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#ec1630]/50 hover:shadow-[0_20px_45px_rgba(236,22,48,0.12)]">
                <div className="flex flex-wrap justify-between items-start gap-3 mb-5">
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-gray-900">{job.role}</h3>
                    <p className="text-[#ec1630] font-bold mt-1">{job.company}</p>
                  </div>
                  <span className="px-4 py-2 rounded-full bg-gray-900 text-white text-xs font-bold">{job.when}</span>
                </div>
                <ul className="list-disc pl-5 space-y-2 text-gray-600 leading-relaxed marker:text-[#ec1630]">
                  {job.points.map(point => <li key={point}>{point}</li>)}
                </ul>
                <div className="flex flex-wrap gap-2 mt-5">
                  {job.tech.map(t => <span key={t} className="px-3 py-1.5 rounded-lg bg-[#f4f4f4] text-xs font-bold text-gray-600">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}