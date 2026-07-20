"use client";

import type { PropsWithChildren } from "react";
import { AppThemeProvider } from "@/components/providers/theme-provider";

export function AppProviders({ children }: PropsWithChildren) {
  return <AppThemeProvider>{children}</AppThemeProvider>;
}
