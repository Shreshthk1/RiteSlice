const locations = [
    {
        name: 'Downtown',
        address: '142 Main Street, New York, NY 10001',
        phone: '+1 (212) 555-0101',
        hours: 'Mon–Thu 11am–10pm · Fri–Sat 11am–11pm · Sun 12pm–9pm',
        tag: 'Flagship',
    },
    {
        name: 'Midtown',
        address: '89 West 47th Street, New York, NY 10036',
        phone: '+1 (212) 555-0182',
        hours: 'Mon–Fri 11am–9pm · Sat 12pm–10pm · Sun Closed',
        tag: 'Express',
    },
    {
        name: 'Brooklyn',
        address: '310 Atlantic Ave, Brooklyn, NY 11201',
        phone: '+1 (718) 555-0245',
        hours: 'Mon–Sun 12pm–10pm',
        tag: 'Dine-in',
    },
    {
        name: 'Hoboken',
        address: '55 Washington St, Hoboken, NJ 07030',
        phone: '+1 (201) 555-0311',
        hours: 'Mon–Thu 11am–9pm · Fri–Sun 11am–11pm',
        tag: 'New',
    },
];

export default function Locations() {
    return (
        <div className="min-h-screen bg-black pt-24">
            {/* Header */}
            <div className="relative py-20 px-8 text-center overflow-hidden">
                <img src="/images/Order-Back.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
                <div className="relative z-10">
                    <p className="font-abel text-[#dba24a] tracking-[0.35em] uppercase text-xs mb-3">Find us</p>
                    <h1 className="font-playfair text-white text-6xl font-black">Locations</h1>
                </div>
            </div>

            {/* Search bar */}
            <div className="max-w-xl mx-auto px-8 mb-14 -mt-4">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Enter your city or zip code..."
                        className="w-full bg-zinc-900 border border-white/10 text-white font-abel placeholder-white/30 px-6 py-4 rounded-full focus:outline-none focus:border-[#dba24a]/60 transition-colors duration-200"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#dba24a] text-black font-abel font-bold text-xs tracking-widest uppercase px-5 py-2.5 rounded-full hover:bg-[#c4882f] transition-colors duration-200">
                        Search
                    </button>
                </div>
            </div>

            {/* Location Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto px-8 pb-24">
                {locations.map(loc => (
                    <div key={loc.name} className="group bg-zinc-900 border border-white/5 rounded-2xl p-7 hover:border-[#dba24a]/40 transition-all duration-300">
                        <div className="flex items-start justify-between mb-4">
                            <h2 className="font-playfair text-white text-2xl font-bold">{loc.name}</h2>
                            <span className="font-abel text-[#dba24a] text-xs tracking-widest uppercase border border-[#dba24a]/40 px-3 py-1 rounded-full">
                                {loc.tag}
                            </span>
                        </div>
                        <div className="space-y-2 font-abel text-white/55 text-sm leading-relaxed">
                            <p>
                                <span className="text-white/30 mr-2">Address</span>
                                {loc.address}
                            </p>
                            <p>
                                <span className="text-white/30 mr-2">Phone</span>
                                <a href={`tel:${loc.phone}`} className="hover:text-[#dba24a] transition-colors duration-200 no-underline">{loc.phone}</a>
                            </p>
                            <p>
                                <span className="text-white/30 mr-2">Hours</span>
                                {loc.hours}
                            </p>
                        </div>
                        <button className="mt-6 w-full border border-[#dba24a]/30 text-[#dba24a] font-abel text-xs tracking-widest uppercase py-3 rounded-full hover:bg-[#dba24a] hover:text-black transition-all duration-200">
                            Get Directions
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
