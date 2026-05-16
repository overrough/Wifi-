import { motion } from 'framer-motion';
import { Wifi, Router, Gamepad2, Tv, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  const whatsappNumber = "8482999399";
  const whatsappMessage = encodeURIComponent("Hello! I'm interested in viewing your fiber internet plans.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-blue-50/50 to-white pt-20">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
        <div className="absolute top-24 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-6">
              <Zap className="w-4 h-4 text-primary fill-primary" />
              <span className="text-xs font-bold text-primary uppercase tracking-wider">100% Fiber. 100% Speed.</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-[1.1] mb-6">
              Lightning Fast <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                Fiber Internet
              </span>
            </h1>

            <p className="text-xl text-gray-500 mb-10 max-w-xl leading-relaxed">
              Experience ultra-fast, reliable, and secure internet with our 100% fiber-optic network. Built for streaming, gaming, and remote work.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              {/* CONNECTED VIEW PLANS LINK */}
              <a
                href="#plans"
                className="bg-primary hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 transition-all flex items-center justify-center gap-2"
              >
                View Plans <ArrowRight className="w-5 h-5" />
              </a>

              {/* CONNECTED WHATSAPP BUTTON */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border-2 border-gray-100 hover:border-primary/20 text-gray-700 px-10 py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center"
              >
                Whatsapp Chat
              </a>
            </div>
          </motion.div>

          {/* RIGHT ILLUSTRATION - The "Stage" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative perspective-1000"
          >
            <div className="relative w-full aspect-square flex items-center justify-center">
              <div className="absolute bottom-[20%] w-[80%] h-16 bg-primary/20 rounded-[100%] blur-2xl" />
              <div className="absolute bottom-[22%] w-[70%] h-32 bg-white border border-blue-100 shadow-2xl rounded-[100%] rotate-x-60 flex items-center justify-center">
                <div className="w-[80%] h-[80%] border-2 border-dashed border-primary/20 rounded-full animate-spin-slow" />
              </div>
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-20"
              >
                <div className="w-48 h-48 lg:w-64 lg:h-64 bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-2xl border border-white flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.1),transparent)]" />
                  <Router className="w-24 h-24 lg:w-32 lg:h-32 text-primary" strokeWidth={1} />

                  {/* Digital Indicators on Router */}
                  <div className="absolute bottom-6 flex gap-1">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Floating Feature Cards */}
              <FloatingCard
                icon={<Tv className="text-orange-500" />}
                title="4K Ultra HD"
                className="top-[15%] right-[5%]"
                delay={0}
              />
              <FloatingCard
                icon={<Gamepad2 className="text-purple-500" />}
                title="Low Latency"
                className="bottom-[30%] left-[-5%]"
                delay={1}
              />
              <FloatingCard
                icon={<ShieldCheck className="text-green-500" />}
                title="Secure"
                className="top-[25%] left-[5%]"
                delay={2}
              />

              {/* Signal Rings */}
              {[1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: [0, 0.3, 0], scale: [0.8, 1.5] }}
                  transition={{ duration: 3, delay: i * 1.5, repeat: Infinity }}
                  className="absolute z-10 w-64 h-64 border-2 border-primary rounded-full"
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tailwind Plugin Styles */}
      <style jsx>{`
        .perspective-1000 { perspective: 1000px; }
        .rotate-x-60 { transform: rotateX(65deg); }
        .animate-spin-slow { animation: spin 10s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}

function FloatingCard({ icon, title, className, delay }) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, delay, repeat: Infinity, ease: "easeInOut" }}
      className={`absolute z-30 bg-white/80 backdrop-blur-md border border-white p-4 rounded-2xl shadow-xl flex items-center gap-3 ${className}`}
    >
      <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
      <span className="text-xs font-bold text-gray-800 whitespace-nowrap">{title}</span>
    </motion.div>
  );
}