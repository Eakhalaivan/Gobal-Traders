
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Globe,
  MessageCircle,
  Paperclip,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";

// EmailJS configuration
// EmailJS & Cloudinary configuration from email.js
const EMAILJS_PUBLIC_KEY = "h3lOKfaKgNNUWIRZB";
const EMAILJS_SERVICE_ID = "service_y7qijec";
const EMAILJS_TEMPLATE_ID = "template_zm5fl9y";



// Cloudinary configuration
const CLOUDINARY_CLOUD_NAME = "ykjpweek";
const CLOUDINARY_UPLOAD_PRESET = "emailattratchment";

function Contact({ embedded = false }) {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    attachment: null,
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState({});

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

      if (
        file &&
        !["image/jpeg", "image/png", "application/pdf"].includes(file.type)
      ) {
        setErrors((prev) => ({
          ...prev,
          attachment: "Only JPG, PNG, and PDF files are allowed.",
        }));
        e.target.value = "";
        return;
      }

      setFormData((prev) => ({
        ...prev,
        attachment: file || null,
      }));

      setErrors((prev) => ({
        ...prev,
        attachment: "",
      }));

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const uploadToCloudinary = async (file) => {
    const uploadData = new FormData();

    uploadData.append("file", file);
    uploadData.append(
      "upload_preset",
      CLOUDINARY_UPLOAD_PRESET
    );

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`,
      {
        method: "POST",
        body: uploadData,
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.error?.message || "Attachment upload failed."
      );
    }

    return result.secure_url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({ type: "", message: "" });

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      let attachmentUrl = "";

      if (formData.attachment) {
        attachmentUrl = await uploadToCloudinary(
          formData.attachment
        );
      }

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        attachment_url: attachmentUrl || "No attachment",
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus({
        type: "success",
        message: "Your enquiry has been sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        attachment: null,
      });

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "error",
        message:
          error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactDetails = [
    {
      icon: <Mail size={22} />,
      title: "Email Us",
      value: "globaltrade@gmail.com",
      link: "mailto:globaltrade@gmail.com",
    },
    {
      icon: <Phone size={22} />,
      title: "Call Us",
      value: "+91 98765 43210",
      link: "tel:+919876543210",
    },
    {
      icon: <MapPin size={22} />,
      title: "Our Location",
      value: "Chennai, Tamil Nadu, India",
      link: null,
    },
    {
      icon: <Clock size={22} />,
      title: "Business Hours",
      value: "Monday – Saturday, 9 AM – 6 PM",
      link: null,
    },
  ];

  const Wrapper = embedded ? "div" : "main";

  return (
    <>
      {!embedded && <Navbar />}
      <Wrapper
        id="contact"
        className={embedded ? "scroll-mt-20 bg-gray-50" : "min-h-screen bg-gray-50"}
      >

        {/* Hero Section */}
        <section className="relative flex min-h-[380px] items-center justify-center overflow-hidden bg-gray-950 px-6 text-center text-white">
            
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1800"
            alt="GlobalTrade business office"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          {!embedded && (
            <div className="absolute left-6 top-6 z-20">
              <BackButton to="/" label="Back to Home" />
            </div>
          )}

          <div className="relative z-10 max-w-3xl py-24">

            <span className="text-xs font-semibold uppercase tracking-[5px] text-amber-400">
              Contact GlobalTrade
            </span>

            {embedded ? (
              <h2 className="mt-5 font-serif text-4xl sm:text-6xl">
                Let&apos;s Start a
                <span className="block text-amber-400">
                  Global Connection
                </span>
              </h2>
            ) : (
              <h1 className="mt-5 font-serif text-4xl sm:text-6xl">
                Let&apos;s Start a
                <span className="block text-amber-400">
                  Global Connection
                </span>
              </h1>
            )}

            <p className="mx-auto mt-6 max-w-2xl text-gray-300">
              Have questions about importing, exporting, or
              international shipping? Our team is ready to help
              your business move forward.
            </p>

          </div>
        </section>

        {/* Contact Section */}
        <section className="px-6 py-14">

          <div className="mx-auto max-w-6xl">

            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">

              {/* Contact Information */}
              <div className="lg:col-span-5">

                <span className="text-xs font-semibold uppercase tracking-[4px] text-amber-700">
                  Get In Touch
                </span>

                <h2 className="mt-3 font-serif text-3xl text-gray-900">
                  We'd Love to Hear From You
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  Contact us for business enquiries, import and
                  export opportunities, shipping information,
                  and partnership requests.
                </p>

                <div className="mt-7 space-y-5">

                  {contactDetails.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-4"
                    >
                      <div className="rounded-xl bg-amber-100 p-2.5 text-amber-800">
                        {item.icon}
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">
                          {item.title}
                        </h3>

                        {item.link ? (
                          <a
                            href={item.link}
                            className="mt-0.5 block break-words text-sm text-gray-600 transition hover:text-amber-700"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-sm text-gray-600">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}

                </div>

                <div className="mt-8 rounded-xl bg-gray-900 p-5 text-white">
                  <Globe
                    size={26}
                    className="text-amber-400"
                  />

                  <h3 className="mt-3 font-serif text-lg">
                    Your Global Business Partner
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
                    Let's explore new opportunities and build
                    successful international business relationships.
                  </p>
                </div>

              </div>

              {/* Contact Form */}
              <div className="mx-auto w-full max-w-xl self-start rounded-2xl border border-gray-100 bg-white p-5 shadow-lg sm:p-6 lg:col-span-7 lg:mx-0 lg:ml-auto">

                <div className="mb-5">
                  <h2 className="font-serif text-2xl text-gray-900">
                    Send Us an Enquiry
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Fill out the form below. Our team will get
                    back to you.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  noValidate
                >

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                        Full Name *
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                      />

                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                        Email Address *
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                      />

                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                  </div>

                  {/* Subject */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      Subject *
                    </label>

                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Import enquiry / Export enquiry / General enquiry"
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                    />

                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      Your Message *
                    </label>

                    <textarea
                      name="message"
                      rows="2"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your business requirements..."
                      className="w-full resize-none rounded-lg border border-gray-300 px-3.5 py-2 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                    />

                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Attachment */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      Attachment (Optional)
                    </label>

                    <div className="rounded-lg border border-gray-300 p-2.5 transition hover:border-black">

                      <input
                        ref={fileInputRef}
                        type="file"
                        name="attachment"
                        accept=".jpg,.jpeg,.png,.pdf"
                        onChange={handleChange}
                        className="w-full text-xs text-black file:mr-3 file:rounded-md file:border file:bg-white file:px-2.5 file:py-1.5 file:text-xs file:font-semibold file:text-black hover:file:bg-black hover:file:text-white"
                      />

                      <p className="mt-1.5 text-[11px] text-gray-500">
                        Accepted: JPG, PNG, PDF. Maximum size: 5 MB.
                      </p>

                      {formData.attachment && (
                        <p className="mt-1.5 text-xs text-green-700">
                          Selected: {formData.attachment.name}
                        </p>
                      )}

                      {errors.attachment && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.attachment}
                        </p>
                      )}

                    </div>
                  </div>

                  {/* Status Message */}
                  {status.message && (
                    <div
                      className={`flex items-center gap-2.5 rounded-lg p-3 text-xs ${
                        status.type === "success"
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-700"
                      }`}
                      role="status"
                    >
                      {status.type === "success" ? (
                        <CheckCircle size={18} />
                      ) : (
                        <AlertCircle size={18} />
                      )}

                      {status.message}
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          size={16}
                          className="animate-spin"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Enquiry
                      </>
                    )}
                  </button>

                </form>
              </div>

            </div>
          </div>
        </section>
      </Wrapper>

      {!embedded && <Footer />}
    </>
  );
}

export default Contact;
