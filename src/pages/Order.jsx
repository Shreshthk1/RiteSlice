import { useState } from 'react';

const pizzas = [
    { name: 'Classic Pepperoni', price: 14.99, img: '/images/Pizzas/pepperoni.png', desc: 'Double pepperoni, San Marzano tomato, aged mozzarella' },
    { name: 'Four Cheese',       price: 13.99, img: '/images/Pizzas/cheese.png',    desc: 'Mozzarella, parmesan, ricotta & gorgonzola' },
    { name: 'Italian Feast',     price: 16.99, img: '/images/Pizzas/italian.png',   desc: 'Salami, olives, sun-dried tomatoes, fresh basil' },
    { name: 'Garden Veggie',     price: 13.49, img: '/images/Pizzas/veggie.png',    desc: 'Seasonal roasted vegetables on pesto base' },
];

const sizes = [
    { label: 'S',  name: 'Small',  inches: '10"', multiplier: 0.8  },
    { label: 'M',  name: 'Medium', inches: '12"', multiplier: 1    },
    { label: 'L',  name: 'Large',  inches: '14"', multiplier: 1.25 },
    { label: 'XL', name: 'XL',     inches: '16"', multiplier: 1.5  },
];

const extras = [
    { name: 'Extra Cheese', price: 0.99 },
    { name: 'Jalapeños',    price: 0.99 },
    { name: 'Mushrooms',    price: 0.99 },
    { name: 'Olives',       price: 0.99 },
    { name: 'Onions',       price: 0.99 },
    { name: 'Extra Sauce',  price: 0.99 },
    { name: 'Basil',        price: 0.50 },
    { name: 'Chilli Oil',   price: 0.50 },
];

const steps = ['Pizza', 'Customise', 'Checkout'];

function SummaryPanel({ pizza, size, toppings, total }) {
    const sizeData = sizes.find(s => s.name === size);
    return (
        <aside className="hidden lg:flex flex-col w-72 shrink-0 sticky top-28 self-start bg-zinc-950 border border-white/8 rounded-2xl overflow-hidden">
            {/* Pizza image */}
            <div className="h-44 bg-zinc-900 flex items-center justify-center p-6 border-b border-white/5">
                {pizza ? (
                    <img src={pizza.img} alt={pizza.name} className="h-full object-contain" />
                ) : (
                    <div className="text-white/15 text-center">
                        <div className="text-5xl mb-2">🍕</div>
                        <p className="font-abel text-xs tracking-widest uppercase">Your pizza here</p>
                    </div>
                )}
            </div>

            {/* Summary details */}
            <div className="p-6 flex flex-col gap-4 flex-1">
                <p className="font-abel text-white/30 text-[10px] tracking-[0.3em] uppercase">Your Order</p>

                {pizza ? (
                    <>
                        <div>
                            <p className="font-playfair text-white font-bold text-lg leading-snug">{pizza.name}</p>
                            <p className="font-abel text-white/40 text-xs mt-0.5">{pizza.desc}</p>
                        </div>

                        {sizeData && (
                            <div className="flex items-center justify-between text-sm">
                                <span className="font-abel text-white/50">{sizeData.name} {sizeData.inches}</span>
                                <span className="font-abel text-white/70">${(pizza.price * sizeData.multiplier).toFixed(2)}</span>
                            </div>
                        )}

                        {toppings.length > 0 && (
                            <div className="space-y-1">
                                {toppings.map(t => (
                                    <div key={t.name} className="flex items-center justify-between text-xs">
                                        <span className="font-abel text-white/45">+ {t.name}</span>
                                        <span className="font-abel text-white/45">${t.price.toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="mt-auto pt-4 border-t border-white/8 flex items-center justify-between">
                            <span className="font-abel text-white/50 text-xs tracking-widest uppercase">Total</span>
                            <span className="font-playfair text-[#dba24a] text-3xl font-black">${total}</span>
                        </div>
                    </>
                ) : (
                    <p className="font-abel text-white/25 text-sm">Nothing selected yet — pick a pizza to get started.</p>
                )}
            </div>
        </aside>
    );
}

export default function Order() {
    const [step, setStep]       = useState(0);
    const [selected, setSelected] = useState(null);
    const [size, setSize]       = useState('Medium');
    const [toppings, setToppings] = useState([]);
    const [method, setMethod]   = useState('delivery');
    const [placed, setPlaced]   = useState(false);

    const pizza    = pizzas.find(p => p.name === selected);
    const sizeData = sizes.find(s => s.name === size);
    const total    = pizza
        ? (pizza.price * sizeData.multiplier + toppings.reduce((a, t) => a + t.price, 0)).toFixed(2)
        : '0.00';

    const toggleTopping = (t) =>
        setToppings(prev =>
            prev.find(x => x.name === t.name)
                ? prev.filter(x => x.name !== t.name)
                : [...prev, t]
        );

    if (placed) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center px-8">
                <div className="text-center max-w-md">
                    <div className="w-20 h-20 rounded-full bg-[#dba24a]/15 border border-[#dba24a]/30 flex items-center justify-center mx-auto mb-6">
                        <svg className="w-9 h-9 text-[#dba24a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="font-playfair text-white text-4xl font-black mb-3">Order Placed!</h2>
                    <p className="font-abel text-white/50 text-base mb-8">
                        Your <span className="text-white/75">{selected}</span> is being prepared. Estimated delivery in 25–35 min.
                    </p>
                    <button
                        onClick={() => { setPlaced(false); setStep(0); setSelected(null); setToppings([]); }}
                        className="font-abel text-xs tracking-widest uppercase text-[#dba24a] border border-[#dba24a]/30 px-6 py-2.5 rounded-full hover:bg-[#dba24a] hover:text-black transition-all duration-200"
                    >
                        Order Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black">
            {/* Hero */}
            <div className="relative h-44 flex items-end overflow-hidden">
                <img src="/images/Order-Back.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                <div className="relative z-10 px-10 md:px-20 pb-7">
                    <p className="font-abel text-[#dba24a] tracking-[0.35em] uppercase text-xs mb-1">Let's go</p>
                    <h1 className="font-playfair text-white text-5xl font-black">Build Your Pizza</h1>
                </div>
            </div>

            {/* Progress bar */}
            <div className="border-b border-white/8 px-10 md:px-20">
                <div className="flex max-w-5xl">
                    {steps.map((label, i) => (
                        <button
                            key={label}
                            onClick={() => pizza && setStep(i)}
                            disabled={i > step && !pizza}
                            className={`flex items-center gap-2.5 py-4 pr-8 transition-colors duration-200 ${i <= step ? 'cursor-pointer' : 'cursor-default'}`}
                        >
                            <span className={`w-6 h-6 rounded-full text-xs font-abel font-bold flex items-center justify-center transition-colors duration-200 ${
                                step > i  ? 'bg-[#dba24a] text-black'
                                : step === i ? 'bg-[#dba24a]/20 text-[#dba24a] ring-1 ring-[#dba24a]/50'
                                : 'bg-zinc-800 text-white/25'
                            }`}>
                                {step > i ? (
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                ) : i + 1}
                            </span>
                            <span className={`font-abel text-sm tracking-wide ${step >= i ? 'text-white/70' : 'text-white/25'}`}>{label}</span>
                            {i < steps.length - 1 && <span className="text-white/15 ml-4">›</span>}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main layout */}
            <div className="flex gap-8 max-w-5xl mx-auto px-6 md:px-10 py-10">

                {/* Content */}
                <div className="flex-1 min-w-0">

                    {/* Step 0 — Choose pizza */}
                    {step === 0 && (
                        <div>
                            <p className="font-abel text-white/40 text-xs tracking-[0.3em] uppercase mb-6">Choose your base</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {pizzas.map(p => (
                                    <button
                                        key={p.name}
                                        onClick={() => setSelected(p.name)}
                                        className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${
                                            selected === p.name
                                                ? 'border-[#dba24a] bg-[#dba24a]/5'
                                                : 'border-white/8 bg-zinc-950 hover:border-[#dba24a]/35 hover:bg-zinc-900'
                                        }`}
                                    >
                                        <div className="w-20 h-20 shrink-0 bg-zinc-800 rounded-xl flex items-center justify-center">
                                            <img src={p.img} alt={p.name} className="w-16 h-16 object-contain group-hover:scale-105 transition-transform duration-200" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-playfair text-white font-bold">{p.name}</p>
                                            <p className="font-abel text-white/40 text-xs mt-0.5 line-clamp-2">{p.desc}</p>
                                            <p className="font-abel text-[#dba24a] text-sm font-bold mt-1.5">${p.price.toFixed(2)}</p>
                                        </div>
                                        {selected === p.name && (
                                            <div className="w-5 h-5 rounded-full bg-[#dba24a] flex items-center justify-center shrink-0">
                                                <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                            <div className="flex justify-end mt-8">
                                <button
                                    disabled={!selected}
                                    onClick={() => setStep(1)}
                                    className="bg-[#dba24a] disabled:opacity-30 disabled:cursor-not-allowed text-black font-abel font-bold tracking-widest uppercase px-8 py-3 rounded-full hover:bg-[#c4882f] active:scale-95 transition-all duration-200 text-sm"
                                >
                                    Customise →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 1 — Size + toppings */}
                    {step === 1 && (
                        <div className="space-y-8">
                            {/* Size */}
                            <div>
                                <p className="font-abel text-white/40 text-xs tracking-[0.3em] uppercase mb-4">Choose a size</p>
                                <div className="flex gap-3">
                                    {sizes.map(s => (
                                        <button
                                            key={s.name}
                                            onClick={() => setSize(s.name)}
                                            className={`flex-1 flex flex-col items-center justify-center gap-1 rounded-2xl border py-5 transition-all duration-200 ${
                                                size === s.name
                                                    ? 'border-[#dba24a] bg-[#dba24a]/8'
                                                    : 'border-white/8 bg-zinc-950 hover:border-[#dba24a]/35'
                                            }`}
                                        >
                                            {/* Visual size ring */}
                                            <div className={`rounded-full border-2 transition-all duration-200 ${
                                                size === s.name ? 'border-[#dba24a]' : 'border-white/20'
                                            } ${s.label === 'S' ? 'w-7 h-7' : s.label === 'M' ? 'w-9 h-9' : s.label === 'L' ? 'w-11 h-11' : 'w-14 h-14'}`}
                                            />
                                            <span className="font-playfair text-white font-bold text-base mt-2">{s.name}</span>
                                            <span className="font-abel text-white/35 text-xs">{s.inches}</span>
                                            <span className="font-abel text-[#dba24a] text-xs">${(pizza.price * s.multiplier).toFixed(2)}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Toppings */}
                            <div>
                                <div className="flex items-baseline gap-2 mb-4">
                                    <p className="font-abel text-white/40 text-xs tracking-[0.3em] uppercase">Extra toppings</p>
                                    <span className="font-abel text-white/20 text-xs">+$0.50–$0.99 each</span>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                    {extras.map(t => {
                                        const on = toppings.find(x => x.name === t.name);
                                        return (
                                            <button
                                                key={t.name}
                                                onClick={() => toggleTopping(t)}
                                                className={`flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-all duration-200 ${
                                                    on ? 'bg-[#dba24a]/10 border-[#dba24a]/50 text-white' : 'border-white/8 bg-zinc-950 text-white/50 hover:border-[#dba24a]/30'
                                                }`}
                                            >
                                                <span className="font-abel text-sm">{t.name}</span>
                                                <span className={`font-abel text-xs ${on ? 'text-[#dba24a]' : 'text-white/25'}`}>+${t.price.toFixed(2)}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Mobile summary */}
                            <div className="lg:hidden bg-zinc-950 border border-white/8 rounded-2xl p-5 flex items-center justify-between">
                                <div>
                                    <p className="font-playfair text-white font-bold">{selected} · {size}</p>
                                    {toppings.length > 0 && <p className="font-abel text-white/35 text-xs mt-0.5">{toppings.map(t => t.name).join(', ')}</p>}
                                </div>
                                <span className="font-playfair text-[#dba24a] text-2xl font-black">${total}</span>
                            </div>

                            <div className="flex justify-between">
                                <button onClick={() => setStep(0)} className="border border-white/15 text-white/50 font-abel text-sm tracking-widest uppercase px-6 py-3 rounded-full hover:border-white/30 transition-colors duration-200">
                                    ← Back
                                </button>
                                <button onClick={() => setStep(2)} className="bg-[#dba24a] text-black font-abel font-bold tracking-widest uppercase px-8 py-3 rounded-full hover:bg-[#c4882f] active:scale-95 transition-all duration-200 text-sm">
                                    Checkout →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 2 — Checkout */}
                    {step === 2 && (
                        <div className="space-y-6">
                            {/* Delivery toggle */}
                            <div>
                                <p className="font-abel text-white/40 text-xs tracking-[0.3em] uppercase mb-3">How are you getting it?</p>
                                <div className="inline-flex bg-zinc-950 border border-white/8 rounded-full p-1 gap-1">
                                    {[['delivery', 'Delivery'], ['pickup', 'Pick Up']].map(([val, label]) => (
                                        <button
                                            key={val}
                                            onClick={() => setMethod(val)}
                                            className={`font-abel tracking-widest uppercase text-xs px-6 py-2 rounded-full transition-all duration-200 ${
                                                method === val ? 'bg-[#dba24a] text-black' : 'text-white/45 hover:text-white/70'
                                            }`}
                                        >
                                            {label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Form */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <input placeholder="Full Name" className="bg-zinc-950 border border-white/8 text-white font-abel placeholder-white/25 px-5 py-3.5 rounded-xl focus:outline-none focus:border-[#dba24a]/50 transition-colors duration-200" />
                                <input placeholder="Phone Number" className="bg-zinc-950 border border-white/8 text-white font-abel placeholder-white/25 px-5 py-3.5 rounded-xl focus:outline-none focus:border-[#dba24a]/50 transition-colors duration-200" />
                                {method === 'delivery' && (
                                    <>
                                        <input placeholder="Street Address" className="sm:col-span-2 bg-zinc-950 border border-white/8 text-white font-abel placeholder-white/25 px-5 py-3.5 rounded-xl focus:outline-none focus:border-[#dba24a]/50 transition-colors duration-200" />
                                        <input placeholder="City" className="bg-zinc-950 border border-white/8 text-white font-abel placeholder-white/25 px-5 py-3.5 rounded-xl focus:outline-none focus:border-[#dba24a]/50 transition-colors duration-200" />
                                        <input placeholder="ZIP Code" className="bg-zinc-950 border border-white/8 text-white font-abel placeholder-white/25 px-5 py-3.5 rounded-xl focus:outline-none focus:border-[#dba24a]/50 transition-colors duration-200" />
                                    </>
                                )}
                                <textarea
                                    placeholder="Special instructions (optional)"
                                    rows={3}
                                    className="sm:col-span-2 bg-zinc-950 border border-white/8 text-white font-abel placeholder-white/25 px-5 py-3.5 rounded-xl focus:outline-none focus:border-[#dba24a]/50 transition-colors duration-200 resize-none"
                                />
                            </div>

                            {/* Mobile total */}
                            <div className="lg:hidden bg-zinc-950 border border-white/8 rounded-2xl p-5 flex items-center justify-between">
                                <p className="font-playfair text-white font-bold">{selected} · {size}</p>
                                <span className="font-playfair text-[#dba24a] text-2xl font-black">${total}</span>
                            </div>

                            <div className="flex justify-between">
                                <button onClick={() => setStep(1)} className="border border-white/15 text-white/50 font-abel text-sm tracking-widest uppercase px-6 py-3 rounded-full hover:border-white/30 transition-colors duration-200">
                                    ← Back
                                </button>
                                <button
                                    onClick={() => setPlaced(true)}
                                    className="bg-[#dba24a] text-black font-abel font-bold tracking-widest uppercase px-8 py-3 rounded-full hover:bg-[#c4882f] active:scale-95 transition-all duration-200 text-sm"
                                >
                                    Place Order · ${total}
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sticky summary sidebar */}
                <SummaryPanel pizza={pizza} size={size} toppings={toppings} total={total} />
            </div>
        </div>
    );
}
