import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from "../data/initialCatalog";

export const STORAGE_KEYS = {
  PRODUCTS: "gt_products_v1",
  CATEGORIES: "gt_categories_v1",
  CART: "gt_cart_v1",
  WISHLIST: "gt_wishlist_v1",
  USERS: "gt_users_v1",
  SESSION: "gt_session_v1",
  BUYER_ENQUIRIES: "gt_buyer_enquiries_v1",
  SUPPLIER_ENQUIRIES: "gt_supplier_enquiries_v1",
  CONTACT_SUBMISSIONS: "gt_contact_submissions_v1",
  ADMIN_LOGS: "gt_admin_logs_v1",
};

function safeParse(raw, fallback) {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return safeParse(raw, fallback);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error?.message || "Browser localStorage quota exceeded or unavailable.",
    };
  }
}

export function initTradeStorage() {
  const existingProducts = readStorage(STORAGE_KEYS.PRODUCTS, null);
  if (!Array.isArray(existingProducts) || existingProducts.length === 0) {
    writeStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  } else {
    const initialById = new Map(INITIAL_PRODUCTS.map((p) => [String(p.id), p]));
    let changed = false;
    const upgraded = existingProducts.map((item) => {
      const fresh = initialById.get(String(item.id));
      if (!fresh) return item;
      const isLegacyOrMissing =
        !item.image ||
        item.image.startsWith("https://thumb.wikimedia.org/") ||
        item.image.startsWith("https://upload.wikimedia.org/");
      if (isLegacyOrMissing && fresh.image && item.image !== fresh.image) {
        changed = true;
        return {
          ...item,
          image: fresh.image,
          imageSourceNote: fresh.imageSourceNote || "",
        };
      }
      return item;
    });
    if (changed) {
      writeStorage(STORAGE_KEYS.PRODUCTS, upgraded);
    }
  }

  const existingCategories = readStorage(STORAGE_KEYS.CATEGORIES, null);
  if (!Array.isArray(existingCategories) || existingCategories.length === 0) {
    writeStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  }

  const arrayDefaults = [
    STORAGE_KEYS.CART,
    STORAGE_KEYS.WISHLIST,
    STORAGE_KEYS.USERS,
    STORAGE_KEYS.BUYER_ENQUIRIES,
    STORAGE_KEYS.SUPPLIER_ENQUIRIES,
    STORAGE_KEYS.CONTACT_SUBMISSIONS,
    STORAGE_KEYS.ADMIN_LOGS,
  ];
  arrayDefaults.forEach((key) => {
    const val = readStorage(key, null);
    if (!Array.isArray(val)) {
      writeStorage(key, []);
    }
  });
}

export function addRecord(key, record) {
  const list = readStorage(key, []);
  const entry = {
    id: record.id || `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: record.createdAt || new Date().toISOString(),
    ...record,
  };
  const updated = [entry, ...list];
  const res = writeStorage(key, updated);
  return { ...res, item: entry, list: updated };
}

export function updateRecord(key, id, patch) {
  const list = readStorage(key, []);
  const updated = list.map((item) =>
    String(item.id) === String(id)
      ? { ...item, ...patch, updatedAt: new Date().toISOString() }
      : item
  );
  const res = writeStorage(key, updated);
  return { ...res, list: updated };
}

export function deleteRecord(key, id) {
  const list = readStorage(key, []);
  const updated = list.filter((item) => String(item.id) !== String(id));
  const res = writeStorage(key, updated);
  return { ...res, list: updated };
}

export function resetCatalogStorage() {
  writeStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  writeStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  return { products: INITIAL_PRODUCTS, categories: INITIAL_CATEGORIES };
}

export function fileToDataUrl(file, maxBytes = 1.5 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("No file selected."));
      return;
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      reject(new Error("Only JPG, PNG, and WebP images are supported."));
      return;
    }
    if (file.size > maxBytes) {
      reject(new Error("Image must be under 1.5 MB for localStorage persistence."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read uploaded image file."));
    reader.readAsDataURL(file);
  });
}
