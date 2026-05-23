"use client";

import { motion } from "framer-motion";

export default function AmbientBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[#070117]" />

      <motion.div
        aria-hidden
        animate={{
          rotate: 360,
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 42,
          ease: "linear",
          repeat: Infinity,
        }}
        className="premium-ring absolute left-[56%] top-[42%] h-[980px] w-[980px] -translate-x-1/2 -translate-y-1/2 opacity-35"
      />

      <motion.div
        aria-hidden
        animate={{
          rotate: -360,
          scale: [1.04, 0.96, 1.04],
        }}
        transition={{
          duration: 58,
          ease: "linear",
          repeat: Infinity,
        }}
        className="premium-ring absolute left-[52%] top-[45%] h-[660px] w-[660px] -translate-x-1/2 -translate-y-1/2 opacity-25"
      />

      <motion.div
        aria-hidden
        animate={{
          x: [0, 52, -18, 0],
          y: [0, -36, 24, 0],
          opacity: [0.08, 0.14, 0.1, 0.08],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-12%] top-[-18%] h-[680px] w-[680px] rounded-full bg-[#532D84]/24 blur-[165px]"
      />

      <motion.div
        aria-hidden
        animate={{
          x: [0, -48, 18, 0],
          y: [0, 58, -18, 0],
          opacity: [0.07, 0.13, 0.09, 0.07],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-16%] top-[8%] h-[620px] w-[620px] rounded-full bg-[#7E4EAC]/20 blur-[175px]"
      />

      <motion.div
        aria-hidden
        animate={{
          scale: [1, 1.14, 1],
          opacity: [0.08, 0.16, 0.08],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#532D84]/16 blur-[125px]"
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(83,45,132,0.16),transparent_36%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(46,22,91,0.24),transparent_34%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(175,119,213,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(175,119,213,0.018)_1px,transparent_1px)] bg-[size:48px_48px] opacity-30 [animation:premium-grid-drift_22s_linear_infinite]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(18,6,50,0.26)_42%,rgba(7,1,23,0.82)_100%)]" />
    </div>
  );
}
