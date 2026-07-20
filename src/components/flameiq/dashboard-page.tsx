"use client";

import { useMemo, useState } from "react";
import { useTheme } from "next-themes";
import { Bar, Line } from "react-chartjs-2";
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import {
  Activity,
  AlertTriangle,
  BatteryCharging,
  BellRing,
  Bluetooth,
  Bot,
  CalendarClock,
  CloudLightning,
  Flame,
  Gauge,
  Signal,
  Smartphone,
  ThermometerSun,
  Wifi,
} from "lucide-react";
import { AnimatedCylinder } from "@/components/flameiq/animated-cylinder";
import { AppShell } from "@/components/flameiq/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useLiveKitchenData } from "@/hooks/use-live-kitchen-data";
import { createWhatsAppBookingUrl, formatTimestamp } from "@/lib/utils";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend, Filler);

const dailyLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const monthlyLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function DashboardPage() {
  const { snapshot, connectionLabel, unreadCount, isDemoMode } = useLiveKitchenData();
  const { resolvedTheme } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [dismissEmergency, setDismissEmergency] = useState(false);

  const commonColor = resolvedTheme === "dark" ? "rgba(237,244,255,0.82)" : "rgba(9,16,29,0.78)";
  const gridColor = resolvedTheme === "dark" ? "rgba(255,255,255,0.07)" : "rgba(15,23,42,0.08)";

  const bookingUrl = useMemo(
    () =>
      createWhatsAppBookingUrl(
        "Hello, My LPG cylinder is almost empty. Please initiate LPG refill booking.",
        process.env.NEXT_PUBLIC_WHATSAPP_BOOKING_NUMBER
      ),
    []
  );

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: "rgba(9,16,29,0.88)", padding: 12 },
    },
    scales: {
      x: { ticks: { color: commonColor }, grid: { color: gridColor } },
      y: { ticks: { color: commonColor }, grid: { color: gridColor } },
    },
  };

  const statusCards = [
    { title: "Current LPG %", value: `${snapshot.lpgPercentage.toFixed(0)}%`, icon: Flame, accent: "text-[#ff9b43]" },
    { title: "Cylinder Weight", value: `${snapshot.cylinderWeightKg.toFixed(1)} kg`, icon: Gauge, accent: "text-sky-300" },
    { title: "Remaining Gas", value: `${snapshot.remainingGasKg.toFixed(1)} kg`, icon: Activity, accent: "text-violet-300" },
    { title: "Remaining Days", value: `${snapshot.remainingDays}`, icon: CalendarClock, accent: "text-emerald-300" },
    { title: "Battery", value: `${snapshot.batteryPercentage}%`, icon: BatteryCharging, accent: "text-emerald-300" },
    { title: "Bluetooth", value: snapshot.bluetooth ? "Connected" : "Lost", icon: Bluetooth, accent: "text-cyan-300" },
    { title: "WiFi", value: snapshot.wifi ? "Stable" : "Offline", icon: Wifi, accent: "text-sky-300" },
    { title: "Device", value: snapshot.deviceOnline ? "Online" : "Offline", icon: Smartphone, accent: "text-white" },
    { title: "Gas Leak", value: snapshot.gasLeak ? "Detected" : "Safe", icon: AlertTriangle, accent: snapshot.gasLeak ? "text-red-300" : "text-emerald-300" },
    { title: "Signal", value: `${snapshot.signalStrength}%`, icon: Signal, accent: "text-indigo-300" },
    { title: "Firmware", value: snapshot.firmwareVersion, icon: CloudLightning, accent: "text-sky-300" },
    { title: "Temperature", value: `${snapshot.temperature}°C`, icon: ThermometerSun, accent: "text-orange-300" },
    { title: "Humidity", value: `${snapshot.humidity}%`, icon: BellRing, accent: "text-cyan-300" },
    { title: "Last Updated", value: formatTimestamp(snapshot.lastUpdated), icon: Activity, accent: "text-foreground" },
  ];

  return (
    <AppShell
      badge={isDemoMode ? "Demo Realtime Layer" : "Live Firebase Connected"}
      title="Premium AI dashboard for every flame, gram, and signal."
      description="Monitor LPG percentage, battery health, connectivity, kitchen telemetry, AI insights, alerts, and refill readiness in one modern control experience."
    >
      {snapshot.gasLeak && !dismissEmergency ? (
        <div className="mb-6 rounded-[28px] border border-red-400/30 bg-red-500/12 p-6 text-red-100 shadow-[0_20px_60px_rgba(239,68,68,0.16)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-xl font-semibold">Emergency Alert: Possible Gas Leak</div>
              <div className="mt-2 text-sm text-red-100/80">Trigger evacuation and ventilation protocol immediately. Browser and push notifications should fire for operators.</div>
            </div>
            <Button variant="danger" onClick={() => setDismissEmergency(true)}>Dismiss Popup</Button>
          </div>
        </div>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle className="text-3xl">Live Cylinder</CardTitle>
                <CardDescription>Realtime physics-inspired animation driven by current LPG percentage.</CardDescription>
              </div>
              <Badge variant={isDemoMode ? "warning" : "success"}>{connectionLabel}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <AnimatedCylinder
              percentage={snapshot.lpgPercentage}
              weightKg={snapshot.cylinderWeightKg}
              remainingGasKg={snapshot.remainingGasKg}
              remainingDays={snapshot.remainingDays}
              aiPrediction={snapshot.aiPrediction}
              cylinderHealth={snapshot.cylinderHealth}
            />
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Welcome Back</CardTitle>
              <CardDescription>Live clock, weather-style kitchen telemetry, and system heartbeat.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                <div className="text-sm uppercase tracking-[0.3em] text-foreground/45">Local Time</div>
                <div className="mt-3 text-3xl font-semibold">{new Date(snapshot.lastUpdated).toLocaleTimeString()}</div>
                <div className="mt-2 text-sm text-foreground/60">Synced every second</div>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                <div className="text-sm uppercase tracking-[0.3em] text-foreground/45">Kitchen Weather</div>
                <div className="mt-3 text-3xl font-semibold">{snapshot.kitchenTemperature}°C</div>
                <div className="mt-2 text-sm text-foreground/60">Humidity {snapshot.kitchenHumidity}% • Exhaust {snapshot.exhaustMode}</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Smart Notifications</CardTitle>
              <CardDescription>Unread badge, browser notification readiness, and alert history.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/6 p-4">
                <div>
                  <div className="text-2xl font-semibold">{unreadCount} unread alerts</div>
                  <div className="mt-1 text-sm text-foreground/60">Leak alerts, refill reminders, battery warnings, and connectivity loss.</div>
                </div>
                <Button variant="secondary" onClick={() => setNotificationsEnabled((value) => !value)}>
                  {notificationsEnabled ? "Sound On" : "Enable Sound"}
                </Button>
              </div>
              <div className="mt-4 space-y-3">
                {snapshot.notifications.map((notification) => (
                  <div key={notification.id} className="rounded-[22px] border border-white/8 bg-white/6 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-medium">{notification.title}</div>
                      <Badge variant={notification.severity === "critical" ? "danger" : notification.severity === "warning" ? "warning" : "default"}>
                        {notification.unread ? "Unread" : "Read"}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm text-foreground/65">{notification.body}</p>
                    <div className="mt-2 text-xs text-foreground/45">{formatTimestamp(notification.createdAt)}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statusCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title} className="transition-transform duration-300 hover:-translate-y-1">
              <CardContent className="mt-0 flex items-start justify-between">
                <div>
                  <div className="text-sm text-foreground/55">{card.title}</div>
                  <div className="mt-2 text-2xl font-semibold">{card.value}</div>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8 ${card.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Usage Analytics</CardTitle>
            <CardDescription>Daily, weekly, monthly, and predicted consumption curves.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="h-[260px] rounded-[24px] border border-white/10 bg-white/5 p-4">
              <Line
                options={lineOptions}
                data={{
                  labels: dailyLabels,
                  datasets: [
                    {
                      label: "Daily Usage",
                      data: snapshot.usage.daily,
                      borderColor: "#ff9b43",
                      backgroundColor: "rgba(255,155,67,0.22)",
                      fill: true,
                      tension: 0.45,
                    },
                    {
                      label: "Prediction",
                      data: snapshot.usage.prediction.slice(0, 7),
                      borderColor: "#38bdf8",
                      backgroundColor: "rgba(56,189,248,0.08)",
                      fill: false,
                      tension: 0.35,
                    },
                  ],
                }}
              />
            </div>
            <div className="h-[260px] rounded-[24px] border border-white/10 bg-white/5 p-4">
              <Bar
                options={lineOptions}
                data={{
                  labels: monthlyLabels,
                  datasets: [
                    {
                      label: "Monthly Usage",
                      data: snapshot.usage.monthly,
                      backgroundColor: [
                        "rgba(255,122,24,0.7)",
                        "rgba(255,155,67,0.7)",
                        "rgba(56,189,248,0.7)",
                        "rgba(99,102,241,0.7)",
                        "rgba(34,197,94,0.7)",
                        "rgba(255,122,24,0.7)",
                        "rgba(255,155,67,0.7)",
                        "rgba(56,189,248,0.7)",
                        "rgba(99,102,241,0.7)",
                        "rgba(34,197,94,0.7)",
                        "rgba(255,122,24,0.7)",
                        "rgba(56,189,248,0.7)",
                      ],
                      borderRadius: 18,
                    },
                  ],
                }}
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Insights</CardTitle>
              <CardDescription>Expected refill, confidence score, anomaly analysis, and health scoring.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                <div className="flex items-center gap-2 text-sm text-foreground/55"><Bot className="h-4 w-4 text-sky-300" /> Expected Refill Date</div>
                <div className="mt-3 text-2xl font-semibold">July 25</div>
                <div className="mt-2 text-sm text-foreground/60">Remaining {snapshot.remainingDays} days</div>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                <div className="text-sm text-foreground/55">Prediction Confidence</div>
                <div className="mt-3 text-2xl font-semibold">{snapshot.predictionConfidence}%</div>
                <div className="mt-3"><Progress value={snapshot.predictionConfidence} /></div>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                <div className="text-sm text-foreground/55">Average Daily Usage</div>
                <div className="mt-3 text-2xl font-semibold">{snapshot.averageDailyUsageKg.toFixed(2)} kg</div>
                <div className="mt-2 text-sm text-foreground/60">Monthly usage {snapshot.monthlyUsageKg.toFixed(1)} kg</div>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                <div className="text-sm text-foreground/55">Kitchen Health Score</div>
                <div className="mt-3 text-2xl font-semibold">{snapshot.kitchenHealthScore}/100</div>
                <div className="mt-2 text-sm text-foreground/60">{snapshot.possibleLeakage ? "Possible leakage detected" : "No leakage anomalies detected"}</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Refill Booking</CardTitle>
              <CardDescription>Open WhatsApp with a prefilled refill request when LPG is running low.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-2xl font-semibold">Book LPG</div>
                <div className="mt-2 text-sm text-foreground/60">Hello, My LPG cylinder is almost empty. Please initiate LPG refill booking.</div>
              </div>
              <a href={bookingUrl} target="_blank" rel="noreferrer">
                <Button>Open WhatsApp</Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </section>
    </AppShell>
  );
}
