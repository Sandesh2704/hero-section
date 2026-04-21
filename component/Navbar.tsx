
// "use client";

// import { motion, AnimatePresence } from "framer-motion";
// import { useState, useRef, useEffect } from "react";
// import { Menu, X } from "lucide-react";

// export default function Navbar() {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const menuRef = useRef<HTMLDivElement | null>(null);

//   const navItems = ["HOME", "FEATURES", "PROCESS", "TESTIMONIAL", "PRICING", "FAQ"];

//   // Close menu when clicking outside
//   useEffect(() => {
//     function handleClickOutside(event: MouseEvent) {
//       if (
//         isMobileMenuOpen &&
//         menuRef.current &&
//         !menuRef.current.contains(event.target as Node)
//       ) {
//         setIsMobileMenuOpen(false);
//       }
//     }

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [isMobileMenuOpen]);

//   // Prevent body scroll when menu is open
//   useEffect(() => {
//     if (isMobileMenuOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "unset";
//     }
//     return () => {
//       document.body.style.overflow = "unset";
//     };
//   }, [isMobileMenuOpen]);

//   return (
//     <div className="relative h-[92px] max-w-[1440px] mx-auto w-full">
//       {/* Logo - with animation */}
//       <motion.div 
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.3, ease: "easeOut" }}
//         className="absolute top-8 left-5 lg:left-8 xl:left-[117px] w-[135px] h-8 z-20"
//       >
//         <motion.img
//           whileHover={{ scale: 1.05 }}
//           transition={{ duration: 0.2 }}
//           src="/logo.png"
//           alt="logo"
//           className="w-full h-full object-contain cursor-pointer"
//         />
//       </motion.div>

//       {/* DESKTOP NAVIGATION - hidden on mobile */}
//       <nav className="absolute top-6 left-[278px] hidden lg:flex items-center px-3 py-3 gap-5 rounded-lg w-fit">
//         {navItems.map((item, index) => (
//           <motion.a
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.2, delay: index * 0.05 }}
//             whileHover={{ 
//               scale: 1.05,
//               color: "#FCFDFD",
//               transition: { duration: 0.1 }
//             }}
//             whileTap={{ scale: 0.95 }}
//             href="/"
//             className="inline-block text-[15px] font-medium leading-[150%] tracking-[-0.01em] uppercase text-[#819895] font-['JetBrains_Mono'] cursor-pointer"
//             key={item}
//           >
//             {item}
//           </motion.a>
//         ))}
//       </nav>

//       {/* DESKTOP CTA - hidden on mobile */}
//       <motion.div 
//         initial={{ opacity: 0, x: 20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.3, ease: "easeOut" }}
//         className="absolute top-4.5 left-[1135px] hidden lg:flex items-center w-fit h-fit px-1.5 py-1.5 gap-2 rounded-sm border border-[#2A3C3A] bg-[#202D2C]"
//       >
//         <motion.div 
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//           transition={{ duration: 0.1 }}
//           className="flex items-center w-fit h-12 px-5 py-3.6 gap-1.5 rounded-xs bg-[#FCFDFD] shadow-[inset_0_-1px_0.5px_rgba(5,87,153,0.04),inset_0_1px_1px_rgba(255,255,255,0.2)] cursor-pointer"
//         >
//           <motion.button
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             className="text-[14px] sm:text-[16px] leading-5 tracking-[-0.01em] uppercase text-black whitespace-nowrap cursor-pointer"
//             style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
//           >
//             GET STARTED FREE
//           </motion.button>
//         </motion.div>
//       </motion.div>

//       {/* MOBILE MENU BUTTON */}
//       <motion.div 
//         ref={menuRef} 
//         initial={{ opacity: 0, scale: 0.8 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.2 }}
//         className="absolute top-[24px] right-[20px] z-50 lg:hidden"
//       >
//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           transition={{ duration: 0.1 }}
//           onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//           className="w-12 h-12 rounded-lg bg-[#202D2C] border border-[#2A3C3A] flex items-center justify-center text-[#FCFDFD] hover:bg-[#2A3C3A] transition-colors cursor-pointer"
//           aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
//         >
//           <motion.div
//             initial={{ rotate: 0 }}
//             animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
//             transition={{ duration: 0.2 }}
//           >
//             {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </motion.div>
//         </motion.button>
//       </motion.div>

//       {/* MOBILE MENU POPUP */}
//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ type: "spring", damping: 25, stiffness: 200 }}
//             className="fixed inset-0 z-40 lg:hidden"
//           >
//             {/* Backdrop */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.2 }}
//               className="absolute inset-0 bg-black/70 backdrop-blur-sm"
//               onClick={() => setIsMobileMenuOpen(false)}
//             />

//             {/* Menu Content */}
//             <motion.div
//               initial={{ scale: 0.95, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.95, opacity: 0 }}
//               transition={{ delay: 0.05, duration: 0.2 }}
//               className="absolute top-20 right-2 w-[calc(100%-40px)] max-w-[400px] bg-gradient-to-br from-[#111] to-[#0b0b0b] border border-[#2A3C3A] rounded-xl overflow-hidden shadow-2xl"
//             >
//               {/* Navigation Links */}
//               <div className="flex flex-col py-4">
//                 {navItems.map((item, index) => (
//                   <motion.a
//                     initial={{ x: -20, opacity: 0 }}
//                     animate={{ x: 0, opacity: 1 }}
//                     exit={{ x: -20, opacity: 0 }}
//                     transition={{ delay: index * 0.03, duration: 0.15 }}
//                     whileHover={{ 
//                       x: 10,
//                       color: "#FCFDFD",
//                       backgroundColor: "rgba(255,255,255,0.05)",
//                       transition: { duration: 0.1 }
//                     }}
//                     whileTap={{ scale: 0.98 }}
//                     key={item}
//                     href="/faq"
//                     className="px-6 py-4 text-[15px] font-medium tracking-[-0.01em] uppercase text-[#819895] font-['JetBrains_Mono'] transition-all border-b border-[#2A3C3A]/30 last:border-0 cursor-pointer"
//                     onClick={() => setIsMobileMenuOpen(false)}
//                   >
//                     {item}
//                   </motion.a>
//                 ))}
//               </div>

//               {/* Mobile CTA Button */}
//               <motion.div 
//                 initial={{ y: 20, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 exit={{ y: 20, opacity: 0 }}
//                 transition={{ delay: 0.15, duration: 0.2 }}
//                 className="p-4 bg-[#202D2C]/30"
//               >
//                 <motion.div 
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                   transition={{ duration: 0.1 }}
//                   className="flex items-center w-full h-fit px-1.5 py-1.5 gap-2 rounded-sm border border-[#2A3C3A] bg-[#202D2C] cursor-pointer"
//                 >
//                   <motion.div 
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     className="flex   items-center w-full justify-center h-12 px-5 py-3.6 gap-1.5 rounded-xs bg-[#FCFDFD] shadow-[inset_0_-1px_0.5px_rgba(5,87,153,0.04),inset_0_1px_1px_rgba(255,255,255,0.2)] cursor-pointer"
//                   >
//                     <motion.button
//                       whileHover={{ scale: 1.02 }}
//                       whileTap={{ scale: 0.98 }}
//                       className="text-[14px] sm:text-[16px] leading-5 tracking-[-0.01em] uppercase text-black whitespace-nowrap cursor-pointer"
//                       style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
//                     >
//                       GET STARTED FREE
//                     </motion.button>
//                   </motion.div>
//                 </motion.div>
//               </motion.div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }


"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const navItems = ["HOME", "FEATURES", "PROCESS", "TESTIMONIAL", "PRICING", "FAQ"];

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        isMobileMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <div className="relative h-[92px] max-w-[1440px] mx-auto w-full px-4 lg:px-0">
      {/* Logo - with animation */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="absolute top-8 left-5 lg:left-8 xl:left-[117px] w-[135px] h-8 z-20"
      >
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          src="/logo.png"
          alt="logo"
          className="w-full h-full object-contain cursor-pointer"
        />
      </motion.div>

      {/* DESKTOP NAVIGATION - hidden on mobile, visible on lg and up */}
      <nav className="absolute top-6 left-[278px] hidden lg:flex items-center px-3 py-3 gap-3 xl:gap-5 rounded-lg w-fit">
        {navItems.map((item, index) => (
          <motion.a
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            whileHover={{ 
              scale: 1.05,
              color: "#FCFDFD",
              transition: { duration: 0.1 }
            }}
            whileTap={{ scale: 0.95 }}
            href="/"
            className="inline-block text-[13px] xl:text-[15px] font-medium leading-[150%] tracking-[-0.01em] uppercase text-[#819895] font-['JetBrains_Mono'] cursor-pointer whitespace-nowrap"
            key={item}
          >
            {item}
          </motion.a>
        ))}
      </nav>

      {/* DESKTOP CTA - hidden on mobile */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="absolute top-4.5 right-5 lg:right-8 xl:left-[1135px] hidden lg:flex items-center w-fit h-fit px-1.5 py-1.5 gap-2 rounded-sm border border-[#2A3C3A] bg-[#202D2C]"
      >
        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.1 }}
          className="flex items-center w-fit h-12 px-5 py-3.6 gap-1.5 rounded-xs bg-[#FCFDFD] shadow-[inset_0_-1px_0.5px_rgba(5,87,153,0.04),inset_0_1px_1px_rgba(255,255,255,0.2)] cursor-pointer"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="text-[14px] sm:text-[16px] leading-5 tracking-[-0.01em] uppercase text-black whitespace-nowrap cursor-pointer"
            style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
          >
            GET STARTED FREE
          </motion.button>
        </motion.div>
      </motion.div>

      {/* MOBILE MENU BUTTON - visible only on mobile/tablet */}
      <motion.div 
        ref={menuRef} 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="absolute top-6 right-5 z-50 lg:hidden"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.1 }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="w-11 h-11 bg-[#202D2C] border border-[#2A3C3A] flex items-center justify-center text-[#FCFDFD] hover:bg-[#2A3C3A] transition-colors cursor-pointer"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.div>
        </motion.button>
      </motion.div>

      {/* MOBILE MENU POPUP */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ delay: 0.05, duration: 0.2 }}
              className="absolute top-20 right-4 left-4 md:right-auto md:left-1/2 md:-translate-x-1/2 w-[calc(100%-32px)] md:w-[480px] bg-gradient-to-br from-[#111] to-[#0b0b0b] border border-[#2A3C3A] rounded-xl overflow-hidden shadow-2xl"
            >
              {/* Navigation Links */}
              <div className="flex flex-col py-4">
                {navItems.map((item, index) => (
                  <motion.a
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    transition={{ delay: index * 0.03, duration: 0.15 }}
                    whileHover={{ 
                      x: 10,
                      color: "#FCFDFD",
                      backgroundColor: "rgba(255,255,255,0.05)",
                      transition: { duration: 0.1 }
                    }}
                    whileTap={{ scale: 0.98 }}
                    key={item}
                    href="/"
                    className="px-6 py-4 text-[15px] font-medium tracking-[-0.01em] uppercase text-[#819895] font-['JetBrains_Mono'] transition-all border-b border-[#2A3C3A]/30 last:border-0 cursor-pointer"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>

              {/* Mobile CTA Button */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ delay: 0.15, duration: 0.2 }}
                className="p-4 bg-[#202D2C]/30"
              >
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.1 }}
                  className="flex items-center w-full h-fit px-1.5 py-1.5 gap-2 rounded-sm border border-[#2A3C3A] bg-[#202D2C] cursor-pointer"
                >
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center w-full justify-center h-12 px-5 py-3.6 gap-1.5 rounded-xs bg-[#FCFDFD] shadow-[inset_0_-1px_0.5px_rgba(5,87,153,0.04),inset_0_1px_1px_rgba(255,255,255,0.2)] cursor-pointer"
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="text-[14px] sm:text-[16px] leading-5 tracking-[-0.01em] uppercase text-black whitespace-nowrap cursor-pointer"
                      style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
                    >
                      GET STARTED FREE
                    </motion.button>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}