import { useEffect, useRef } from 'react';

const skillGroups = [
  {
    category: 'Frontend Development',
    skills: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Backend Development',
    skills: ['Node.js', 'Express.js', 'Java', 'Python', 'REST APIs', 'JWT Auth', 'MySQL', 'MongoDB'],
  },
  {
    category: 'AI & Machine Learning',
    skills: ['Machine Learning', 'NLP', 'Generative AI', 'LLMs', 'Computer Vision', 'Prompt Engineering'],
  },
  {
    category: 'Tools & Cloud',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Linux', 'CI/CD', 'AWS', 'Figma'],
  },
];

const Skills = () => {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll('.reveal, .reveal-left').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} className="light-section py-24 bg-[#f9fafb] relative overflow-hidden">
      <div className="grid-bg-pattern animate-pulse opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 z-10">
        
        {/* Header */}
        <div className="mb-6 reveal">
          <span
            className="px-4 py-1 text-xs font-bold uppercase tracking-wider text-gray-500 border border-gray-300 rounded-full bg-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Technical Stack
          </span>
        </div>

        <h2
          className="reveal text-gray-900 font-black tracking-tight mb-3"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            transitionDelay: '0.05s',
          }}
        >
          Technologies I Work With
        </h2>
        <p
          className="reveal text-gray-500 max-w-xl text-sm mb-16 leading-relaxed"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            transitionDelay: '0.1s',
          }}
        >
          Full-stack expertise across modern development platforms, machine learning libraries, databases, and container tools.
        </p>

        {/* Skill Groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {skillGroups.map((group, gi) => (
            <div
              key={gi}
              className="reveal p-8 bg-white border border-gray-150 rounded-[2rem] transition-all duration-300 hover:border-gray-300 hover:shadow-sm"
              style={{
                transitionDelay: `${gi * 0.1}s`,
              }}
            >
              <h3
                className="font-bold text-xs uppercase tracking-widest mb-6"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: '#ff2a2a',
                }}
              >
                // {group.category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill, si) => (
                  <span
                    key={si}
                    className="skill-pill font-semibold px-4 py-2 border border-gray-250 rounded-full text-xs text-gray-700 hover:border-[#ff2a2a] hover:text-[#ff2a2a] hover:bg-[#ff2a2a]/5 hover:-translate-y-0.5 transition-all duration-300 select-none cursor-default"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;