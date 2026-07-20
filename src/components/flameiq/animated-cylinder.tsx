"use client";

import { motion } from "framer-motion";
import { Flame, ShieldCheck, TimerReset, Weight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface AnimatedCylinderProps {
  percentage: number;
  weightKg?: number;
  remainingGasKg?: number;
  remainingDays?: number;
  aiPrediction?: string;
  cylinderHealth?: string;
  compact?: boolean;
  className?: string;
}

export function AnimatedCylinder({
  percentage,
  weightKg,
  remainingGasKg,
  remainingDays,
  aiPrediction,
  cylinderHealth,
  compact = false,
  className,
}: AnimatedCylinderProps) {
  return (
    <motion.div
      className={cn(
        "relative mx-auto flex w-full max-w-[340px] flex-col items-center gap-6",
        compact ? "max-w-[280px]" : "max-w-[360px]",
        className
      )}
      animate={{ rotate: [-1.3, 1.3, -1.3] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        className="absolute inset-x-8 top-10 h-24 rounded-full bg-[#ff7a18]/25 blur-[60px]"
        animate={{ opacity: [0.35, 0.8, 0.35], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative w-full">
        <div className="mx-auto h-6 w-24 rounded-full bg-gradient-to-r from-[#c95512] to-[#ff9b43] shadow-[0_12px_30px_rgba(201,85,18,0.45)]" />
        <div className="mx-auto -mt-1 h-7 w-28 rounded-full bg-gradient-to-r from-[#8b3507] via-[#e96d1b] to-[#ff9b43]" />
        <div className="relative mx-auto -mt-1 h-[420px] w-full max-w-[300px] rounded-[110px] border border-white/20 bg-gradient-to-b from-[#5a1f05] via-[#c95710] to-[#f79742] p-4 shadow-[inset_0_18px_30px_rgba(255,255,255,0.16),_0_30px_90px_rgba(255,122,24,0.38)]">
          <div className="absolute inset-x-6 top-5 h-8 rounded-full bg-white/22 blur-xl" />
          <div className="absolute right-7 top-14 h-56 w-7 rounded-full bg-white/18 blur-md" />
          <div className="relative h-full overflow-hidden rounded-[90px] border border-black/20 bg-gradient-to-b from-[#8c360b] to-[#cb5a14]">
            <motion.div
              className="absolute inset-x-0 bottom-0 rounded-t-[70px] bg-gradient-to-t from-[#fbbf24] via-[#ff8d3b] to-[#7dd3fc] shadow-[0_-20px_60px_rgba(255,190,72,0.4)]"
              initial={false}
              animate={{ height: `${Math.max(8, Math.min(percentage, 100))}%` }}
              transition={{ type: "spring", stiffness: 70, damping: 20 }}
            >
              <motion.div
                className="absolute inset-x-4 top-4 h-12 rounded-full bg-white/35 blur-2xl"
                animate={{ x: [-10, 14, -10], opacity: [0.35, 0.6, 0.35] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.2),transparent_18%),radial-gradient(circle_at_80%_80%,rgba(56,189,248,0.2),transparent_20%)]" />
            <div className="absolute inset-x-5 top-16 h-[1px] bg-white/18" />
            <div className="absolute inset-x-5 top-40 h-[1px] bg-white/14" />
            <div className="absolute inset-x-5 top-64 h-[1px] bg-white/14" />
            <div className="absolute inset-x-0 bottom-8 text-center text-white/80">
              <div className="text-xs uppercase tracking-[0.5em]">FlameIQ</div>
              <div className="mt-2 text-4xl font-semibold">{percentage.toFixed(0)}%</div>
              <div className="text-sm text-white/70">Remaining LPG</div>
            </div>
          </div>
        </div>
      </div>
      {!compact ? (
        <div className="grid w-full gap-3 sm:grid-cols-2">
          <div className="glass-panel rounded-[24px] border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground/50">
              <Weight className="h-4 w-4 text-[#38bdf8]" /> Weight
            </div>
            <div className="mt-2 text-2xl font-semibold">{weightKg?.toFixed(1) || "--"} kg</div>
            <div className="text-sm text-foreground/55">Remaining gas {remainingGasKg?.toFixed(1) || "--"} kg</div>
          </div>
          <div className="glass-panel rounded-[24px] border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground/50">
              <TimerReset className="h-4 w-4 text-[#ff9b43]" /> Predicted Life
            </div>
            <div className="mt-2 text-2xl font-semibold">{remainingDays || "--"} days</div>
            <div className="text-sm text-foreground/55">AI watches burn pattern every second</div>
          </div>
          <div className="glass-panel rounded-[24px] border border-white/10 p-4 sm:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <Badge variant="success">AI Prediction</Badge>
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
            </div>
            <p className="mt-3 text-sm text-foreground/75">{aiPrediction}</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-foreground/65">
              <Flame className="h-4 w-4 text-[#ff7a18]" /> {cylinderHealth}
            </div>
          </div>
        </div>
      ) : null}
    </motion.div>
  );
}
