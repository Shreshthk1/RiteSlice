import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

const categories = [
    {
        id: 'classic',
        label: 'Classic',
        tagline: 'The originals, done right',
        items: [
            { name: 'Classic Pepperoni',  desc: 'Double pepperoni, San Marzano tomato, aged mozzarella',         price: 14.99, img: '/images/Pizzas/pepperoni.png', tag: 'Best Seller' },
            { name: 'Four Cheese',        desc: 'Mozzarella, parmesan, ricotta & gorgonzola on garlic cream',    price: 13.99, img: '/images/Pizzas/cheese.png'    },
            { name: 'Margherita',         desc: 'San Marzano tomato, buffalo mozzarella, fresh basil, EVOO',     price: 12.99, img: '/images/Pizzas/cheese.png',    tag: 'Vegetarian' },
            { name: 'BBQ Chicken',        desc: 'Smoky BBQ base, pulled chicken, red onion, smoked cheddar',    price: 15.99, img: '/images/Pizzas/pepperoni.png'  },
        ],
    },
    {
        id: 'specialty',
        label: 'Specialty',
        tagline: 'Chef\'s inspired creations',
        items: [
            { name: 'Italian Feast',     desc: 'Salami, Kalamata olives, sun-dried tomatoes, fresh basil',      price: 16.99, img: '/images/Pizzas/italian.png',   tag: 'Chef\'s Pick' },
            { name: 'Truffle Mushroom',  desc: 'Black truffle oil, cremini & shiitake, gruyère, fresh thyme',   price: 17.99, img: '/images/Pizzas/italian.png'    },
            { name: 'Spicy Diavola',     desc: 'Nduja, Calabrian chilli, roasted peppers, fior di latte',       price: 16.49, img: '/images/Pizzas/pepperoni.png',  tag: 'Spicy' },
            { name: 'Prosciutto & Fig',  desc: 'Prosciutto di Parma, fig jam, gorgonzola, wild rocket',         price: 18.99, img: '/images/Pizzas/italian.png'    },
        ],
    },
    {
        id: 'veggie',
        label: 'Veggie',
        tagline: 'Garden-fresh, zero compromise',
        items: [
            { name: 'Garden Veggie',     desc: 'Seasonal roasted vegetables, pesto base, pine nuts',            price: 13.49, img: '/images/Pizzas/veggie.png',    tag: 'Vegan option' },
            { name: 'Spinach & Ricotta', desc: 'Creamed spinach, whipped ricotta, toasted pine nuts, garlic',   price: 13.99, img: '/images/Pizzas/veggie.png',    tag: 'Vegetarian' },
            { name: 'Roasted Pepper',    desc: 'Trio of roasted peppers, goat cheese, caramelised onion',       price: 14.49, img: '/images/Pizzas/veggie.png'    },
            { name: 'Vegan Supreme',     desc: 'Vegan mozzarella, mixed seasonal veg, olive tapenade',          price: 14.99, img: '/images/Pizzas/veggie.png',    tag: 'Vegan' },
        ],
    },
];

const tagColors = {
    'Best Seller': 'text-[#dba24a] border-[#dba24a]/40',
    "Chef's Pick":  'text-purple-400 border-purple-400/40',
    'Vegetarian':  'text-green-400 border-green-400/40',
    'Vegan option':'text-green-400 border-green-400/40',
    'Vegan':       'text-green-400 border-green-400/40',
    'Spicy':       'text-red-400 border-red-400/40',
};

export default function Menu() {
    const [active, setActive] = useState('classic');
    const [hovered, setHovered] = useState(null);
    const sectionRefs = useRef({});

    const scrollTo = (id) => {
        setActive(id);
        sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const currentHover = categories.flatMap(c => c.items).find(p => p.name === hovered);

    return (
        <div className="min-h-screen bg-black">
            {/* Hero banner */}
            <div className="relative h-52 flex items-end overflow-hidden">
                <img src="/images/Order-Back.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                <div className="relative z-10 px-10 md:px-20 pb-8">
                    <p className="font-abel text-[#dba24a] tracking-[0.35em] uppercase text-xs mb-1">What we make</p>
                    <h1 className="font-playfair text-white text-5xl font-black">Our Menu</h1>
                </div>
            </div>

            {/* Body */}
            <div className="flex max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-24 gap-10">

                {/* Left — sticky sidebar */}
                <aside className="hidden md:flex flex-col gap-1 w-44 shrink-0 sticky top-28 self-start">
                    <p className="font-abel text-white/25 text-[10px] tracking-[0.3em] uppercase mb-3">Categories</p>
                    {categories.map(c => (
                        <button
                            key={c.id}
                            onClick={() => scrollTo(c.id)}
                            className={`text-left font-abel text-sm tracking-wide px-4 py-2.5 rounded-xl transition-all duration-200 ${
                                active === c.id
                                    ? 'bg-[#dba24a]/10 text-[#dba24a] border border-[#dba24a]/30'
                                    : 'text-white/45 hover:text-white/80 border border-transparent'
                            }`}
                        >
                            {c.label}
                            <span className="block text-[10px] text-white/25 mt-0.5">{c.items.length} items</span>
                        </button>
                    ))}

                    {/* Floating pizza preview */}
                    {hovered && currentHover && (
                        <div className="mt-6 bg-zinc-900 border border-white/8 rounded-2xl p-4 transition-all duration-200">
                            <img src={currentHover.img} alt={currentHover.name} className="w-full h-28 object-contain mb-3" />
                            <p className="font-playfair text-white text-sm font-bold leading-snug">{currentHover.name}</p>
                            <p className="font-abel text-[#dba24a] text-xs mt-1">${currentHover.price.toFixed(2)}</p>
                        </div>
                    )}
                </aside>

                {/* Right — menu sections */}
                <div className="flex-1 space-y-14">
                    {categories.map(cat => (
                        <section
                            key={cat.id}
                            ref={el => sectionRefs.current[cat.id] = el}
                            className="scroll-mt-28"
                        >
                            {/* Section header */}
                            <div className="flex items-baseline gap-4 mb-6 pb-4 border-b border-white/8">
                                <h2 className="font-playfair text-white text-3xl font-bold">{cat.label}</h2>
                                <span className="font-abel text-white/35 text-sm">{cat.tagline}</span>
                            </div>

                            {/* Items list */}
                            <div className="space-y-3">
                                {cat.items.map(pizza => (
                                    <div
                                        key={pizza.name}
                                        onMouseEnter={() => setHovered(pizza.name)}
                                        onMouseLeave={() => setHovered(null)}
                                        className="group flex items-center gap-5 bg-zinc-950 border border-white/5 rounded-2xl px-5 py-4 hover:border-[#dba24a]/30 hover:bg-zinc-900 transition-all duration-200"
                                    >
                                        {/* Thumbnail */}
                                        <div className="w-16 h-16 shrink-0 bg-zinc-800 rounded-xl flex items-center justify-center overflow-hidden">
                                            <img
                                                src={pizza.img}
                                                alt={pizza.name}
                                                className="w-14 h-14 object-contain group-hover:scale-110 transition-transform duration-300"
                                            />
                                        </div>

                                        {/* Text */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <h3 className="font-playfair text-white font-bold text-base">{pizza.name}</h3>
                                                {pizza.tag && (
                                                    <span className={`font-abel text-[10px] tracking-widest uppercase border px-2 py-0.5 rounded-full ${tagColors[pizza.tag] ?? 'text-white/40 border-white/20'}`}>
                                                        {pizza.tag}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="font-abel text-white/45 text-sm mt-0.5 truncate">{pizza.desc}</p>
                                        </div>

                                        {/* Price + CTA */}
                                        <div className="flex items-center gap-4 shrink-0">
                                            <span className="font-playfair text-[#dba24a] font-black text-xl">${pizza.price.toFixed(2)}</span>
                                            <Link
                                                to="/order"
                                                className="opacity-0 group-hover:opacity-100 bg-[#dba24a] text-black font-abel font-bold text-xs tracking-widest uppercase px-4 py-2 rounded-full hover:bg-[#c4882f] transition-all duration-200 no-underline"
                                            >
                                                Order
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
}
