import { useMemo, useState } from "react";
import {
    Search,
    ArrowRight,
    ArrowUpRight,
    Store,
    Globe,
    Smartphone,
    Utensils,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import RestaurantCard from "../../components/restaurant/RestaurantCard";
import { restaurants } from "../../data/restaurants";

function HomePage() {
    const [search, setSearch] = useState("");

    const filteredRestaurants = useMemo(() => {
        return restaurants.filter(
            (restaurant) =>
                restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
                restaurant.category
                    .toLowerCase()
                    .includes(search.toLowerCase()),
        );
    }, [search]);

    return (
        <>
            <Navbar />

            <main>
                {/* HERO SECTION */}
                <section className="hero" id="home">
                    <div className="container hero-grid">
                        <div className="hero-content">
                            <span className="hero-label">
                                LOCAL FOOD. DIGITAL GROWTH.
                            </span>

                            <h1>
                                Rasa Lokal,
                                <br />
                                <span>Jangkauan</span>
                                <br />
                                Tanpa Batas.
                            </h1>

                            <p>
                                Platform digital yang membantu UMKM kuliner
                                lokal membangun kehadiran online, menjangkau
                                pelanggan baru, dan berkembang di era digital.
                            </p>

                            <div className="hero-actions">
                                <a href="#restoran" className="button-primary">
                                    Jelajahi Restoran
                                    <ArrowUpRight size={19} />
                                </a>

                                <a href="#mitra" className="button-secondary">
                                    Jadi Mitra
                                </a>
                            </div>

                            <div className="hero-note">
                                <span className="hero-dot"></span>
                                Empowering local culinary businesses
                            </div>
                        </div>

                        <div className="hero-visual">
                            <div className="hero-circle"></div>
                            <div className="hero-square"></div>

                            <div className="hero-image">
                                <img
                                    src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
                                    alt="Hidangan kuliner Nusantara"
                                />
                            </div>

                            <div className="hero-floating">
                                <div className="floating-icon">
                                    <Store size={21} />
                                </div>
                                <div>
                                    <strong>Local Business</strong>
                                    <span>Go Digital, Grow Bigger.</span>
                                </div>
                            </div>

                            <div className="hero-number">01</div>
                        </div>
                    </div>
                </section>

                {/* VALUE SECTION */}
                <section className="value-section">
                    <div className="container value-grid">
                        <div>
                            <span className="section-label">OUR PURPOSE</span>
                            <h2 className="section-title">
                                Kuliner lokal punya rasa.
                                <br />
                                Sekarang waktunya dikenal.
                            </h2>
                        </div>

                        <p className="value-description">
                            Kami membantu pemilik usaha kuliner membangun
                            identitas digital melalui website profesional,
                            katalog menu online, dan akses pemesanan yang mudah.
                        </p>
                    </div>
                </section>

                {/* RESTAURANT SECTION */}
                <section
                    className="restaurant-section section-padding"
                    id="restoran"
                >
                    <div className="container">
                        <div className="section-heading">
                            <div>
                                <span className="section-label">
                                    DISCOVER LOCAL FOOD
                                </span>
                                <h2 className="section-title">
                                    Jelajahi Kuliner.
                                </h2>
                            </div>

                            <p>
                                Temukan beragam pilihan kuliner dari pelaku
                                usaha lokal.
                            </p>
                        </div>

                        <div className="search-box">
                            <Search size={21} />

                            <input
                                type="text"
                                placeholder="Cari nama restoran atau kategori..."
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                            />

                            <span>SEARCH</span>
                        </div>

                        <div className="restaurant-grid">
                            {filteredRestaurants.map((restaurant) => (
                                <RestaurantCard
                                    key={restaurant.id}
                                    restaurant={restaurant}
                                />
                            ))}
                        </div>

                        {filteredRestaurants.length === 0 && (
                            <div className="empty-result">
                                Restoran tidak ditemukan. Coba kata kunci lain.
                            </div>
                        )}
                    </div>
                </section>

                {/* HOW IT WORKS */}
                <section
                    className="how-section section-padding"
                    id="cara-kerja"
                >
                    <div className="container">
                        <div className="how-header">
                            <span className="section-label">HOW IT WORKS</span>
                            <h2 className="section-title">
                                From Local to Digital.
                            </h2>
                            <p>
                                Cara sederhana untuk membantu bisnis kuliner
                                berkembang melalui teknologi.
                            </p>
                        </div>

                        <div className="steps-grid">
                            <div className="step-card step-red">
                                <span className="step-number">01</span>
                                <Store size={35} />
                                <h3>Daftarkan Bisnis</h3>
                                <p>
                                    Pemilik restoran mendaftarkan usaha dan
                                    informasi bisnisnya.
                                </p>
                            </div>

                            <div className="step-card step-yellow">
                                <span className="step-number">02</span>
                                <Globe size={35} />
                                <h3>Bangun Website</h3>
                                <p>
                                    Kami membantu menyediakan website, katalog
                                    menu, dan profil digital.
                                </p>
                            </div>

                            <div className="step-card step-blue">
                                <span className="step-number">03</span>
                                <Smartphone size={35} />
                                <h3>Jangkau Pelanggan</h3>
                                <p>
                                    Pelanggan menemukan restoran, melihat menu,
                                    dan menghubungi penjual.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* MERCHANT CTA */}
                <section className="merchant-section" id="mitra">
                    <div className="container merchant-content">
                        <div>
                            <span className="section-label">
                                GROW WITH RASA NUSA
                            </span>

                            <h2>
                                Bisnis Kuliner Anda
                                <br />
                                Layak Dikenal Lebih Luas.
                            </h2>

                            <p>
                                Bergabung dengan Rasa Nusa dan mulai membangun
                                kehadiran digital bisnis Anda.
                            </p>

                            <a
                                href="mailto:hello@rasanusa.id"
                                className="button-primary"
                            >
                                Hubungi Kami
                                <ArrowRight size={19} />
                            </a>
                        </div>

                        <div className="merchant-decoration">
                            <Utensils size={100} strokeWidth={1.2} />
                            <span>
                                LOCAL
                                <br />
                                FLAVOR.
                            </span>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="footer">
                <div className="container footer-inner">
                    <strong>RasaNusa.</strong>
                    <span>Empowering Local Culinary Businesses.</span>
                    <span>© 2026 Rasa Nusa</span>
                </div>
            </footer>
        </>
    );
}

export default HomePage;
