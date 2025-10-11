import { getFirestore, doc, setDoc } from "firebase/firestore";
import { User } from "firebase/auth";

const db = getFirestore();

export async function createUserDocument(user: User, role: string = "user") {
  if (!user) return;
  const userRef = doc(db, "users", user.uid);
  await setDoc(userRef, {
    uid: user.uid,
    email: user.email,
    role,
    createdAt: new Date()
  });
}