import React, { useState, useEffect } from "react";
import emailjs from "emailjs-com";
import WhatsAppButton from "./WhatsAppButton";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [toast, setToast] = useState({ show: false, type: "", message: "" });
  const [loading, setLoading] = useState(false);

  // ✅ Phone Validation
  const isValidPhone = (num) => {
    const phoneRegex = /^\+?[1-9]\d{7,14}$/;
    return phoneRegex.test(num);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isValidPhone(formData.phone)) {
      setToast({
        show: true,
        type: "error",
        message: "❌ Please enter a valid phone number (e.g., +919876543210).",
      });
      return;
    }

    setLoading(true);

    try {
      // ✅ These variable names MUST match your EmailJS template variables
      const templateParams = {
        from_name: `${formData.first_name} ${formData.last_name}`,
        from_email: formData.email,
        phone_number: formData.phone,
        message: formData.message,
        to_email: "info@blitzcodeitsolutions.com", // your receiving email
      };

      const response = await emailjs.send(
        "service_6lx6u61", // ✅ Your Service ID
        "template_g6iixba", // ✅ Your Template ID
        templateParams,
        "bXfBAdZcRPKxt6fBN" // ✅ Your Public Key
      );

      console.log("✅ EmailJS Response:", response.status, response.text);

      setToast({
        show: true,
        type: "success",
        message: "✅ Your message has been sent successfully!",
      });

      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("❌ EmailJS Error:", error);
      setToast({
        show: true,
        type: "error",
        message:
          "❌ Failed to send message. Please try again or contact via email.",
      });
    } finally {
      setLoading(false);
    }
  };

  // ✅ Auto-hide toast after 4s
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, type: "", message: "" });
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 sm:px-8 py-10 relative">
      {/* ✅ Toast Notification */}
      {toast.show && (
        <div
          className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-lg shadow-lg text-white text-base flex items-center space-x-3
            ${toast.type === "success" ? "bg-green-600" : "bg-red-600"}`}
        >
          <span className="font-medium whitespace-pre-line">{toast.message}</span>
          <button
            onClick={() => setToast({ show: false, type: "", message: "" })}
            className="text-white font-bold ml-3"
          >
            ×
          </button>
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-12 px-2">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
          Work With BlitzCode
        </h2>
        <p className="mt-3 text-gray-600 text-base sm:text-lg max-w-xl mx-auto">
          Ready to collaborate on your next project? Let’s connect and make it happen.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl w-full">
        {/* Left Contact Info */}
        <div className="space-y-10 text-gray-800 flex flex-col justify-center px-4 sm:px-0">
          <div className="flex items-start space-x-5">
            <div className="bg-blue-600 rounded-md flex items-center justify-center w-12 h-12 shrink-0">
              <span className="text-white text-xl">📍</span>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Visit Our Office</h3>
              <p className="text-gray-600 mt-1">Calicut, Kerala</p>
            </div>
          </div>

          <div className="flex items-start space-x-5">
            <div className="bg-blue-600 rounded-md flex items-center justify-center w-12 h-12 shrink-0">
              <span className="text-white text-xl">📞</span>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Call Us</h3>
              <a
                href="tel:+918848458223"
                className="text-gray-600 mt-1 hover:text-blue-600 transition "
              >
                +91 8848458223
              </a>
            </div>
          </div>

          <div className="flex items-start space-x-5">
            <div className="bg-blue-600 rounded-md flex items-center justify-center w-12 h-12 shrink-0">
              <span className="text-white text-xl">✉️</span>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Email Us</h3>
              <a
                href="mailto:info@blitzcodeitsolutions.com"
                className="block text-gray-600 mt-1 hover:text-blue-600 transition "
              >
                info@blitzcodeitsolutions.com
              </a>
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 p-6 sm:p-10 rounded-xl shadow-md space-y-5 w-full flex flex-col justify-center"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              placeholder="First Name"
              className="p-3 border rounded-lg text-gray-700 text-base focus:outline-none focus:ring-2 focus:ring-blue-300 w-full"
              required
            />
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              placeholder="Last Name"
              className="p-3 border rounded-lg text-gray-700 text-base focus:outline-none focus:ring-2 focus:ring-blue-300 w-full"
              required
            />
          </div>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="p-3 border rounded-lg text-gray-700 text-base focus:outline-none focus:ring-2 focus:ring-blue-300 w-full"
            required
          />

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Mobile Number"
            className="p-3 border rounded-lg text-gray-700 text-base focus:outline-none focus:ring-2 focus:ring-blue-300 w-full"
            required
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows={4}
            className="p-3 border rounded-lg text-gray-700 text-base focus:outline-none focus:ring-2 focus:ring-blue-300 w-full resize-none"
            required
          />

          <button
            type="submit"
            className="bg-blue-500 text-white py-3 px-6 rounded-lg text-base font-medium w-full hover:bg-blue-600 transition disabled:opacity-70 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </div>
  );
};

export default ContactPage;
