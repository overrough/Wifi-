import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const ottServices = [
  {
    name: 'Netflix',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
    color: 'hover:border-red-500'
  },
  {
    name: 'Prime Video',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/11/Amazon_Prime_Video_logo.svg',
    color: 'hover:border-blue-400'
  },
  {
    name: 'Disney+ Hotstar',
    logo: "https://images.indianexpress.com/2023/06/Disney-Hotstar-logo-featured.jpg?w=1200",
    color: 'hover:border-blue-900'
  },
  {
    name: 'SonyLiv',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/SonyLIV_2020.png',
    color: 'hover:border-purple-600'
  },
];

export default function OTTSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50/50 border border-gray-100 rounded-[40px] p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-10"
        >
          {/* Left Side: Content */}
          <div className="max-w-sm text-center lg:text-left">
            <h3 className="text-blue-600 font-black text-sm uppercase tracking-widest mb-3">
              OTT Add-ons
            </h3>
            <h4 className="text-2xl font-bold text-gray-900 mb-3">
              Entertainment, included
            </h4>
            <p className="text-gray-400 text-sm font-medium leading-relaxed">
              Add your favorite OTT subscriptions with your plan and manage all your entertainment in one single bill.
            </p>
          </div>

          {/* Right Side: Service Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full lg:w-auto">
            {ottServices.map((service, index) => (
              <motion.div
                key={service.name}
                whileHover={{ y: -5 }}
                className={`bg-white border border-gray-100 rounded-3xl p-6 flex flex-col items-center justify-center gap-6 shadow-sm transition-all cursor-pointer ${service.color}`}
              >
                <div className="h-8 flex items-center justify-center">
                  <img
                    src={service.logo}
                    alt={service.name}
                    className="max-h-full w-auto object-contain"
                  />
                </div>

                <div className="flex items-center gap-1.5 text-blue-600">
                  <Plus size={14} strokeWidth={3} />
                  <span className="text-[11px] font-black uppercase tracking-tighter">
                    Add
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// import { motion } from "framer-motion";
// import { Plus, Sparkles } from "lucide-react";

// const ottServices = [
//   {
//     name: "Netflix",
//     logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
//     hover: "group-hover:border-red-500",
//     glow: "group-hover:shadow-red-500/20",
//     imgSize: "h-10", // Standard size
//   },
//   {
//     name: "Prime Video",
//     logo: "https://upload.wikimedia.org/wikipedia/commons/1/11/Amazon_Prime_Video_logo.svg",
//     hover: "group-hover:border-blue-400",
//     glow: "group-hover:shadow-blue-400/20",
//     imgSize: "h-10", // Standard size
//   },
//   {
//     name: "Disney+ Hotstar",
//     logo: "https://images.indianexpress.com/2023/06/Disney-Hotstar-logo-featured.jpg?w=1200",
//     hover: "group-hover:border-blue-900",
//     glow: "group-hover:shadow-blue-900/20",
//     imgSize: "h-16", // Enlarged size
//   },
//   {
//     name: "SonyLiv",
//     logo: "https://upload.wikimedia.org/wikipedia/commons/f/f7/SonyLIV_2020.png",
//     hover: "group-hover:border-purple-500",
//     glow: "group-hover:shadow-purple-500/20",
//     imgSize: "h-14", // Enlarged size
//   },
// ];

// const container = {
//   hidden: {},
//   show: {
//     transition: {
//       staggerChildren: 0.12,
//     },
//   },
// };

// const item = {
//   hidden: {
//     opacity: 0,
//     y: 30,
//   },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.5,
//     },
//   },
// };

// export default function OTTSection() {
//   return (
//     <section className="relative py-24 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-blue-50">
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//           className="relative overflow-hidden rounded-[40px] border border-white/40 bg-white/70 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.06)]"
//         >
//           {/* Decorative Gradient */}
//           <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan-100/30 pointer-events-none" />

//           <div className="relative p-8 md:p-14">
//             <div className="grid lg:grid-cols-2 gap-14 items-center">
//               {/* LEFT CONTENT */}
//               <div className="max-w-xl">
//                 <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 mb-6">
//                   <Sparkles className="w-4 h-4 text-primary" />
//                   <span className="text-sm font-semibold text-primary">
//                     OTT Entertainment Add-ons
//                   </span>
//                 </div>

//                 <h2 className="text-4xl sm:text-5xl font-black leading-tight text-gray-900 mb-6">
//                   One Connection. <br />
//                   Unlimited Entertainment.
//                 </h2>

//                 <p className="text-lg leading-relaxed text-gray-500 mb-8">
//                   Stream movies, binge-watch series, enjoy live sports, and
//                   manage all your favorite OTT subscriptions directly with your
//                   fiber plan.
//                 </p>
//                 <div className="flex flex-wrap gap-3">
//                   {[
//                     "Single Bill Payment",
//                     "Instant Activation",
//                     "Exclusive Bundles",
//                   ].map((tag) => (
//                     <div
//                       key={tag}
//                       className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 shadow-sm"
//                     >
//                       {tag}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//               <motion.div
//                 variants={container}
//                 initial="hidden"
//                 whileInView="show"
//                 viewport={{ once: true }}
//                 className="grid grid-cols-2 gap-5"
//               >
//                 {ottServices.map((service) => (
//                   <motion.div
//                     key={service.name}
//                     variants={item}
//                     whileHover={{
//                       y: -8,
//                       scale: 1.03,
//                     }}
//                     className={`group relative overflow-hidden rounded-3xl border border-white/50 bg-white/80 backdrop-blur-xl p-6 flex flex-col items-center justify-between min-h-[200px] shadow-xl transition-all duration-500 ${service.glow}`}
//                   >
//                     {/* Hover Glow */}
//                     <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-white/40 to-transparent" />

//                     {/* Logo - Dynamic Size Applied Here */}
//                     <div className="flex-1 flex items-center justify-center">
//                       <img
//                         src={service.logo}
//                         alt={service.name}
//                         className={`${service.imgSize} w-auto object-contain transition-transform duration-500 group-hover:scale-110`}
//                       />
//                     </div>

//                     {/* Bottom CTA */}
//                     <div
//                       className={`mt-6 w-full flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3 transition-all duration-300 ${service.hover}`}
//                     >
//                       <span className="text-sm font-semibold text-gray-700">
//                         Add this
//                       </span>

//                       {/* <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-lg">
//                         <Plus size={16} strokeWidth={3} />
//                       </div> */}
//                     </div>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }