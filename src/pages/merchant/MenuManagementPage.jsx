import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Settings } from "lucide-react";
import {
    LayoutDashboard,
    Utensils,
    Globe,
    Plus,
    Pencil,
    Trash2,
    X,
} from "lucide-react";

import { getMenus, saveMenus } from "../../utils/menuStorage";

const emptyForm = {
    name: "",
    category: "Makanan",
    description: "",
    price: "",
    image: "",
};

function MenuManagementPage() {
    const [menuList, setMenuList] = useState(getMenus);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);

    const restaurantMenus = menuList.filter((menu) => menu.restaurantId === 1);

    useEffect(() => {
        saveMenus(menuList);
    }, [menuList]);

    function openAddForm() {
        setEditingId(null);
        setForm(emptyForm);
        setShowForm(true);
    }

    function openEditForm(menu) {
        setEditingId(menu.id);
        setForm({
            name: menu.name,
            category: menu.category,
            description: menu.description,
            price: menu.price,
            image: menu.image,
        });
        setShowForm(true);
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (editingId) {
            setMenuList((current) =>
                current.map((menu) =>
                    menu.id === editingId
                        ? {
                              ...menu,
                              ...form,
                              price: Number(form.price),
                          }
                        : menu,
                ),
            );
        } else {
            const newMenu = {
                id: Date.now(),
                restaurantId: 1,
                ...form,
                price: Number(form.price),
                available: true,
                image:
                    form.image ||
                    "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
            };

            setMenuList((current) => [...current, newMenu]);
        }

        setShowForm(false);
        setForm(emptyForm);
        setEditingId(null);
    }

    function deleteMenu(id) {
        const confirmation = window.confirm(
            "Apakah Anda yakin ingin menghapus menu ini?",
        );

        if (!confirmation) return;

        setMenuList((current) => current.filter((menu) => menu.id !== id));
    }

    function toggleAvailability(id) {
        setMenuList((current) =>
            current.map((menu) =>
                menu.id === id ? { ...menu, available: !menu.available } : menu,
            ),
        );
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

                <Link to="/dashboard/menu" className="sidebar-link active">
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
                        <h1>Kelola Menu</h1>
                        <p>Atur daftar makanan dan minuman restoran Anda.</p>
                    </div>

                    <button className="add-menu-button" onClick={openAddForm}>
                        <Plus size={18} /> Tambah Menu
                    </button>
                </header>

                <section className="dashboard-content-card menu-management-card">
                    <div className="content-card-heading">
                        <div>
                            <p className="section-label">BAKSO X</p>
                            <h2>Daftar Menu</h2>
                        </div>
                        <span>{restaurantMenus.length} menu</span>
                    </div>

                    <div className="management-menu-list">
                        {restaurantMenus.map((menu) => (
                            <div className="management-menu-item" key={menu.id}>
                                <img src={menu.image} alt={menu.name} />

                                <div className="management-menu-info">
                                    <strong>{menu.name}</strong>
                                    <small>{menu.category}</small>
                                    <p>{menu.description}</p>
                                    <b>
                                        Rp{menu.price.toLocaleString("id-ID")}
                                    </b>
                                </div>

                                <div className="management-actions">
                                    <button
                                        className="availability-button"
                                        onClick={() =>
                                            toggleAvailability(menu.id)
                                        }
                                    >
                                        {menu.available ? "Tersedia" : "Habis"}
                                    </button>

                                    <button
                                        className="edit-button"
                                        onClick={() => openEditForm(menu)}
                                        aria-label={`Edit ${menu.name}`}
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        className="delete-button"
                                        onClick={() => deleteMenu(menu.id)}
                                        aria-label={`Hapus ${menu.name}`}
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>
                        ))}

                        {restaurantMenus.length === 0 && (
                            <p className="empty-menu">
                                Belum ada menu. Klik Tambah Menu untuk membuat
                                menu baru.
                            </p>
                        )}
                    </div>
                </section>
            </main>

            {showForm && (
                <div className="modal-overlay">
                    <form className="menu-form" onSubmit={handleSubmit}>
                        <div className="form-heading">
                            <h2>
                                {editingId ? "Edit Menu" : "Tambah Menu Baru"}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                aria-label="Tutup formulir"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <label>Nama Menu</label>
                        <input
                            required
                            value={form.name}
                            onChange={(event) =>
                                setForm({ ...form, name: event.target.value })
                            }
                            placeholder="Contoh: Bakso Spesial"
                        />

                        <label>Kategori</label>
                        <select
                            value={form.category}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    category: event.target.value,
                                })
                            }
                        >
                            <option>Makanan</option>
                            <option>Minuman</option>
                        </select>

                        <label>Deskripsi</label>
                        <textarea
                            required
                            value={form.description}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    description: event.target.value,
                                })
                            }
                            placeholder="Jelaskan menu Anda..."
                        />

                        <label>Harga (Rupiah)</label>
                        <input
                            required
                            type="number"
                            min="0"
                            value={form.price}
                            onChange={(event) =>
                                setForm({ ...form, price: event.target.value })
                            }
                            placeholder="20000"
                        />

                        <label>URL Gambar (opsional)</label>
                        <input
                            value={form.image}
                            onChange={(event) =>
                                setForm({ ...form, image: event.target.value })
                            }
                            placeholder="https://..."
                        />

                        <button className="save-menu-button" type="submit">
                            {editingId ? "Simpan Perubahan" : "Tambah Menu"}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default MenuManagementPage;
