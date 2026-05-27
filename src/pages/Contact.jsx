import { useState } from 'react';

function InstagramIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
        </svg>
    );
}

function MailIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="M2 7l10 7 10-7"/>
        </svg>
    );
}

export default function Contact() {
    const [sent, setSent] = useState(false);

    return (
        <div className="min-h-screen bg-black">
            {/* Hero */}
            <div className="relative h-52 flex items-end overflow-hidden">
                <img src="/images/Order-Back.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                <div className="relative z-10 px-10 md:px-20 pb-8">
                    <p className="font-abel text-[#dba24a] tracking-[0.35em] uppercase text-xs mb-1">Say hello</p>
                    <h1 className="font-playfair text-white text-5xl font-black">Contact Us</h1>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-8 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 gap-16">

                {/* Left — info */}
                <div>
                    <h2 className="font-playfair text-white text-3xl font-bold mb-3 leading-snug">
                        We'd love to<br />hear from you.
                    </h2>
                    <p className="font-abel text-white/45 text-base leading-relaxed mb-10">
                        Questions about an order, catering enquiries, or just want to share some pizza love?
                        Reach out — we're quick to reply.
                    </p>

                    {/* Contact cards */}
                    <div className="space-y-3">
                        <a
                            href="mailto:shreshthsingh01@gmail.com"
                            className="flex items-center gap-4 bg-zinc-950 border border-white/8 rounded-2xl px-5 py-4 hover:border-[#dba24a]/35 transition-all duration-200 group no-underline"
                        >
                            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/8 flex items-center justify-center text-[#dba24a] group-hover:bg-[#dba24a]/10 transition-colors duration-200">
                                <MailIcon />
                            </div>
                            <div>
                                <p className="font-abel text-white/30 text-[10px] tracking-[0.3em] uppercase">Email</p>
                                <p className="font-abel text-white/80 text-sm group-hover:text-[#dba24a] transition-colors duration-200">shreshthsingh01@gmail.com</p>
                            </div>
                        </a>

                        <a
                            href="https://www.instagram.com/shreshthk1106/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 bg-zinc-950 border border-white/8 rounded-2xl px-5 py-4 hover:border-[#dba24a]/35 transition-all duration-200 group no-underline"
                        >
                            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/8 flex items-center justify-center text-[#dba24a] group-hover:bg-[#dba24a]/10 transition-colors duration-200">
                                <InstagramIcon />
                            </div>
                            <div>
                                <p className="font-abel text-white/30 text-[10px] tracking-[0.3em] uppercase">Instagram</p>
                                <p className="font-abel text-white/80 text-sm group-hover:text-[#dba24a] transition-colors duration-200">@shreshthk1106</p>
                            </div>
                        </a>

                        <a
                            href="https://shreshthkumar.dev"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 bg-zinc-950 border border-white/8 rounded-2xl px-5 py-4 hover:border-[#dba24a]/35 transition-all duration-200 group no-underline"
                        >
                            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/8 flex items-center justify-center text-[#dba24a] group-hover:bg-[#dba24a]/10 transition-colors duration-200">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                                    <circle cx="12" cy="12" r="10"/>
                                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                                </svg>
                            </div>
                            <div>
                                <p className="font-abel text-white/30 text-[10px] tracking-[0.3em] uppercase">Website</p>
                                <p className="font-abel text-white/80 text-sm group-hover:text-[#dba24a] transition-colors duration-200">shreshthkumar.dev</p>
                            </div>
                        </a>
                    </div>

                    <p className="font-abel text-white/20 text-xs mt-8 leading-relaxed">
                        Made by{' '}
                        <a href="https://shreshthkumar.dev" target="_blank" rel="noopener noreferrer" className="text-white/35 hover:text-[#dba24a] transition-colors duration-200">
                            Shreshth Kumar
                        </a>
                        {' '}· Typically replies within a few hours.
                    </p>
                </div>

                {/* Right — form */}
                <div>
                    {sent ? (
                        <div className="bg-zinc-950 border border-[#dba24a]/25 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center">
                            <div className="w-14 h-14 rounded-full bg-[#dba24a]/10 border border-[#dba24a]/30 flex items-center justify-center mx-auto mb-5">
                                <svg className="w-7 h-7 text-[#dba24a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <p className="font-playfair text-white text-3xl font-black mb-2">Message sent!</p>
                            <p className="font-abel text-white/45 text-sm mb-8">We'll be in touch soon.</p>
                            <button
                                onClick={() => setSent(false)}
                                className="font-abel text-xs tracking-widest uppercase text-white/35 hover:text-[#dba24a] transition-colors duration-200"
                            >
                                Send another
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                                <input
                                    required
                                    placeholder="Your name"
                                    className="bg-zinc-950 border border-white/8 text-white font-abel placeholder-white/25 px-5 py-3.5 rounded-xl focus:outline-none focus:border-[#dba24a]/50 transition-colors duration-200"
                                />
                                <input
                                    required
                                    type="email"
                                    placeholder="Email address"
                                    className="bg-zinc-950 border border-white/8 text-white font-abel placeholder-white/25 px-5 py-3.5 rounded-xl focus:outline-none focus:border-[#dba24a]/50 transition-colors duration-200"
                                />
                            </div>
                            <input
                                placeholder="Subject"
                                className="w-full bg-zinc-950 border border-white/8 text-white font-abel placeholder-white/25 px-5 py-3.5 rounded-xl focus:outline-none focus:border-[#dba24a]/50 transition-colors duration-200"
                            />
                            <textarea
                                required
                                placeholder="Your message..."
                                rows={7}
                                className="w-full bg-zinc-950 border border-white/8 text-white font-abel placeholder-white/25 px-5 py-3.5 rounded-xl focus:outline-none focus:border-[#dba24a]/50 transition-colors duration-200 resize-none"
                            />
                            <button
                                type="submit"
                                className="w-full bg-[#dba24a] text-black font-abel font-bold tracking-widest uppercase py-4 rounded-full hover:bg-[#c4882f] active:scale-95 transition-all duration-200 text-sm"
                            >
                                Send Message
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
