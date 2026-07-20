"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ConfirmationResult, User } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  forgotPassword,
  loginWithEmail,
  loginWithGoogle,
  resendVerificationEmail,
  sendOtp,
  signupWithEmail,
  subscribeToAuthState,
  verifyOtp,
} from "@/lib/firebase/auth";
import { isFirebaseConfigured } from "@/lib/firebase/config";
import { Badge } from "@/components/ui/badge";
import { Flame, Mail, Phone, ShieldCheck } from "lucide-react";
import { useEffect } from "react";

export function AuthPage() {
  const [email, setEmail] = useState("demo@flameiq.ai");
  const [password, setPassword] = useState("FlameIQ@123");
  const [phone, setPhone] = useState("+911234567890");
  const [otp, setOtp] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [message, setMessage] = useState("Use your Firebase project in .env.local to activate production auth flows.");
  const [loading, setLoading] = useState(false);
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => subscribeToAuthState(setUser), []);

  const authEnabled = useMemo(() => isFirebaseConfigured, []);

  async function runAction(action: () => Promise<unknown>, success: string) {
    setLoading(true);
    try {
      await action();
      setMessage(success);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0 ambient-grid opacity-50" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="section-shell px-8 py-10 sm:px-10 lg:py-14">
          <Badge>{authEnabled ? "Firebase Authentication Ready" : "Connect Firebase In .env.local"}</Badge>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight">Secure access for your premium kitchen command center.</h1>
          <p className="mt-5 max-w-xl text-lg text-foreground/68">
            Email, Google, phone OTP, verification, password reset, profile-aware sessions, and remember-me persistence all connect through Firebase Authentication.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="glass-panel rounded-[24px] border border-white/10 p-4">
              <Mail className="h-5 w-5 text-[#38bdf8]" />
              <div className="mt-4 font-medium">Email Login</div>
              <div className="mt-2 text-sm text-foreground/55">Production-grade sign in and signup with verification.</div>
            </div>
            <div className="glass-panel rounded-[24px] border border-white/10 p-4">
              <Phone className="h-5 w-5 text-[#ff9b43]" />
              <div className="mt-4 font-medium">Phone OTP</div>
              <div className="mt-2 text-sm text-foreground/55">Invisible reCAPTCHA plus SMS verification for field operators.</div>
            </div>
            <div className="glass-panel rounded-[24px] border border-white/10 p-4">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
              <div className="mt-4 font-medium">Remember Me</div>
              <div className="mt-2 text-sm text-foreground/55">Local or session persistence controlled from the sign in form.</div>
            </div>
          </div>
          <Link href="/dashboard" className="mt-8 inline-block text-sm text-foreground/65 hover:text-foreground">
            Continue to preview dashboard without login
          </Link>
        </section>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff7a18] to-[#38bdf8] text-white">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Authentication</CardTitle>
                <CardDescription>Luxury access control for FlameIQ operators and customers.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login">
              <TabsList className="w-full">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Signup</TabsTrigger>
                <TabsTrigger value="phone">Phone OTP</TabsTrigger>
              </TabsList>
              <TabsContent value="login">
                <div className="space-y-4">
                  <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" />
                  <Input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" type="password" />
                  <label className="flex items-center gap-3 text-sm text-foreground/65">
                    <input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
                    Remember me
                  </label>
                  <div className="flex flex-wrap gap-3">
                    <Button disabled={loading} onClick={() => runAction(() => loginWithEmail(email, password, rememberMe), "Login successful.")}>Email Login</Button>
                    <Button variant="secondary" disabled={loading} onClick={() => runAction(() => loginWithGoogle(), "Google login successful.")}>Google Login</Button>
                    <Button variant="secondary" disabled={loading} onClick={() => runAction(() => forgotPassword(email), "Password reset email sent.")}>Forgot Password</Button>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="signup">
                <div className="space-y-4">
                  <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" />
                  <Input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Strong password" type="password" />
                  <Button disabled={loading} onClick={() => runAction(() => signupWithEmail(email, password, rememberMe), "Account created and verification email sent.")}>Create Account</Button>
                  {user ? (
                    <Button variant="secondary" disabled={loading} onClick={() => runAction(() => resendVerificationEmail(user), "Verification email resent.")}>Resend Verification</Button>
                  ) : null}
                </div>
              </TabsContent>
              <TabsContent value="phone">
                <div className="space-y-4">
                  <Input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Phone number with country code" />
                  <div className="flex flex-wrap gap-3">
                    <Button
                      disabled={loading}
                      onClick={() =>
                        runAction(async () => {
                          const result = await sendOtp(phone, "recaptcha-container");
                          setConfirmation(result);
                        }, "OTP sent successfully.")
                      }
                    >
                      Send OTP
                    </Button>
                    <Input value={otp} onChange={(event) => setOtp(event.target.value)} placeholder="Enter OTP" className="max-w-[180px]" />
                    <Button
                      variant="secondary"
                      disabled={loading || !confirmation}
                      onClick={() =>
                        runAction(async () => {
                          if (!confirmation) {
                            throw new Error("Request OTP first.");
                          }
                          await verifyOtp(confirmation, otp);
                        }, "Phone login successful.")
                      }
                    >
                      Verify OTP
                    </Button>
                  </div>
                  <div id="recaptcha-container" />
                </div>
              </TabsContent>
            </Tabs>
            <div className="mt-6 rounded-[24px] border border-white/10 bg-white/6 p-4 text-sm text-foreground/70">{message}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
