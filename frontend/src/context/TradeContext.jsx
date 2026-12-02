import { useCallback, useEffect, useState } from "react";
import { TradeContext } from "./tradeContextObject";
import {
  STORAGE_KEYS,
  addRecord,
  deleteRecord,
  initTradeStorage,
  readStorage,
  resetCatalogStorage,
  updateRecord,
  writeStorage,
} from "../utils/storage";
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from "../data/initialCatalog";

export function TradeProvider({ children }) {
  const [products, setProducts] = useState(() => {
    initTradeStorage();
    return readStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  });
  const [categories, setCategories] = useState(() =>
    readStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES)
  );
  const [wishlist, setWishlist] = useState(() =>
    readStorage(STORAGE_KEYS.WISHLIST, [])
  );
  const [session, setSession] = useState(() =>
    readStorage(STORAGE_KEYS.SESSION, null)
  );
  const [buyerEnquiries, setBuyerEnquiries] = useState(() =>
    readStorage(STORAGE_KEYS.BUYER_ENQUIRIES, [])
  );
  const [supplierEnquiries, setSupplierEnquiries] = useState(() =>
    readStorage(STORAGE_KEYS.SUPPLIER_ENQUIRIES, [])
  );
  const [contactSubmissions, setContactSubmissions] = useState(() =>
    readStorage(STORAGE_KEYS.CONTACT_SUBMISSIONS, [])
  );

  const syncFromStorage = useCallback(() => {
    setProducts(readStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS));
    setCategories(readStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES));
    setWishlist(readStorage(STORAGE_KEYS.WISHLIST, []));
    setSession(readStorage(STORAGE_KEYS.SESSION, null));
    setBuyerEnquiries(readStorage(STORAGE_KEYS.BUYER_ENQUIRIES, []));
    setSupplierEnquiries(readStorage(STORAGE_KEYS.SUPPLIER_ENQUIRIES, []));
    setContactSubmissions(readStorage(STORAGE_KEYS.CONTACT_SUBMISSIONS, []));
  }, []);

  useEffect(() => {
    window.addEventListener("storage", syncFromStorage);
    return () => window.removeEventListener("storage", syncFromStorage);
  }, [syncFromStorage]);

  const addProduct = (productData) => {
    const res = addRecord(STORAGE_KEYS.PRODUCTS, productData);
    setProducts(res.list);
    return res;
  };

  const editProduct = (id, patch) => {
    const res = updateRecord(STORAGE_KEYS.PRODUCTS, id, patch);
    setProducts(res.list);
    return res;
  };

  const removeProduct = (id) => {
    const res = deleteRecord(STORAGE_KEYS.PRODUCTS, id);
    setProducts(res.list);
    return res;
  };

  const addCategory = (categoryName) => {
    const trimmed = categoryName.trim();
    if (!trimmed || categories.includes(trimmed)) return { ok: false };
    const updated = [...categories, trimmed];
    const res = writeStorage(STORAGE_KEYS.CATEGORIES, updated);
    setCategories(updated);
    return res;
  };

  const removeCategory = (categoryName) => {
    const updated = categories.filter((c) => c !== categoryName);
    const res = writeStorage(STORAGE_KEYS.CATEGORIES, updated);
    setCategories(updated);
    return res;
  };

  const resetCatalog = () => {
    const reset = resetCatalogStorage();
    setProducts(reset.products);
    setCategories(reset.categories);
    return reset;
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some((w) => String(w.id) === String(product.id));
    const updated = exists
      ? wishlist.filter((w) => String(w.id) !== String(product.id))
      : [product, ...wishlist];
    writeStorage(STORAGE_KEYS.WISHLIST, updated);
    setWishlist(updated);
    return !exists;
  };

  const isWishlisted = (id) => wishlist.some((w) => String(w.id) === String(id));

  const submitBuyerEnquiry = (payload) => {
    const res = addRecord(STORAGE_KEYS.BUYER_ENQUIRIES, { status: "New", ...payload });
    setBuyerEnquiries(res.list);
    return res;
  };

  const submitSupplierEnquiry = (payload) => {
    const res = addRecord(STORAGE_KEYS.SUPPLIER_ENQUIRIES, { status: "New", ...payload });
    setSupplierEnquiries(res.list);
    return res;
  };

  const submitContactForm = (payload) => {
    const res = addRecord(STORAGE_KEYS.CONTACT_SUBMISSIONS, { status: "New", ...payload });
    setContactSubmissions(res.list);
    return res;
  };

  const deleteEnquiry = (type, id) => {
    if (type === "buyer") {
      const res = deleteRecord(STORAGE_KEYS.BUYER_ENQUIRIES, id);
      setBuyerEnquiries(res.list);
    } else if (type === "supplier") {
      const res = deleteRecord(STORAGE_KEYS.SUPPLIER_ENQUIRIES, id);
      setSupplierEnquiries(res.list);
    } else {
      const res = deleteRecord(STORAGE_KEYS.CONTACT_SUBMISSIONS, id);
      setContactSubmissions(res.list);
    }
  };

  const registerDemoUser = ({ name, email, company, password, role = "Buyer" }) => {
    const users = readStorage(STORAGE_KEYS.USERS, []);
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email === normalizedEmail)) {
      return { ok: false, error: "An account with this email already exists in this browser." };
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      company: company?.trim() || "Trade Partner",
      password,
      role,
      createdAt: new Date().toISOString(),
    };
    const updated = [...users, newUser];
    writeStorage(STORAGE_KEYS.USERS, updated);
    const activeSession = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      company: newUser.company,
      role: newUser.role,
      demoMode: true,
    };
    writeStorage(STORAGE_KEYS.SESSION, activeSession);
    setSession(activeSession);
    return { ok: true, user: activeSession };
  };

  const loginDemoUser = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail === "admin@globaltrade.demo" && password === "admin123") {
      const adminSession = {
        id: "demo-admin",
        name: "Demo Admin",
        email: cleanEmail,
        company: "GlobalTrade Desk",
        role: "Admin",
        demoMode: true,
      };
      writeStorage(STORAGE_KEYS.SESSION, adminSession);
      setSession(adminSession);
      return { ok: true, user: adminSession };
    }
    if (cleanEmail === "buyer@globaltrade.demo" && password === "buyer123") {
      const buyerSession = {
        id: "demo-buyer",
        name: "Demo Buyer",
        email: cleanEmail,
        company: "Global Imports Ltd",
        role: "Buyer",
        demoMode: true,
      };
      writeStorage(STORAGE_KEYS.SESSION, buyerSession);
      setSession(buyerSession);
      return { ok: true, user: buyerSession };
    }

    const users = readStorage(STORAGE_KEYS.USERS, []);
    const found = users.find((u) => u.email === cleanEmail);
    if (!found) {
      return {
        ok: false,
        error: "No demo account found in localStorage. Please register or use the demo credentials.",
      };
    }
    if (found.password !== password) {
      return { ok: false, error: "Incorrect password." };
    }
    const activeSession = {
      id: found.id,
      name: found.name,
      email: found.email,
      company: found.company,
      role: found.role || "Buyer",
      demoMode: true,
    };
    writeStorage(STORAGE_KEYS.SESSION, activeSession);
    setSession(activeSession);
    return { ok: true, user: activeSession };
  };

  const logoutDemoUser = () => {
    writeStorage(STORAGE_KEYS.SESSION, null);
    setSession(null);
  };

  return (
    <TradeContext.Provider
      value={{
        products,
        categories,
        wishlist,
        session,
        buyerEnquiries,
        supplierEnquiries,
        contactSubmissions,
        addProduct,
        editProduct,
        removeProduct,
        addCategory,
        removeCategory,
        resetCatalog,
        toggleWishlist,
        isWishlisted,
        submitBuyerEnquiry,
        submitSupplierEnquiry,
        submitContactForm,
        deleteEnquiry,
        registerDemoUser,
        loginDemoUser,
        logoutDemoUser,
      }}
    >
      {children}
    </TradeContext.Provider>
  );
}
