"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface DashboardCardProps {
  title: string;
  value: string;
  description: string;
  icon?: ReactNode;
}

export default function DashboardCard({
  title,
  value,
  description,
  icon,
}: DashboardCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: 0.2,
      }}
      className="premium-surface group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl sm:p-7"
    >

      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 transition group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <p className="text-sm text-white/50">
            {title}
          </p>

          {icon}
        </div>

        <h3 className="mt-5 text-4xl font-bold tracking-tight">
          {value}
        </h3>

        <p className="mt-3 text-sm text-white/40">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
