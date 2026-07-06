import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaCopy, FaCheck, FaPaperPlane, FaFileDownload } from 'react-icons/fa';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(portfolioData.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      
      // Simulate form submission API delay
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        
        // Trigger premium success confetti particles
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#6366F1', '#8B5CF6', '#06B6D4', '#10B981']
        });

        setTimeout(() => setSubmitSuccess(false), 5000);
      }, 1500);
    }
  };

  // Reuses the resume compile print function
  const handleDownloadResume = () => {
    const el = document.getElementById('home');
    if (el) {
      // Find the print trigger or trigger the Hero component print function
      const printBtn = document.querySelector('button[onClick*="DownloadResume"]') as HTMLButtonElement;
      if (printBtn) {
        printBtn.click();
      } else {
        // Fallback print resume compilation
        window.print();
      }
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-gray-900 dark:text-white"
          >
            Get In <span className="text-gradient-primary">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-accent-indigo mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Contact Details Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass-card p-6 md:p-8 rounded-3xl border border-gray-200/50 dark:border-gray-800/40 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-3">
                Let's discuss your project
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-light mb-8 leading-relaxed">
                Whether you need a full-featured react app, a python data integration flow, or help configuring databases, feel free to reach out. I will respond to your query as quickly as possible.
              </p>

              {/* Action Rows */}
              <div className="space-y-4">
                
                {/* Email row */}
                <div className="flex items-center justify-between p-3.5 bg-gray-50 dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-900">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 bg-accent-indigo/10 text-accent-indigo rounded-xl">
                      <FaEnvelope className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email Address</span>
                      <a href={`mailto:${portfolioData.email}`} className="text-xs md:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-accent-indigo dark:hover:text-accent-cyan truncate block">
                        {portfolioData.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 text-gray-450 hover:text-accent-indigo dark:hover:text-accent-cyan rounded-lg hover:bg-white dark:hover:bg-gray-900 shadow-sm shrink-0"
                    title="Copy Email"
                  >
                    {copiedEmail ? <FaCheck className="w-4 h-4 text-accent-emerald" /> : <FaCopy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone row */}
                <div className="flex items-center justify-between p-3.5 bg-gray-50 dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-900">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-accent-purple/10 text-accent-purple rounded-xl">
                      <FaPhoneAlt className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Phone number</span>
                      <a href={`tel:${portfolioData.phone}`} className="text-xs md:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-accent-indigo dark:hover:text-accent-cyan">
                        {portfolioData.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyPhone}
                    className="p-2 text-gray-450 hover:text-accent-indigo dark:hover:text-accent-cyan rounded-lg hover:bg-white dark:hover:bg-gray-900 shadow-sm"
                    title="Copy Phone Number"
                  >
                    {copiedPhone ? <FaCheck className="w-4 h-4 text-accent-emerald" /> : <FaCopy className="w-4 h-4" />}
                  </button>
                </div>

              </div>
            </div>

            {/* Social profiles and Resume download action */}
            <div className="mt-10">
              <span className="block text-[10px] font-bold text-gray-450 dark:text-gray-550 uppercase tracking-wider mb-3">
                Social Profiles & Documents
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={portfolioData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-gray-250 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-600 dark:text-gray-400 hover:text-accent-indigo dark:hover:text-accent-cyan hover:scale-105 transition-all shadow-sm"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
                <a
                  href={portfolioData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-gray-250 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-600 dark:text-gray-400 hover:text-accent-indigo dark:hover:text-accent-cyan hover:scale-105 transition-all shadow-sm"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-5 h-5" />
                </a>
                <button
                  onClick={handleDownloadResume}
                  className="flex items-center gap-1.5 px-4 py-3 rounded-xl border border-gray-250 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:text-accent-indigo dark:hover:text-accent-cyan hover:scale-105 transition-all shadow-sm"
                >
                  <FaFileDownload className="w-4 h-4" /> Download CV
                </button>
              </div>
            </div>

          </motion.div>

          {/* Form Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card p-6 md:p-8 rounded-3xl border border-gray-200/50 dark:border-gray-800/40 flex flex-col justify-between"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name box input */}
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-gray-450 dark:text-gray-500 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-gray-950 border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-indigo text-gray-800 dark:text-gray-200 transition-all ${
                    errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-200/50 dark:border-gray-850/50'
                  }`}
                  placeholder="Enter name"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name}</p>}
              </div>

              {/* Email box input */}
              <div>
                <label htmlFor="email" className="block text-xs font-bold text-gray-450 dark:text-gray-500 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-gray-950 border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-indigo text-gray-800 dark:text-gray-200 transition-all ${
                    errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-200/50 dark:border-gray-850/50'
                  }`}
                  placeholder="name@email.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
              </div>

              {/* Message box input */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold text-gray-450 dark:text-gray-500 uppercase tracking-wider mb-2">
                  Message Details
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`w-full px-4 py-2.5 text-sm bg-gray-50 dark:bg-gray-950 border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-indigo text-gray-800 dark:text-gray-200 transition-all ${
                    errors.message ? 'border-red-500 focus:ring-red-500' : 'border-gray-200/50 dark:border-gray-850/50'
                  }`}
                  placeholder="Describe your project requirements..."
                />
                {errors.message && <p className="text-red-500 text-xs mt-1 font-medium">{errors.message}</p>}
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-gradient py-3 text-sm font-semibold uppercase tracking-wider disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Send Message <FaPaperPlane className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            {/* Submission alerts */}
            <AnimatePresence>
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-xl text-center text-xs font-semibold"
                >
                  Thank you! Your message was submitted successfully.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
export default Contact;
