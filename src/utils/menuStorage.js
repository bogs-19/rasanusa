import { menus } from "../data/menus";

const STORAGE_KEY = "rasanusa_menus";

export function getMenus() {
    const savedMenus = localStorage.getItem(STORAGE_KEY);

    if (savedMenus) {
        return JSON.parse(savedMenus);
    }

    return menus;
}

export function saveMenus(menuList) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(menuList));
}
