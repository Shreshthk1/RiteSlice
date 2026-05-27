import { Link } from 'react-router-dom';

export const Footer = () => (
    <footer className="bg-black border-t border-white/10 py-10 px-10 md:px-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <Link to="/" className="font-playfair text-[#dba24a] text-xl font-bold no-underline">RiteSlice</Link>
            <p className="font-abel text-white/30 text-sm tracking-wide">
                © {new Date().getFullYear()} RiteSlice. All rights reserved.
            </p>
            <div className="flex gap-6 font-abel text-sm text-white/40 tracking-widest uppercase">
                <Link to="/contact" className="hover:text-[#dba24a] transition-colors duration-200 no-underline">Contact</Link>
                <a href="#" className="hover:text-[#dba24a] transition-colors duration-200">Privacy</a>
                <a href="#" className="hover:text-[#dba24a] transition-colors duration-200">Terms</a>
            </div>
        </div>
        <p className="font-abel text-white/20 text-xs text-center tracking-wide">
            Designed & built by{' '}
            <a href="https://shreshthkumar.dev" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#dba24a] transition-colors duration-200">
                Shreshth Kumar
            </a>
        </p>
    </footer>
);
