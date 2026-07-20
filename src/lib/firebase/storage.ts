import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { firebaseStorage } from "@/lib/firebase/config";

export async function uploadProfileAsset(userId: string, file: File) {
  if (!firebaseStorage) {
    throw new Error("Firebase Storage is not configured.");
  }

  const storageRef = ref(firebaseStorage, `profiles/${userId}/${file.name}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}
