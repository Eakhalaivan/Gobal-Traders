
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Globe,
  Menu,
  X,
  ShoppingBag,
  UserRound,
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  const navLinks = [
    { name: "Home", path: "/" },
   // { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Import", path: "/import" },
    { name: "Export", path: "/export" },
    { name: "Logistics", path: "/logistics" },
    { name: "Contact", path: "/#contact" },
  ];

  const handleNavClick = (path, closeMobile = false) => {
    if (closeMobile) setMenuOpen(false);
    if (path.startsWith("/#")) {
      const target = document.getElementById(path.slice(2));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Globe size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Global<span className="text-blue-600">Trade</span>
              </h1>
              <p className="text-xs text-gray-500 tracking-widest">
                IMPORT & EXPORT
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => handleNavClick(link.path)}
                className="text-gray-700 font-medium hover:text-blue-600 transition"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Cart & Login Buttons */}
          <div className="hidden lg:flex items-center gap-3">
           
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-gray-800"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-5">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => handleNavClick(link.path, true)}
                  className="text-gray-700 font-medium hover:text-blue-600"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="bg-blue-600 text-white px-5 py-3 rounded-lg text-center"
              >
                Login
              </Link>
            </div>
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
