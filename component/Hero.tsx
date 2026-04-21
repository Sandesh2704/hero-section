

// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";
// import { useInView } from "framer-motion";
// import { useRef } from "react";

// export default function Hero() {
//   return (
//     <section className="relative w-full  ">
//       <div className="relative z-10 grid grid-cols-1 max-w-[1286px] mx-auto lg:grid-cols-2">

//         {/* left side */}
//         <div 
//           className="flex h-[703px] relative overflow-hidden"
//         >
//           <motion.div 
//             initial={{ scale: 1.1 }}
//             animate={{ scale: 1 }}
//             transition={{ duration: 0.7, ease: "easeOut" }}
//             className="absolute top-[0px] left-[0px] w-full h-full"
//           >
//             <img
//               src="/image-left.png"
//               alt="mountain"
//               className="w-full h-full object-cover opacity-80"
//             />
//           </motion.div>

//           <div className="flex flex-col justify-between h-full w-full">

//             {/* Top text content */}
//             <div className="absolute top-[69px] left-[20px] lg:left-[32px] xl:left-[62px] right-[24px] lg:right-[16px] xl:right-auto flex flex-col max-w-[471px] gap-[8px]">
//               <motion.div 
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.3 }}
//                 transition={{ delay: 0.2, duration: 0.4 }}
//                 className="flex items-center w-fit h-[30px] pl-[2px] pr-[12px] py-[2px] gap-[12px] rounded-[2px] bg-[#202D2C] border border-[#2A3C3A]/[0.6]"
//               >
//                 <motion.div 
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   transition={{ duration: 0.1 }}
//                   className="flex items-center w-fit h-[26px] px-[6px] py-[3.5px] gap-[10px] rounded-[2px] bg-[#41FFF3] shadow-[0_16px_16px_-8px_rgba(4,70,123,0.12),0_32px_32px_-12px_rgba(4,70,123,0.12)] cursor-pointer"
//                 >
//                   <span
//                     className="text-[13px] sm:text-[15px] leading-[19px] tracking-[-0.01em] uppercase text-black flex h-full items-center"
//                     style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
//                   >
//                     AI PRODUCTIVITY
//                   </span>
//                 </motion.div>
//                 <p
//                   className="text-[14px] sm:text-[16px] leading-[24px] tracking-[-0.01em] text-[#BCC8C7] h-[24px] flex items-center"
//                   style={{ fontFamily: "Inter Display", fontWeight: 500 }}
//                 >
//                   Join our team
//                 </p>
//               </motion.div>

//               <motion.h1
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.3 }}
//                 transition={{ delay: 0.3, duration: 0.4 }}
//                 className="text-[36px] sm:text-[46px] lg:text-[38px] xl:text-[56px] leading-[44px] sm:leading-[54px] lg:leading-[46px] xl:leading-[64px] tracking-[-0.05em] text-white max-w-[471px]"
//                 style={{ fontFamily: "Pretendard", fontWeight: 400 }}
//               >
//                 Autopilot your team's{" "}
//        <span className="bg-[linear-gradient(90deg,#ffffff_0%,#41FFF3_10%,#41FFF3_100%)] bg-clip-text text-transparent">
//   Intelligent workflows
// </span>{" "}
//                 with real-time AI.
//               </motion.h1>
//             </div>

//             {/* CTA Button */}
//             <motion.div 
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.3 }}
//               transition={{ delay: 0.5, duration: 0.4 }}
//               className="absolute top-[591px] left-[20px] lg:left-[32px] xl:left-[62px] flex flex-col w-fit h-[56px] p-[4px] gap-[10px] rounded-[4px] bg-[#00E5D8]/5 backdrop-blur-[44px] border border-white/10"
//             >
//               <motion.div 
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 transition={{ duration: 0.1 }}
//                 className="flex items-center w-fit h-[48px] px-[20px] py-[14px] gap-[6px] rounded-[2px] bg-[#FCFDFD] shadow-[inset_0_-1px_0.5px_rgba(5,87,153,0.04),inset_0_1px_1px_rgba(255,255,255,0.2)] cursor-pointer"
//               >
//                 <button
//                   className="text-[14px] sm:text-[16px] leading-[20px] tracking-[-0.01em] uppercase text-black whitespace-nowrap cursor-pointer"
//                   style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
//                 >
//                   GET STARTED FREE
//                 </button>
//               </motion.div>
//             </motion.div>

//           </div>
//         </div>

//         {/* right side */}
//         <div 
//           className="relative h-[703px] overflow-hidden"
//         >
//           <motion.div 
//             initial={{ scale: 1.1 }}
//             animate={{ scale: 1 }}
//             transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
//             className="absolute top-[-62px] left-[-56px] w-[calc(100%+56px)] h-[827px]"
//           >
//             <img
//               src="/image-right.png"
//               alt="mountain"
//               className="w-full h-full object-cover opacity-80"
//             />
//           </motion.div>

//           {/* Top badges */}
//           <div className="absolute top-6.5 left-4 lg:left-5 xl:left-6.5 flex items-center gap-2 sm:gap-[13px] w-fit h-[35px]">
//             <motion.div 
//               initial={{ opacity: 0, y: -20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.3 }}
//               transition={{ delay: 0.2, duration: 0.3 }}
//               whileHover={{ scale: 1.05, y: -2 }}
//               whileTap={{ scale: 0.95 }}
//               className="flex items-center w-fit h-[35px] px-[10px] lg:px-2.5 xl:px-3 py-2 rounded-xs bg-black/40 backdrop-blur-[56px] cursor-pointer"
//             >
//               <span
//                 className="text-[12px] lg:text-[13px] xl:text-[15px] leading-[19px] tracking-[-0.02em] uppercase text-white whitespace-nowrap cursor-pointer"
//                 style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
//               >
//                 AI WORKFLOWS
//               </span>
//             </motion.div>
//             <motion.div 
//               initial={{ opacity: 0, y: -20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.3 }}
//               transition={{ delay: 0.3, duration: 0.3 }}
//               whileHover={{ scale: 1.05, y: -2 }}
//               whileTap={{ scale: 0.95 }}
//               className="flex items-center w-fit h-[35px] px-2.5 lg:px-2.5 xl:px-3 py-2 rounded-xs bg-black/40 backdrop-blur-[56px] cursor-pointer"
//             >
//               <span
//                 className="text-[12px] lg:text-[13px] xl:text-[15px] leading-[19px] tracking-[-0.02em] uppercase text-white whitespace-nowrap cursor-pointer"
//                 style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
//               >
//                 SMART INSIGHTS
//               </span>
//             </motion.div>
//           </div>

//           {/* Bottom card */}
//           <motion.div 
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ delay: 0.4, duration: 0.5 }}
//             className="absolute top-[462px] left-5 lg:left-5 xl:left-6.5 right-5 lg:right-3 xl:right-auto flex flex-col max-w-[587px] p-4 lg:p-5 xl:p-6.5 gap-[11px] rounded-[1px] bg-black/40 backdrop-blur-[116px]"
//           >
//             <div className="flex flex-col w-full gap-5 lg:gap-6 xl:gap-[31px]">
//               <motion.div 
//                 initial={{ opacity: 0 }}
//                 whileInView={{ opacity: 1 }}
//                 viewport={{ once: true, amount: 0.3 }}
//                 transition={{ delay: 0.5, duration: 0.3 }}
//                 className="flex items-center justify-between w-full h-9"
//               >
//                 <motion.h3
//                   initial={{ x: -10, opacity: 0 }}
//                   whileInView={{ x: 0, opacity: 1 }}
//                   viewport={{ once: true, amount: 0.3 }}
//                   transition={{ delay: 0.6, duration: 0.3 }}
//                   className="text-[20px] lg:text-[20px] xl:text-[24px] leading-9 tracking-[-0.01em] text-[#FCFDFD] flex items-center"
//                   style={{ fontFamily: "Inter Display", fontWeight: 500 }}
//                 >
//                   Hey there
//                 </motion.h3>
//                 <motion.div 
//                   initial={{ scale: 0 }}
//                   whileInView={{ scale: 1 }}
//                   viewport={{ once: true, amount: 0.3 }}
//                   transition={{ delay: 0.6, duration: 0.3, type: "spring" }}
//                   whileHover={{ scale: 1.1 }}
//                   className="w-8 h-8 rounded-full overflow-hidden bg-[#C2EFFF] flex-shr-0 cursor-pointer"
//                 >
//                   <Image
//                     src="/avatar.png"
//                     alt="avatar"
//                     width={32}
//                     height={32}
//                     className="w-full h-full object-cover"
//                   />
//                 </motion.div>
//               </motion.div>

//               <motion.div 
//                 initial={{ opacity: 0 }}
//                 whileInView={{ opacity: 1 }}
//                 viewport={{ once: true, amount: 0.3 }}
//                 transition={{ delay: 0.7, duration: 0.4 }}
//                 className="flex items-end justify-between w-full gap-3"
//               >
//                 <motion.p
//                   initial={{ x: -10, opacity: 0 }}
//                   whileInView={{ x: 0, opacity: 1 }}
//                   viewport={{ once: true, amount: 0.3 }}
//                   transition={{ delay: 0.8, duration: 0.3 }}
//                   className="text-[12px] lg:text-[13px] xl:text-[16px] leading-4.5 lg:leading-5 xl:leading-6 tracking-[-0.01em] text-[#BCC8C7] flex-1 min-w-0 max-w-[500px]"
//                   style={{ fontFamily: "Inter Display", fontWeight: 500 }}
//                 >
//               {`    Thank you for building with us, for your trust in automation, and for pushing teams to work smarter every day. We dont see this shift as a feature update, it's a new way of working powered by Intelligence...`}
//                 </motion.p>

//                 <motion.div 
//                   initial={{ scale: 0.8, opacity: 0 }}
//                   whileInView={{ scale: 1, opacity: 1 }}
//                   viewport={{ once: true, amount: 0.3 }}
//                   transition={{ delay: 0.9, duration: 0.3 }}
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="flex flex-col w-fit h-9 p-0.5 gap-2.5 rounded-sm bg-[#00E5D8]/5 backdrop-blur-[44px] border border-white/10 flex-shr-0 cursor-pointer"
//                 >
//                   <div className="flex items-center w-fit h-8 px-2 xl:px-2.5 py-1.5 gap-1.5 rounded-xs bg-black/40 backdrop-blur-[56px] shadow-[inset_0_-1px_0.5px_rgba(5,87,153,0.04),inset_0_0.5px_0.5px_rgba(255,255,255,0.1)]">
//                     <button
//                       className="text-[12px] lg:text-[13px] xl:text-[16px] cursor-pointer leading-5 tracking-[-0.01em] uppercase text-[#FCFDFD] whitespace-nowrap "
//                       style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
//                     >
//                       READ MORE
//                     </button>
//                   </div>
//                 </motion.div>

//               </motion.div>
//             </div>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  return (
    <section className="relative w-full overflow-x-hidden">
      <div className="relative z-10 grid grid-cols-1 max-w-[1286px] mx-auto lg:grid-cols-2">

        {/* left side */}
        <div className="flex h-[703px] relative overflow-hidden">
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute top-0 left-0 w-full h-full"
          >
            <img
              src="/image-left.png"
              alt="mountain"
              className="w-full h-full object-cover opacity-80"
            />
          </motion.div>

          <div className="flex flex-col justify-between h-full w-full">
            {/* Top text content */}
            <div className="absolute top-[69px] left-[20px] lg:left-[32px] xl:left-[62px] right-[24px] lg:right-[16px] xl:right-auto flex flex-col max-w-[471px] gap-[8px]">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="flex items-center w-fit h-[30px] pl-[2px] pr-[12px] py-[2px] gap-[12px] rounded-[2px] bg-[#202D2C] border border-[#2A3C3A]/[0.6]"
              >
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.1 }}
                  className="flex items-center w-fit h-[26px] px-[6px] py-[3.5px] gap-[10px] rounded-[2px] bg-[#41FFF3] shadow-[0_16px_16px_-8px_rgba(4,70,123,0.12),0_32px_32px_-12px_rgba(4,70,123,0.12)] cursor-pointer"
                >
                  <span
                    className="text-[13px] sm:text-[15px] leading-[19px] tracking-[-0.01em] uppercase text-black flex h-full items-center"
                    style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
                  >
                    AI PRODUCTIVITY
                  </span>
                </motion.div>
                <p
                  className="text-[14px] sm:text-[16px] leading-[24px] tracking-[-0.01em] text-[#BCC8C7] h-[24px] flex items-center"
                  style={{ fontFamily: "Inter Display", fontWeight: 500 }}
                >
                  Join our team
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="text-[32px] sm:text-[46px] lg:text-[42px] xl:text-[56px] leading-[40px] sm:leading-[54px] lg:leading-[50px] xl:leading-[64px] tracking-[-0.05em] text-white max-w-[471px]"
                style={{ fontFamily: "Pretendard", fontWeight: 400 }}
              >
             {`   Autopilot your team's`}{" "}
                <span className="bg-[linear-gradient(90deg,#ffffff_0%,#41FFF3_30%,#41FFF3_100%)] bg-clip-text text-transparent">
                  Intelligent workflows
                </span>{" "}
                with real-time AI.
              </motion.h1>
            </div>

            {/* CTA Button */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="absolute top-[591px] left-[20px] lg:left-[32px] xl:left-[62px] flex flex-col w-fit h-[56px] p-[4px] gap-[10px] rounded-[4px] bg-[#00E5D8]/5 backdrop-blur-[44px] border border-white/10"
            >
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.1 }}
                className="flex items-center w-fit h-[48px] px-[20px] py-[14px] gap-[6px] rounded-[2px] bg-[#FCFDFD] shadow-[inset_0_-1px_0.5px_rgba(5,87,153,0.04),inset_0_1px_1px_rgba(255,255,255,0.2)] cursor-pointer"
              >
                <button
                  className="text-[14px] sm:text-[16px] leading-[20px] tracking-[-0.01em] uppercase text-black whitespace-nowrap cursor-pointer"
                  style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
                >
                  GET STARTED FREE
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* right side */}
        <div className="relative h-[703px] overflow-hidden">
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="absolute top-[-62px] left-[-56px] w-[calc(100%+56px)] h-[827px]"
          >
            <img
              src="/image-right.png"
              alt="mountain"
              className="w-full h-full object-cover opacity-80"
            />
          </motion.div>

          {/* Top badges */}
          <div className="absolute top-6 left-4 lg:left-5 xl:left-6 flex items-center gap-2 sm:gap-[13px] w-fit h-[35px]">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center w-fit h-[35px] px-[10px] lg:px-2.5 xl:px-3 py-2 rounded-xs bg-black/40 backdrop-blur-[56px] cursor-pointer"
            >
              <span
                className="text-[12px] lg:text-[13px] xl:text-[15px] leading-[19px] tracking-[-0.02em] uppercase text-white whitespace-nowrap cursor-pointer"
                style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
              >
                AI WORKFLOWS
              </span>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.3, duration: 0.3 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center w-fit h-[35px] px-2.5 lg:px-2.5 xl:px-3 py-2 rounded-xs bg-black/40 backdrop-blur-[56px] cursor-pointer"
            >
              <span
                className="text-[12px] lg:text-[13px] xl:text-[15px] leading-[19px] tracking-[-0.02em] uppercase text-white whitespace-nowrap cursor-pointer"
                style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
              >
                SMART INSIGHTS
              </span>
            </motion.div>
          </div>

          {/* Bottom card */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute top-[462px] left-5 lg:left-5 xl:left-6 right-5 lg:right-5 xl:right-auto flex flex-col max-w-[587px] w-[calc(100%-40px)] lg:w-auto p-4 lg:p-5 xl:p-6 gap-[11px] rounded-[1px] bg-black/40 backdrop-blur-[116px]"
          >
            <div className="flex flex-col w-full gap-5 lg:gap-6 xl:gap-[31px]">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="flex items-center justify-between w-full h-9"
              >
                <motion.h3
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: 0.6, duration: 0.3 }}
                  className="text-[20px] lg:text-[22px] xl:text-[24px] leading-9 tracking-[-0.01em] text-[#FCFDFD] flex items-center"
                  style={{ fontFamily: "Inter Display", fontWeight: 500 }}
                >
                  Hey there
                </motion.h3>
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: 0.6, duration: 0.3, type: "spring" }}
                  whileHover={{ scale: 1.1 }}
                  className="w-8 h-8 rounded-full overflow-hidden bg-[#C2EFFF] flex-shrink-0 cursor-pointer"
                >
                  <Image
                    src="/avatar.png"
                    alt="avatar"
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.7, duration: 0.4 }}
                className="flex flex-col sm:flex-row items-start sm:items-end justify-between w-full gap-3"
              >
                <motion.p
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: 0.8, duration: 0.3 }}
                  className="text-[12px] lg:text-[14px] xl:text-[16px] leading-4.5 lg:leading-5 xl:leading-6 tracking-[-0.01em] text-[#BCC8C7] flex-1 min-w-0 max-w-[500px]"
                  style={{ fontFamily: "Inter Display", fontWeight: 500 }}
                >
                 {` Thank you for building with us, for your trust in automation, and for pushing teams to work smarter every day. We don't see this shift as a feature update, it's a new way of working powered by Intelligence...`}
                </motion.p>

                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: 0.9, duration: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col w-fit h-9 p-0.5 gap-2.5 rounded-sm bg-[#00E5D8]/5 backdrop-blur-[44px] border border-white/10 flex-shrink-0 cursor-pointer"
                >
                  <div className="flex items-center w-fit h-8 px-2 xl:px-2.5 py-1.5 gap-1.5 rounded-xs bg-black/40 backdrop-blur-[56px] shadow-[inset_0_-1px_0.5px_rgba(5,87,153,0.04),inset_0_0.5px_0.5px_rgba(255,255,255,0.1)]">
                    <button
                      className="text-[12px] lg:text-[13px] xl:text-[16px] cursor-pointer leading-5 tracking-[-0.01em] uppercase text-[#FCFDFD] whitespace-nowrap"
                      style={{ fontFamily: "JetBrains Mono", fontWeight: 500 }}
                    >
                      READ MORE
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}