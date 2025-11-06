import React, { useState } from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import emailjs from "emailjs-com";
import { useTheme } from "./ThemeContext";

const ContactAcademyPage = () => {
  const [formData, setFormData] = useState({
    student_name: "",
    student_email: "",
    contact_number: "",
    whatsapp_number: "",
    parent_name: "",
    parent_number: "",
    course: "Select Course",
    course_mode: "Online",
    batch: "Morning",
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, type: "", message: "" });
  const {theme}=useTheme()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isEmpty =
      !formData.student_name ||
      !formData.student_email ||
      !formData.contact_number ||
      !formData.whatsapp_number ||
      !formData.parent_name ||
      !formData.parent_number ||
      formData.course === "Select Course";

    if (isEmpty) {
      setToast({
        show: true,
        type: "error",
        message: "❌ Please fill all details before submitting.",
      });
      setTimeout(() => setToast({ show: false, type: "", message: "" }), 4000);
      return;
    }

    setLoading(true);

    const serviceID = "service_fou6hhs";
    const templateID = "template_p4al6v8";
    const publicKey = "_gBQUrQ3-7ycd1aZ5";

    const templateParams = { ...formData };

    try {
      const result = await emailjs.send(
        serviceID,
        templateID,
        templateParams,
        publicKey
      );

      if (result.status === 200) {
        setToast({
          show: true,
          type: "success",
          message: "✅ Enquiry submitted and email sent successfully!",
        });

        setFormData({
          student_name: "",
          student_email: "",
          contact_number: "",
          whatsapp_number: "",
          parent_name: "",
          parent_number: "",
          course: "Select Course",
          course_mode: "Online",
          batch: "Morning",
        });
      } else {
        throw new Error("Email not sent");
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      setToast({
        show: true,
        type: "error",
        message: "❌ Failed to send email. Please try again later.",
      });
    } finally {
      setLoading(false);
      setTimeout(() => setToast({ show: false, type: "", message: "" }), 5000);
    }
  };

  return (
    <div className={`${theme==='light' && 'bg-gradient-to-br from-white to-[#fdf3f3]' }min-h-screen flex flex-col justify-between text-[#C36B6B] px-4 md:px-10 py-8`}>
      {/* Header */}
      <h1 className="text-4xl md:text-6xl   font-serif font-bold text-center mb-6">
        Contact <span className="text-[#a24c4c]">Academy</span>
      </h1>

      {/* Form Section */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl p-6 md:p-10 border border-[#f1dada]">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm"
          >
            {/* Input Fields */}
            {Object.entries({
              student_name: "Student Name",
              student_email: "Student Email",
              contact_number: "Contact Number",
              whatsapp_number: "WhatsApp Number",
              parent_name: "Parent Name",
              parent_number: "Parent Number",
            }).map(([name, label]) => (
              <div className="flex flex-col" key={name}>
                <label className="text-sm font-semibold mb-2 text-[#a24c4c]">
                  {label}
                </label>
                <input
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  type="text"
                  placeholder={`Enter ${label}`}
                  className="border border-[#C36B6B]/40 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#C36B6B] focus:outline-none text-black placeholder-gray-400 transition-all duration-300"
                />
              </div>
            ))}

            {/* Dropdowns */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold mb-2 text-[#a24c4c]">
                Course
              </label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="border border-[#C36B6B]/40 rounded-md px-3 py-2 bg-white focus:ring-2 focus:ring-[#C36B6B] focus:outline-none text-black transition-all"
              >
                <option>Select Course</option>
                <option>Python Full Stack</option>
                <option>Full Stack + AWS & Docker</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-semibold mb-2 text-[#a24c4c]">
                Course Mode
              </label>
              <select
                name="course_mode"
                value={formData.course_mode}
                onChange={handleChange}
                className="border border-[#C36B6B]/40 rounded-md px-3 py-2 bg-white focus:ring-2 focus:ring-[#C36B6B] focus:outline-none text-black transition-all"
              >
                <option>Online</option>
                {/* <option>Offline</option> */}
              </select>
            </div>

            {/* <div className="flex flex-col">
              <label className="text-sm font-semibold mb-2 text-[#a24c4c]">
                Batch
              </label>
              <select
                name="batch"
                value={formData.batch}
                onChange={handleChange}
                className="border border-[#C36B6B]/40 rounded-md px-3 py-2 bg-white focus:ring-2 focus:ring-[#C36B6B] focus:outline-none text-black transition-all"
              >
                <option>Morning</option>
                <option>Evening</option>
              </select>
            </div> */}

            {/* Submit Button */}
            <div className="flex justify-end items-center md:col-span-2 mt-4">
              <button
                type="submit"
                disabled={loading}
                className="px-10 py-2 bg-[#C36B6B] text-white font-semibold rounded-full shadow-md hover:bg-[#a24c4c] transform hover:scale-105 transition-all duration-300 disabled:opacity-70"
              >
                {loading ? "Sending..." : "Send"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 text-sm text-gray-700 mt-10">
        <div className="flex items-center gap-2 hover:text-[#C36B6B] cursor-pointer transition">
          <FaPhoneAlt /> <span>+91 8848458223</span>
        </div>
        <div className="flex items-center gap-2 hover:text-[#C36B6B] cursor-pointer transition">
          <MdEmail /> <span>official.blitzcodework@gmail.com</span>
        </div>
        <div className="flex items-center gap-2 hover:text-[#C36B6B] cursor-pointer transition">
          <FaWhatsapp /> <span>+91 8848458223</span>
        </div>
        <div className="flex items-center gap-2 hover:text-[#C36B6B] cursor-pointer transition">
          <MdLocationOn /> <span>Calicut, Kerala</span>
        </div>
      </div>

      {/* Toast */}
      {toast.show && (
        <div
          className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-8 py-4 rounded-lg shadow-2xl text-white text-lg font-medium animate-fade-in-out ${
            toast.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          <pre className="whitespace-pre-wrap">{toast.message}</pre>
        </div>
      )}

      <style>{`
        @keyframes fadeInOut {
          0% { opacity: 0; transform: scale(0.9) translate(-50%, -50%); }
          10% { opacity: 1; transform: scale(1) translate(-50%, -50%); }
          90% { opacity: 1; transform: scale(1) translate(-50%, -50%); }
          100% { opacity: 0; transform: scale(0.9) translate(-50%, -50%); }
        }
        .animate-fade-in-out { animation: fadeInOut 3s forwards; }
      `}</style>
    </div>
  );
};

export default ContactAcademyPage;
