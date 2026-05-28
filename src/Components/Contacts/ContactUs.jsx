import React, { Suspense, useRef, useState } from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiUser,
  FiMessageSquare,
} from "react-icons/fi";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

// Dynamically import the map component to avoid SSR issues
const MapWithNoSSR = React.lazy(() => import("../../utils/MapComponent"));

const ContactUs = () => {
  const formRef = useRef();
  const [formState, setFormState] = useState({
    submitting: false,
    success: false,
    error: false,
  });
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const { from_name, from_email, subject, message } = formData;
    return (
      from_name.trim() !== "" &&
      from_email.trim() !== "" &&
      subject.trim() !== "" &&
      message.trim() !== "" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from_email)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setFormState({ submitting: false, success: false, error: true });
      return;
    }

    setFormState({ submitting: true, success: false, error: false });

    try {
      const result = await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_USER_ID,
      );

      console.log("Email sent successfully:", result);

      setFormState({ submitting: false, success: true, error: false });
      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });

      setTimeout(() => {
        setFormState({ submitting: false, success: false, error: false });
      }, 5000);
    } catch (error) {
      console.error("Email sending failed:", error);
      setFormState({ submitting: false, success: false, error: true });
    }
  };

  return (
    <section
      id="contact"
      data-aos="fade-up"
      data-aos-duration="1000"
      className="min-h-screen py-16 px-4 sm:px-8 lg:px-16 bg-gradient-to-br from-[#F5F3EB] to-[#f5f3ebcc]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className="text-center mb-16"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f97316] mb-6"
            data-aos="fade-up"
            data-aos-delay="160"
          >
            Get In Touch
          </h2>
          <p
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="220"
          >
            Have a project in mind or want to discuss opportunities? I'm just a
            message away.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information & Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Interactive Map Container */}
            <div className="overflow-hidden rounded-2xl shadow-xl h-80 sm:h-96 w-full relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#f97316]/10 to-[#f97316]/5 z-10 pointer-events-none"></div>
              <Suspense
                fallback={
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-full w-full flex items-center justify-center">
                    <div className="animate-pulse text-gray-400">
                      Loading map...
                    </div>
                  </div>
                }
              >
                <MapWithNoSSR
                  latitude={12.9716} // Bengaluru coordinates
                  longitude={77.5946}
                  zoom={6}
                  markerText="My Location, Bengaluru"
                />
              </Suspense>
            </div>

            {/* Contact Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Email Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="p-6 rounded-xl bg-white/90 backdrop-blur-sm border border-white/30 shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#f97316]/10 text-[#f97316] rounded-lg">
                    <FiMail className="text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Email</h3>
                    <a
                      href="mailto:ragullugar4@gmail.com"
                      className="text-sm text-gray-600 hover:text-[#f97316] transition-colors"
                    >
                      ragullugar4@gmail.com
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Phone Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="p-6 rounded-xl bg-white/90 backdrop-blur-sm border border-white/30 shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#f97316]/10 text-[#f97316] rounded-lg">
                    <FiPhone className="text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Phone</h3>
                    <a
                      href="tel:+919360787705"
                      className="text-sm text-gray-600 hover:text-[#f97316] transition-colors"
                    >
                      +91 9360787705
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Location Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="p-6 rounded-xl bg-white/90 backdrop-blur-sm border border-white/30 shadow-md hover:shadow-lg transition-all sm:col-span-2"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#f97316]/10 text-[#f97316] rounded-lg">
                    <FiMapPin className="text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Location</h3>
                    <p className="text-sm text-gray-600">
                      Bengaluru, Karnataka, India
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-white/30 shadow-xl relative"
          >
            {/* Success/Error Message */}
            {formState.success && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute -top-0 left-1/2 transform -translate-x-1/2 bg-green-100 text-green-800 px-6 py-3 rounded-sm shadow-md flex items-center gap-2"
              >
                <FiCheckCircle className="text-green-300" />
                Message sent successfully!
              </motion.div>
            )}
            {formState.error && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute -top-0 left-1/2 transform -translate-x-1/2 bg-red-100 text-red-800 px-6 py-3 rounded-sm shadow-md flex items-center gap-2"
              >
                <FiAlertCircle className="text-red-300" />
                {validateForm()
                  ? "Error sending message. Please try again."
                  : "Please fill all fields correctly."}
              </motion.div>
            )}

            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Send a Message
            </h3>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Your Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiUser className="text-gray-400" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="from_name"
                      value={formData.from_name}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#f97316] focus:border-[#f97316] outline-none transition-all bg-white/70"
                      placeholder="Your Name"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiMail className="text-gray-400" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="from_email"
                      value={formData.from_email}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#f97316] focus:border-[#f97316] outline-none transition-all bg-white/70"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#f97316] focus:border-[#f97316] outline-none transition-all bg-white/70"
                  placeholder="What's this about?"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Your Message *
                </label>
                <div className="relative">
                  <div className="absolute top-3 left-3">
                    <FiMessageSquare className="text-gray-400" />
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#f97316] focus:border-[#f97316] outline-none transition-all bg-white/70"
                    placeholder="Hello Ragul, I'd like to talk about..."
                  ></textarea>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={formState.submitting}
                className={`w-full flex items-center justify-center px-6 py-4 text-white rounded-xl font-bold shadow-md hover:shadow-lg transition-all group ${
                  formState.submitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-[#f97316] to-amber-600"
                }`}
              >
                {formState.submitting ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <>
                    Send Message
                    <FiSend className="ml-3 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
