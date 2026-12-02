import { useEffect, useId, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import MagneticButton from "../../components/common/MagneticButton";
import {
  AnimatedHeading,
  RevealBlock,
  TiltCard3D,
} from "../../components/common/MotionPrimitives";
import { useTradeStore } from "../../hooks/useTradeStore";
import { saveAttachmentMetadata } from "../../utils/api";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  enquiryType: "Import",
  category: "Pulses & Lentils",
  country: "",
  subject: "",
  message: "",
  attachment: null,
};

function Contact({ embedded = false }) {
  const formTitleId = useId();
  const baseId = useId();
  const fileInputRef = useRef(null);
  const fieldRefs = useRef({});
  const { categories, submitContactForm } = useTradeStore();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const handlePrefill = (event) => {
      const detail = event.detail || {};
      setFormData((prev) => ({
        ...prev,
        category: detail.category || prev.category,
        subject: detail.subject || prev.subject,
        enquiryType: detail.enquiryType || prev.enquiryType,
      }));
    };
    window.addEventListener("prefillTradeEnquiry", handlePrefill);
    return () => window.removeEventListener("prefillTradeEnquiry", handlePrefill);
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "attachment") {
      const file = files?.[0];
      if (file && file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          attachment: "File size must be less than 5 MB.",
        }));
        e.target.value = "";
        return;
      }
      if (file && !["image/jpeg", "image/png", "application/pdf"].includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          attachment: "Only JPG, PNG, and PDF files are allowed.",
        }));
        e.target.value = "";
        return;
      }
      setFormData((prev) => ({ ...prev, attachment: file || null }));
      setErrors((prev) => ({ ...prev, attachment: "" }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Please enter your full name.";
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim()) newErrors.phone = "Please enter your phone number.";
    if (!formData.company.trim()) newErrors.company = "Please enter your company name.";
    if (!formData.country.trim()) newErrors.country = "Please enter your country.";
    if (!formData.subject.trim()) newErrors.subject = "Please enter a subject.";
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = "Please enter details (at least 10 characters).";
    }

    setErrors(newErrors);
    const firstKey = Object.keys(newErrors)[0];
    if (firstKey && fieldRefs.current[firstKey]) {
      fieldRefs.current[firstKey].focus();
    }
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    if (!validateForm()) return;

    const attachmentMeta = saveAttachmentMetadata(formData.attachment);
    submitContactForm({
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      attachment: attachmentMeta,
    });

    setStatus({
      type: "success",
      message: "Submission saved locally in browser localStorage!",
    });
    setFormData({ ...INITIAL_FORM, category: categories[0] || "Pulses & Lentils" });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const contactDetails = [
    {
      icon: Mail,
      title: "Trade Desk Email",
      value: "globaltrade@gmail.com",
      link: "mailto:globaltrade@gmail.com",
    },
    {
      icon: Phone,
      title: "Direct Line",
      value: "+91 98765 43210",
      link: "tel:+919876543210",
    },
    {
      icon: MapPin,
      title: "Headquarters",
      value: "Chennai, Tamil Nadu, India",
      link: null,
    },
    {
      icon: Clock,
      title: "Business Hours",
      value: "Monday – Saturday, 9 AM – 6 PM IST",
      link: null,
    },
  ];

  const categoriesList = [...categories, "General / Multi-Category"];
  const Wrapper = embedded ? "div" : "main";

  return (
    <>
      {!embedded && <Navbar />}

      <Wrapper
        id={!embedded ? "main-content" : undefined}
        className={
          embedded
            ? "bg-[#F7F8FA] text-[#172033]"
            : "min-h-screen bg-[#F7F8FA] pt-20 text-[#172033]"
        }
      >
       
          <section className="relative flex  items-center  bg-[#101C35] text-white">
            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D6A84F]">
                Contact GlobalTrade
              </p>
              <h1 className="font-editorial mt-3 text-4xl font-bold sm:text-5xl">
                Let&apos;s Start a{" "}
                <span className="text-[#D6A84F]">Global Connection</span>
              </h1>
            </div>
          </section>


        <section id="contact" className="scroll-mt-10 bg-[#F7F8FA] px-6 py-16 text-[#172033]">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <AnimatedHeading
                  eyebrow="Get In Touch"
                  title="Connect With Our"
                  accent="International Trade Desk"
                  subtitle="Submit bulk commodity enquiries, packing specifications, or partnership messages directly into browser storage."
                />

                <div className="mt-2 space-y-5">
                  {contactDetails.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <RevealBlock key={item.title} delay={idx * 0.08} y={14}>
                        <div className="flex items-start gap-4 rounded-xl p-2 transition hover:bg-white/70">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#101C35] text-[#D6A84F] shadow-sm">
                            <Icon size={20} aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="text-sm font-bold text-[#101C35]">
                              {item.title}
                            </h3>
                            {item.link ? (
                              <a
                                href={item.link}
                                className="link-gold-underline mt-0.5 block break-words text-sm text-slate-600 transition hover:text-[#244B80]"
                              >
                                {item.value}
                              </a>
                            ) : (
                              <p className="mt-0.5 text-sm text-slate-600">
                                {item.value}
                              </p>
                            )}
                          </div>
                        </div>
                      </RevealBlock>
                    );
                  })}
                </div>

                <RevealBlock delay={0.22}>
                  <TiltCard3D className="card-sheen mt-8 rounded-2xl border border-[#D6A84F]/30 bg-[#101C35] p-6 text-white shadow-xl">
                    <Globe size={28} className="text-[#D6A84F]" aria-hidden="true" />
                    <h3 className="font-editorial mt-3 text-xl font-bold">
                      Local Browser Persistence
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      Submissions in this frontend-only build are saved locally in{" "}
                      <code>localStorage</code> and are not sent to external servers
                      or shared across devices.
                    </p>
                  </TiltCard3D>
                </RevealBlock>
              </div>

              <RevealBlock delay={0.12} className="w-full self-start rounded-2xl border border-[#E7DCCB] bg-white p-5 shadow-xl sm:p-7 lg:col-span-7">
                <div className="mb-5 border-b border-slate-100 pb-4">
                  <h2 id={formTitleId} className="font-editorial text-2xl font-bold text-[#101C35]">
                    Send a Trade Enquiry
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    All fields marked * are required.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  aria-labelledby={formTitleId}
                  className="space-y-4"
                  noValidate
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`${baseId}-name`} className="mb-1 block text-xs font-semibold">
                        Full Name *
                      </label>
                      <input
                        id={`${baseId}-name`}
                        ref={(el) => { fieldRefs.current.name = el; }}
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(errors.name)}
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor={`${baseId}-email`} className="mb-1 block text-xs font-semibold">
                        Email Address *
                      </label>
                      <input
                        id={`${baseId}-email`}
                        ref={(el) => { fieldRefs.current.email = el; }}
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`${baseId}-phone`} className="mb-1 block text-xs font-semibold">
                        Phone Number *
                      </label>
                      <input
                        id={`${baseId}-phone`}
                        ref={(el) => { fieldRefs.current.phone = el; }}
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        required
                        aria-invalid={Boolean(errors.phone)}
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor={`${baseId}-company`} className="mb-1 block text-xs font-semibold">
                        Company Name *
                      </label>
                      <input
                        id={`${baseId}-company`}
                        ref={(el) => { fieldRefs.current.company = el; }}
                        type="text"
                        name="company"
                        autoComplete="organization"
                        required
                        aria-invalid={Boolean(errors.company)}
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                      />
                      {errors.company && <p className="mt-1 text-xs text-red-600">{errors.company}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <fieldset>
                      <legend className="mb-1.5 text-xs font-semibold">Enquiry Type *</legend>
                      <div className="flex flex-wrap gap-2">
                        {["Import", "Export", "General"].map((typeOpt) => (
                          <label
                            key={typeOpt}
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                              formData.enquiryType === typeOpt
                                ? "border-[#101C35] bg-[#101C35] text-[#D6A84F]"
                                : "border-slate-300 bg-[#F7F8FA] text-slate-700"
                            }`}
                          >
                            <input
                              type="radio"
                              name="enquiryType"
                              value={typeOpt}
                              checked={formData.enquiryType === typeOpt}
                              onChange={handleChange}
                              className="h-3.5 w-3.5 accent-[#D6A84F]"
                            />
                            <span>{typeOpt}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div>
                      <label htmlFor={`${baseId}-category`} className="mb-1 block text-xs font-semibold">
                        Product Category *
                      </label>
                      <select
                        id={`${baseId}-category`}
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3 py-2 text-sm"
                      >
                        {categoriesList.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor={`${baseId}-country`} className="mb-1 block text-xs font-semibold">
                        Country *
                      </label>
                      <input
                        id={`${baseId}-country`}
                        ref={(el) => { fieldRefs.current.country = el; }}
                        type="text"
                        name="country"
                        autoComplete="country-name"
                        required
                        aria-invalid={Boolean(errors.country)}
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                      />
                      {errors.country && <p className="mt-1 text-xs text-red-600">{errors.country}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`${baseId}-subject`} className="mb-1 block text-xs font-semibold">
                      Subject *
                    </label>
                    <input
                      id={`${baseId}-subject`}
                      ref={(el) => { fieldRefs.current.subject = el; }}
                      type="text"
                      name="subject"
                      required
                      aria-invalid={Boolean(errors.subject)}
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                    />
                    {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
                  </div>

                  <div>
                    <label htmlFor={`${baseId}-message`} className="mb-1 block text-xs font-semibold">
                      Message *
                    </label>
                    <textarea
                      id={`${baseId}-message`}
                      ref={(el) => { fieldRefs.current.message = el; }}
                      name="message"
                      rows={3}
                      required
                      aria-invalid={Boolean(errors.message)}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-[#F7F8FA] px-3.5 py-2 text-sm"
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                  </div>

                  <div>
                    <label htmlFor={`${baseId}-attachment`} className="mb-1 block text-xs font-semibold">
                      Attachment (Optional — JPG, PNG, PDF)
                    </label>
                    <div className="rounded-xl border border-slate-300 bg-[#F7F8FA] p-2.5">
                      <input
                        id={`${baseId}-attachment`}
                        ref={fileInputRef}
                        type="file"
                        name="attachment"
                        accept=".jpg,.jpeg,.png,.pdf"
                        onChange={handleChange}
                        className="w-full text-xs text-[#172033] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#101C35] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#D6A84F]"
                      />
                      {formData.attachment && (
                        <p className="mt-1 text-xs font-medium text-emerald-700">
                          Selected: {formData.attachment.name}
                        </p>
                      )}
                      {errors.attachment && (
                        <p className="mt-1 text-xs text-red-600">{errors.attachment}</p>
                      )}
                    </div>
                  </div>

                  {status.message && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`flex items-center gap-2.5 rounded-xl p-3 text-xs font-semibold ${
                        status.type === "success"
                          ? "bg-emerald-50 text-emerald-800"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {status.type === "success" ? (
                        <CheckCircle size={18} aria-hidden="true" />
                      ) : (
                        <AlertCircle size={18} aria-hidden="true" />
                      )}
                      <span>{status.message}</span>
                    </div>
                  )}

                  <MagneticButton type="submit" variant="navy" className="w-full sm:w-auto">
                    <span className="inline-flex items-center gap-2">
                      <Send size={15} aria-hidden="true" />
                      <span>Send Trade Enquiry</span>
                    </span>
                  </MagneticButton>
                </form>
              </RevealBlock>
            </div>
          </div>
        </section>
      </Wrapper>

      {!embedded && <Footer />}
    </>
  );
}

export default Contact;
