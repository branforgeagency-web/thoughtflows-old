import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCrown } from "react-icons/fa";

const FranchiseCircleBadge = ({ className = "" }) => {
  return (
    <motion.div
      className={className}
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.45, type: "spring", stiffness: 200, damping: 20 }}
    >
      <Link
        to="/medical-coding-franchise-india"
        aria-label="Explore ThoughtFlows Medical Coding Franchise Opportunities"
        title="ThoughtFlows Franchise — Partner With Us"
        className="group relative flex items-center justify-center w-24 h-24 rounded-full no-underline focus:outline-none"
      >
        {/* Warm champagne-gold ambient aura */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-amber-400/20 blur-md group-hover:bg-amber-300/35 transition-colors duration-500"
        />

        {/* Slow-rotating outer luxury filigree ring */}
        <motion.svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
        >
          <defs>
            <linearGradient id="tf-lux-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f6e27a" />
              <stop offset="50%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#9a7215" />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="url(#tf-lux-gold)"
            strokeWidth="1.2"
            strokeDasharray="2.5 4.5"
            opacity="0.9"
          />
          <circle
            cx="50"
            cy="50"
            r="41"
            fill="none"
            stroke="url(#tf-lux-gold)"
            strokeWidth="0.7"
            opacity="0.55"
          />
        </motion.svg>

        {/* Obsidian & champagne-gold medallion core */}
        <motion.div
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          className="relative overflow-hidden flex flex-col items-center justify-center w-[74px] h-[74px] rounded-full bg-gradient-to-b from-[#131b29] via-[#0b111b] to-[#06090f] border border-[#d4af37]/75 shadow-[0_10px_28px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(246,226,122,0.35)]"
        >
          {/* Subtle luxury light-sweep shimmer */}
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-amber-200/20 to-transparent skew-x-12 pointer-events-none"
            animate={{ x: ["-120%", "220%"] }}
            transition={{ repeat: Infinity, duration: 3.8, repeatDelay: 2.2, ease: "easeInOut" }}
          />

          <FaCrown className="text-[#f3d473] text-xs mb-1 drop-shadow-[0_0_6px_rgba(243,212,115,0.55)] group-hover:scale-110 transition-transform duration-300" />
          <span
            className="text-[8.5px] font-bold tracking-[0.18em] uppercase leading-none"
            style={{
              background: "linear-gradient(180deg, #fff3c4 0%, #d4af37 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Franchise
          </span>
          <span className="w-7 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/80 to-transparent my-1" />
          <span className="text-[7px] font-semibold tracking-[0.22em] uppercase text-amber-100/80 leading-none">
            Partner
          </span>
        </motion.div>
      </Link>
    </motion.div>
  );
};

export default FranchiseCircleBadge;
