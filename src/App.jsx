import { Routes, Route, Outlet } from 'react-router-dom';
import { Nav } from './Nav';
import { Footer } from './Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Locations from './pages/Locations';
import Order from './pages/Order';
import Contact from './pages/Contact';

function Layout() {
    return (
        <>
            <Nav />
            <Outlet />
            <Footer />
        </>
    );
}

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/locations" element={<Locations />} />
                <Route path="/order" element={<Order />} />
                <Route path="/contact" element={<Contact />} />
            </Route>
        </Routes>
    );
}
