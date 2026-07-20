import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { firestore } from "@/lib/firebase/config";

export async function logInsightEvent(type: string, payload: Record<string, unknown>) {
  if (!firestore) {
    return false;
  }

  await addDoc(collection(firestore, "flameiq-events"), {
    type,
    payload,
    createdAt: serverTimestamp(),
  });

  return true;
}
