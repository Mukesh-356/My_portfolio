import { useRef, useEffect } from 'react';
import { Shield, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

const certificationsData = [
  { title: 'AWS Certified AI Practitioner', issuer: 'Amazon Web Services', cat: 'Cloud • AI', pdf: '' },
  { title: 'AWS Academy Graduate – Cloud Foundations', issuer: 'AWS Academy', cat: 'Cloud • AI', pdf: '' },
  { title: 'Power BI Data Analyst Associate', issuer: 'Microsoft (NASSCOM)', cat: 'Data Analytics', pdf: '' },
  { title: 'GitHub Foundations', issuer: 'Microsoft / GitHub', cat: 'DevOps • Git', pdf: '' },
  { title: 'Microsoft Azure: Hands-On (AZ-900, 104, 305)', issuer: 'Udemy', cat: 'Cloud', pdf: '' },
  { title: 'MongoDB Certified Associate Developer', issuer: 'MongoDB Inc.', cat: 'Database', pdf: '' },
  { title: 'Oracle Certified Foundations Associate – Java', issuer: 'Oracle Corp', cat: 'Java Core', pdf: '' },
  { title: 'Oracle Certified Foundations Associate – Database', issuer: 'Oracle Corp', cat: 'Database', pdf: '' },
  { title: 'NPTEL Elite – Fundamentals of AI', issuer: 'NPTEL / IIT', cat: 'NPTEL Elite', pdf: '' },
  { title: 'NPTEL Elite – Deep Learning', issuer: 'IIT Ropar', cat: 'NPTEL Elite', pdf: '' },
  { title: 'NPTEL Elite – Introduction to IoT', issuer: 'NPTEL / IIT', cat: 'NPTEL Elite', pdf: '' },
  { title: 'NPTEL – Database Management System', issuer: 'NPTEL / IIT', cat: 'NPTEL', pdf: '' },
  { title: 'Intro to Red Hat OpenShift Applications', issuer: 'Red Hat Academy', cat: 'OpenShift', pdf: '' },
  { title: 'Build Your Own GenAI Model Workshop', issuer: 'NxtWave', cat: 'Workshop', pdf: '' },
  { title: 'Junior Cybersecurity Analyst Career Path', issuer: 'Cisco NetAcad', cat: 'Security', pdf: '' },
  { title: 'Ethical Hacker', issuer: 'Cisco NetAcad', cat: 'Security', pdf: '' },
  { title: 'Cybersecurity Essentials', issuer: 'Cisco NetAcad', cat: 'Security', pdf: '' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco NetAcad', cat: 'Security', pdf: '' },
  { title: 'Introduction to Data Science', issuer: 'Cisco NetAcad', cat: 'Data Science', pdf: '' },
  { title: 'Python Essentials 1', issuer: 'Cisco NetAcad', cat: 'Python', pdf: '' },
  { title: 'HTML Essentials', issuer: 'Cisco NetAcad', cat: 'Frontend', pdf: '' },
  { title: 'CSS Essentials', issuer: 'Cisco NetAcad', cat: 'Frontend', pdf: '' },
  { title: 'JavaScript Essentials 1', issuer: 'Cisco NetAcad', cat: 'JS Core', pdf: '' },
  { title: 'JavaScript Essentials 2', issuer: 'Cisco NetAcad', cat: 'JS Core', pdf: '' },
];

const Certifications = () => {
  const sliderRef = useRef(null);

  const paused = useRef(false);

  // slow auto-scroll, pauses on hover
  useEffect(() => {
    const el = sliderRef.current;
    const timer = setInterval(() => {
      if (paused.current) return;
      const loop = el.children[certificationsData.length].offsetLeft - el.children[0].offsetLeft;
      el.scrollLeft = el.scrollLeft >= loop ? el.scrollLeft - loop + 1 : el.scrollLeft + 1;
    }, 30);
    return () => clearInterval(timer);
  }, []);

  const scroll = (dir) => {
    paused.current = true;
    setTimeout(() => { paused.current = false; }, 900);
    if (sliderRef.current) {
      const scrollAmount = 340; // width of card (290px) + gap (24px) + some buffer
      sliderRef.current.scrollBy({
        left: dir === 'next' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="certifications"
      className="w-full bg-white font-sans py-20 px-6 md:px-12 relative overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(to right, #8080800a 1px, transparent 1px), linear-gradient(to bottom, #8080800a 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }}
    >
      <div className="max-w-7xl mx-auto relative w-full">
        {/* Header section with buttons */}
        <div className="mb-14 flex flex-wrap gap-4 justify-between items-end relative w-full z-20 flex-shrink-0">
          <div className="relative max-w-xl">
            <div className="inline-block border border-gray-300 rounded-full px-4 py-1 text-xs font-bold text-gray-600 mb-4 shadow-sm bg-white uppercase tracking-wider">
              System Badges
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight relative inline-block">
              Professional Credentials
              <svg className="absolute -bottom-2 left-0 w-36 h-2 text-[#e8261a]/40" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </h2>
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-3 mb-1">
            <button
              onClick={() => scroll('prev')}
              className="p-4 rounded-full border border-gray-300 text-gray-800 bg-white hover:border-[#e8261a] hover:bg-[#e8261a] hover:text-white hover:scale-105 active:scale-95 shadow-sm transition-all duration-300 flex items-center justify-center cursor-pointer"
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
            </button>
            <button
              onClick={() => scroll('next')}
              className="p-4 rounded-full border border-gray-300 text-gray-800 bg-white hover:border-[#e8261a] hover:bg-[#e8261a] hover:text-white hover:scale-105 active:scale-95 shadow-sm transition-all duration-300 flex items-center justify-center cursor-pointer"
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Caption text above slider */}
        <div className="text-center mb-4 z-10 relative">
          <p
            style={{
              fontFamily: "'Caveat', cursive, Inter, sans-serif",
              fontSize: '1.4rem',
              color: 'rgba(0,0,0,0.4)',
              transform: 'rotate(-1deg)',
            }}
          >
            Reviewing architecture matrices continuous...
          </p>
        </div>

        {/* Carousel Slider */}
        <div className="relative w-full py-4 overflow-visible">
          {/* Connector dashed line background */}
          <svg className="absolute top-[40px] left-0 w-full h-4 pointer-events-none z-0 hidden md:block" fill="none">
            <path
              d="M -50,8 Q 200,16 450,4 Q 700,-4 950,8 Q 1200,16 1450,4 Q 1700,-4 1950,8 Q 2200,16 2450,4 L 10000,8"
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
          </svg>

          {/* Scrolling track */}
          <div
            ref={sliderRef}
            onPointerEnter={() => { paused.current = true; }}
            onPointerLeave={() => { paused.current = false; }}
            className="flex gap-6 overflow-x-auto select-none pl-2 py-4"
            style={{
              scrollBehavior: 'auto',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {[...certificationsData, ...certificationsData].map((cert, index) => {
              const numIdx = (index % certificationsData.length) + 1;
              const formattedNum = numIdx < 10 ? `0${numIdx}` : numIdx;

              return (
                <div
                  key={index}
                  className="group w-[285px] h-[220px] flex-shrink-0 flip-card"
                >
                  <div className="relative w-full h-full flip-card-inner">
                    
                    {/* Front of Card */}
                    <div className="absolute inset-0 w-full h-full flip-card-front bg-white border border-gray-200 rounded-[2rem] p-1.5 flex flex-col items-center hover:border-[#e8261a]/60 hover:shadow-[0_20px_45px_rgba(232,38,26,0.1)] transition-all duration-500">
                      {/* Silver hanger dot */}
                      <div className="w-4 h-4 bg-gradient-to-br from-gray-300 to-gray-100 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] absolute top-3 border border-gray-300 z-10 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-gray-800 rounded-full opacity-10" />
                      </div>

                      {/* Card Content inner */}
                      <div className="w-full h-full rounded-[1.4rem] mt-6 p-5 flex flex-col justify-between bg-[#f4f4f4] group-hover:bg-red-50/20 transition-colors duration-700">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#e8261a]/90">
                              {cert.cat}
                            </span>
                            <span className="text-xs font-bold font-serif italic text-gray-400">
                              {formattedNum}
                            </span>
                          </div>
                          <h3 className="text-sm sm:text-base font-black text-gray-900 tracking-tight mb-1 group-hover:text-[#e8261a] transition-colors duration-300 leading-snug line-clamp-2">
                            {cert.title}
                          </h3>
                        </div>

                        <div className="border-t border-gray-200/50 pt-3 mt-3">
                          <p className="text-gray-400 text-[9px] font-bold tracking-tight uppercase">
                            Issued System Node
                          </p>
                          <p className="text-gray-700 text-xs font-semibold truncate">
                            {cert.issuer}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Back of Card (Flipped) */}
                    <div className="absolute inset-0 w-full h-full flip-card-back bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-[2rem] p-5 flex flex-col justify-between shadow-[0_20px_45px_rgba(0,0,0,0.3)]">
                      <div className="flex justify-between items-start">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/10">
                          <Shield className="w-4 h-4 text-[#e8261a]" />
                        </div>
                        <span className="text-[10px] tracking-widest font-mono text-gray-500 font-bold uppercase">
                          Secured Node
                        </span>
                      </div>

                      <div className="my-auto text-center px-2">
                        <p className="text-[10px] text-gray-400 font-mono mb-1 uppercase tracking-wider">
                          Verification Object
                        </p>
                        <h4 className="text-xs text-white font-medium line-clamp-2 mb-4">
                          {cert.title}
                        </h4>
                        <a
                          href={cert.pdf || undefined}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#e8261a] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-600 transition-colors duration-300 shadow-md shadow-red-900/30 select-none cursor-pointer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>View PDF Certificate</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 border-t border-gray-800 pt-2">
                        <span>SYS ID: #{formattedNum}</span>
                        <span className="text-[#e8261a] font-bold">VERIFIED</span>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel footer note */}
        <div className="text-center mt-12 relative">
          <div
            style={{
              fontFamily: "'Caveat', cursive, Inter, sans-serif",
              fontSize: '1.4rem',
              color: 'rgba(0,0,0,0.4)',
              transform: 'rotate(1deg)',
            }}
            className="inline-block"
          >
            Hover a card to flip and verify &nbsp; Total of {certificationsData.length} certificates running.
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;