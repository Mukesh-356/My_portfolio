import { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';

const featuredProjects = [
  {
    title: 'ZenGrow',
    category: 'SaaS • Multi-Tenant',
    description: 'A scalable multi-tenant SaaS platform for institutions: assessments, analytics and placement readiness.',
    points: [
      'Role-based access for Super Admins, Institution Admins, Faculty and Students.',
      'Assessment management, reusable question banks, online exams, automated evaluation and result generation.',
      'Interactive analytics dashboards to track scores, skill gaps and individual progress.',
      'Institution onboarding, user, department and subscription management modules.',
      'Personalized skill improvement recommendations and placement readiness tracking.',
      'Secure database design with institution-level data isolation and role-based authorization.'
    ],
    github: '',
    tags: ['Next.js', 'React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma ORM', 'Tailwind CSS', 'Recharts', 'REST APIs']
  },
  {
    title: 'WIFIChat Connect',
    category: 'Real-time • Local Network',
    description: 'A local Wi-Fi based chat web application.',
    points: [
      'Secure local-network chat with IP-based access control, real-time messaging, file/PDF sharing and typing indicators.',
      'JWT authentication and role-based authorization, with an admin dashboard for user management and analytics.',
      'Session tracking that logs login/logout times and computes online duration for audit and reporting.'
    ],
    github: 'https://github.com/Mukesh-356/chaty',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Socket.IO', 'JWT', 'Multer']
  },
  {
    title: 'School Website Platform',
    category: 'Full Stack • Production',
    description: 'A production-ready school website, deployed to production.',
    points: [
      'Built with React.js using advanced UI patterns.',
      'Multiple role-based portals for students, staff and admin.',
      'Scalable component architecture focused on performance and responsive user experience.'
    ],
    github: '',
    tags: ['React.js', 'Node.js', 'MongoDB', 'REST APIs']
  },
  {
    title: 'Music Streaming Web App',
    category: 'MERN • Spotify-Inspired',
    description: 'A full stack, Spotify-inspired music streaming application.',
    points: [
      'JWT-based authentication and role-based access control.',
      'Real-time synchronized playback and live chat using Socket.IO for simultaneous multi-user sessions.',
      'Admin dashboard to upload, update and delete songs using Multer and MongoDB.'
    ],
    github: 'https://github.com/Mukesh-356/spotify',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Socket.IO', 'JWT', 'Multer']
  }
];

const secondaryProjects = [
  { title: 'High-Performance News Aggregator', lang: 'JavaScript' },
  { title: 'Tech360', lang: 'Java' },
  { title: 'Real-Time SSE Notification Server', lang: 'JavaScript' },
  { title: 'LLM Prompt Router Architecture', lang: 'Python' },
  { title: 'Event-Driven User Activity Service', lang: 'JavaScript' },
  { title: 'PKI 2FA Core Microservice', lang: 'Python' }
];

const Projects = () => {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={ref}
      className="bg-white py-24 relative overflow-hidden"
    >
      <div className="grid-bg-pattern opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 z-10">
        
        {/* Featured Work Label */}
        <div className="mb-6 reveal">
          <span
            className="px-4 py-1 text-xs font-bold uppercase tracking-wider text-gray-500 border border-gray-300 rounded-full bg-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Featured Work
          </span>
        </div>

        {/* Big Heading */}
        <h2
          className="reveal text-gray-900 font-black tracking-tight mb-3"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            transitionDelay: '0.05s',
          }}
        >
          Projects That Define My Journey
        </h2>

        {/* Subtitle */}
        <p
          className="reveal text-gray-500 max-w-xl text-sm mb-16 leading-relaxed"
          style={{ fontFamily: "'Space Grotesk', sans-serif", transitionDelay: '0.1s' }}
        >
          A curated portfolio of production-grade platforms, full-stack microservices, and AI models built for scale and speed.
        </p>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((proj, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="group relative h-full min-h-[420px] flex flex-col bg-white border border-gray-200 rounded-[2rem] p-2 pt-12 transition-all duration-300 hover:rotate-1 hover:border-[#ff2a2a]/50 hover:shadow-[0_20px_45px_rgba(255,42,42,0.12)]">
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-gray-300 to-gray-100 border border-gray-300" />
                <div className="flex-1 flex flex-col bg-[#f4f4f4] group-hover:bg-[#fffdfb] rounded-[1.6rem] p-7 transition-colors duration-300">
                  <span className="text-[13px] uppercase tracking-wider font-extrabold text-[#ff2a2a] mb-3">{proj.category}</span>
                  <h3 className="text-2xl font-black text-gray-900 group-hover:text-[#ff2a2a] mb-4 transition-colors">{proj.title}</h3>
                  <p className="text-base font-semibold text-gray-700 leading-relaxed mb-4">{proj.description}</p>
                  <ul className="list-disc pl-4 space-y-2 text-sm text-gray-500 leading-relaxed mb-8 marker:text-[#ff2a2a]">
                    {proj.points.map(p => <li key={p}>{p}</li>)}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 mb-6">
                    {proj.tags.map(tag => (
                      <span key={tag} className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-600">{tag}</span>
                    ))}
                  </div>
                  {proj.github && (
                  <div className="border-t border-gray-200 pt-5">
                    <a href={proj.github || undefined} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-[#ff2a2a] cursor-pointer">
                      Source Code <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal flex items-center gap-5 mb-10">
          <h3 className="text-3xl font-black text-gray-900">System Logs &amp; Other Repositories</h3>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Secondary Grid (Smaller Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryProjects.map((proj, i) => (
            <div
              key={i}
              className="reveal bg-white border border-gray-150 rounded-2xl p-5 hover:border-[#ff2a2a]/30 hover:shadow-[0_15px_30px_rgba(255,42,42,0.03)] transition-all duration-300 flex justify-between items-center"
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <div>
                <h4
                  className="text-sm font-bold text-gray-900 tracking-tight mb-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {proj.title}
                </h4>
                <p
                  className="text-[9px] text-gray-400 font-bold uppercase tracking-wider"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Repository Node Engine
                </p>
              </div>
              <span
                className="px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-full text-[9px] font-bold text-gray-600"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {proj.lang}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;