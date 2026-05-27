import { Link } from 'react-router-dom';

const featured = [
    { name: "Classic Pepperoni", desc: "Rich tomato sauce, double pepperoni, mozzarella", img: "/images/Pizzas/pepperoni.png" },
    { name: "Four Cheese",       desc: "Mozzarella, parmesan, ricotta & gorgonzola",     img: "/images/Pizzas/cheese.png"    },
    { name: "Italian Feast",     desc: "Salami, olives, sun-dried tomatoes, fresh basil", img: "/images/Pizzas/italian.png"  },
    { name: "Garden Veggie",     desc: "Seasonal roasted vegetables on pesto base",       img: "/images/Pizzas/veggie.png"   },
];

export default function Home() {
    return (
        <>
            {/* ── Hero ── */}
            <section className="relative h-screen flex items-center overflow-hidden">
                <video
                    src="/videos/Pizza_main.mp4"
                    className="absolute inset-0 w-full h-full object-cover"
                    playsInline autoPlay muted loop
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" />

                <div className="relative z-10 px-10 md:px-20 max-w-2xl">
                    <p className="font-abel text-[#dba24a] tracking-[0.35em] uppercase text-xs mb-5">
                        Wood-fired · Handcrafted · Fresh daily
                    </p>
                    <h1 className="font-playfair text-white text-6xl md:text-7xl font-black leading-[1.1] mb-6">
                        Where Every<br />
                        Bite's a{" "}
                        <span className="text-[#dba24a] italic">Delight.</span>
                    </h1>
                    <p className="font-abel text-white/60 text-lg leading-relaxed mb-10 max-w-md">
                        Authentic recipes, the finest ingredients, and ovens that never sleep.
                        Your perfect slice is minutes away.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/order" className="bg-[#dba24a] text-black font-abel font-bold tracking-widest uppercase px-8 py-4 rounded-full hover:bg-[#c4882f] active:scale-95 transition-all duration-200 text-sm no-underline">
                            Order Now
                        </Link>
                        <Link to="/menu" className="border border-white/40 text-white font-abel tracking-widest uppercase px-8 py-4 rounded-full hover:border-[#dba24a] hover:text-[#dba24a] active:scale-95 transition-all duration-200 text-sm no-underline">
                            View Menu
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── Signature Pies ── */}
            <section className="bg-black py-24 px-8 md:px-20">
                <div className="text-center mb-16">
                    <p className="font-abel text-[#dba24a] tracking-[0.35em] uppercase text-xs mb-3">Our Craft</p>
                    <h2 className="font-playfair text-white text-5xl font-bold">Signature Pies</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {featured.map((pizza) => (
                        <div key={pizza.name} className="group bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden hover:border-[#dba24a]/40 transition-all duration-300 hover:-translate-y-1">
                            <div className="h-48 bg-zinc-800 flex items-center justify-center p-4">
                                <img src={pizza.img} alt={pizza.name} className="h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-5">
                                <h3 className="font-playfair text-white text-lg font-bold mb-1">{pizza.name}</h3>
                                <p className="font-abel text-white/50 text-sm leading-relaxed">{pizza.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <Link to="/menu" className="border border-[#dba24a]/50 text-[#dba24a] font-abel tracking-widest uppercase px-8 py-3 rounded-full hover:bg-[#dba24a] hover:text-black transition-all duration-200 text-sm no-underline">
                        See Full Menu
                    </Link>
                </div>
            </section>

            {/* ── Order CTA ── */}
            <section className="relative py-32 px-8 flex flex-col items-center justify-center text-center overflow-hidden">
                <img src="/images/Order-Back.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/75" />
                <div className="relative z-10 max-w-xl">
                    <p className="font-abel text-[#dba24a] tracking-[0.35em] uppercase text-xs mb-4">Ready?</p>
                    <h2 className="font-playfair text-white text-5xl font-bold mb-4 leading-tight">
                        Hot, fresh &<br />on its way.
                    </h2>
                    <p className="font-abel text-white/55 text-base mb-8">
                        Skip the wait. Build your perfect pizza and we'll handle the rest.
                    </p>
                    <Link to="/order" className="bg-[#dba24a] text-black font-abel font-bold tracking-widest uppercase px-10 py-4 rounded-full hover:bg-[#c4882f] active:scale-95 transition-all duration-200 text-sm no-underline">
                        Start Your Order
                    </Link>
                </div>
            </section>
        </>
    );
}
