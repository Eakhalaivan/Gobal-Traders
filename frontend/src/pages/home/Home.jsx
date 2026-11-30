import { Link, useNavigate  ,useLocation} from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Star,
  Heart,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  CheckCircle,
  AlertCircle,
  Loader2,
  Ship,
  Plane,
  Truck,
  Globe,

} from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import Contact from "../contact/Contact";
import About from "../about/About";
import Import from "../import/Import";
import Export from "../export/Export";
import Logistics from "../logistics/Logistics";





function Home() {
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    try {
      const saved = localStorage.getItem("velora_cart");
      let cart = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(cart)) cart = [];
      const index = cart.findIndex((item) => item.id === product.id);
      if (index > -1) {
        cart[index].quantity = (cart[index].quantity || 1) + 1;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          category: product.category || "Featured Collection",
          price: product.price,
          quantity: 1,
          image: product.image,
        });
      }
      localStorage.setItem("velora_cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("cartChange"));
      navigate("/cart");
    } catch (e) {
      console.error(e);
    }
  };

  // Wishlist state synced with localStorage
  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = localStorage.getItem("velora_wishlist");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed.map((item) => item.id);
      }
    } catch {
      // Ignore
    }
    return [];
  });

  useEffect(() => {
    const updateWishlist = () => {
      try {
        const saved = localStorage.getItem("velora_wishlist");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setWishlistIds(parsed.map((item) => item.id));
            return;
          }
        }
      } catch {
        // Ignore
      }
      setWishlistIds([]);
    };
    window.addEventListener("wishlistChange", updateWishlist);
    window.addEventListener("storage", updateWishlist);
    return () => {
      window.removeEventListener("wishlistChange", updateWishlist);
      window.removeEventListener("storage", updateWishlist);
    };
  }, []);

  const handleToggleWishlist = (product) => {
    try {
      const saved = localStorage.getItem("velora_wishlist");
      let wishlist = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(wishlist)) wishlist = [];
      const exists = wishlist.some((item) => item.id === product.id);
      if (exists) {
        wishlist = wishlist.filter((item) => item.id !== product.id);
      } else {
        wishlist.push({
          id: product.id,
          name: product.name,
          category: product.category || "Featured Collection",
          price: product.price,
          rating: product.rating,
          image: product.image,
        });
      }
      localStorage.setItem("velora_wishlist", JSON.stringify(wishlist));
      setWishlistIds(wishlist.map((item) => item.id));
      window.dispatchEvent(new Event("wishlistChange"));
    } catch (e) {
      console.error("Failed to toggle wishlist", e);
    }
  };

  const formRef = useRef(null);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case "name": {
        const namePattern = /^[A-Za-z\s]{2,50}$/;
        if (!namePattern.test(value.trim())) {
          return "Please enter a valid name (2 to 50 characters, letters only).";
        }
        return "";
      }
      case "email": {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value.trim())) {
          return "Please enter a valid email address.";
        }
        return "";
      }
      case "subject": {
        const length = value.trim().length;
        if (length < 3 || length > 50) {
          return "Subject must be between 3 and 50 characters.";
        }
        return "";
      }
      case "message": {
        const length = value.trim().length;
        if (length < 10) {
          return "Message must be at least 10 characters.";
        }
        return "";
      }
      default:
        return "";
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error on input
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0] || null;
    if (!selectedFile) {
      setFile(null);
      setErrors((prev) => ({ ...prev, file: "" }));
      return;
    }

    // Size check (5 MB)
    if (selectedFile.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        file: "File size must be below 5 MB.",
      }));
      setFile(null);
      e.target.value = "";
      return;
    }

    // Allowed types check
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(selectedFile.type)) {
      setErrors((prev) => ({
        ...prev,
        file: "Only JPG, PNG and PDF files are allowed.",
      }));
      setFile(null);
      e.target.value = "";
      return;
    }

    setErrors((prev) => ({ ...prev, file: "" }));
    setFile(selectedFile);
  };

  async function uploadToCloudinary(uploadFile) {
    const uploadData = new FormData();
    uploadData.append("file", uploadFile);
    uploadData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`,
      {
        method: "POST",
        body: uploadData,
      }
    );

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error?.message || "Cloudinary upload failed.");
    }

    return result.secure_url;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      subject: validateField("subject", formData.subject),
      message: validateField("message", formData.message),
    };

    if (errors.file) {
      newErrors.file = errors.file;
    }

    const hasErrors = Object.values(newErrors).some((err) => Boolean(err));
    if (hasErrors) {
      setErrors(newErrors);
      setStatus({
        type: "error",
        message: "Please correct the highlighted fields.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "loading", message: "Preparing your message..." });

    try {
      // 1. Upload attachment if attached
      let attachmentUrl = "No attachment";
      if (file) {
        setStatus({ type: "loading", message: "Uploading attachment..." });
        attachmentUrl = await uploadToCloudinary(file);
      }

      // 2. Prepare EmailJS template parameters (matches email.js)
      const templateParams = {
        from_name: formData.name.trim(),
        from_email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        attachment_url: attachmentUrl,
      };

      // 3. Send email via EmailJS
      setStatus({ type: "loading", message: "Sending email..." });
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      // Success
      setStatus({
        type: "success",
        message: "Email sent successfully! We will get back to you shortly.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      setFile(null);
      setErrors({});
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("EmailJS / Cloudinary Error:", error);
      setStatus({
        type: "error",
        message:
          error.text ||
          error.message ||
          "Email sending failed! Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const categories = [
 {
    id: 1,
    title: "Import Services",
    description:
      "Source and import quality products from international markets.",
    icon: Ship,
    path: "/import",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    title: "Export Services",
    description:
      "Expand your business globally with reliable export solutions.",
    icon: Plane,
    path: "/export",
    color: "bg-green-100 text-green-700",
  },
  {
    id: 3,
    title: "Logistics & Shipping",
    description:
      "Manage international transportation and shipment operations.",
    icon: Truck,
    path: "/logistics",
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: 4,
    title: "Global Trade",
    description:
      "Connect with international buyers, sellers and business partners.",
    icon: Globe,
    path: "/global-trade",
    color: "bg-purple-100 text-purple-700",
  },
];

  const products = [
    {
      id: 101,
      name: "Industrial CNC Milling Unit",
      category: "Machinery",
      origin: "Germany",
      hsCode: "8459.61",
      moq: "1 Unit",
      price: "$42,500",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800",
    },
    {
      id: 102,
      name: "Bifacial Solar Modules (585W)",
      category: "Renewable Energy",
      origin: "Vietnam",
      hsCode: "8541.43",
      moq: "500 Panels",
      price: "$128",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
    },
    {
      id: 103,
      name: "316L Stainless Steel Coils",
      category: "Raw Metals",
      origin: "South Korea",
      hsCode: "7219.33",
      moq: "20 Metric Tons",
      price: "$2,650",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800",
    },
    {
      id: 104,
      name: "Specialty Arabica Green Beans",
      category: "Agri-Commodities",
      origin: "Colombia",
      hsCode: "0901.11",
      moq: "18 Metric Tons",
      price: "$4,450",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800",
    },
  ];
const isLinkActive = (href) => {
    if (href === "/") {
      return (location.pathname === "/" || location.pathname === "/home") && !location.hash;
    }
    if (href === "/#contact") {
      return location.hash === "#contact";
    }
    return location.pathname === href;
  };



  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white text-gray-900">

{/* Hero Section */}
<section className="relative flex min-h-[650px] items-center bg-gray-900">

  <img
    src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1920"
    alt="International cargo shipping and global trade"
    className="absolute inset-0 h-full w-full object-cover opacity-60"
  />

  <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 py-28 text-white">

    <p className="mb-5 text-sm uppercase tracking-[6px] text-blue-300">
      Global Import & Export Solutions
    </p>

    <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-7xl">
      Connecting Businesses Across The World
    </h1>

    <p className="mt-6 max-w-xl text-gray-200 leading-7">
      Your trusted partner for international import,
      export, logistics and global trade solutions.
    </p>

    <div className="mt-9 flex flex-wrap gap-4">

      <a
        href="#categories"
        className="inline-flex items-center gap-3 border border-white px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-white hover:text-black"
      >
        Explore Services <ArrowRight size={18} />
      </a>

      <Link
        to="/products"
        className="inline-flex items-center gap-3 border border-white px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-white hover:text-black"
      >
        View Products
      </Link>

    </div>
  </div>
</section>


      {/* Categories */}
      <section id="categories" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[5px] text-blue-700">
  Our Services
</p>

<h2 className="mt-3 font-bold text-4xl md:text-5xl">
  Explore Trade Solutions
</h2>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.id}
                  className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div>
                    <div
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-xl ${category.color}`}
                    >
                      <Icon size={28} />
                    </div>

                    <h3 className="mt-5 font-serif text-xl text-gray-900">
                      {category.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-600">
                      {category.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate(category.path)}
                    className="mt-6 w-full border border-black py-3 text-xs font-semibold uppercase tracking-widest transition hover:bg-black hover:text-white"
                  >
                    Explore Now
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="bg-stone-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[5px] text-blue-700">
  Our Products
</p>

<h2 className="mt-3 font-bold text-4xl md:text-5xl">
  Featured Trade Products
</h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition hover:shadow-md"
              >
                <div className="relative shrink-0 overflow-hidden rounded-xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <button
                    type="button"
                    aria-label={
                      wishlistIds.includes(product.id)
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                    onClick={() => handleToggleWishlist(product)}
                    className="absolute right-4 top-4 rounded-full bg-white p-3 shadow-sm hover:text-red-500 transition cursor-pointer"
                  >
                    <Heart
                      size={18}
                      className={
                        wishlistIds.includes(product.id)
                          ? "fill-red-500 text-red-500"
                          : "text-gray-700"
                      }
                    />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between px-2 pb-3 pt-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="min-h-[3rem] line-clamp-2 font-semibold text-gray-900">
                        {product.name}
                      </h3>
                      <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-gray-800">
                        <Star size={14} className="fill-amber-500 text-amber-500" />
                        {product.rating}
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs font-medium text-blue-700">
                      {product.origin} · HS {product.hsCode}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-gray-100 pt-3">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="shrink-0 font-semibold text-gray-900">
                        {product.price}
                      </span>
                      <span className="truncate text-xs text-gray-500">
                        MOQ: {product.moq}
                      </span>
                    </div>

                    <a
                      href="#contact"
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-blue-600"
                    >
                      Request Trade Quote
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <About embedded />
      <Import embedded />
      <Export embedded />
      <Logistics embedded />

      <Contact embedded />
      </main>

      <Footer />
    </>
  );
}
export default Home;
