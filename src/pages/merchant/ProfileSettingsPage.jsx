import { useState } from "react";
import { Link } from "react-router-dom";
import {
    LayoutDashboard,
    Utensils,
    Globe,
    Settings,
    Store,
    Save,
    ArrowLeft,
} from "lucide-react";

import { getRestaurants, saveRestaurants } from "../../utils/restaurantStorage";

function ProfileSettingsPage() {
    const [restaurantList, setRestaurantList] = useState(getRestaurants);

    const restaurant = restaurantList.find((item) => item.id === 1);

    const [form, setForm] = useState(() => {
        const data = getRestaurants().find((item) => item.id === 1);

        return {
            name: data?.name || "",
            category: data?.category || "",
            location: data?.location || "",
            address: data?.address || "",
            description: data?.description || "",
            whatsapp: data?.whatsapp || "",
            image: data?.image || "",
            mapsUrl: data?.mapsUrl || "",
        };
    });

    const [message, setMessage] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setMessage("");
    }

    function handleSubmit(event) {
        event.preventDefault();

        const updatedRestaurants = restaurantList.map((item) =>
            item.id === 1
                ? {
                      ...item,
                      ...form,
                  }
                : item,
        );

        const success = saveRestaurants(updatedRestaurants);

        if (success) {
            setRestaurantList(updatedRestaurants);
            setMessage("Profil restoran berhasil diperbarui!");
        } else {
            setMessage("Gagal menyimpan profil. Silakan coba lagi.");
        }
    }

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <h2 className="dashboard-logo">
                    Rasa<span>Nusa.</span>
                </h2>

                <p className="sidebar-label">MENU UTAMA</p>

                <Link to="/dashboard" className="sidebar-link">
                    <LayoutDashboard size={19} />
                    Dashboard
                </Link>

                <Link to="/dashboard/menu" className="sidebar-link">
                    <Utensils size={19} />
                    Kelola Menu
                </Link>

                <Link to="/dashboard/profil" className="sidebar-link active">
                    <Settings size={19} />
                    Pengaturan Profil
                </Link>

                <p className="sidebar-label">WEBSITE</p>

                <Link
                    to={`/restoran/${restaurant?.slug || "bakso-x"}`}
                    className="sidebar-link"
                >
                    <Globe size={19} />
                    Lihat Website
                </Link>

                <Link to="/" className="sidebar-back">
                    <ArrowLeft size={16} />
                    Kembali ke Homepage
                </Link>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="section-label">MERCHANT CENTER</p>
                        <h1>Pengaturan Profil</h1>
                        <p>
                            Kelola informasi bisnis dan identitas restoran Anda.
                        </p>
                    </div>
                </header>

                <section className="profile-settings-card">
                    <div className="profile-settings-heading">
                        <div className="profile-settings-icon">
                            <Store size={25} />
                        </div>

                        <div>
                            <h2>Informasi Restoran</h2>
                            <p>
                                Informasi ini akan ditampilkan pada website
                                restoran Anda.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="profile-form-grid">
                            <div className="profile-field">
                                <label>Nama Restoran</label>
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Nama restoran"
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label>Kategori Kuliner</label>
                                <input
                                    name="category"
                                    value={form.category}
                                    onChange={handleChange}
                                    placeholder="Contoh: Bakso & Mie"
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label>Kota / Area</label>
                                <input
                                    name="location"
                                    value={form.location}
                                    onChange={handleChange}
                                    placeholder="Contoh: Malang, Jawa Timur"
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label>Alamat Lengkap</label>
                                <input
                                    name="address"
                                    value={form.address}
                                    onChange={handleChange}
                                    placeholder="Alamat restoran"
                                />
                            </div>

                            <div className="profile-field full-width">
                                <label>Deskripsi Restoran</label>
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    placeholder="Ceritakan tentang restoran Anda..."
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label>Nomor WhatsApp</label>
                                <input
                                    name="whatsapp"
                                    value={form.whatsapp}
                                    onChange={handleChange}
                                    placeholder="6281234567890"
                                    required
                                />
                                <small>
                                    Gunakan kode negara, tanpa tanda + atau
                                    spasi.
                                </small>
                            </div>

                            <div className="profile-field">
                                <label>Link Google Maps</label>
                                <input
                                    name="mapsUrl"
                                    value={form.mapsUrl}
                                    onChange={handleChange}
                                    placeholder="https://maps.google.com/..."
                                />
                            </div>

                            <div className="profile-field full-width">
                                <label>URL Foto Restoran</label>
                                <input
                                    name="image"
                                    value={form.image}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                />

                                {form.image && (
                                    <img
                                        className="profile-image-preview"
                                        src={form.image}
                                        alt="Preview restoran"
                                        onError={(event) => {
                                            event.currentTarget.style.display =
                                                "none";
                                        }}
                                        onLoad={(event) => {
                                            event.currentTarget.style.display =
                                                "block";
                                        }}
                                    />
                                )}
                            </div>
                        </div>

                        {message && (
                            <p className="profile-success-message">{message}</p>
                        )}

                        <button type="submit" className="save-profile-button">
                            <Save size={18} />
                            Simpan Perubahan
                        </button>
                    </form>
                </section>
            </main>
        </div>
    );
}

export default ProfileSettingsPage;
