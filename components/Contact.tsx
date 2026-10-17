"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio-data";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { FaGithub, FaTelegram, FaInstagram, FaXTwitter, FaLinkedin } from "react-icons/fa6";

export default function Contact() {
  const { personal } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.open(mailtoUrl, "_blank");
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400 uppercase tracking-wider">
            <span>Contact</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Get in Touch
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Interested in collaboration, internship opportunities, or full-stack software development? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            
            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-mono text-slate-400">Direct Email</h3>
                  <p className="text-sm sm:text-base font-semibold text-white break-all">{personal.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 transition-all"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-blue-400" />
                      <span className="text-blue-400">Email Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-400" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${personal.email}`}
                  className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition-all"
                >
                  Send Email
                </a>
              </div>
            </div>

            {/* Phone & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Phone */}
              <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-blue-400">
                  <Phone className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase text-slate-400">Phone</span>
                </div>
                <a
                  href={`tel:${personal.phone}`}
                  className="block text-sm font-semibold text-white hover:text-blue-400 transition-colors font-mono"
                >
                  {personal.internationalPhone}
                </a>
                <span className="text-[11px] text-slate-500 font-mono block">Direct & WhatsApp</span>
              </div>

              {/* Location */}
              <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-blue-400">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase text-slate-400">Location</span>
                </div>
                <p className="text-sm font-semibold text-white">{personal.location}</p>
                <span className="text-[11px] text-slate-500 font-mono block">{personal.timezone}</span>
              </div>
            </div>

            {/* Social & Messaging Channels */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-slate-400">
                  Online & Direct Channels
                </span>
                <span className="text-[11px] font-mono text-blue-400">
                  Direct message & connect
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* LinkedIn Card */}
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/40 hover:bg-slate-900/70 flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform flex-shrink-0">
                      <FaLinkedin className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                          LinkedIn
                        </h4>
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400" title="Connect" />
                      </div>
                      <p className="text-xs text-slate-400 font-mono truncate">{personal.linkedinHandle}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors flex-shrink-0 ml-2" />
                </a>

                {/* Telegram Card */}
                <a
                  href={personal.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/40 hover:bg-slate-900/70 flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform flex-shrink-0">
                      <FaTelegram className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                          Telegram
                        </h4>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" title="Active" />
                      </div>
                      <p className="text-xs text-slate-400 font-mono truncate">{personal.telegramHandle}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors flex-shrink-0 ml-2" />
                </a>

                {/* GitHub Card */}
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/40 hover:bg-slate-900/70 flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-slate-800 text-white group-hover:scale-110 transition-transform flex-shrink-0">
                      <FaGithub className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                        GitHub
                      </h4>
                      <p className="text-xs text-slate-400 font-mono truncate">github.com/{personal.handle}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors flex-shrink-0 ml-2" />
                </a>

                {/* Twitter / X Card */}
                <a
                  href={personal.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/40 hover:bg-slate-900/70 flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-slate-800 text-white group-hover:scale-110 transition-transform flex-shrink-0">
                      <FaXTwitter className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                        Twitter / X
                      </h4>
                      <p className="text-xs text-slate-400 font-mono truncate">@{personal.twitterHandle}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors flex-shrink-0 ml-2" />
                </a>

                {/* Instagram Card */}
                <a
                  href={personal.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/40 hover:bg-slate-900/70 flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-pink-500/10 text-pink-400 group-hover:scale-110 transition-transform flex-shrink-0">
                      <FaInstagram className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                        Instagram
                      </h4>
                      <p className="text-xs text-slate-400 font-mono truncate">@{personal.instagramHandle}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors flex-shrink-0 ml-2" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 md:p-10 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl shadow-xl space-y-5">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Send a Direct Message</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Leave a note and I will get back to you promptly.
                </p>
              </div>

              {formSubmitted ? (
                <div className="p-6 rounded-xl bg-blue-500/10 border border-blue-500/30 text-center space-y-2.5">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 mx-auto flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-semibold text-white">Draft Opened</h4>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Your message has been formatted in your email client. You can send it directly to {personal.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs font-mono text-blue-400 hover:underline pt-1"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300">Your Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Internship / Project Opportunity / Inquiry"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Eliab, I saw your portfolio and would like to discuss..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-sm shadow-blue-600/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
