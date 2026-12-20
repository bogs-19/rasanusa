import { restaurants } from "../data/restaurants";

const STORAGE_KEY = "rasanusa_restaurants";

export function getRestaurants() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            return JSON.parse(saved);
        }
    } catch (error) {
        console.error("Gagal mengambil data restoran:", error);
    }

    return restaurants;
}

export function saveRestaurants(restaurantList) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(restaurantList));

        // Memperbarui data restoran yang sedang digunakan aplikasi.
        restaurants.splice(0, restaurants.length, ...restaurantList);

        return true;
    } catch (error) {
        console.error("Gagal menyimpan data restoran:", error);
        return false;
    }
}
