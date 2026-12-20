const defaultRestaurants = [
    {
        id: 1,
        name: "Bakso X",
        slug: "bakso-x",
        category: "Bakso & Mie",
        location: "Malang, Jawa Timur",
        address: "",
        description: "Bakso lokal dengan cita rasa khas.",
        rating: 4.8,
        totalMenu: 6,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800",
        whatsapp: "6281234567890",
        mapsUrl: "",
    },
    {
        id: 2,
        name: "Dapur Nusa",
        slug: "dapur-nusa",
        category: "Masakan Nusantara",
        location: "Malang, Jawa Timur",
        address: "",
        description: "Aneka masakan tradisional dengan cita rasa autentik.",
        rating: 4.9,
        totalMenu: 8,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
        whatsapp: "6281234567890",
        mapsUrl: "",
    },
    {
        id: 3,
        name: "Warung Lokal",
        slug: "warung-lokal",
        category: "Warung Makan",
        location: "Malang, Jawa Timur",
        address: "",
        description: "Makanan rumahan yang lezat dan ramah di kantong.",
        rating: 4.7,
        totalMenu: 5,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
        whatsapp: "6281234567890",
        mapsUrl: "",
    },
];

const STORAGE_KEY = "rasanusa_restaurants";

function loadRestaurants() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            const parsed = JSON.parse(saved);

            if (Array.isArray(parsed)) {
                return parsed;
            }
        }
    } catch (error) {
        console.error("Gagal membaca data restoran:", error);
    }

    return defaultRestaurants;
}

export const restaurants = loadRestaurants();
