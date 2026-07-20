"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState, type PropsWithChildren } from "react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { logoutUser, subscribeToAuthState } from "@/lib/firebase/auth";
import { Flame, LayoutDashboard, MoonStar, Settings, Shield, Smartphone, SunMedium } from "lucide-react";
import type { User } from "firebase/auth";

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/device", label: "Device", icon: Smartphone },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/admin", label: "Admin", icon: Shield },
];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";

  return (
    <Button
      variant="secondary"
      size="icon"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      {dark ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
    </Button>
  );
}

export function AppShell({
  title,
  description,
  badge,
  children,
}: PropsWithChildren<{ title: string; description: string; badge?: string }>) {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => subscribeToAuthState(setUser), []);

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-5 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0 ambient-grid opacity-50" />
      <div className="relative mx-auto max-w-7xl">
        <header className="glass-panel flex flex-col gap-5 rounded-[32px] border border-white/10 px-5 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff7a18] to-[#38bdf8] text-white shadow-[0_20px_50px_rgba(255,122,24,0.28)]">
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <Link href="/" className="text-xl font-semibold tracking-tight">
                FlameIQ
              </Link>
              <p className="text-sm text-foreground/60">Prevent • Protect • Predict</p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all duration-300",
                    pathname === item.href
                      ? "border-white/20 bg-white/12 text-foreground shadow-[0_12px_30px_rgba(10,14,25,0.18)]"
                      : "border-white/8 text-foreground/65 hover:border-white/18 hover:bg-white/8 hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="hidden items-center gap-3 rounded-full border border-white/10 bg-white/6 px-2 py-2 md:flex">
              <Avatar>
                <AvatarFallback>{user?.email?.slice(0, 2).toUpperCase() || "FI"}</AvatarFallback>
              </Avatar>
              <div className="pr-2">
                <div className="text-sm font-medium">{user?.displayName || user?.email || "Guest Operator"}</div>
                <div className="text-xs text-foreground/55">{user ? "Authenticated session" : "Preview mode"}</div>
              </div>
            </div>
            {user ? (
              <Button variant="secondary" onClick={() => logoutUser()}>
                Logout
              </Button>
            ) : (
              <Link href="/auth">
                <Button>Sign In</Button>
              </Link>
            )}
          </div>
        </header>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="glass-panel rounded-[32px] border border-white/10 p-7">
            {badge ? <Badge>{badge}</Badge> : null}
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
            <p className="mt-3 max-w-2xl text-base text-foreground/65">{description}</p>
          </div>
          <motion.div
            className="glass-panel rounded-[32px] border border-white/10 p-7"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="text-sm uppercase tracking-[0.32em] text-foreground/45">Realtime Status</div>
            <div className="mt-4 text-3xl font-semibold">Always-on Monitoring</div>
            <p className="mt-3 text-sm text-foreground/65">
              AI prediction, cylinder health scoring, cloud telemetry, emergency alerts, and refill automation live in one premium control room.
            </p>
          </motion.div>
        </section>

        <main className="relative mt-6">{children}</main>
      </div>
    </div>
  );
}
