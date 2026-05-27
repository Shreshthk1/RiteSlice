import { NavLink, Link } from 'react-router-dom';

export const Nav = () => {
    const linkClass = ({ isActive }) =>
        `transition-colors duration-200 no-underline text-sm tracking-widest uppercase font-abel ${
            isActive ? 'text-[#dba24a]' : 'text-white/75 hover:text-[#dba24a]'
        }`;

    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-10 py-4 bg-black/60 backdrop-blur-md border-b border-white/10">
            <Link to="/" className="flex items-center gap-3 no-underline">
                <img src="/images/logo.png" alt="RiteSlice Logo" className="w-11 h-11 object-contain" />
                <span className="font-playfair text-[#dba24a] text-2xl font-bold tracking-wide">RiteSlice</span>
            </Link>

            <ul className="hidden md:flex items-center gap-8 list-none">
                <li><NavLink to="/menu" className={linkClass}>Menu</NavLink></li>
                <li><NavLink to="/locations" className={linkClass}>Locations</NavLink></li>
                <li><NavLink to="/contact" className={linkClass}>Contact</NavLink></li>
            </ul>

            <Link to="/order" className="bg-[#dba24a] text-black font-abel font-bold text-sm tracking-widest uppercase px-6 py-2.5 rounded-full hover:bg-[#c4882f] active:scale-95 transition-all duration-200 no-underline">
                Order Now
            </Link>
        </nav>
    );
};
