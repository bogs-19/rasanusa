import { Link } from "react-router-dom";
import { Settings } from "lucide-react";
import {
    LayoutDashboard,
    Utensils,
    Globe,
    ArrowUpRight,
    TrendingUp,
    ShoppingBag,
    Star,
} from "lucide-react";
import { getMenus } from "../../utils/menuStorage";

function DashboardPage() {
    const menuList = getMenus().filter((menu) => menu.restaurantId === 1);

    const availableMenus = menuList.filter((menu) => menu.available).length;

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <h2 className="dashboard-logo">
                    Rasa<span>Nusa.</span>
                </h2>

                <p className="sidebar-label">MENU UTAMA</p>

                <Link to="/dashboard" className="sidebar-link active">
                    <LayoutDashboard size={19} />
                    Dashboard
                </Link>

                <Link to="/dashboard/menu" className="sidebar-link">
                    <Utensils size={19} />
                    Kelola Menu
                </Link>

                <Link to="/dashboard/profil" className="sidebar-link">
                    <Settings size={19} />
                    Pengaturan Profil
                </Link>

                <p className="sidebar-label">WEBSITE</p>

                <Link to="/restoran/bakso-x" className="sidebar-link">
                    <Globe size={19} />
                    Lihat Website
                </Link>

                <Link to="/" className="sidebar-back">
                    ← Kembali ke Homepage
                </Link>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="section-label">MERCHANT CENTER</p>
                        <h1>Dashboard</h1>
                        <p>Selamat datang kembali, pemilik Bakso X!</p>
                    </div>

                    <div className="merchant-profile">
                        <div className="profile-avatar">BX</div>
                        <div>
                            <strong>Bakso X</strong>
                            <small>Merchant</small>
                        </div>
                    </div>
                </header>

                <section className="dashboard-welcome">
                    <div>
                        <p>WEBSITE USAHA ANDA SUDAH AKTIF</p>
                        <h2>Kelola bisnis kuliner Anda dari satu tempat.</h2>
                        <Link to="/restoran/bakso-x">
                            Lihat Website <ArrowUpRight size={18} />
                        </Link>
                    </div>
                    <div className="welcome-decoration">BX</div>
                </section>

                <section className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon red">
                            <Utensils size={22} />
                        </div>
                        <p>Total Menu</p>
                        <h2>{menuList.length}</h2>
                        <small>Menu terdaftar</small>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon yellow">
                            <ShoppingBag size={22} />
                        </div>
                        <p>Menu Tersedia</p>
                        <h2>{availableMenus}</h2>
                        <small>Siap dipesan pelanggan</small>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon blue">
                            <Star size={22} />
                        </div>
                        <p>Rating Restoran</p>
                        <h2>4.8</h2>
                        <small>Rating simulasi</small>
                    </div>
                </section>

                <section className="dashboard-content-card">
                    <div className="content-card-heading">
                        <div>
                            <p className="section-label">PRODUK ANDA</p>
                            <h2>Menu Terbaru</h2>
                        </div>

                        <Link to="/dashboard/menu">
                            Kelola Menu <ArrowUpRight size={17} />
                        </Link>
                    </div>

                    <div className="dashboard-menu-list">
                        {menuList.slice(0, 4).map((menu) => (
                            <div className="dashboard-menu-item" key={menu.id}>
                                <img src={menu.image} alt={menu.name} />

                                <div className="dashboard-menu-info">
                                    <strong>{menu.name}</strong>
                                    <small>{menu.category}</small>
                                </div>

                                <strong>
                                    Rp{menu.price.toLocaleString("id-ID")}
                                </strong>

                                <span
                                    className={
                                        menu.available
                                            ? "status-active"
                                            : "status-off"
                                    }
                                >
                                    {menu.available ? "Tersedia" : "Habis"}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default DashboardPage;
