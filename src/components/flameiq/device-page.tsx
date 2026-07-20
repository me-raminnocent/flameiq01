"use client";

import { useState } from "react";
import { AppShell } from "@/components/flameiq/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { sendDeviceCommand } from "@/lib/firebase/database";
import { useLiveKitchenData } from "@/hooks/use-live-kitchen-data";
import { Battery, Bluetooth, Cpu, Gauge, RefreshCcw, RotateCw, Thermometer, Wifi } from "lucide-react";

export function DevicePage() {
  const { snapshot, isDemoMode } = useLiveKitchenData();
  const [actionStatus, setActionStatus] = useState("Ready for live device commands.");

  async function handleCommand(command: string) {
    const sent = await sendDeviceCommand("primary-cylinder", command);
    setActionStatus(sent ? `${command} command queued in Firebase Realtime Database.` : `${command} previewed locally. Connect Firebase RTDB to send live commands.`);
  }

  const deviceStats = [
    { title: "Battery %", value: `${snapshot.batteryPercentage}%`, icon: Battery },
    { title: "Battery Health", value: snapshot.batteryHealth, icon: Gauge },
    { title: "Signal Strength", value: `${snapshot.signalStrength}%`, icon: RefreshCcw },
    { title: "Bluetooth", value: snapshot.bluetooth ? "Connected" : "Disconnected", icon: Bluetooth },
    { title: "WiFi", value: snapshot.wifi ? "Connected" : "Disconnected", icon: Wifi },
    { title: "Firmware Version", value: snapshot.firmwareVersion, icon: Cpu },
    { title: "Device Temperature", value: `${snapshot.temperature}°C`, icon: Thermometer },
  ];

  return (
    <AppShell
      badge={isDemoMode ? "Device Preview" : "Device Command Channel Live"}
      title="Premium device operations and calibration controls."
      description="Manage connectivity, firmware posture, thermal state, battery reliability, and maintenance commands for the FlameIQ edge device."
    >
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {deviceStats.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardContent className="mt-0 flex items-start justify-between">
                <div>
                  <div className="text-sm text-foreground/55">{item.title}</div>
                  <div className="mt-2 text-2xl font-semibold">{item.value}</div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8 text-sky-300">
                  <Icon className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Maintenance Actions</CardTitle>
            <CardDescription>Reconnect, restart, and calibrate the load cell with cloud-tracked commands.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => handleCommand("reconnect")}>Reconnect</Button>
              <Button variant="secondary" onClick={() => handleCommand("restart-device")}>
                <RotateCw className="mr-2 h-4 w-4" /> Restart
              </Button>
              <Button variant="secondary" onClick={() => handleCommand("calibrate-load-cell")}>
                Calibrate Load Cell
              </Button>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 text-sm text-foreground/70">{actionStatus}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <div>
                <CardTitle>Operational Health</CardTitle>
                <CardDescription>Sensor confidence, edge firmware readiness, and cloud control path.</CardDescription>
              </div>
              <Badge variant={snapshot.deviceOnline ? "success" : "warning"}>{snapshot.deviceOnline ? "Online" : "Attention"}</Badge>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
              <div className="text-sm text-foreground/55">Load Cell Calibration</div>
              <div className="mt-2 text-2xl font-semibold">Stable</div>
              <div className="mt-2 text-sm text-foreground/60">Variance remains below 0.6% for recent reads.</div>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
              <div className="text-sm text-foreground/55">Firmware Safety Rules</div>
              <div className="mt-2 text-2xl font-semibold">Protected</div>
              <div className="mt-2 text-sm text-foreground/60">Leak logic, battery safeguards, and sync retries active.</div>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-5 sm:col-span-2">
              <div className="text-sm text-foreground/55">Cloud Command Link</div>
              <div className="mt-2 text-2xl font-semibold">{isDemoMode ? "Demo routing" : "Firebase Realtime Database"}</div>
              <div className="mt-2 text-sm text-foreground/60">Commands are recorded in the device command queue when Firebase is configured.</div>
            </div>
          </CardContent>
        </Card>
      </section>
    </AppShell>
  );
}
