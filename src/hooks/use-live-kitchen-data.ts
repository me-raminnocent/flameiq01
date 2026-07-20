"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { subscribeToDeviceSnapshot } from "@/lib/firebase/database";
import { isFirebaseConfigured } from "@/lib/firebase/config";
import { mockLiveSnapshot } from "@/lib/mock-data";
import type { FlameLiveSnapshot } from "@/types/flameiq";

function mergeSnapshot(base: FlameLiveSnapshot, incoming: Partial<FlameLiveSnapshot> | null) {
  if (!incoming) {
    return base;
  }

  return {
    ...base,
    ...incoming,
    usage: {
      ...base.usage,
      ...(incoming.usage || {}),
    },
    notifications: incoming.notifications || base.notifications,
  };
}

export function useLiveKitchenData(deviceId = "primary-cylinder") {
  const [snapshot, setSnapshot] = useState<FlameLiveSnapshot>(mockLiveSnapshot);
  const [connectionLabel, setConnectionLabel] = useState(
    isFirebaseConfigured ? "Connecting to Firebase" : "Demo mode"
  );
  const tickRef = useRef(0);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    if (isFirebaseConfigured) {
      unsubscribe = subscribeToDeviceSnapshot(deviceId, (incoming) => {
        if (incoming) {
          setSnapshot((current) => mergeSnapshot(current, incoming));
          setConnectionLabel("Realtime sync active");
        } else {
          setConnectionLabel("Waiting for device stream");
        }
      });
    }

    const interval = window.setInterval(() => {
      tickRef.current += 1;
      setSnapshot((current) => {
        const nextPercentage = isFirebaseConfigured
          ? current.lpgPercentage
          : Math.max(12, current.lpgPercentage - (tickRef.current % 12 === 0 ? 0.2 : 0));
        const nextWeight = isFirebaseConfigured
          ? current.cylinderWeightKg
          : Number((current.cylinderWeightKg - (tickRef.current % 12 === 0 ? 0.03 : 0)).toFixed(2));
        const remainingGasKg = Number((nextWeight - 13.4).toFixed(2));

        return {
          ...current,
          lpgPercentage: Number(nextPercentage.toFixed(1)),
          cylinderWeightKg: nextWeight,
          remainingGasKg,
          remainingDays: Math.max(3, Math.round(nextPercentage / Math.max(current.averageDailyUsageKg * 7, 1))),
          lastUpdated: new Date().toISOString(),
          usage: {
            ...current.usage,
            prediction: current.usage.prediction.map((value, index) =>
              index === 0 ? nextPercentage : Math.max(4, value - 0.4)
            ),
            battery: current.usage.battery.map((value, index) =>
              index === current.usage.battery.length - 1
                ? Math.max(18, current.batteryPercentage)
                : value
            ),
            weight: current.usage.weight.map((value, index, array) =>
              index === array.length - 1 ? nextWeight : value
            ),
          },
        };
      });
    }, 1000);

    return () => {
      unsubscribe?.();
      window.clearInterval(interval);
    };
  }, [deviceId]);

  const unreadCount = useMemo(
    () => snapshot.notifications.filter((item) => item.unread).length,
    [snapshot.notifications]
  );

  return {
    snapshot,
    connectionLabel,
    unreadCount,
    isDemoMode: !isFirebaseConfigured,
  };
}
