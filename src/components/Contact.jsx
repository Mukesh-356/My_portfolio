import { useState } from 'react';

const input = 'w-full bg-transparent border-b border-white/40 py-3 mb-5 outline-none placeholder-white/80 focus:border-white';

export default function Contact() {
  const [status, setStatus] = useState('');
  const send = async e => {
    e.preventDefault();
    const form = e.target;
    const d = Object.fromEntries(new FormData(form));
    setStatus('Sending...');
    try {
      const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: 'service_tpwhbj2', template_id: 'template_h783sli', user_id: 'lxreuMfkRI5k5dRZA',
          template_params: {
            from_name: `${d.first} ${d.last}`, from_email: d.email, message: d.message,
            subject: 'Portfolio Contact Message', to_email: 'mukesh1152006@gmail.com',
          },
        }),
      });
      if (!r.ok) console.error('EmailJS:', r.status, await r.text()); // shows the exact reason
      setStatus(r.ok ? 'Message sent!' : 'Failed to send. Please email me at mukesh1152006@gmail.com');
      if (r.ok) form.reset();
    } catch {
      setStatus('Failed to send. Please email me directly.');
    }
  };
  return (
    <section id="contact" className="bg-[#0c0c0a]">
      <div aria-hidden className="sticky top-16 text-white font-black text-center leading-none select-none" style={{ fontSize: '21vw' }}>CONTACT</div>
      <form onSubmit={send} className="relative ml-auto w-full md:w-3/4 bg-[#ec1630] text-white p-8 md:p-14 grid md:grid-cols-2 gap-x-12">
        <p className="md:col-span-2 text-xs font-bold mb-6">Reach us</p>
        <div>
          <input className={input} name="first" placeholder="First Name" required />
          <input className={input} name="last" placeholder="Last Name" required />
          <input className={input} name="email" type="email" placeholder="Email" required />
        </div>
        <textarea className={`${input} resize-none`} name="message" placeholder="Type your message here" required />
        <label className="text-xs flex items-start gap-2"><input type="checkbox" required />I give permission to contact me at this email address.</label>
        <button className="justify-self-end border border-white/60 rounded-full px-8 py-3 text-xs font-bold hover:bg-white hover:text-[#ec1630] transition">Send →</button>
        <p role="status" className="text-sm mt-4">{status}</p>
      </form>
    </section>
  );
}