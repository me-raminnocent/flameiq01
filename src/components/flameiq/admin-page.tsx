"use client";

import { Activity, AlertTriangle, Flame, ShieldCheck, Users } from "lucide-react";
import { AppShell } from "@/components/flameiq/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const users = [
  { name: "Aisha Verma", plan: "Premium", status: "Online", device: "FIQ-2041" },
  { name: "Rahul Shah", plan: "Family", status: "Offline", device: "FIQ-1927" },
  { name: "Priya Nair", plan: "Enterprise", status: "Online", device: "FIQ-3098" },
  { name: "Vikram S", plan: "Premium", status: "Online", device: "FIQ-1142" },
];

export function AdminPage() {
  const cards = [
    { title: "Total Users", value: "12,480", icon: Users, accent: "text-sky-300" },
    { title: "Online Devices", value: "9,842", icon: Activity, accent: "text-emerald-300" },
    { title: "Offline Devices", value: "217", icon: ShieldCheck, accent: "text-amber-300" },
    { title: "Gas Leak Alerts", value: "8", icon: AlertTriangle, accent: "text-red-300" },
    { title: "Battery Alerts", value: "42", icon: Flame, accent: "text-orange-300" },
  ];

  return (
    <AppShell
      badge="Admin Panel"
      title="Fleet-wide visibility for users, devices, and safety events."
      description="Monitor adoption, realtime device state, critical alerts, and analytics across the entire FlameIQ smart kitchen ecosystem."
    >
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title}>
              <CardContent className="mt-0 flex items-start justify-between">
                <div>
                  <div className="text-sm text-foreground/55">{card.title}</div>
                  <div className="mt-2 text-3xl font-semibold">{card.value}</div>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8 ${card.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Realtime Monitoring</CardTitle>
            <CardDescription>Operations summary for connected devices and safety event clusters.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
              <div className="text-sm text-foreground/55">Analytics Snapshot</div>
              <div className="mt-3 text-2xl font-semibold">98.4% sync reliability</div>
              <div className="mt-2 text-sm text-foreground/60">Realtime Database streams remain stable across the active fleet.</div>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
              <div className="text-sm text-foreground/55">Critical Events</div>
              <div className="mt-3 text-2xl font-semibold">3 active escalations</div>
              <div className="mt-2 text-sm text-foreground/60">Leak alerts and battery critical cases are highlighted for operations review.</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>User Management</CardTitle>
            <CardDescription>Sample user roster with device ownership and connection state.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {users.map((user) => (
              <div key={user.device} className="flex flex-col gap-3 rounded-[22px] border border-white/10 bg-white/6 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="font-medium">{user.name}</div>
                  <div className="text-sm text-foreground/60">{user.plan} plan • Device {user.device}</div>
                </div>
                <Badge variant={user.status === "Online" ? "success" : "warning"}>{user.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </AppShell>
  );
}
