"use client";

import { useState } from "react";
import { AppShell } from "@/components/flameiq/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "next-themes";

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [language, setLanguage] = useState("English");
  const [emergencyContact, setEmergencyContact] = useState("+91 98765 43210");
  const [pushNotifications, setPushNotifications] = useState(true);
  const [browserAlerts, setBrowserAlerts] = useState(true);
  const [aiInsights, setAiInsights] = useState(true);
  const [message, setMessage] = useState("Changes are staged locally. Connect persistence to save user settings.");

  return (
    <AppShell
      badge="Personalization"
      title="Settings for theme, safety, notifications, and intelligence."
      description="Tailor FlameIQ to each kitchen, operator, and household with premium control over alerts, AI, emergency routing, and interface language."
    >
      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile & Safety</CardTitle>
            <CardDescription>Manage your profile experience and emergency response details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input value={language} onChange={(event) => setLanguage(event.target.value)} placeholder="Language" />
            <Input value={emergencyContact} onChange={(event) => setEmergencyContact(event.target.value)} placeholder="Emergency contact" />
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 text-sm text-foreground/65">
              Delete account should be connected to secure backend validation before enabling in production.
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Theme & Experience</CardTitle>
            <CardDescription>Dark mode, light mode, or system-detected auto theme.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button variant={theme === "light" ? "default" : "secondary"} onClick={() => setTheme("light")}>Light</Button>
              <Button variant={theme === "dark" ? "default" : "secondary"} onClick={() => setTheme("dark")}>Dark</Button>
              <Button variant={theme === "system" ? "default" : "secondary"} onClick={() => setTheme("system")}>Auto</Button>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 text-sm text-foreground/65">
              Theme detection uses `next-themes` and follows the operating system automatically when Auto is selected.
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Notification Settings</CardTitle>
            <CardDescription>Control browser alerts, push notifications, and AI reminder layers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-[22px] border border-white/10 bg-white/6 p-4">
              <div>
                <div className="font-medium">Push Notifications</div>
                <div className="text-sm text-foreground/60">Refill reminders, leak alerts, low battery, and device offline events.</div>
              </div>
              <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
            </div>
            <div className="flex items-center justify-between rounded-[22px] border border-white/10 bg-white/6 p-4">
              <div>
                <div className="font-medium">Browser Notifications</div>
                <div className="text-sm text-foreground/60">Surface alerts even when the dashboard is not focused.</div>
              </div>
              <Switch checked={browserAlerts} onCheckedChange={setBrowserAlerts} />
            </div>
            <div className="flex items-center justify-between rounded-[22px] border border-white/10 bg-white/6 p-4">
              <div>
                <div className="font-medium">AI Insights</div>
                <div className="text-sm text-foreground/60">Enable proactive recommendations and anomaly explanations.</div>
              </div>
              <Switch checked={aiInsights} onCheckedChange={setAiInsights} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Connectivity Settings</CardTitle>
            <CardDescription>Prepare Bluetooth and WiFi onboarding for device pairing.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input placeholder="WiFi SSID" />
            <Input placeholder="WiFi password" type="password" />
            <Input placeholder="Bluetooth device name" />
            <Button onClick={() => setMessage("Settings preview saved. Connect Firestore or Realtime Database for per-user persistence.")}>Save Preferences</Button>
            <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 text-sm text-foreground/65">{message}</div>
          </CardContent>
        </Card>
      </section>
    </AppShell>
  );
}
