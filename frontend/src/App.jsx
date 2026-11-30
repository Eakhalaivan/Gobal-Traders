import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/home/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import About from './pages/about/About';
import Contact from './pages/contact/Contact';
import Import from './pages/import/Import';
import Export from './pages/export/Export';
import Logistics from './pages/logistics/Logistics';
//import Products from './pages/products/Products';
//import ProductDetails from './pages/products/ProductDetails';
//import Cart from './pages/Cart/cart';


function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const scrollToHash = () => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          return true;
        }
        return false;
      };
      if (!scrollToHash()) {
        const timer = setTimeout(scrollToHash, 60);
        return () => clearTimeout(timer);
      }
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function SpaceSectionScroll() {
  useEffect(() => {
    const isInteractiveElement = (el) => {
      if (!el || el === document.body || el === document.documentElement) return false;
      const tag = el.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT', 'OPTION', 'BUTTON'].includes(tag)) return true;
      if (el.isContentEditable) return true;
      const role = el.getAttribute?.('role');
      return ['button', 'checkbox', 'radio', 'switch', 'tab', 'textbox', 'combobox'].includes(role);
    };

    const handleKeyDown = (event) => {
      if (event.defaultPrevented || event.isComposing) return;
      if (event.code !== 'Space' && event.key !== ' ') return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isInteractiveElement(event.target) || isInteractiveElement(document.activeElement)) return;

      const sections = Array.from(document.querySelectorAll('section, footer')).filter(
        (el) => el.offsetHeight > 0
      );
      if (sections.length === 0) return;

      event.preventDefault();

      const nav = document.querySelector('nav');
      const navOffset = nav ? nav.offsetHeight : 80;
      const tolerance = 16;

      let target = null;
      if (event.shiftKey) {
        const prevSections = sections.filter(
          (el) => el.getBoundingClientRect().top < navOffset - tolerance
        );
        target = prevSections[prevSections.length - 1] || null;
      } else {
        target =
          sections.find((el) => el.getBoundingClientRect().top > navOffset + tolerance) ||
          null;
      }

      if (!target) return;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - navOffset);
      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SpaceSectionScroll />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/import" element={<Import />} />
        <Route path="/export" element={<Export />} />
        <Route path="/logistics" element={<Logistics />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
