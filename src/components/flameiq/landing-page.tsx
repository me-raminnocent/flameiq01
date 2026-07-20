"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  BellRing,
  Bot,
  Bluetooth,
  ChevronDown,
  Cloud,
  Flame,
  Gauge,
  ShieldCheck,
  Sparkles,
  Wifi,
} from "lucide-react";
import { AnimatedCylinder } from "@/components/flameiq/animated-cylinder";
import { ParticleBackground } from "@/components/flameiq/particle-background";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const featureCards = [
  { title: "AI Prediction", description: "Forecast refill dates, burn patterns, and anomaly windows before they become operational risks.", icon: Bot },
  { title: "Realtime Monitoring", description: "Track cylinder weight, LPG percentage, temperature, humidity, and device heartbeat every second.", icon: Activity },
  { title: "Gas Leak Detection", description: "Trigger emergency overlays, alert routing, and browser notifications the instant leak behavior is sensed.", icon: ShieldCheck },
  { title: "Cloud Sync", description: "Sync telemetry across Firebase Realtime Database, Firestore analytics, Storage assets, and FCM alerts.", icon: Cloud },
  { title: "Battery Monitoring", description: "Watch battery percentage, health, and trend lines so the device stays reliable around the clock.", icon: Gauge },
  { title: "Bluetooth + WiFi", description: "See signal resilience, pairing state, firmware version, and online status in one premium interface.", icon: Bluetooth },
  { title: "Usage Analytics", description: "Visualize daily, weekly, and monthly consumption with prediction curves and refill confidence scores.", icon: Sparkles },
  { title: "WhatsApp Booking", description: "Launch an auto-filled refill booking message directly from the dashboard when LPG is running low.", icon: BellRing },
  { title: "Push Notifications", description: "Deliver leak, battery, connectivity, and refill reminders to the browser using Firebase Messaging.", icon: Wifi },
];

const steps = ["Place Cylinder", "Read Weight", "Cloud Processing", "AI Prediction", "Live Dashboard"];
const roadmap = [
  "Kitchen Temperature",
  "Kitchen Humidity",
  "Smoke Detection",
  "Fire Detection",
  "Kitchen Exhaust",
  "Kitchen AI Assistant",
  "Kitchen Energy Monitor",
  "Future Roadmap",
];

export function LandingPage() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <div className="relative overflow-hidden px-4 py-5 sm:px-6 lg:px-10">
      <ParticleBackground />
      <div className="relative mx-auto max-w-7xl">
        <header className="glass-panel flex items-center justify-between rounded-[32px] border border-white/10 px-5 py-4 sm:px-8">
          <div>
            <div className="text-xl font-semibold tracking-tight">FlameIQ</div>
            <div className="text-sm text-foreground/60">Your Kitchen&apos;s Smart Guardian</div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="secondary">Live Dashboard</Button>
            </Link>
            <Link href="/auth">
              <Button>Get Started</Button>
            </Link>
          </div>
        </header>

        <section className="relative mt-6 section-shell px-6 py-10 sm:px-10 lg:px-14 lg:py-16">
          <motion.div style={{ y: heroY }} className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative z-10 max-w-3xl">
              <Badge>AI Powered Smart Kitchen Ecosystem</Badge>
              <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                FlameIQ
                <span className="mt-3 block text-gradient">Your Kitchen&apos;s Smart Guardian</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-foreground/68 sm:text-xl">
                Transform a normal LPG cylinder into an intelligent connected device with predictive refill intelligence, leak protection, luxury monitoring, and cloud-connected automation.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/auth">
                  <Button size="lg">Get Started</Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="lg" variant="secondary">
                    Live Dashboard
                  </Button>
                </Link>
                <a href="#demo">
                  <Button size="lg" variant="secondary">
                    Book Demo
                  </Button>
                </a>
              </div>
              <div className="mt-10 flex items-center gap-6 text-sm text-foreground/55">
                <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-300" /> Prevent</div>
                <div className="flex items-center gap-2"><Flame className="h-4 w-4 text-[#ff7a18]" /> Protect</div>
                <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-[#38bdf8]" /> Predict</div>
              </div>
            </div>
            <div className="relative z-10">
              <AnimatedCylinder percentage={68} compact />
            </div>
          </motion.div>
          <motion.div
            className="mt-10 flex items-center justify-center text-foreground/45"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          {featureCards.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <Card className="h-full transition-transform duration-300 hover:-translate-y-1.5">
                  <CardHeader>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff7a18]/30 to-[#38bdf8]/25 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Card>
            <CardHeader>
              <Badge>How It Works</Badge>
              <CardTitle className="mt-4 text-3xl">Intelligence From Cylinder To Cloud</CardTitle>
              <CardDescription>
                A refined AI journey that converts raw cylinder weight into live prediction, risk detection, and operating confidence.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {steps.map((step, index) => (
                <div key={step} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold text-white">{index + 1}</div>
                  <div>
                    <div className="text-lg font-medium">{step}</div>
                    <div className="text-sm text-foreground/55">Secure sensing, cloud intelligence, and AI decisioning happen in one continuous loop.</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card id="demo">
            <CardHeader>
              <Badge>Smart Kitchen Ecosystem</Badge>
              <CardTitle className="mt-4 text-3xl">Designed For The Future Kitchen</CardTitle>
              <CardDescription>
                FlameIQ grows beyond the cylinder into a full connected kitchen operating system with safety, energy, and assistant layers.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {roadmap.map((item) => (
                <div key={item} className="rounded-[24px] border border-white/10 bg-white/6 px-4 py-4 text-sm text-foreground/78">
                  {item}
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
