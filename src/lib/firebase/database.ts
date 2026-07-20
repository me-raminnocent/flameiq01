import { onValue, push, ref, serverTimestamp, set } from "firebase/database";
import { realtimeDatabase } from "@/lib/firebase/config";
import type { FlameLiveSnapshot } from "@/types/flameiq";

export function subscribeToDeviceSnapshot(
  deviceId: string,
  callback: (snapshot: Partial<FlameLiveSnapshot> | null) => void
) {
  if (!realtimeDatabase) {
    callback(null);
    return () => undefined;
  }

  const deviceRef = ref(realtimeDatabase, `devices/${deviceId}/live`);
  return onValue(deviceRef, (snapshot) => callback(snapshot.val()));
}

export async function sendDeviceCommand(deviceId: string, command: string) {
  if (!realtimeDatabase) {
    return false;
  }

  const commandRef = push(ref(realtimeDatabase, `devices/${deviceId}/commands`));
  await set(commandRef, {
    command,
    createdAt: serverTimestamp(),
    status: "queued",
  });

  return true;
}
