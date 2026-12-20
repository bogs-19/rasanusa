import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMenus } from "../../utils/menuStorage";

import {
    ArrowLeft,
    ArrowUpRight,
    MapPin,
    Star,
    Clock,
    Phone,
    ShoppingBag,
    Utensils,
} from "lucide-react";

import { restaurants } from "../../data/restaurants";
import { menus } from "../../data/menus";

function RestaurantDetailPage() {
    const { slug } = useParams();
    const [activeCategory, setActiveCategory] = useState("Semua");

    // Cari restoran berdasarkan URL
    const restaurant = restaurants.find((item) => item.slug === slug);

    // Jika restoran tidak ditemukan
    if (!restaurant) {
        return (
            <div className="not-found">
                <h1>Restoran tidak ditemukan</h1>
                <Link to="/">Kembali ke Homepage</Link>
            </div>
        );
    }
    const [allMenus] = useState(getMenus);

    const restaurantMenus = allMenus.filter(
        (item) => item.restaurantId === restaurant.id,
    );

    // Buat kategori menu
    const categories = [
        "Semua",
        ...new Set(restaurantMenus.map((item) => item.category)),
    ];

    // Filter menu berdasarkan kategori
    const filteredMenus =
        activeCategory === "Semua"
            ? restaurantMenus
            : restaurantMenus.filter(
                  (item) => item.category === activeCategory,
              );

    // Format harga
    const formatPrice = (price) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(price);
    };

    // WhatsApp Order
    const handleOrder = (menu) => {
        const message = `Halo ${restaurant.name}, saya ingin memesan ${menu.name} dengan harga ${formatPrice(menu.price)}. Apakah masih tersedia?`;

        const url = `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <div className="detail-page">
            {/* HEADER */}
            <header className="detail-navbar">
                <div className="container detail-navbar-inner">
                    <Link to="/" className="detail-back">
                        <ArrowLeft size={19} />
                        Kembali
                    </Link>

                    <Link to="/" className="detail-brand">
                        Rasa<span>Nusa.</span>
                    </Link>

                    <span className="detail-brand-label">
                        LOCAL FOOD PLATFORM
                    </span>
                </div>
            </header>

            {/* RESTAURANT HERO */}
            <section className="restaurant-hero">
                <div className="container">
                    <div className="restaurant-cover">
                        <img src={restaurant.image} alt={restaurant.name} />

                        <div className="cover-overlay"></div>

                        <div className="cover-content">
                            <span className="cover-category">
                                {restaurant.category}
                            </span>

                            <h1>{restaurant.name}</h1>

                            <p>{restaurant.description}</p>
                        </div>
                    </div>

                    {/* RESTAURANT INFORMATION */}
                    <div className="restaurant-meta">
                        <div className="meta-item">
                            <Star size={19} fill="#F5C518" color="#000" />
                            <div>
                                <strong>{restaurant.rating}</strong>
                                <span>Rating</span>
                            </div>
                        </div>

                        <div className="meta-item">
                            <Utensils size={19} />
                            <div>
                                <strong>{restaurantMenus.length} Menu</strong>
                                <span>Pilihan makanan</span>
                            </div>
                        </div>

                        <div className="meta-item">
                            <MapPin size={19} />
                            <div>
                                <strong>
                                    {restaurant.city || "Indonesia"}
                                </strong>
                                <span>Lokasi restoran</span>
                            </div>
                        </div>

                        <a
                            href={`https://wa.me/${restaurant.whatsapp}`}
                            target="_blank"
                            rel="noreferrer"
                            className="meta-contact"
                        >
                            <Phone size={17} />
                            Hubungi Restoran
                        </a>
                    </div>
                </div>
            </section>

            {/* MENU SECTION */}
            <section className="detail-menu-section">
                <div className="container">
                    <div className="detail-menu-heading">
                        <div>
                            <span className="section-label">OUR MENU</span>

                            <h2 className="section-title">Pilihan Menu.</h2>

                            <p>Temukan makanan dan minuman favoritmu.</p>
                        </div>

                        <div className="menu-decoration">
                            <ShoppingBag size={28} />
                            <span>
                                FRESH
                                <br />& LOCAL
                            </span>
                        </div>
                    </div>

                    {/* CATEGORY FILTER */}
                    <div className="category-filter">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={
                                    activeCategory === category
                                        ? "category-button active"
                                        : "category-button"
                                }
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* MENU GRID */}
                    <div className="detail-menu-grid">
                        {filteredMenus.map((menu) => (
                            <article className="menu-card" key={menu.id}>
                                <div className="menu-image">
                                    <img src={menu.image} alt={menu.name} />

                                    <span className="menu-status">
                                        {menu.available ? "Tersedia" : "Habis"}
                                    </span>
                                </div>

                                <div className="menu-info">
                                    <span className="menu-category">
                                        {menu.category}
                                    </span>

                                    <h3>{menu.name}</h3>

                                    <p>{menu.description}</p>

                                    <div className="menu-footer">
                                        <strong>
                                            {formatPrice(menu.price)}
                                        </strong>

                                        <button
                                            className="menu-order-button"
                                            disabled={!menu.available}
                                            onClick={() => handleOrder(menu)}
                                        >
                                            <ShoppingBag size={17} />
                                            Pesan
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    {filteredMenus.length === 0 && (
                        <div className="empty-result">
                            Belum ada menu dalam kategori ini.
                        </div>
                    )}
                </div>
            </section>

            {/* LOCATION SECTION */}
            <section className="detail-location-section">
                <div className="container location-content">
                    <div>
                        <span className="section-label">FIND US</span>

                        <h2 className="section-title">Kunjungi Kami.</h2>

                        <p>
                            <MapPin size={18} />
                            {restaurant.address || restaurant.location}
                        </p>
                    </div>

                    <a
                        href={
                            restaurant.mapsUrl ||
                            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.name + " " + restaurant.location)}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="maps-button"
                    >
                        Buka Google Maps
                        <ArrowUpRight size={18} />
                    </a>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="detail-footer">
                <div className="container">
                    <strong>RasaNusa.</strong>
                    <span>Powered by Rasa Nusa Digital Platform.</span>
                </div>
            </footer>
        </div>
    );
}

export default RestaurantDetailPage;
