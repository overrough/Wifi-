import { motion } from "framer-motion";
import {
  Wifi,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

import { RiTwitterXFill } from "react-icons/ri";

const footerLinks = {
  quick: [
    "Home",
    "Plans",
    "About Us",
    "Why Us",
    "Support",
    "Contact",
  ],

  support: [
    { name: "Help Center", href: "#" },
    { name: "Installation Guide", href: "#" },
    { name: "FAQs", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms & Conditions", href: "#" },
  ],
};

const socialLinks = [
  {
    icon: <FaFacebookF size={18} />,
    color: "hover:bg-[#1877F2]",
  },
  {
    icon: <FaInstagram size={18} />,
    color:
      "hover:bg-gradient-to-br hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7]",
  },
  {
    icon: <RiTwitterXFill size={18} />,
    color: "hover:bg-white hover:text-black",
  },
  {
    icon: <FaYoutube size={18} />,
    color: "hover:bg-[#FF0000]",
  },
  {
    icon: <FaLinkedinIn size={18} />,
    color: "hover:bg-[#0077b5]",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050816] text-white pt-24 pb-10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-14 mb-20">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-[0_10px_40px_rgba(59,130,246,0.4)]">
                <Wifi className="w-7 h-7 text-white" />
              </div>

              <div>
                <h2 className="text-3xl font-black tracking-tight">
                  FiberNet
                </h2>

                <p className="text-[10px] uppercase tracking-[0.3em] text-blue-300 font-bold">
                  Next Gen Fiber
                </p>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed max-w-sm mb-8">
              Experience ultra-fast fiber connectivity with reliable speeds,
              zero buffering, and premium customer support built for modern
              digital lifestyles.
            </p>

            {/* SOCIALS */}
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{
                    y: -6,
                    scale: 1.05,
                  }}
                  className={`w-12 h-12 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-gray-400 transition-all duration-300 hover:text-white hover:border-transparent hover:shadow-2xl ${social.color}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.25em] text-white mb-8">
              Company
            </h3>

            <ul className="space-y-5">
              {footerLinks.quick.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="group flex items-center gap-3 text-gray-400 hover:text-white transition-all"
                  >
                    <ChevronRight
                      size={16}
                      className="opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-blue-400"
                    />

                    <span className="font-medium">{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.25em] text-white mb-8">
              Support
            </h3>

            <ul className="space-y-5">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-3 text-gray-400 hover:text-white transition-all"
                  >
                    <ChevronRight
                      size={16}
                      className="opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-blue-400"
                    />

                    <span className="font-medium">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT CARD */}
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-400/5 pointer-events-none" />

            <div className="relative">
              <h3 className="text-sm font-black uppercase tracking-[0.25em] text-white mb-10">
                Contact
              </h3>

              <div className="space-y-7">
                {/* PHONE */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Phone size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">
                      Call Us
                    </p>

                    <p className="text-white font-semibold mt-1">
                      +91 98765 43210
                    </p>
                  </div>
                </div>

                {/* EMAIL */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Mail size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">
                      Email
                    </p>

                    <p className="text-white font-semibold mt-1">
                      hello@fibernet.com
                    </p>
                  </div>
                </div>

                {/* ADDRESS */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <MapPin size={18} />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">
                      Address
                    </p>

                    <p className="text-white font-semibold mt-1 leading-relaxed">
                      123 Tech Park, Bangalore, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold">
            © 2026 FiberNet Broadband. All Rights Reserved.
          </p>

          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gray-500 font-bold">
            Made with
            <span className="text-red-500 text-base">
              ❤️
            </span>
            in India
          </div>
        </div>
      </div>

      {/* WHATSAPP BUTTON */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end group">
        {/* Tooltip */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="mb-3 rounded-2xl border border-white/10 bg-[#0f172a]/90 backdrop-blur-xl px-4 py-3 shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <p className="text-xs font-semibold text-white whitespace-nowrap">
            Chat with us 👋
          </p>
        </motion.div>

        {/* Button */}
        <motion.a
          href="https://wa.me/918482999399"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{
            scale: 1.1,
            rotate: 6,
          }}
          whileTap={{ scale: 0.92 }}
          className="relative w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_20px_60px_rgba(37,211,102,0.45)]"
        >
          {/* Pulse Ring */}
          <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />

          <FaWhatsapp
            size={32}
            className="relative text-white"
          />
        </motion.a>
      </div>
    </footer>
  );
}