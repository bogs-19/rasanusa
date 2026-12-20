import { Utensils, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <header className="navbar">
            <div className="container navbar-inner">
                <Link to="/" className="brand">
                    <span className="brand-icon">
                        <Utensils size={21} />
                    </span>

                    <span>
                        Rasa<span className="brand-highlight">Nusa.</span>
                    </span>
                </Link>

                <nav className="nav-links">
                    <a href="/#home">Beranda</a>
                    <a href="/#restoran">Restoran</a>
                    <a href="/#cara-kerja">Cara Kerja</a>
                    <a href="/#mitra">Untuk Mitra</a>
                </nav>

                <Link to="/login" className="nav-cta">
                    Gabung Mitra
                    <ArrowUpRight size={17} />
                </Link>
            </div>
        </header>
    );
}

export default Navbar;
