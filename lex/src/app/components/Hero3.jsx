// "use client"
// import { useEffect, useMemo, useState } from "react";
// import { motion } from "framer-motion";
// import { MoveRight, PhoneCall } from "lucide-react";
// import { Button } from "@/components/ui/button";

// function Hero3() {
//   const [titleNumber, setTitleNumber] = useState(0);
//   const titles = useMemo(
//     () => ["amazing", "new", "wonderful", "beautiful", "smart"],
//     []
//   );

//   useEffect(() => {
//     const timeoutId = setTimeout(() => {
//       if (titleNumber === titles.length - 1) {
//         setTitleNumber(0);
//       } else {
//         setTitleNumber(titleNumber + 1);
//       }
//     }, 2000);
//     return () => clearTimeout(timeoutId);
//   }, [titleNumber, titles]);

//   return (
//     <div className="w-full">
//       <div className="container mx-auto">
//         <div className="flex gap-8 py-20 lg:py-40 items-center justify-center flex-col">
//           <div>
//             <Button variant="secondary" size="sm" className="gap-4">
//               Read our launch article <MoveRight className="w-4 h-4" />
//             </Button>
//           </div>
//           <div className="flex gap-4 flex-col">
//             <h1 className="text-5xl md:text-7xl max-w-2xl tracking-tighter text-center font-regular">
//               <span className="text-spektr-cyan-50">This is something</span>
//               <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1">
//                 &nbsp;
//                 {titles.map((title, index) => (
//                   <motion.span
//                     key={index}
//                     className="absolute font-semibold"
//                     initial={{ opacity: 0, y: "-100" }}
//                     transition={{ type: "spring", stiffness: 50 }}
//                     animate={
//                       titleNumber === index
//                         ? {
//                             y: 0,
//                             opacity: 1,
//                           }
//                         : {
//                             y: titleNumber > index ? -150 : 150,
//                             opacity: 0,
//                           }
//                     }
//                   >
//                     {title}
//                   </motion.span>
//                 ))}
//               </span>
//             </h1>

//             <p className="text-lg md:text-xl leading-relaxed tracking-tight text-muted-foreground max-w-2xl text-center">
//               Managing a small business today is already tough. Avoid further
//               complications by ditching outdated, tedious trade methods. Our
//               goal is to streamline SMB trade, making it easier and faster than
//               ever.
//             </p>
//           </div>
//           <div className="flex flex-row gap-3">
//             <Button size="lg" className="gap-4" variant="outline">
//               Jump on a call <PhoneCall className="w-4 h-4" />
//             </Button>
//             <Button size="lg" className="gap-4">
//               Sign up here <MoveRight className="w-4 h-4" />
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export { Hero3 };

"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import WaitlistDrawer from './WaitlistDrawer';

const HeroClient = ({ hasMounted, titles, titleNumber }) => {
  return (
    <div
      id="hero"
      className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cyan-400/10 to-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDYwIDAgTCAwIDAgMCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTVlN2ViIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

      <div
        id="hero-container"
        className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-20 flex flex-col items-center text-center min-h-screen justify-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-full px-4 py-2 shadow-lg hover:shadow-xl transition-all duration-300 group">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">AI-Powered Business Building</span>
            </div>
            <svg className="w-4 h-4 text-gray-500 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </div>
        </motion.div>

        {/* Process indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden sm:flex gap-8 mb-8"
        >
          <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-sm">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
              <span className="text-lg">📘</span>
            </div>
            <span className="font-semibold text-gray-700">Learn</span>
          </div>
          <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-sm">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
              <span className="text-lg">🛠️</span>
            </div>
            <span className="font-semibold text-gray-700">Build</span>
          </div>
          <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-sm">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl flex items-center justify-center">
              <span className="text-lg">🏆</span>
            </div>
            <span className="font-semibold text-gray-700">Succeed</span>
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold tracking-tight max-w-5xl leading-none">
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
              Build Businesses 
            </span>
            {hasMounted && (
              <span className="relative flex w-full justify-center overflow-hidden text-center h-[60px] md:h-[80px] xl:h-[96px] mt-2">
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className={`absolute font-bold ${
                      title === "Months"
                        ? "bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent line-through"
                        : "bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent"
                    }`}
                    initial={{ opacity: 0, y: "-100" }}
                    animate={
                      titleNumber === index
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: titleNumber > index ? -150 : 150 }
                    }
                    transition={{ type: "spring", stiffness: 50 }}
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            )}
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-600 max-w-3xl leading-relaxed mb-12"
        >
          Your AI-enhanced mentor, command center, and cofounder.{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold">
            Transform your business ideas into reality faster than ever.
          </span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex gap-4 flex-col sm:flex-row"
        >
          <WaitlistDrawer>
            <button className="group relative px-8 py-4 font-semibold rounded-2xl text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
                Join Waitlist
              </span>
            </button>
          </WaitlistDrawer>

          <Link href="/about">
            <button className="group px-8 py-4 font-semibold rounded-2xl bg-white/80 backdrop-blur-sm border-2 border-gray-200 hover:border-gray-300 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              <span className="flex items-center gap-2 text-gray-700">
                Read About Us
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </span>
            </button>
          </Link>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 flex flex-col items-center"
        >
          <p className="text-sm text-gray-500 mb-4">Trusted by entrepreneurs worldwide</p>
          <div className="flex items-center gap-8 opacity-60">
            <div className="w-8 h-8 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg"></div>
            <div className="w-8 h-8 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg"></div>
            <div className="w-8 h-8 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg"></div>
            <div className="w-8 h-8 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg"></div>
          </div>
        </motion.div>

        {/* Floating action hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <span className="text-sm">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroClient;
